"use client";

import { useEffect, useRef, useState } from "react";

interface WorkProject {
  title: string;
  subtitle: string;
  bullets: string[];
}

interface WorkEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  projectCount: string;
  description?: string;
  projects?: WorkProject[];
  techStack?: string[];
  isCurrent?: boolean;
}

const workEntries: WorkEntry[] = [
  {
    role: "Android Developer",
    company: "Weblib",
    period: "Sep 2024 — Present",
    location: "Paris",
    projectCount: "1 project",
    isCurrent: true,
    description:
      "Maintaining and developing the TabInStore enterprise Android application for retail tablet management.",
    projects: [
      {
        title: "TabInStore",
        subtitle: "Enterprise Android App",
        bullets: [
          "Built and maintained enterprise Android application for retail tablet management",
          "Developed modern UI with Jetpack Compose and robust data layer with Room",
          "Implemented dependency injection with Hilt and API communication with Retrofit",
        ],
      },
    ],
    techStack: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Retrofit"],
  },
  {
    role: "Engineering Degree",
    company: "EFREI Paris",
    period: "2024 — Present",
    location: "Software & Information Systems",
    projectCount: "",
  },
  {
    role: "Full Stack Developer",
    company: "MetaLine",
    period: "Sep 2022 — Sep 2024",
    location: "Paris",
    projectCount: "1 project",
    description:
      "Developed full-stack web applications using C#, Blazor, and JavaScript. Built the Quali-RSE platform for Corporate Social Responsibility evaluation.",
    projects: [
      {
        title: "Quali-RSE",
        subtitle: "CSR Evaluation Platform",
        bullets: [
          "Built a Corporate Social Responsibility evaluation platform for enterprises",
          "Developed full-stack features with C# and Blazor framework",
          "Implemented dynamic forms and data visualization for CSR metrics",
        ],
      },
    ],
    techStack: ["C#", "Blazor", "JavaScript", "SQL Server"],
  },
  {
    role: "Bachelor's Degree",
    company: "IUT Montreuil",
    period: "2021 — 2024",
    location: "Computer Science",
    projectCount: "",
  },
];

export default function WorkHistory() {
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, index) => {
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setExpandedIndices((prev) => {
            const next = new Set(prev);
            if (entry.isIntersecting) {
              // Card entered the center zone → open
              next.add(index);
            } else {
              // Card left the zone — only close if it exited downward
              // (card is still below viewport, i.e. not yet visited)
              const exitedFromTop =
                entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
              if (!exitedFromTop) {
                next.delete(index);
              }
            }
            return next;
          });
        },
        {
          rootMargin: "-30% 0px -30% 0px",
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section id="work" className="py-24 max-w-[1024px] mx-auto px-6 relative z-10">
      <div className="mb-12">
        <h2 className="font-display text-4xl sm:text-[40px] font-bold text-primary">
          Work history
        </h2>
      </div>

      <div className="space-y-5">
        {workEntries.map((entry, index) => {
          const isExpanded = expandedIndices.has(index);
          const hasDetails = !!(entry.projects && entry.projects.length > 0);

          return (
            <div
              key={index}
              ref={(el) => { itemRefs.current[index] = el; }}
              className="bg-surface border border-border rounded-[28px] overflow-hidden shadow-soft w-full"
            >
              <div className="p-6 md:p-8 flex items-start gap-5 min-h-[88px]">
                <div className="flex-shrink-0 mt-2">
                  <div
                    className={`w-3.5 h-3.5 rounded-full relative ${
                      entry.isCurrent ? "bg-primary" : "bg-gray-300"
                    }`}
                  >
                    {entry.isCurrent && (
                      <div className="absolute -inset-1 border border-border rounded-full ring-[3px] ring-white" />
                    )}
                  </div>
                </div>
                <div className="flex-grow flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[20px] md:text-[22px] font-bold text-primary">
                      {entry.role}{" "}
                      <span className="text-muted font-normal">
                        @ {entry.company}
                      </span>
                    </h3>
                    <div className="text-[14px] text-muted font-medium mt-1.5 flex flex-wrap items-center gap-2">
                      <span>{entry.period}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <span>{entry.location}</span>
                      {entry.projectCount && (
                        <>
                          <span className="w-1 h-1 bg-border rounded-full" />
                          <span>{entry.projectCount}</span>
                        </>
                      )}
                    </div>
                  </div>
                  {hasDetails && (
                    <div className="w-10 h-10 flex items-center justify-center text-muted flex-shrink-0">
                      <svg
                        className={`w-4 h-4 transition-transform duration-500 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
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
                    </div>
                  )}
                </div>
              </div>

              {hasDetails && (
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isExpanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 md:px-8 pb-8 pl-[60px] md:pl-[68px]">
                    {entry.description && (
                      <p className="text-[15.5px] text-muted leading-relaxed mb-8 max-w-3xl">
                        {entry.description}
                      </p>
                    )}

                    {entry.projects && (
                      <div className="grid sm:grid-cols-1 gap-5 mb-8">
                        {entry.projects.map((project) => (
                          <div
                            key={project.title}
                            className="p-6 rounded-2xl bg-background border border-border hover:bg-white hover:shadow-sm transition-all"
                          >
                            <h4 className="font-bold text-primary text-[15px] mb-1">
                              {project.title}
                            </h4>
                            <p className="text-[10px] font-bold text-muted uppercase tracking-[0.1em] mb-4">
                              {project.subtitle}
                            </p>
                            <ul className="text-[14px] text-muted space-y-2 list-disc list-outside ml-4 marker:text-gray-400">
                              {project.bullets.map((bullet, i) => (
                                <li key={i}>{bullet}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {entry.techStack && (
                      <div>
                        <p className="text-[10px] font-bold text-muted uppercase tracking-[0.1em] mb-3">
                          Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {entry.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1.5 rounded border border-border bg-surface shadow-sm text-[11px] font-medium text-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
