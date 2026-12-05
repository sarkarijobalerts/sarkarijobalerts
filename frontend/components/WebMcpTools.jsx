'use client';

import { useEffect } from 'react';

/**
 * Registers WebMCP tools with in-browser AI agents via navigator.modelContext.registerTool()
 */
export default function WebMcpTools() {
  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    const mc = navigator.modelContext;
    if (!mc || typeof mc.registerTool !== 'function') return;

    try {
      mc.registerTool({
        name: 'get_sarkari_exam_hubs',
        description: 'List major Indian government exam hubs (SSC, RRB, UPSC, UPPSC, BPSC, IBPS, CTET, UPTET) with URLs on SarkariJobAlerts.com.',
        inputSchema: {
          type: 'object',
          properties: {
            filter: { type: 'string', description: 'Optional exam name filter, e.g. ssc, rrb, tet' },
          },
        },
        execute: async ({ filter = '' } = {}) => {
          const hubs = [
            { name: 'SSC CGL', url: 'https://sarkarijobalerts.com/exams/ssc-cgl/' },
            { name: 'SSC CHSL', url: 'https://sarkarijobalerts.com/exams/ssc-chsl/' },
            { name: 'SSC GD', url: 'https://sarkarijobalerts.com/exams/ssc-gd/' },
            { name: 'RRB NTPC', url: 'https://sarkarijobalerts.com/exams/rrb-ntpc/' },
            { name: 'RRB Group D', url: 'https://sarkarijobalerts.com/exams/rrb-group-d/' },
            { name: 'UPPSC PCS', url: 'https://sarkarijobalerts.com/exams/uppsc/' },
            { name: 'BPSC', url: 'https://sarkarijobalerts.com/exams/bpsc/' },
            { name: 'CTET', url: 'https://sarkarijobalerts.com/exams/ctet/' },
            { name: 'UPTET', url: 'https://sarkarijobalerts.com/exams/uptet/' },
            { name: 'IBPS', url: 'https://sarkarijobalerts.com/exams/ibps/' },
          ];
          const q = String(filter || '').toLowerCase();
          return {
            content: [
              {
                type: 'text',
                text: JSON.stringify(q ? hubs.filter((h) => h.name.toLowerCase().includes(q)) : hubs),
              },
            ],
          };
        },
      });

      mc.registerTool({
        name: 'calculate_govt_job_age',
        description: 'Calculate exact candidate age in years, months, and days as on a notification cut-off date.',
        inputSchema: {
          type: 'object',
          properties: {
            dob: { type: 'string', description: 'Date of birth in YYYY-MM-DD format' },
            asOnDate: { type: 'string', description: 'Cut-off date in YYYY-MM-DD format' },
          },
          required: ['dob', 'asOnDate'],
        },
        execute: async ({ dob, asOnDate }) => {
          const d1 = new Date(dob);
          const d2 = new Date(asOnDate);
          if (isNaN(d1.getTime()) || isNaN(d2.getTime()) || d2 < d1) {
            return { content: [{ type: 'text', text: 'Invalid dates provided.' }] };
          }
          let years = d2.getFullYear() - d1.getFullYear();
          let months = d2.getMonth() - d1.getMonth();
          let days = d2.getDate() - d1.getDate();
          if (days < 0) {
            months--;
            days += new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
          }
          if (months < 0) {
            years--;
            months += 12;
          }
          return {
            content: [{ type: 'text', text: JSON.stringify({ years, months, days }) }],
          };
        },
      });
    } catch {
      // Ignore duplicate registration errors on client navigation
    }
  }, []);

  return null;
}
