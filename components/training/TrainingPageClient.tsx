'use client';

import React, { useState } from 'react';
import TrainingHero from './TrainingHero';
import WhyChooseTraining from './WhyChooseTraining';
import TrainingStats from './TrainingStats';
import CourseExplorer from './CourseExplorer';
import TrainingModes from './TrainingModes';
import TrainingGallery from './TrainingGallery';
import TrendingCourses from './TrendingCourses';
import TrainingAdvisorContact from './TrainingAdvisorContact';
import QuickTrainingInquiryForm from './QuickTrainingInquiryForm';
import FreeLearningSection from './FreeLearningSection';
import {
  TrainingCourseData,
  TrainingGalleryItem,
} from '@/lib/training-data';

interface TrainingPageClientProps {
  courses: TrainingCourseData[];
  galleryItems: TrainingGalleryItem[];
  stats: {
    yearsExperience: number;
    studentsTrained: number;
    professionalsTrained: number;
    workshopsWebinars: number;
  };
}

export default function TrainingPageClient({
  courses,
  galleryItems,
  stats,
}: TrainingPageClientProps) {
  const [selectedCourseTitle, setSelectedCourseTitle] = useState<string>('');
  const [selectedTrainingMode, setSelectedTrainingMode] = useState<string>('');

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCourses = () => {
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireCourse = (course: TrainingCourseData) => {
    setSelectedCourseTitle(course.title);
    scrollToInquiry();
  };

  const handleEnquireMode = (modeTitle: string) => {
    setSelectedTrainingMode(modeTitle);
    scrollToInquiry();
  };

  return (
    <div className="bg-white">
      {/* 1. Header is rendered globally in RootLayout */}

      {/* 2. Section 2: Training Hero Banner */}
      <TrainingHero
        onExploreCourses={scrollToCourses}
        onTalkAdvisor={scrollToInquiry}
      />

      {/* 3. Section 3: Why Choose Aarnik Technology Training? */}
      <WhyChooseTraining />

      {/* 4. Section 4: Training Statistics */}
      <TrainingStats stats={stats} />

      {/* 5. Section 5: Course Categories & Explorer */}
      <CourseExplorer
        courses={courses}
        onEnquireCourse={handleEnquireCourse}
      />

      {/* 6. Section 6: Training Modes (1-on-1, Developer, Faculty, Corporate Group, Online) */}
      <TrainingModes onEnquireMode={handleEnquireMode} />

      {/* 7. Section 7: Photo Gallery / Training Highlights with Lightbox */}
      <TrainingGallery items={galleryItems} />

      {/* 8. Section 8: Trending Courses */}
      <TrendingCourses
        courses={courses}
        onEnquireCourse={handleEnquireCourse}
      />

      {/* 9. Section 9: Training Advisor Contact Area */}
      <TrainingAdvisorContact />

      {/* 10. Section 10: Quick Training Inquiry Form */}
      <QuickTrainingInquiryForm
        courses={courses}
        selectedCourseTitle={selectedCourseTitle}
        selectedTrainingMode={selectedTrainingMode}
      />

      {/* 11. Section 11: Free Learning / Video Section */}
      <FreeLearningSection />

      {/* 12. Section 12: Footer is rendered globally in RootLayout */}
    </div>
  );
}

