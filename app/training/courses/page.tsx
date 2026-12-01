import React from 'react';
import type { Metadata } from 'next';
import CourseListingClient from '@/components/training/CourseListingClient';
import { getTrainingCourses } from '@/lib/training-service';

export const metadata: Metadata = {
  title: 'All Professional IT Courses - Aarnik Technology',
  description:
    'Browse our comprehensive catalog of industry-ready IT courses in Ahmedabad: Full Stack Web, Python, Django, Flutter, React, Node.js, and UI/UX Design.',
};

export const revalidate = 0;

export default async function CoursesListingPage() {
  const courses = await getTrainingCourses();
  return <CourseListingClient initialCourses={courses} />;
}

