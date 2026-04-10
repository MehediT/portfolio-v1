const services = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
    title: "Full-Stack Web Development",
    description:
      "Custom web applications with responsive design, API development, and robust database architecture. From concept to deployment.",
    features: [
      "Next.js & React Apps",
      "Supabase & API Integration",
      "TypeScript & Clean Architecture",
    ],
    featured: false,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Mobile App Development",
    description:
      "Native Android applications with modern UI using Jetpack Compose, offline-first architecture, and seamless API integration.",
    features: [
      "Kotlin & Jetpack Compose",
      "Room, Hilt & Retrofit",
      "Offline-First Architecture",
    ],
    featured: true,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Information Systems Engineering",
    description:
      "System architecture design, infrastructure setup, CI/CD pipelines, cloud deployment, and technical consulting.",
    features: [
      "Docker & Cloud Deploy",
      "CI/CD & Git Workflows",
      "Technical Consulting",
    ],
    featured: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10 w-full">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-primary" />
            <span className="text-[11px] font-bold text-muted uppercase tracking-[0.15em]">
              Services
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-[40px] font-bold text-primary">
            What I can build for you
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={`rounded-[24px] p-8 md:p-10 shadow-soft hover-card-effect flex flex-col relative ${
                service.featured
                  ? "bg-primary border border-primary"
                  : "bg-surface border border-border"
              }`}
            >
              {service.featured && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
                    Core Expertise
                  </span>
                </div>
              )}

              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-6 ${
                  service.featured
                    ? "bg-white/10 border-white/20 text-white"
                    : "bg-background border-border text-primary"
                }`}
              >
                {service.icon}
              </div>

              <h3
                className={`font-display text-[22px] font-bold mb-4 ${
                  service.featured ? "text-white" : "text-primary"
                }`}
              >
                {service.title}
              </h3>

              <p
                className={`text-[15px] leading-relaxed mb-8 flex-grow ${
                  service.featured ? "text-white/70" : "text-muted"
                }`}
              >
                {service.description}
              </p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-center gap-3 text-[14px] ${
                      service.featured ? "text-white/70" : "text-muted"
                    }`}
                  >
                    <svg
                      className={`w-5 h-5 flex-shrink-0 ${
                        service.featured ? "text-white" : "text-primary"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium transition-all ${
                  service.featured
                    ? "bg-white text-primary hover:bg-white/90"
                    : "bg-background border border-border text-primary hover:bg-primary hover:text-white"
                }`}
              >
                Get in touch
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
          ))}
        </div>
      </div>
    </section>
  );
}
