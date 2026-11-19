'use client';

import React, { Suspense } from 'react';
import HomePage from '../page';

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-300 font-mono text-sm">Đang tải...</div>}>
      <HomePage />
    </Suspense>
  );
}
