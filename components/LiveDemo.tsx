import React, { useState } from 'react';
import { Play, Database, Search, FileText, Lightbulb, TrendingUp, Loader2 } from 'lucide-react';
import { runRadarAnalysis } from '../services/geminiService';
import { RadarAnalysisResult } from '../types';

const LiveDemo: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RadarAnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setResult(null);
    try {
      const analysis = await runRadarAnalysis(topic);
      setResult(analysis);
    } catch (error) {
      console.error("Analysis failed", error);
      // Fallback manual error handling UI could go here
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
      <div className="bg-slate-800/80 p-6 border-b border-slate-700">
        <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
          Live R.A.D.A.R. Engine
        </h3>
        <p className="text-slate-400">
          Experience the metamethodology in real-time. Enter a compliance topic, threat vector, or operational challenge.
        </p>
        
        <form onSubmit={handleAnalyze} className="mt-6 flex gap-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., 'FedRAMP Cloud Authorization' or 'Zero Trust Architecture'"
            className="flex-1 bg-slate-950 border border-slate-600 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-slate-600"
          />
          <button
            type="submit"
            disabled={loading || !topic}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-blue-900/20"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Play size={20} fill="currentColor" />}
            Run Engine
          </button>
        </form>
      </div>

      <div className="p-6 min-h-[400px] relative">
        {!result && !loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 opacity-40 pointer-events-none">
            <Database size={64} className="mb-4" />
            <p className="text-xl font-medium">Awaiting Input Stream</p>
          </div>
        )}

        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4 bg-slate-900/50 backdrop-blur-sm z-10">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
            </div>
            <p className="text-blue-400 font-mono text-sm animate-pulse">Processing Neural Pathways...</p>
          </div>
        )}

        {result && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 h-full">
            {/* Stage 1: Retrieve */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors group">
              <div className="flex items-center gap-2 mb-3 text-blue-400">
                <Search size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Retrieve</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{result.retrieve}</p>
            </div>

            {/* Stage 2: Analyze */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-colors group">
              <div className="flex items-center gap-2 mb-3 text-purple-400">
                <TrendingUp size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Analyze</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{result.analyze}</p>
            </div>

            {/* Stage 3: Document */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors group">
              <div className="flex items-center gap-2 mb-3 text-emerald-400">
                <FileText size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Document</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{result.document}</p>
            </div>

            {/* Stage 4: Advise */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-yellow-500/50 transition-colors group">
              <div className="flex items-center gap-2 mb-3 text-yellow-400">
                <Lightbulb size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Advise</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{result.advise}</p>
            </div>

            {/* Stage 5: Report */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-red-500/50 transition-colors group">
              <div className="flex items-center gap-2 mb-3 text-red-400">
                <FileText size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Report</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{result.report}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveDemo;
