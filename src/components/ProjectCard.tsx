import React from "react";

export interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  githubLink?: string;
}

export default function ProjectCard({
  title,
  description,
  techStack,
  githubLink = "https://github.com/HappySaxena",
}: ProjectCardProps) {
  return (
    <div className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-3xl flex flex-col justify-between h-full relative overflow-hidden group border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 shadow-xl shadow-slate-950/50">
      {/* Background glowing gradient shift */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/25 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Header / Title */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
            {title}
          </h3>
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-110 group-hover:border-cyan-500/50 transition-all">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-normal">
          {description}
        </p>
      </div>

      <div>
        {/* Tech Stack Tags - High Contrast AAA (bright cyan text on deep slate badge with cyan border accent) */}
        <div className="mb-6">
          <span className="text-xs uppercase font-bold text-slate-400 tracking-wider block mb-2.5">
            Tech Stack
          </span>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-mono font-bold rounded-lg bg-slate-900 text-cyan-300 border border-cyan-500/60 shadow-md shadow-cyan-950/50 tracking-wide hover:border-cyan-400 hover:text-cyan-200 hover:bg-slate-850 transition-all"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* GitHub Link Button */}
        <div className="pt-4 border-t border-slate-800/90 flex items-center justify-between">
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 px-4 py-2.5 rounded-xl border border-slate-700/80 hover:border-cyan-500/50 transition-all group/btn shadow-md"
          >
            <svg
              className="w-4 h-4 text-slate-400 group-hover/btn:text-cyan-400 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span>View on GitHub</span>
            <svg
              className="w-3.5 h-3.5 text-slate-500 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-cyan-400 transition-all"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>

          <span className="text-xs text-cyan-400 font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Featured
          </span>
        </div>
      </div>
    </div>
  );
}
