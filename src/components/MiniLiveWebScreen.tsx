'use client';

import React, { useRef, useState, useEffect } from 'react';

interface MiniLiveWebScreenProps {
  demoUrl?: string;
  fallbackImage: string;
  title: string;
  className?: string;
  is360Video?: boolean;
}

export default function MiniLiveWebScreen({
  demoUrl,
  fallbackImage,
  title,
  className = '',
  is360Video = false,
}: MiniLiveWebScreenProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(0.26);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      if (el) {
        const w = el.clientWidth || el.offsetWidth;
        if (w > 0) {
          // Standard artboard size is 1280x800 (16:10)
          setScale(w / 1280);
        }
      }
    };

    updateScale();
    const ro = new ResizeObserver(() => updateScale());
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full aspect-[16/10] overflow-hidden bg-black select-none ${className}`}
    >
      {demoUrl ? (
        <div
          className="absolute top-0 left-0 pointer-events-none origin-top-left transition-opacity duration-700 ease-out z-[2]"
          style={{
            width: '1280px',
            height: '800px',
            transform: `scale(${scale})`,
            opacity: isLoaded ? 1 : 0,
          }}
        >
          <iframe
            src={demoUrl}
            title={title}
            onLoad={() => setIsLoaded(true)}
            className="w-full h-full border-0 pointer-events-none"
            tabIndex={-1}
            loading="lazy"
            allow="accelerometer; autoplay; encrypted-media; gyroscope"
            scrolling="no"
          />
        </div>
      ) : is360Video ? (
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261107_112151_ae5c9a8f-07da-4b83-8dd8-47c762a5dfc0.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover z-[1]"
        />
      ) : null}

      {/* Fallback image shown while iframe initializes */}
      <img
        src={fallbackImage}
        alt={title}
        className={`w-full h-full object-cover object-top transition-opacity duration-700 ${
          isLoaded && demoUrl ? 'opacity-0 pointer-events-none absolute inset-0' : 'opacity-100'
        }`}
      />

      {/* Screen reflection highlight & vignette for realistic display feeling */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-60 z-[3]" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_14px_rgba(0,0,0,0.6)] z-[3]" />
    </div>
  );
}
