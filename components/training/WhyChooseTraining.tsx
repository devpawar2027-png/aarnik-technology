'use client';

import React from 'react';
import {
  Users,
  Layers,
  HeartHandshake,
  Clock,
  Award,
  Briefcase,
  UserCheck,
  Compass,
  Code2,
} from 'lucide-react';

const ADVANTAGES = [
  {
    icon: Users,
    title: 'Experienced Trainers',
    description: 'Learn from professionals with relevant technical and development experience across enterprise digital projects.',
    color: 'text-blue-600 bg-blue-50 border-blue-200',
  },
  {
    icon: Layers,
    title: 'Industry-Oriented Curriculum',
    description: 'Study topics, design patterns, and engineering tools closely aligned with current modern software development practices.',
    color: 'text-red-600 bg-red-50 border-red-200',
  },
  {
    icon: HeartHandshake,
    title: 'Personal Mentorship',
    description: 'Receive dedicated one-on-one guidance, continuous feedback, and code review support throughout your learning journey.',
    color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
  },
  {
    icon: Clock,
    title: 'Flexible Learning Timings',
    description: 'Access suitable training schedules based on available batches, with weekday morning, evening, and weekend slots.',
    color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  },
  {
    icon: Award,
    title: 'Course Certification',
    description: 'Receive a course completion certificate accredited by Aarnik Technology according to applicable project milestones.',
    color: 'text-amber-600 bg-amber-50 border-amber-200',
  },
  {
    icon: Briefcase,
    title: 'Internship Opportunities',
    description: 'Discover relevant corporate internship opportunities at Aarnik Technology where available and eligible.',
    color: 'text-sky-600 bg-sky-50 border-sky-200',
  },
  {
    icon: UserCheck,
    title: 'Small Batch Learning',
    description: 'Benefit from a focused learning environment of 6-10 students, maximizing personal attention and improved mentor interaction.',
    color: 'text-purple-600 bg-purple-50 border-purple-200',
  },
  {
    icon: Compass,
    title: 'Career Guidance',
    description: 'Receive expert guidance on technical portfolio preparation, GitHub presence, resume crafting, and interview readiness.',
    color: 'text-rose-600 bg-rose-50 border-rose-200',
  },
  {
    icon: Code2,
    title: 'Live Project Experience',
    description: 'Apply your theoretical knowledge through practical assignments, staging deployments, and real-world project development.',
    color: 'text-teal-600 bg-teal-50 border-teal-200',
  },
];

export default function WhyChooseTraining() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-[#E31C25] uppercase tracking-wider bg-red-100/70 px-3 py-1 rounded-full border border-red-200">
            KEY ADVANTAGES
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Why Learn with Aarnik Technology?
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Build practical technology skills with structured learning, mentor guidance, and project-based experience designed around real industry requirements.
          </p>
        </div>

        {/* 9 Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {ADVANTAGES.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 transition-transform group-hover:scale-105 ${adv.color}`}>
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5 group-hover:text-[#0B3D91] transition-colors">
                    {adv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {adv.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-400 group-hover:text-[#0B3D91] transition-colors">
                  <span>Advantage 0{idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

