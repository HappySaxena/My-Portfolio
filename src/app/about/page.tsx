import Link from "next/link";

export default function About() {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] py-16 sm:py-24 bg-slate-950">
      {/* Background radial glows */}
      <div className="absolute inset-0 bg-radial-grid opacity-30 pointer-events-none" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <span>Portfolio Overview</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient">Happy Saxena</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Computer Science &amp; Engineering undergraduate at{" "}
            <span className="text-cyan-300 font-medium">IIT Dhanbad</span>{" "}
            (Graduation: <span className="text-white font-medium">May 2028</span>). 
            Passionate about deep learning architectures, multi-agent systems, and algorithmic problem solving.
          </p>
        </div>

        {/* SECTION 1: TECHNICAL SKILLS */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Technical Skills</h2>
              <p className="text-xs text-slate-400">Core technologies, frameworks, and programming languages</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* C/C++ Skill Card */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl border-t-2 border-t-cyan-500/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-cyan-400 font-mono">C / C++</span>
                  <span className="px-2.5 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    Systems &amp; DSA
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">C / C++ Programming</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  High-performance computing, data structures &amp; algorithms, memory management, and efficient low-level implementations.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>Usage: Competitive &amp; Core</span>
                <span className="text-cyan-400 font-semibold">Expert</span>
              </div>
            </div>

            {/* Python Skill Card */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl border-t-2 border-t-indigo-500/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-indigo-400 font-mono">Python</span>
                  <span className="px-2.5 py-1 text-xs rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                    AI &amp; Data Science
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Python</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Primary language for Machine Learning experimentation, data manipulation, automation, and backend AI tooling.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>Usage: ML &amp; Scripting</span>
                <span className="text-indigo-400 font-semibold">Advanced</span>
              </div>
            </div>

            {/* PyTorch Skill Card */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl border-t-2 border-t-orange-500/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-orange-400 font-mono">PyTorch</span>
                  <span className="px-2.5 py-1 text-xs rounded-full bg-orange-500/10 text-orange-300 border border-orange-500/30">
                    Deep Learning
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">PyTorch</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Building custom neural networks, autograd computation graphs, model training loops, GPU acceleration, and evaluation metrics.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>Usage: Neural Nets</span>
                <span className="text-orange-400 font-semibold">Advanced</span>
              </div>
            </div>

            {/* Transformers Skill Card */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl border-t-2 border-t-purple-500/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-purple-400 font-mono">Transformers</span>
                  <span className="px-2.5 py-1 text-xs rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                    NLP &amp; LLMs
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Transformers</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Attention mechanism design, fine-tuning Hugging Face Transformers, sequence modelling, BERT/GPT architectures, and embedding search.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>Usage: LLMs &amp; Agents</span>
                <span className="text-purple-400 font-semibold">Advanced</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ACHIEVEMENTS & LEADERSHIP */}
        <section className="mb-12">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Achievements &amp; Leadership</h2>
              <p className="text-xs text-slate-400">Competitive programming ranks &amp; campus mentorship roles</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* LeetCode Card */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-6xl font-black text-amber-500">LC</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold text-lg">
                  🛡️
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">LeetCode</h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                    Knight Title
                  </span>
                </div>
              </div>
              <div className="my-4">
                <span className="text-4xl font-extrabold text-gradient-amber">1887</span>
                <span className="text-xs text-slate-400 ml-2">Rating</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Ranked in the top tier globally with consistent problem solving across algorithms, dynamic programming, dynamic graph theory, and system optimization.
              </p>
            </div>

            {/* Codeforces Card */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-6xl font-black text-cyan-500">CC</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold text-lg">
                  ⚡
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">CodeChef</h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30">
                    3 Star Coder
                  </span>
                </div>
              </div>
              <div className="my-4">
                <span className="text-4xl font-extrabold text-gradient-cyan">1643</span>
                <span className="text-xs text-slate-400 ml-2">Max Rating</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Active participant in timed contest rounds. Focused on speed math, greedy strategies, binary search, and data structures under contest pressure.
              </p>
            </div>

            {/* RoboISM Mentor Card */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden group md:col-span-1 border-l-4 border-l-purple-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-400 font-bold text-lg">
                  🤖
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Mentor at RoboISM</h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30">
                    Robotics &amp; AI Club IIT Dhanbad
                  </span>
                </div>
              </div>
              <div className="my-3">
                <span className="text-sm font-semibold text-slate-200">Leadership &amp; Peer Mentorship</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Guiding junior students in autonomous robotics, ROS (Robot Operating System), computer vision models, hardware-software integration, and AI workshops.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA to Projects */}
        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all"
          >
            <span>View Projects Portfolio</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
