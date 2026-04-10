const glanceStats = [
  { value: "3+", label: "Years in software engineering" },
  { value: "2", label: "Core platforms (Web & Mobile)" },
  { value: "5+", label: "Projects delivered" },
];

const stackGroups = [
  {
    title: "Web Development",
    tags: ["Next.js", "React", "Angular", "TypeScript", "Tailwind CSS", "Supabase"],
  },
  {
    title: "Mobile Development",
    tags: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Retrofit"],
  },
  {
    title: "Languages",
    tags: ["JavaScript", "Python", "Java", "C#", "SQL"],
  },
  {
    title: "Tools & Infra",
    tags: ["Docker", "Vercel", "Git/GitHub", "Figma", "Android Studio"],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="py-24 relative z-10">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-primary" />
            <span className="text-[11px] font-bold text-muted uppercase tracking-[0.15em]">
              Expertise
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-[40px] font-bold text-primary">
            At a glance & core stack
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* At a glance */}
          <div className="lg:col-span-4 bg-surface rounded-[32px] p-8 md:p-10 border border-border shadow-soft flex flex-col">
            <h3 className="text-[11px] font-bold text-primary uppercase tracking-[0.1em] mb-8">
              At a glance
            </h3>
            <div className="space-y-4 flex-grow flex flex-col justify-center">
              {glanceStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-background rounded-3xl p-6 md:p-8 border border-border text-center hover-card-effect"
                >
                  <p className="font-display text-5xl font-bold tracking-tight text-primary mb-3">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-muted font-bold uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core stack */}
          <div className="lg:col-span-8 bg-surface rounded-[32px] p-8 md:p-10 border border-border shadow-soft flex flex-col">
            <h3 className="text-[11px] font-bold text-primary uppercase tracking-[0.1em] mb-8">
              Core stack
            </h3>
            <div className="grid sm:grid-cols-2 gap-5 flex-grow">
              {stackGroups.map((group) => (
                <div
                  key={group.title}
                  className="p-8 rounded-3xl border border-border bg-background hover-card-effect flex flex-col items-start hover:bg-surface"
                >
                  <h4 className="text-[11px] font-bold text-muted uppercase tracking-wider mb-6">
                    {group.title}
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {group.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-[13px] text-muted hover:border-black hover:text-black transition-colors cursor-default shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
