'use client';

import { useState } from 'react';
import { Send, MessageCircle } from 'lucide-react';

export default function StickyAlertBar() {
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSaved(true);
    setEmail('');
  };

  return (
    <>
      {/* Inline Get Alerts Card */}
      <div className="my-6 p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">Get Instant Exam &amp; Result Alerts</h3>
            <p className="text-xs text-slate-400">Join our official Telegram &amp; WhatsApp channels or subscribe for updates.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://t.me/sarkarijobalerts_live"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 px-3.5 py-2 rounded-xl text-xs font-bold"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Telegram</span>
            </a>
            <a
              href="https://whatsapp.com/channel/0029VaSarkariJobAlerts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 px-3.5 py-2 rounded-xl text-xs font-bold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email for daily govt job digest..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
          <button
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl transition-colors"
          >
            {saved ? 'Subscribed!' : 'Get Alerts'}
          </button>
        </form>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-slate-950/95 backdrop-blur border-t border-slate-800 px-3 py-2 flex items-center justify-around gap-2">
        <a
          href="https://t.me/sarkarijobalerts_live"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center space-x-1.5 bg-sky-500 text-slate-950 font-extrabold text-xs py-2.5 rounded-xl"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Join Telegram</span>
        </a>
        <a
          href="https://whatsapp.com/channel/0029VaSarkariJobAlerts"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center space-x-1.5 bg-emerald-500 text-slate-950 font-extrabold text-xs py-2.5 rounded-xl"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Join WhatsApp</span>
        </a>
      </div>
    </>
  );
}
