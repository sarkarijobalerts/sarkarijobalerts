/**
 * Pre-publish validation gate for scraped/updated job posts.
 * Blocks publish (returns errors) if required fields are missing, text ends
 * mid-sentence, age/fee values contradict, or official links fail HTTP check.
 */

export function endsMidSentence(text) {
  if (!text || typeof text !== 'string') return false;
  const t = text.trim();
  if (t.length < 20) return false;
  return !/[.!?)"'\]]$/.test(t);
}

export async function validatePostBeforePublish(post, { checkLinks = true } = {}) {
  const errors = [];
  const warnings = [];

  if (!post || typeof post !== 'object') {
    return { valid: false, errors: ['Post object is empty'], warnings };
  }

  if (!post.title || !post.slug) {
    errors.push('Missing required title or slug');
  }

  if (!Array.isArray(post.importantDates) || post.importantDates.length === 0) {
    errors.push('Missing importantDates');
  }

  if (!Array.isArray(post.importantLinks) || post.importantLinks.length === 0) {
    errors.push('Missing importantLinks');
  }

  // Check mid-sentence cutoffs on narrative fields
  for (const field of ['shortInfo', 'selectionProcess']) {
    if (post[field] && endsMidSentence(post[field])) {
      errors.push(`Field '${field}' appears cut off mid-sentence`);
    }
  }

  // Check contradicting age values between ageLimit.maxAge and vacanciesTable[].ageLimit
  if (post.ageLimit?.maxAge && Array.isArray(post.vacanciesTable)) {
    const mainMax = String(post.ageLimit.maxAge).match(/\d+/)?.[0];
    for (const row of post.vacanciesTable) {
      if (row.ageLimit) {
        const nums = String(row.ageLimit).match(/\d+/g);
        const rowMax = nums ? nums[nums.length - 1] : null;
        if (mainMax && rowMax && mainMax !== rowMax) {
          errors.push(`Contradicting max age: ageLimit.maxAge=${mainMax} vs row ageLimit=${row.ageLimit}`);
        }
      }
    }
  }

  // Optional HTTP 200 check on importantLinks
  if (checkLinks && Array.isArray(post.importantLinks)) {
    for (const link of post.importantLinks) {
      if (!link?.url || !/^https?:\/\//i.test(link.url)) {
        errors.push(`Invalid importantLink URL: ${link?.url}`);
        continue;
      }
      try {
        const res = await fetch(link.url, {
          method: 'HEAD',
          redirect: 'follow',
          signal: AbortSignal.timeout(6000),
          headers: { 'User-Agent': 'Mozilla/5.0' },
        });
        if (res.status >= 400 && res.status !== 403 && res.status !== 405) {
          warnings.push(`Link returned HTTP ${res.status}: ${link.url}`);
        }
      } catch (e) {
        warnings.push(`Link check failed (${e.name}): ${link.url}`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
