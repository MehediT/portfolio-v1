export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden pt-20 pb-24 md:pt-12">
      {/* Ambient blobs */}
      <div className="absolute w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(200,200,200,0.2)_0%,transparent_60%)] top-[10%] left-[5%] blur-[80px] -z-5 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(180,180,180,0.15)_0%,transparent_60%)] bottom-[20%] right-0 blur-[80px] -z-5 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="max-w-2xl px-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-primary" />
              <span className="text-[11px] font-bold text-muted uppercase tracking-[0.15em]">
                Software Engineer & Full-Stack Developer
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-[56px] tracking-tight leading-[1.05] font-bold mb-8 text-primary">
              Building <span className="font-bold">modern web & mobile</span>{" "}
              applications.
            </h1>

            <p className="text-lg md:text-[20px] text-muted leading-relaxed mb-10 max-w-xl">
              Software engineer specializing in full-stack web development with
              Next.js & Supabase and native Android with Kotlin & Jetpack
              Compose. Currently exploring blockchain and AI-powered
              applications.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-primary text-white rounded-full text-[15px] font-medium hover:bg-black/90 transition-all hover:-translate-y-0.5 shadow-md"
              >
                View my work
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
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-surface border border-border text-primary rounded-full text-[15px] font-medium hover:bg-gray-50 transition-all hover:-translate-y-0.5 shadow-sm"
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
          </div>

          {/* 3D Photo box */}
          <div className="relative flex justify-center lg:justify-end mt-16 lg:mt-0">
            <div className="relative" style={{ perspective: "1000px" }}>
              {/* Glows */}
              <div className="absolute -top-16 -right-16 w-56 h-56 bg-border/40 rounded-full blur-3xl" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-border/20 rounded-full blur-3xl" />

              {/* 3D transform wrapper */}
              <div
                className="relative w-64 h-80 sm:w-72 sm:h-96 lg:w-[320px] lg:h-[416px] duration-500 ease-out z-10"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateX(5deg) rotateY(-5deg)",
                }}
              >
                {/* Orbit rings */}
                <div className="pointer-events-none absolute -inset-16 flex items-center justify-center -z-10">
                  <div className="relative w-[120%] h-[120%] rounded-full border border-border/60 opacity-60 flex items-center justify-center orbit-spin">
                    <div className="absolute inset-8 rounded-full border-[1.5px] border-dashed border-border/80" />
                    <div className="absolute top-0 w-2 h-2 rounded-full bg-border" />
                    <div className="absolute bottom-6 left-6 w-1.5 h-1.5 rounded-full bg-border/60" />
                  </div>
                </div>

                {/* Depth layers */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#d4d4d4] to-[#a3a3a3] rounded-2xl"
                  style={{ transform: "translateZ(-40px)" }}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#e5e5e5] to-[#c2c2c2] rounded-2xl"
                  style={{ transform: "translateZ(-20px)" }}
                />

                {/* Photo frame */}
                <div
                  className="absolute inset-0 bg-surface rounded-2xl overflow-hidden border border-border shadow-[0_10px_30px_-5px_rgba(0,0,0,0.1)]"
                  style={{ transform: "translateZ(0px)" }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <span className="font-display text-6xl font-bold text-gray-400/50">
                      MT
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
