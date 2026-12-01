'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Image as ImageIcon, ArrowLeft, Download } from 'lucide-react';

const PRESETS = [
  { id: 'ssc-photo', label: 'SSC / RRB Photo (200x230 px, JPEG)', width: 200, height: 230, quality: 0.85 },
  { id: 'ssc-sign', label: 'SSC / RRB Signature (140x60 px, JPEG)', width: 140, height: 60, quality: 0.85 },
  { id: 'upsc-photo', label: 'UPSC Photo (350x350 px, JPEG)', width: 350, height: 350, quality: 0.85 },
  { id: 'ibps-photo', label: 'IBPS / SBI Photo (200x230 px, JPEG)', width: 200, height: 230, quality: 0.8 },
  { id: 'ibps-sign', label: 'IBPS / SBI Signature (140x60 px, JPEG)', width: 140, height: 60, quality: 0.8 },
];

export default function PhotoSignatureResizerPage() {
  const [presetId, setPresetId] = useState('ssc-photo');
  const [outputUrl, setOutputUrl] = useState('');
  const [outputSizeKb, setOutputSizeKb] = useState(0);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = preset.width;
      canvas.height = preset.height;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, preset.width, preset.height);
      ctx.drawImage(img, 0, 0, preset.width, preset.height);
      const dataUrl = canvas.toDataURL('image/jpeg', preset.quality);
      setOutputUrl(dataUrl);
      const bytes = Math.round((dataUrl.length * 3) / 4);
      setOutputSizeKb(Math.round(bytes / 1024));
    };
    img.src = URL.createObjectURL(file);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/" className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-400"><ImageIcon className="w-7 h-7" /></div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Photo &amp; Signature Resizer for Govt Exams</h1>
            <p className="text-xs text-slate-400">Resize passport photos and signatures locally in your browser—no file is uploaded to any server.</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block space-y-1.5 text-xs text-slate-300">
            <span className="font-bold">Select Exam Preset</span>
            <select
              value={presetId}
              onChange={(e) => setPresetId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white"
            >
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5 text-xs text-slate-300">
            <span className="font-bold">Upload Image (JPG/PNG)</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-300"
            />
          </label>
        </div>

        {outputUrl && (
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <img src={outputUrl} alt="Resized preview" className="border border-slate-600 rounded-lg max-h-28" />
              <div className="text-xs text-slate-300">
                <p className="font-bold text-emerald-400">Ready for Upload</p>
                <p>Estimated size: ~{outputSizeKb} KB (JPEG)</p>
              </div>
            </div>
            <a
              href={outputUrl}
              download={`${presetId}.jpg`}
              className="inline-flex items-center space-x-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl"
            >
              <Download className="w-4 h-4" />
              <span>Download JPEG</span>
            </a>
          </div>
        )}
      </div>

      <section className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3 text-sm text-slate-300 leading-relaxed">
        <h2 className="text-lg font-bold text-indigo-400">Photo &amp; Signature Upload Guidelines</h2>
        <p>
          Most government application portals reject images that exceed 20–50 KB for photographs or 10–20 KB for signatures, or that do not match required pixel dimensions. Always use a plain white background for photos and black/blue ink on white paper for signatures, and verify the exact dimensions in your exam&apos;s official notification.
        </p>
      </section>
    </div>
  );
}
