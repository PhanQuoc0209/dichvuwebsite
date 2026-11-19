'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  duration?: number;
  repeat?: boolean; // Default true: nổi lên khi lướt qua, thu lại khi lướt đi
}

// Global shared IntersectionObserver for ultra-fast 60fps bidirectional performance
let sharedObserver: IntersectionObserver | null = null;
const observerCallbacks = new Map<Element, (isIntersecting: boolean) => void>();

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const cb = observerCallbacks.get(entry.target);
          if (cb) {
            cb(entry.isIntersecting);
          }
        });
      },
      {
        threshold: [0, 0.15],
        rootMargin: '0px 0px -40px 0px',
      }
    );
  }
  return sharedObserver;
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 32,
  duration = 650,
  repeat = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = getSharedObserver();
    if (!observer) {
      setIsVisible(true);
      return;
    }

    const callback = (isIntersecting: boolean) => {
      if (isIntersecting) {
        setIsVisible(true);
        if (!repeat) {
          observerCallbacks.delete(el);
          observer.unobserve(el);
        }
      } else {
        if (repeat) {
          setIsVisible(false);
        }
      }
    };

    observerCallbacks.set(el, callback);
    observer.observe(el);

    return () => {
      observerCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, [repeat]);

  const getTransform = () => {
    if (isVisible) return 'translate3d(0, 0, 0) scale(1)';
    switch (direction) {
      case 'up':
        return `translate3d(0, ${distance}px, 0) scale(0.97)`;
      case 'down':
        return `translate3d(0, -${distance}px, 0) scale(0.97)`;
      case 'left':
        return `translate3d(${distance}px, 0, 0) scale(0.97)`;
      case 'right':
        return `translate3d(-${distance}px, 0, 0) scale(0.97)`;
      case 'none':
      default:
        return 'scale(0.96)';
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        filter: isVisible ? 'blur(0px)' : 'blur(4px)',
        transitionProperty: 'opacity, transform, filter',
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${isVisible ? delay : 0}ms`,
        willChange: 'opacity, transform, filter',
      }}
    >
      {children}
    </div>
  );
}
