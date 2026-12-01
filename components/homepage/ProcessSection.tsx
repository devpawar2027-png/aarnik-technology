import React from 'react';
import {
  Search,
  FileSpreadsheet,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
  LifeBuoy
} from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Requirement Analysis",
      description: "In-depth discovery sessions to define core objectives, target audiences, system requirements, and project scope.",
      icon: Search,
      color: "bg-blue-50 text-[#0B3D91]",
    },
    {
      number: "02",
      title: "Planning & Strategy",
      description: "Architecture blueprinting, technology stack selection, milestone roadmaps, and agile sprint planning.",
      icon: FileSpreadsheet,
      color: "bg-red-50 text-[#EF4444]",
    },
    {
      number: "03",
      title: "UI/UX Design",
      description: "Interactive wireframes and high-fidelity Figma prototypes adhering to modern design systems and usability standards.",
      icon: Palette,
      color: "bg-blue-50 text-[#0B3D91]",
    },
    {
      number: "04",
      title: "Development",
      description: "Clean, modular coding utilizing Next.js, MySQL, Flutter, and microservices following strict code hygiene standards.",
      icon: Code2,
      color: "bg-red-50 text-[#EF4444]",
    },
    {
      number: "05",
      title: "Testing & QA",
      description: "Rigorous automated and manual testing covering security audits, performance profiling, and cross-browser checks.",
      icon: CheckCircle2,
      color: "bg-blue-50 text-[#0B3D91]",
    },
    {
      number: "06",
      title: "Deployment",
      description: "Zero-downtime CI/CD production deployment with cloud domain configuration, SSL setup, and CDN caching.",
      icon: Rocket,
      color: "bg-red-50 text-[#EF4444]",
    },
    {
      number: "07",
      title: "Maintenance & Support",
      description: "Proactive 24/7 uptime monitoring, scheduled security patches, performance tuning, and feature enhancements.",
      icon: LifeBuoy,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <section className="py-20 bg-slate-50/70" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <span>Execution Framework</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Proven <span className="text-[#0B3D91]">Development Process</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A battle-tested 7-stage workflow designed to ensure complete transparency, predictable delivery timelines, and flawless software quality.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`relative bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
                  idx === 6 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-slate-200 group-hover:text-blue-100 transition-colors">
                      {step.number}
                    </span>
                    <div className={`w-11 h-11 rounded-xl ${step.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center text-xs font-medium text-slate-400">
                  <span>Phase {step.number} of 07</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

