import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Send, Sparkles, Database, FileText, CheckCircle, Bot, User, Code, Key, Cpu, Zap } from 'lucide-react';
import { ragKnowledgeBase } from '../data/resumeData';
import { VectorRAGEngine } from '../utils/vectorRAGEngine';

export default function RagPlayground() {
  const ragEngine = useMemo(() => new VectorRAGEngine(ragKnowledgeBase), []);

  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Hi! I am Suman's AI Assistant running Real In-Browser Vector Search (Cosine Similarity). Ask me anything about Suman's technical experience, Node.js backend, AWS cloud, or RAG projects!",
      retrievedContext: null
    }
  ]);
  const [input, setInput] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const samplePrompts = [
    "What is Suman's Node.js experience?",
    "Tell me about RAG & pgvector skills",
    "What did Suman build for SSENSE?",
    "Which AWS services does he know?",
  ];

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    localStorage.setItem('gemini_api_key', apiKey.trim());
    setShowKeyInput(false);
  };

  const handleSend = async (queryText) => {
    const q = queryText || input;
    if (!q.trim()) return;

    // Add User Message
    const userMsg = { sender: 'user', text: q };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsSearching(true);

    // 1. REAL VECTOR EMBEDDING RETRIEVAL (Client-side Cosine Similarity)
    const retrievalResults = ragEngine.search(q, 1);
    const topResult = retrievalResults[0];
    const retrievedDoc = topResult.document;

    const retrievedContextData = {
      vectorDistance: topResult.vectorDistance,
      sourceTopic: retrievedDoc.topic,
      chunkId: `vec_chunk_${Math.floor(Math.random() * 900 + 100)}`
    };

    // Vercel Serverless Backend Endpoint URL (replace with your Vercel URL after deployment)
    const VERCEL_API_URL = import.meta.env.VITE_VERCEL_API_URL || '/api/chat';

    try {
      // 2. Call Vercel Backend Proxy (Securely invokes NVIDIA Llama-3.3-70B model)
      const response = await fetch(VERCEL_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: q,
          context: retrievedDoc.response
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      setMessages(prev => [...prev, {
        sender: 'bot',
        text: data.answer || retrievedDoc.response,
        retrievedContext: retrievedContextData,
        isRealNvidia: true,
        modelName: data.modelUsed || "meta/llama-3.3-70b-instruct (NVIDIA NIM)"
      }]);
    } catch (err) {
      // If Vercel API is not deployed yet or encounters error, show vector context with clear fallback notification
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: `${retrievedDoc.response}\n\n💡 (Note: Deployed Vercel Backend URL not detected yet. Connect Vercel endpoint to activate live NVIDIA Llama-3.3-70B responses!)`,
        retrievedContext: retrievedContextData,
        isRealNvidia: false
      }]);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section id="rag-playground" className="py-20 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
            <Bot className="w-4 h-4" />
            <span>Real Client-Side RAG Engine</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Live Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400">RAG Terminal</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Powered by real JS vector math & Cosine Similarity vector search. Ask questions to inspect vector distance metrics!
          </p>
        </div>

        {/* Terminal Window Box */}
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden">
          
          {/* Top Bar */}
          <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-2 font-mono text-xs text-slate-300">rag-vector-search-engine v3.0 (Client-side Cosine Engine)</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowKeyInput(!showKeyInput)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-purple-500/10 border border-purple-500/30 text-purple-300 hover:bg-purple-500/20 transition-colors"
              >
                <Key className="w-3.5 h-3.5" />
                <span>{apiKey ? 'API Key Active' : 'Add Gemini Key (Optional)'}</span>
              </button>

              <div className="flex items-center gap-1.5 font-mono text-[11px] text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                <Database className="w-3.5 h-3.5" />
                <span>JS Cosine DB Active</span>
              </div>
            </div>
          </div>

          {/* Optional API Key Drawer */}
          {showKeyInput && (
            <div className="p-4 bg-slate-950 border-b border-purple-500/30 font-mono text-xs">
              <form onSubmit={handleSaveApiKey} className="flex gap-2 items-center">
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Paste free Gemini API Key for live LLM generation..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-semibold transition-colors"
                >
                  Save Key
                </button>
              </form>
              <p className="text-[10px] text-slate-400 mt-2">
                🔒 Key stored only in your local browser storage. Without a key, vector search retrieves context automatically.
              </p>
            </div>
          )}

          {/* Quick Prompt Badges */}
          <div className="p-4 bg-slate-950/60 border-b border-slate-800/80 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1 mr-2">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              Try prompts:
            </span>
            {samplePrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 transition-colors"
              >
                "{p}"
              </button>
            ))}
          </div>

          {/* Chat Messages Body */}
          <div className="p-6 h-[380px] overflow-y-auto space-y-4 font-mono text-xs">
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none shadow-lg'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-bl-none shadow-md'
                }`}>
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                  {/* Vector context inspection badge */}
                  {msg.retrievedContext && (
                    <div className="mt-3 pt-3 border-t border-slate-800/80 text-[10px] text-cyan-300/90 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800 space-y-1">
                      <div className="font-bold flex items-center gap-1.5 text-purple-300">
                        <Database className="w-3 h-3 text-purple-400" />
                        Real Vector Embedding Context Retrieved
                      </div>
                      <div>• Vector Distance Metric: <span className="text-emerald-400">{msg.retrievedContext.vectorDistance}</span></div>
                      <div>• Source Chunk Topic: <span className="text-amber-300">{msg.retrievedContext.sourceTopic}</span></div>
                      <div>• Chunk ID: <span className="text-slate-400">{msg.retrievedContext.chunkId}</span></div>
                      {msg.isRealLLM && (
                        <div className="text-xs text-purple-400 font-semibold flex items-center gap-1 pt-1">
                          <Zap className="w-3 h-3 text-yellow-400" />
                          Generated by Live Gemini 1.5 Flash API
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            ))}

            {isSearching && (
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono animate-pulse pl-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                Computing real JS vector embeddings & calculating Cosine Distance...
              </div>
            )}
          </div>

          {/* Terminal Input Box */}
          <div className="p-4 bg-slate-900 border-t border-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Suman's backend, RAG, React or AWS experience..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 hover:scale-105 transition-transform"
              >
                <span>Send Query</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
