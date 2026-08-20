import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Server, Database, Cloud, ArrowRight, CheckCircle, RefreshCw, Cpu } from 'lucide-react';

export default function ArchitectureVisualizer() {
  const [activeTab, setActiveTab] = useState('wms'); // 'wms' | 'rag'

  return (
    <section id="architecture" className="py-20 px-4 relative z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
            <Activity className="w-4 h-4" />
            <span>Interactive Architecture Flows</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            How I Architect <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">High-Performance Systems</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Click between the two live architecture diagrams to visualize how data flows through microservices, queues, caches, and AI vector search pipelines.
          </p>
        </div>

        {/* System Switcher Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 gap-2">
            <button
              onClick={() => setActiveTab('wms')}
              className={`px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'wms'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Server className="w-4 h-4" />
              SSENSE WMS High-Scale Pipeline
            </button>
            <button
              onClick={() => setActiveTab('rag')}
              className={`px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'rag'
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-4 h-4" />
              HealPros RAG & pgvector Pipeline
            </button>
          </div>
        </div>

        {/* Interactive System Flow canvas panel */}
        <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-slate-800 relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {activeTab === 'wms' ? (
              <motion.div
                key="wms"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                      <span>Warehouse Management Batch & Cache Flow</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        100K+ SKUs
                      </span>
                    </h3>
                    <p className="text-slate-400 text-xs mt-1">
                      Node.js API + Redis Caching layer + Asynchronous AWS SQS Queue to prevent inventory write-lock contention.
                    </p>
                  </div>
                  <div className="mt-3 sm:mt-0 font-mono text-xs text-cyan-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                    Latency Reduction: 30% Peak
                  </div>
                </div>

                {/* Animated Pipeline Nodes */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                  
                  {/* Node 1: Client */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-700/80 shadow-lg relative flex flex-col justify-between">
                    <div className="text-xs font-mono text-cyan-400 mb-2">Step 01 - Client</div>
                    <div className="text-base font-bold text-slate-100 mb-1">React SPA Frontend</div>
                    <div className="text-xs text-slate-400">5K+ Concurrent Users issuing high-frequency batch inventory updates.</div>
                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>State: React/Zustand</span>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </div>

                  {/* Node 2: API Gateway & Redis Cache */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-cyan-500/50 shadow-lg relative flex flex-col justify-between bg-gradient-to-b from-cyan-950/20 to-slate-900">
                    <div className="text-xs font-mono text-cyan-400 mb-2">Step 02 - Backend Server</div>
                    <div className="text-base font-bold text-slate-100 mb-1">Node.js Express + Redis</div>
                    <div className="text-xs text-slate-400">Cache hit returns instant response; cache miss fetches from database with optimized indexing.</div>
                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-cyan-300">
                      <span>Redis TTL Caching</span>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                    </div>
                  </div>

                  {/* Node 3: SQS Queue */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-purple-500/50 shadow-lg relative flex flex-col justify-between bg-gradient-to-b from-purple-950/20 to-slate-900">
                    <div className="text-xs font-mono text-purple-400 mb-2">Step 03 - Queue Broker</div>
                    <div className="text-base font-bold text-slate-100 mb-1">AWS SQS Event Bus</div>
                    <div className="text-xs text-slate-400">De-couples non-blocking batch update events preventing API timeouts.</div>
                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-purple-300">
                      <span>Async Event Worker</span>
                      <Cloud className="w-3.5 h-3.5 text-purple-400" />
                    </div>
                  </div>

                  {/* Node 4: DB Layer */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-700/80 shadow-lg relative flex flex-col justify-between">
                    <div className="text-xs font-mono text-emerald-400 mb-2">Step 04 - Persistence</div>
                    <div className="text-base font-bold text-slate-100 mb-1">PostgreSQL DB</div>
                    <div className="text-xs text-slate-400">Indexed queries & batch transactions ensuring strict ACID inventory consistency.</div>
                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>B-Tree Indexing</span>
                      <Database className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </div>

                </div>
              </motion.div>
            ) : (
              <motion.div
                key="rag"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-purple-400 flex items-center gap-2">
                      <span>HealPros Retrieval-Augmented Generation (RAG) Architecture</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 border border-purple-500/30">
                        OpenAI + pgvector
                      </span>
                    </h3>
                    <p className="text-slate-400 text-xs mt-1">
                      Document vectorization pipeline converting workflow PDFs into dense vector embeddings for semantic context search.
                    </p>
                  </div>
                  <div className="mt-3 sm:mt-0 font-mono text-xs text-purple-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                    Conflict Prevention: 35%
                  </div>
                </div>

                {/* Animated Pipeline Nodes for RAG */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                  
                  {/* Node 1 */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-700/80 shadow-lg flex flex-col justify-between">
                    <div className="text-xs font-mono text-purple-400 mb-2">1. Query Input</div>
                    <div className="text-base font-bold text-slate-100 mb-1">User Healthcare Query</div>
                    <div className="text-xs text-slate-400">Patient asks appointment or diagnostic questions in plain text.</div>
                    <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400">
                      Prompt Sanitization
                    </div>
                  </div>

                  {/* Node 2 */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-purple-500/50 shadow-lg flex flex-col justify-between bg-gradient-to-b from-purple-950/20 to-slate-900">
                    <div className="text-xs font-mono text-purple-400 mb-2">2. Embeddings Model</div>
                    <div className="text-base font-bold text-slate-100 mb-1">OpenAI Embeddings</div>
                    <div className="text-xs text-slate-400">Converts input text into a high-dimensional vector array.</div>
                    <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-purple-300">
                      text-embedding-3
                    </div>
                  </div>

                  {/* Node 3 */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-cyan-500/50 shadow-lg flex flex-col justify-between bg-gradient-to-b from-cyan-950/20 to-slate-900">
                    <div className="text-xs font-mono text-cyan-400 mb-2">3. Vector Search</div>
                    <div className="text-base font-bold text-slate-100 mb-1">PostgreSQL pgvector</div>
                    <div className="text-xs text-slate-400">Cosine similarity search retrieves relevant knowledge chunks.</div>
                    <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-cyan-300">
                      IVFFlat Vector Index
                    </div>
                  </div>

                  {/* Node 4 */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-emerald-500/50 shadow-lg flex flex-col justify-between bg-gradient-to-b from-emerald-950/20 to-slate-900">
                    <div className="text-xs font-mono text-emerald-400 mb-2">4. Contextual LLM</div>
                    <div className="text-base font-bold text-slate-100 mb-1">Context Synthesis</div>
                    <div className="text-xs text-slate-400">Generates accurate, zero-hallucination answers backed by documentation.</div>
                    <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-emerald-300">
                      OpenAI GPT-4 Completion
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
