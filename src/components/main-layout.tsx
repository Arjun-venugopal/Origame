
"use client";

import { useState, useEffect } from 'react';
import Preloader from '@/components/preloader';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(true);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);


    if (!isClient) {
        return null;
    }

  return (
    <>
      {loading ? <Preloader onComplete={() => setLoading(false)} /> : null}
      <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
        {children}
      </div>
    </>
  );
}
