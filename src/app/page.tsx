'use client';
import { useState } from 'react';
import { generateMeetingSummary } from '@/lib/api';

export default function Home() {
  const [form, setForm] = useState({ meetingTopic: '', attendees: '', rawNotes: '', keyDecisions: '', actionItems: '' });
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const result = await generateMeetingSummary(form);
      setOutput(result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Meeting Notes Summary Generator</h1>
          <p className="text-slate-400 text-lg">Generate structured summaries with decisions and action items</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-5 text-slate-200">Meeting Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Meeting Topic</label>
                <input type="text" required className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="e.g. Q2 Roadmap Planning" value={form.meetingTopic} onChange={(e) => setForm({ ...form, meetingTopic: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Attendees</label>
                <input type="text" required className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="e.g. Sarah, John, Lisa" value={form.attendees} onChange={(e) => setForm({ ...form, attendees: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Raw Meeting Notes/Transcript</label>
                <textarea required rows={5} className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none" placeholder="Paste your meeting notes or transcript here..." value={form.rawNotes} onChange={(e) => setForm({ ...form, rawNotes: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Key Decisions Made</label>
                <input type="text" className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="Optional — will be extracted from notes" value={form.keyDecisions} onChange={(e) => setForm({ ...form, keyDecisions: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Action Items Mentioned</label>
                <input type="text" className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="Optional — will be extracted from notes" value={form.actionItems} onChange={(e) => setForm({ ...form, actionItems: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 mt-2">
                {loading ? 'Generating...' : 'Generate Summary'}
              </button>
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </form>
          </div>
          <div className="bg-slate-900/40 border border-slate-700/40 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-5 text-slate-200">Generated Summary</h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none text-slate-300"><div dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, '<br/>') }} /></div>
            ) : (
              <p className="text-slate-500 italic">Your summary will appear here...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
