'use client';

import React, { useEffect, useRef, useState } from 'react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261104_160514_d8369d6e-d8ba-4532-9751-b32e0c8aaf75.mp4';
const DAY_PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_151305_25ef1f45-0886-491c-a7a8-81e296402d5a.png&w=2400&q=85';
const NIGHT_PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_151304_3b7ab857-b4c2-4f5a-8d7f-e1ec429185a5.png&w=2400&q=85';

export default function DuskSceneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Mouse tracking for ripple & koi guidance
    const mouse = {
      x: width * 0.5,
      y: height * 0.4,
      targetX: width * 0.5,
      targetY: height * 0.4,
      active: false
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;

      // Add ripple on mouse movement
      if (Math.random() > 0.6 && ripples.length < 24) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4,
          maxRadius: Math.random() * 90 + 50,
          alpha: 0.4,
          speed: Math.random() * 1.5 + 1.2
        });
      }
    };
    window.addEventListener('mousemove', onMouseMove);

    // Ripple collection
    interface Ripple {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      alpha: number;
      speed: number;
    }
    const ripples: Ripple[] = [];

    // Ambient lotus fireflies/sparks
    const fireflies = Array.from({ length: 30 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.4 - 0.2,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.4 ? 'rgba(210, 204, 255,' : 'rgba(255, 180, 220,',
      pulse: Math.random() * Math.PI * 2
    }));

    // Multi-segment 3D Crystal Koi Fish
    const KOI_SEGMENTS = 14;
    const koi = {
      x: width * 0.6,
      y: height * 0.35,
      angle: -0.3,
      speed: 2.2,
      baseSpeed: 2.0,
      turnSpeed: 0.04,
      targetX: width * 0.6,
      targetY: height * 0.35,
      swimTime: 0,
      tailWag: 0,
      segments: Array.from({ length: KOI_SEGMENTS }, (_, i) => ({
        x: width * 0.6 - i * 12,
        y: height * 0.35,
        width: Math.max(3, 24 * Math.sin(((i + 1) / KOI_SEGMENTS) * Math.PI * 0.85))
      }))
    };

    let time = 0;

    const render = () => {
      time += 0.02;
      koi.swimTime += 0.08;

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // 1. RIPPLE SIMULATION
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.alpha -= 0.007;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius * 1.3, r.radius * 0.7, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(180, 195, 255, ${r.alpha * 0.4})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Inner harmonic wave
        if (r.radius > 16) {
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, (r.radius - 12) * 1.3, (r.radius - 12) * 0.7, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(220, 214, 255, ${r.alpha * 0.2})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. ETHEREAL KOI FISH MOVEMENT & RENDERING
      // Update Koi target (gentle patrol with mouse gravity)
      if (mouse.active) {
        const dx = mouse.x - koi.x;
        const dy = mouse.y - koi.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 180) {
          koi.targetX = mouse.x - Math.cos(koi.angle) * 120;
          koi.targetY = mouse.y - Math.sin(koi.angle) * 120;
        } else {
          // Circular orbit around cursor
          koi.targetX = mouse.x + Math.cos(time * 0.8) * 160;
          koi.targetY = mouse.y + Math.sin(time * 0.8) * 90;
        }
      } else {
        // Natural figure-8 lotus patrol
        koi.targetX = width * 0.5 + Math.cos(time * 0.4) * (width * 0.28);
        koi.targetY = height * 0.4 + Math.sin(time * 0.8) * (height * 0.2);
      }

      // Turn towards target
      const targetAngle = Math.atan2(koi.targetY - koi.y, koi.targetX - koi.x);
      let angleDiff = targetAngle - koi.angle;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      koi.angle += angleDiff * koi.turnSpeed;

      // Move head forward
      koi.speed = koi.baseSpeed + Math.sin(koi.swimTime) * 0.6;
      koi.x += Math.cos(koi.angle) * koi.speed;
      koi.y += Math.sin(koi.angle) * koi.speed;

      // Update multi-segment body with swimming wave
      koi.segments[0].x = koi.x;
      koi.segments[0].y = koi.y;

      for (let i = 1; i < KOI_SEGMENTS; i++) {
        const prev = koi.segments[i - 1];
        const curr = koi.segments[i];
        const segDist = 11;
        const wave = Math.sin(koi.swimTime - i * 0.45) * (i * 0.9);

        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        let segAngle = Math.atan2(dy, dx);
        if (i === 1) segAngle = koi.angle + Math.PI;

        curr.x = prev.x + Math.cos(segAngle + wave * 0.05) * segDist;
        curr.y = prev.y + Math.sin(segAngle + wave * 0.05) * segDist;
      }

      // Render Koi Crystal Body
      ctx.save();
      // Koi shadow
      ctx.shadowColor = 'rgba(70, 50, 160, 0.45)';
      ctx.shadowBlur = 24;

      // Draw spine segments
      for (let i = KOI_SEGMENTS - 1; i >= 0; i--) {
        const seg = koi.segments[i];
        const nextSeg = koi.segments[i + 1] || seg;
        const segW = seg.width;

        // Crystal pearlescent gradient
        const grad = ctx.createRadialGradient(seg.x, seg.y, 2, seg.x, seg.y, segW + 6);
        const alpha = Math.min(0.65, 0.2 + (1 - i / KOI_SEGMENTS) * 0.45);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha + 0.2})`);
        grad.addColorStop(0.4, `rgba(180, 195, 255, ${alpha})`);
        grad.addColorStop(0.8, `rgba(140, 105, 240, ${alpha * 0.6})`);
        grad.addColorStop(1, 'rgba(80, 50, 180, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(seg.x, seg.y, segW, 0, Math.PI * 2);
        ctx.fill();

        // Pectoral Fins on segment 3
        if (i === 3) {
          const finAngle1 = koi.angle + Math.PI * 0.5 + Math.sin(koi.swimTime) * 0.3;
          const finAngle2 = koi.angle - Math.PI * 0.5 - Math.sin(koi.swimTime) * 0.3;
          const finLen = 32;

          // Left Fin
          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.quadraticCurveTo(
            seg.x + Math.cos(finAngle1) * finLen * 0.6,
            seg.y + Math.sin(finAngle1) * finLen * 0.6,
            seg.x + Math.cos(finAngle1) * finLen,
            seg.y + Math.sin(finAngle1) * finLen
          );
          ctx.strokeStyle = 'rgba(220, 230, 255, 0.5)';
          ctx.lineWidth = 4;
          ctx.stroke();

          // Right Fin
          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.quadraticCurveTo(
            seg.x + Math.cos(finAngle2) * finLen * 0.6,
            seg.y + Math.sin(finAngle2) * finLen * 0.6,
            seg.x + Math.cos(finAngle2) * finLen,
            seg.y + Math.sin(finAngle2) * finLen
          );
          ctx.strokeStyle = 'rgba(220, 230, 255, 0.5)';
          ctx.lineWidth = 4;
          ctx.stroke();
        }

        // Translucent Caudal Tail Fin at end
        if (i === KOI_SEGMENTS - 1) {
          const tailAngle = Math.atan2(seg.y - koi.segments[i - 1].y, seg.x - koi.segments[i - 1].x);
          const wag = Math.sin(koi.swimTime * 1.2) * 0.5;
          const tailLen = 38;

          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag + 0.4) * tailLen,
            seg.y + Math.sin(tailAngle + wag + 0.4) * tailLen
          );
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag) * (tailLen * 0.7),
            seg.y + Math.sin(tailAngle + wag) * (tailLen * 0.7)
          );
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag - 0.4) * tailLen,
            seg.y + Math.sin(tailAngle + wag - 0.4) * tailLen
          );
          ctx.closePath();
          ctx.fillStyle = 'rgba(215, 225, 255, 0.45)';
          ctx.fill();
        }
      }

      // Koi Head Jewel Glow
      ctx.beginPath();
      ctx.arc(koi.x, koi.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fill();
      ctx.restore();

      // 3. AMBIENT LOTUS FIREFLIES
      for (const f of fireflies) {
        f.x += f.vx;
        f.y += f.vy;
        f.pulse += 0.04;

        if (f.x < 0) f.x = width;
        if (f.x > width) f.x = 0;
        if (f.y < 0) f.y = height;
        if (f.y > height) f.y = 0;

        const alpha = Math.sin(f.pulse) * 0.35 + 0.45;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${f.color} ${alpha})`;
        ctx.shadowColor = f.color + ' 0.8)';
        ctx.shadowBlur = 8;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Day Plate (Dusk Lotus Pond fallback still image) */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{
          backgroundImage: `url("${DAY_PLATE_URL}")`,
          opacity: Math.max(0, 1 - scrollProgress * 1.5)
        }}
      />

      {/* 2. Looping Dusk Lotus Pond Video Layer */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover mix-blend-screen transition-opacity duration-1000"
        style={{
          opacity: Math.max(0.4, 0.9 - scrollProgress * 0.8),
          filter: 'contrast(1.08) saturate(1.15) brightness(0.92)'
        }}
        src={VIDEO_URL}
      />

      {/* 3. Deep Violet Crossfade Gradient (Middle Sections) */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 50% 30%, rgba(20, 10, 55, 0.65) 0%, rgba(13, 8, 48, 0.92) 100%)',
          opacity: 0.75 + scrollProgress * 0.2
        }}
      />

      {/* 4. Night Plate (Dim glowing lotuses and stars behind footer) */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 mix-blend-lighten"
        style={{
          backgroundImage: `url("${NIGHT_PLATE_URL}")`,
          opacity: Math.max(0, (scrollProgress - 0.4) * 1.6)
        }}
      />

      {/* 5. Canvas Ripple Lens & Swimming Koi Overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
