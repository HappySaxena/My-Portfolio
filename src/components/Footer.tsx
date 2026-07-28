import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-slate-950/90 text-slate-400 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-grid opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-bold text-white text-lg tracking-tight">
                Happy Saxena
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-cyan-400 border border-slate-700">
                IIT Dhanbad CSE
              </span>
            </Link>
            <p className="mt-2 text-sm text-slate-400 max-w-md">
              Building Next-Generation Machine Learning Models & Autonomous Intelligent Agents.
            </p>
          </div>

          <div className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="hover:text-cyan-400 transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-cyan-400 transition-colors">
              About
            </Link>
            <Link href="/projects" className="hover:text-cyan-400 transition-colors">
              Projects
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Happy Saxena. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted for <span className="text-slate-300 font-semibold">IIT Dhanbad CSE</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
