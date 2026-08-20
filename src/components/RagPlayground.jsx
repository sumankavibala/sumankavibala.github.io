import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Send, Sparkles, Database, FileText, CheckCircle, Bot, User, Code } from 'lucide-react';
import { ragKnowledgeBase } from '../data/resumeData';

export default function RagPlayground() {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Hi! I am Suman's AI Knowledge Assistant running on simulated RAG + Vector Embeddings. Ask me anything about Suman's technical experience, backend performance, or AI projects!",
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

  const handleSend = (queryText) => {
    const q = queryText || input;
    if (!q.trim()) return;

    // Add User Message
    const userMsg = { sender: 'user', text: q };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsSearching(true);

    // Simulate RAG Vector Search & Embeddings latency
    setTimeout(() => {
      // Simple similarity matching on topics
      let matched = ragKnowledgeBase.find(k => 
        k.topic.toLowerCase().includes(q.toLowerCase()) || 
        k.response.toLowerCase().includes(q.toLowerCase())
      );

      if (!matched) {
        matched = {
          topic: "Full Stack & Cloud Summary",
          response: `Suman is a Technical Cloud Engineer & Full Stack Developer with 2.7+ years of experience in Node.js, React, PostgreSQL, AWS, and RAG/LLM solutions. Contact him at sumankavibala@gmail.com!`
        };
      }

      const botMsg = {
        sender: 'bot',
        text: matched.response,
        retrievedContext: {
          vectorDistance: "0.0412 (Cosine Similarity: 95.88%)",
          sourceTopic: matched.topic,
          chunkId: `vec_chunk_${Math.floor(Math.random() * 900 + 100)}`
        }
      };

      setMessages(prev => [...prev, botMsg]);
      setIsSearching(false);
    }, 700);
  };

  return (
    <section id="rag-playground" className="py-20 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
            <Bot className="w-4 h-4" />
            <span>Interactive AI Feature</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Live Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400">RAG Terminal</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Test how Suman's RAG & Vector Embeddings workflow operates in real-time. Select or type a question to inspect retrieved vector context.
          </p>
        </div>

        {/* Terminal Window Box */}
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden">
          
          {/* Top Bar */}
          <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-2 font-mono text-xs text-slate-300">rag-vector-search-sandbox v2.4</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400">
              <Database className="w-3.5 h-3.5" />
              <span>pgvector DB Online</span>
            </div>
          </div>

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

                  {/* If bot response contains retrieved vector context */}
                  {msg.retrievedContext && (
                    <div className="mt-3 pt-3 border-t border-slate-800/80 text-[10px] text-cyan-300/90 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800 space-y-1">
                      <div className="font-bold flex items-center gap-1.5 text-purple-300">
                        <Database className="w-3 h-3 text-purple-400" />
                        Vector Embedding Context Retrieved
                      </div>
                      <div>• Distance Metric: <span className="text-emerald-400">{msg.retrievedContext.vectorDistance}</span></div>
                      <div>• Target Topic: <span className="text-amber-300">{msg.retrievedContext.sourceTopic}</span></div>
                      <div>• Chunk ID: <span className="text-slate-400">{msg.retrievedContext.chunkId}</span></div>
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
                Computing vector embeddings & performing pgvector cosine search...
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
