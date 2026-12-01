import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CourseDetailClient from '@/components/training/CourseDetailClient';
import { getTrainingCourseBySlug, getTrainingCourses } from '@/lib/training-service';

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getTrainingCourseBySlug(slug);

  if (!course) {
    return {
      title: 'Course Not Found - Aarnik Technology',
    };
  }

  return {
    title: `${course.title} - Professional Training in Ahmedabad | Aarnik Technology`,
    description: course.shortDescription,
    keywords: [
      course.title,
      ...course.technologies,
      'IT Training in Ahmedabad',
      'Aarnik Technology',
    ],
  };
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const [course, allCourses] = await Promise.all([
    getTrainingCourseBySlug(slug),
    getTrainingCourses(),
  ]);

  if (!course) {
    notFound();
  }

  const relatedCourses = allCourses.filter(
    (c) => c.id !== course.id && (c.categorySlug === course.categorySlug || c.isTrending)
  );

  return (
    <CourseDetailClient
      course={course}
      relatedCourses={relatedCourses}
      allCourses={allCourses}
    />
  );
}

