"use client";

import { useState } from "react";

const PLATFORMS = ["Instagram", "Twitter/X", "LinkedIn", "TikTok", "Facebook", "YouTube", "Pinterest", "Threads"];
const CONTENT_TYPES = ["Educational", "Entertainment", "Behind-the-Scenes", "Promotion", "User-Generated", "Seasonal/Holiday", "Poll/Question", "Testimonial"];
const TONES = ["Professional", "Casual", "Humorous", "Inspirational", "Educational", "Bold/Confident", "Friendly", "Storytelling"];
const CADENCE = ["Daily", "3x per week", "Weekly", "Bi-weekly", "Monthly campaign"];

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const t = line.trim();
    if (!t) return <div key={i} className="h-2" />;
    if (t.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{t.replace("## ","")}</h2>;
    if (t.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-purple-300 mt-4 mb-2">{t.replace("### ","")}</h3>;
    if (t.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{t.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(t)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-decimal">{t.replace(/^\d+\.\s/,"")}</li>;
    if (t.startsWith("**") && t.endsWith("**")) return <p key={i} className="text-purple-200 text-sm font-semibold mt-3 mb-1">{t.replace(/\*\*/g,"")}</p>;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{t}</p>;
  });
}

export default function Home() {
  const [brand, setBrand] = useState("");
  const [niche, setNiche] = useState("");
  const [goal, setGoal] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["Instagram", "Twitter/X"]);
  const [contentTypes, setContentTypes] = useState<string[]>(["Educational", "Behind-the-Scenes"]);
  const [tone, setTone] = useState("Professional");
  const [cadence, setCadence] = useState("3x per week");
  const [weeks, setWeeks] = useState("2");
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const togglePlatform = (p: string) => setSelectedPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  const toggleContent = (c: string) => setContentTypes(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);

  const handleGenerate = async () => {
    if (!brand.trim() || !niche.trim()) { setError("Please fill in brand and niche."); return; }
    setError(""); setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a social media strategist and content creator. Generate a comprehensive social media content calendar with captions and post ideas.\n\nBrand: ${brand}\nNiche/Industry: ${niche}\nPrimary Goal: ${goal}\nPlatforms: ${selectedPlatforms.join(", ")}\nContent Types: ${contentTypes.join(", ")}\nTone of Voice: ${tone}\nPosting Cadence: ${cadence}\nDuration: ${weeks} week(s)\n\nProvide:\n1. Monthly Content Themes\n2. Platform-specific post ideas with captions (written for each platform)\n3. Hashtag suggestions\n4. Best posting times recommendation\n5. Engagement tips per post\n\nFormat each post as: **[Platform] Day X - Post Type**\nCaption: "..."\nHashtags: #... #... #...\n\nFormat in clean markdown.`
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output || data.text || "");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-xl">📅</div>
            <h1 className="text-3xl font-bold">AI Social Calendar</h1>
          </div>
          <p className="text-slate-400 text-sm">Generate a full content calendar with platform-specific captions and hashtags.</p>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Brand / Business Name</label>
              <input value={brand} onChange={e => setBrand(e.target.value)} placeholder="Bloom Skincare" className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Industry / Niche</label>
              <input value={niche} onChange={e => setNiche(e.target.value)} placeholder="Organic skincare & wellness" className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Primary Goal</label>
            <input value={goal} onChange={e => setGoal(e.target.value)} placeholder="Build brand awareness and grow follower engagement" className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Platforms</label>
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map(p => (
                <button key={p} onClick={() => togglePlatform(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedPlatforms.includes(p) ? "bg-purple-600 text-white" : "bg-slate-800 text-slate-400 border border-slate-700 hover:border-purple-500"}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Content Types</label>
            <div className="flex flex-wrap gap-2">
              {CONTENT_TYPES.map(c => (
                <button key={c} onClick={() => toggleContent(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${contentTypes.includes(c) ? "bg-purple-600 text-white" : "bg-slate-800 text-slate-400 border border-slate-700 hover:border-purple-500"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Tone of Voice</label>
              <select value={tone} onChange={e => setTone(e.target.value)} className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                {TONES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Cadence</label>
              <select value={cadence} onChange={e => setCadence(e.target.value)} className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                {CADENCE.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Duration</label>
              <select value={weeks} onChange={e => setWeeks(e.target.value)} className="w-full bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                {["1","2","3","4"].map(w => <option key={w} value={w}>{w} week(s)</option>)}
              </select>
            </div>
          </div>

          {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button onClick={handleGenerate} disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin">◌</span> Generating Calendar...</> : "📅 Generate Content Calendar"}
          </button>
        </div>

        {output && (
          <div className="mt-8 bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-purple-300">Your Content Calendar</h2>
              <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs text-slate-400 hover:text-white bg-slate-700 px-3 py-1.5 rounded-lg transition-colors">Copy</button>
            </div>
            <div className="space-y-1">{renderMarkdown(output)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
