"use client";

import { useState } from 'react';
import Preloader from '@/components/preloader';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      {children}
    </>
  );
}
