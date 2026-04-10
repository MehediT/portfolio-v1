const projects = [
  {
    category: "Mobile App",
    title: "RateMyDate",
    description:
      "Mobile app for rating dating experiences with AI sentiment analysis. Built with modern Android architecture and offline-first approach.",
    tags: ["Kotlin", "Jetpack Compose", "Room", "Hilt"],
    href: "https://github.com/mehedit/RateMyDate",
  },
  {
    category: "Web Platform",
    title: "LeadGenAI",
    description:
      "AI-based B2B prospecting automation platform. Leveraging artificial intelligence for intelligent lead generation and outreach workflows.",
    tags: ["Next.js", "TypeScript", "Supabase", "Python"],
    href: "#",
  },
  {
    category: "Enterprise",
    title: "TabInStore",
    description:
      "Enterprise Android application for retail tablet management at Weblib. Built with modern Android stack and clean architecture.",
    tags: ["Kotlin", "Jetpack Compose", "MVVM"],
    href: "#",
  },
  {
    category: "Professional",
    title: "Quali-RSE",
    description:
      "Corporate Social Responsibility evaluation platform built at MetaLine. Enabling companies to assess and improve their CSR practices.",
    tags: ["C#", "Blazor", "JavaScript"],
    href: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10 w-full">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-primary" />
            <span className="text-[11px] font-bold text-muted uppercase tracking-[0.15em]">
              Projects
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-[40px] font-bold text-primary">
            Featured work
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel={
                project.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="block p-8 bg-surface rounded-[24px] border border-border hover:shadow-soft transition-all group"
            >
              <p className="text-[10px] font-bold text-muted uppercase tracking-[0.1em] mb-5">
                {project.category}
              </p>
              <h3 className="text-[20px] leading-snug font-bold text-primary mb-3">
                {project.title}
              </h3>
              <p className="text-[15px] text-muted mb-8 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded border border-border text-[11px] font-medium text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-[14px] font-semibold text-primary inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                View project
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* GitHub link */}
        <div className="text-center">
          <a
            href="https://github.com/mehedit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-primary hover:text-muted transition-colors"
          >
            View all on GitHub
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
