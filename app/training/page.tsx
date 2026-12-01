import React from 'react';
import type { Metadata } from 'next';
import TrainingPageClient from '@/components/training/TrainingPageClient';
import {
  getTrainingCourses,
  getTrainingGallery,
  getTrainingStatistics,
} from '@/lib/training-service';

export const metadata: Metadata = {
  title: 'Professional IT Training in Ahmedabad - Aarnik Technology',
  description:
    'Build your IT career with industry-oriented professional software training in Ahmedabad. Master Full Stack Web, React, Python, Django, Flutter, and Node.js with live projects and mentorship.',
  keywords: [
    'IT Training in Ahmedabad',
    'Full Stack Development Training',
    'Flutter App Training',
    'Python Django Training Ahmedabad',
    'React JS Course Ahmedabad',
    'Software Engineering Course',
    'Aarnik Technology Training',
  ],
};

export const revalidate = 0; // Dynamic server-side rendering

export default async function TrainingPage() {
  const [courses, galleryItems, stats] = await Promise.all([
    getTrainingCourses(),
    getTrainingGallery(),
    getTrainingStatistics(),
  ]);

  return (
    <TrainingPageClient
      courses={courses}
      galleryItems={galleryItems}
      stats={stats}
    />
  );
}
