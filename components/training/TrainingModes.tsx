'use client';

import React from 'react';
import {
  UserCheck,
  Code,
  GraduationCap,
  Users2,
  Globe,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

interface TrainingModesProps {
  onEnquireMode: (modeTitle: string) => void;
}

const MODES = [
  {
    tag: 'A',
    icon: UserCheck,
    title: 'One-to-One Corporate Training',
    description:
      'Personalized technology training for professionals and organizations that need focused learning, practical technical guidance, and customized development programs.',
    features: [
      'Customized curriculum tailored to your project goals',
      'Direct 1-on-1 mentor interaction & daily code review',
      'Practical development exercises with real codebases',
      'Flexible scheduling aligned with your availability',
      'Technology-specific deep dives (React, Python, Flutter, Node)',
    ],
    badgeColor: 'bg-blue-100 text-[#0B3D91] border-blue-200',
    borderColor: 'hover:border-blue-300',
  },
  {
    tag: 'B',
    icon: Code,
    title: 'Developer Training',
    description:
      'Upgrade your programming and software development knowledge through structured technical training, practical exercises, and project-based learning.',
    features: [
      'Comprehensive programming fundamentals & clean code design',
      'Modern framework engineering (Next.js, Django, Flutter)',
      'Enterprise development practices, Git branching & CI/CD',
      'REST & GraphQL API integration with secure authentication',
      'Production-oriented assignments and milestone projects',
    ],
    badgeColor: 'bg-red-100 text-[#E31C25] border-red-200',
    borderColor: 'hover:border-red-300',
  },
  {
    tag: 'C',
    icon: GraduationCap,
    title: 'Faculty Training',
    description:
      'Technology training programs for educators who want to improve their technical knowledge, practical teaching capabilities, and understanding of modern development technologies.',
    features: [
      'Updated technology concepts demanded in software industry',
      'Live practical demonstrations of cloud and web architectures',
      'Hands-on lab exercises designed for computer science faculty',
      'Curriculum guidance aligned with modern engineering standards',
      'Teaching methodology support for student project mentoring',
    ],
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    borderColor: 'hover:border-amber-300',
  },
  {
    tag: 'D',
    icon: Users2,
    title: 'Corporate Group Training',
    description:
      'Customized group training for organizations that want to strengthen employee capabilities and improve technical knowledge in selected technologies.',
    features: [
      'Team-focused curriculum mapped to company deliverables',
      'Interactive practical workshops with senior software leads',
      'Customized batch sessions (on-premise or virtual)',
      'Technology-specific exercises matching company tech stack',
      'Structured progress evaluation and milestone assessments',
    ],
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    borderColor: 'hover:border-purple-300',
  },
  {
    tag: 'E',
    icon: Globe,
    title: 'Online Training',
    description:
      'Learn through online training sessions with access to guided instruction, practical exercises, and learning support from your preferred location.',
    features: [
      'Remote learning with zero location constraints',
      'Live interactive video sessions where available',
      'Practical cloud-based coding assignments and PR reviews',
      'Regular mentor interaction via Slack / Discord / Meet',
      'Flexible learning access with recorded session backups',
    ],
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borderColor: 'hover:border-emerald-300',
  },
];

export default function TrainingModes({ onEnquireMode }: TrainingModesProps) {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-[#E31C25] uppercase tracking-wider bg-red-100/70 px-3 py-1 rounded-full border border-red-200">
            TAILORED LEARNING
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Training Programs Designed for Different Learning Needs
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Whether you are an individual developer, working corporate professional, college faculty member, or engineering team, we tailor our delivery format to your goals.
          </p>
        </div>

        {/* 5 Distinct Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MODES.map((mode, idx) => {
            const Icon = mode.icon;
            return (
              <div
                key={idx}
                className={`bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${mode.borderColor}`}
              >
                <div>
                  {/* Top Bar with Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${mode.badgeColor}`}>
                      Program {mode.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {mode.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {mode.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Key Highlights:
                    </span>
                    {mode.features.map((feat, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-700 leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Enquire CTA */}
                <div className="mt-8 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onEnquireMode(mode.title)}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-[#0B3D91] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    <span>Enquire About {mode.title}</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

