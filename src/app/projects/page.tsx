import Link from "next/link";
import ProjectCard, { ProjectCardProps } from "../../components/ProjectCard";

const projectsData: (ProjectCardProps & { id: string })[] = [
  {
    id: "3d-point-cloud",
    title: "3D Point Cloud Segmentation Model",
    description:
      "Developed a deep-learning framework and boosted segmentation accuracy to 92.16% using Point Transformer on the ShapeNetPart dataset.",
    techStack: ["Python", "PyTorch", "NumPy", "Plotly"],
    githubLink: "https://github.com/HappySaxena/Research-a-thon1.0",
  },
  {
    id: "autonomous-ai-news",
    title: "Autonomous AI Agent for News",
    description:
      "Built an end-to-end pipeline utilizing BERT-based filtering and Gemini for summarization, enhanced with SEO metadata and AI images.",
    techStack: ["Python", "BeautifulSoup", "SERP API"],
    githubLink: "https://github.com/HappySaxena/NewsSummer_team_guruji",
  },
];

export default function Projects() {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] py-16 sm:py-24 bg-slate-950">
      {/* Ambient Background Radial Glows */}
      <div className="absolute inset-0 bg-radial-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <span>Engineering Showcase</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Machine learning models, autonomous AI agent pipelines, and deep learning research at{" "}
            <span className="text-cyan-300 font-semibold">IIT Dhanbad</span>.
          </p>
        </div>

        {/* Responsive Tailwind CSS Grid: 1 column on mobile, 2 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              githubLink={project.githubLink}
            />
          ))}
        </div>

        {/* Back to Home CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-panel text-slate-300 hover:text-white font-medium text-sm border border-slate-700 transition-all hover:bg-slate-800/80"
          >
            <svg
              className="w-4 h-4 rotate-180 text-cyan-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
