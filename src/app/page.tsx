"use client";

import dynamic from 'next/dynamic';
import Home from './Home/page';

const TestimonialsSection = dynamic(() => import('./components/TestimonialsSection'), { ssr: false });

export default function MainPage() {
  return (
    <>
      <Home />
      <TestimonialsSection />
    </>
  );
}
