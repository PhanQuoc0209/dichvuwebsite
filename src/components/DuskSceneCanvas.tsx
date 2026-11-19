'use client';

import React, { useEffect, useRef } from 'react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261104_160514_d8369d6e-d8ba-4532-9751-b32e0c8aaf75.mp4';
const DAY_PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_151305_25ef1f45-0886-491c-a7a8-81e296402d5a.png&w=2400&q=85';
const NIGHT_PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_151304_3b7ab857-b4c2-4f5a-8d7f-e1ec429185a5.png&w=2400&q=85';

export default function DuskSceneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dayPlateRef = useRef<HTMLDivElement | null>(null);
  const nightPlateRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Throttled scroll listener updating DOM refs directly (ZERO React re-renders = ZERO scroll lag)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

          if (dayPlateRef.current) {
            dayPlateRef.current.style.opacity = String(Math.max(0, 1 - progress * 1.5));
          }
          if (videoRef.current) {
            videoRef.current.style.opacity = String(Math.max(0.4, 0.9 - progress * 0.8));
          }
          if (nightPlateRef.current) {
            nightPlateRef.current.style.opacity = String(Math.max(0, (progress - 0.4) * 1.6));
          }

          ticking = false;
        });
        ticking = true;
      }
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

    // Mouse tracking for ripple & crystal koi guidance
    const mouse = {
      x: width * 0.55,
      y: height * 0.4,
      targetX: width * 0.55,
      targetY: height * 0.4,
      active: false,
      lastMoveTime: performance.now(),
    };

    // Concentric water ripples
    interface Ripple {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      alpha: number;
      speed: number;
    }
    const ripples: Ripple[] = [];

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
      mouse.lastMoveTime = performance.now();

      // Emit gentle ripples
      if (Math.random() > 0.65 && ripples.length < 24) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4,
          maxRadius: Math.random() * 85 + 45,
          alpha: 0.4,
          speed: Math.random() * 1.4 + 1.1,
        });
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      for (let i = 0; i < 2; i++) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4 + i * 8,
          maxRadius: 85 + i * 25,
          alpha: 0.65 - i * 0.15,
          speed: 1.8 + i * 0.6,
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);

    // Ambient lotus fireflies/sparks
    const fireflies = Array.from({ length: 30 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.35 - 0.15,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.4 ? 'rgba(215, 205, 255,' : 'rgba(255, 185, 225,',
      pulse: Math.random() * Math.PI * 2,
    }));

    // ========================================================
    // ETHEREAL CRYSTAL KOI FISH (ORIGINAL SIGNATURE CREATURE)
    // - Multi-segment pearlescent body with crystal pink/violet/white gradient
    // - Fluid sinusoidal swimming hydrodynamics
    // - Butterfly caudal tail & delicate translucent pectoral fins
    // ========================================================
    const KOI_SEGMENTS = 14;
    const koi = {
      x: width * 0.6,
      y: height * 0.35,
      angle: -0.3,
      speed: 2.2,
      baseSpeed: 2.0,
      turnSpeed: 0.045,
      targetX: width * 0.6,
      targetY: height * 0.35,
      swimTime: 0,
      segments: Array.from({ length: KOI_SEGMENTS }, (_, i) => ({
        x: width * 0.6 - i * 12,
        y: height * 0.35,
        width: Math.max(3.5, 24 * Math.sin(((i + 1) / KOI_SEGMENTS) * Math.PI * 0.85)),
      })),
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
        r.alpha -= 0.0075;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius * 1.3, r.radius * 0.72, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(185, 195, 255, ${r.alpha * 0.42})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner harmonic wave
        if (r.radius > 16) {
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, (r.radius - 12) * 1.3, (r.radius - 12) * 0.72, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(225, 215, 255, ${r.alpha * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. ETHEREAL KOI FISH MOVEMENT & RENDERING
      const isMouseActive = mouse.active && performance.now() - mouse.lastMoveTime < 3500;
      if (isMouseActive) {
        const dx = mouse.x - koi.x;
        const dy = mouse.y - koi.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 180) {
          koi.targetX = mouse.x - Math.cos(koi.angle) * 110;
          koi.targetY = mouse.y - Math.sin(koi.angle) * 110;
        } else {
          // Graceful circular orbit around cursor
          koi.targetX = mouse.x + Math.cos(time * 0.8) * 150;
          koi.targetY = mouse.y + Math.sin(time * 0.8) * 85;
        }
      } else {
        // Natural figure-8 lotus pond patrol
        koi.targetX = width * 0.5 + Math.cos(time * 0.4) * (width * 0.26);
        koi.targetY = height * 0.4 + Math.sin(time * 0.8) * (height * 0.18);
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

      // Render Original Koi Crystal Body
      ctx.save();
      ctx.shadowColor = 'rgba(110, 80, 200, 0.45)';
      ctx.shadowBlur = 24;

      // Draw spine segments from tail to head
      for (let i = KOI_SEGMENTS - 1; i >= 0; i--) {
        const seg = koi.segments[i];
        const segW = seg.width;

        // Crystal pearlescent gradient (white core -> crystal pink -> lavender -> deep violet)
        const grad = ctx.createRadialGradient(seg.x, seg.y, 2, seg.x, seg.y, segW + 6);
        const alpha = Math.min(0.68, 0.22 + (1 - i / KOI_SEGMENTS) * 0.46);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha + 0.22})`);
        grad.addColorStop(0.35, `rgba(244, 180, 230, ${alpha * 0.9})`);
        grad.addColorStop(0.65, `rgba(180, 195, 255, ${alpha})`);
        grad.addColorStop(0.85, `rgba(140, 105, 240, ${alpha * 0.6})`);
        grad.addColorStop(1, 'rgba(80, 50, 180, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(seg.x, seg.y, segW, 0, Math.PI * 2);
        ctx.fill();

        // Pectoral Fins on segment 3
        if (i === 3) {
          const finAngle1 = koi.angle + Math.PI * 0.5 + Math.sin(koi.swimTime) * 0.3;
          const finAngle2 = koi.angle - Math.PI * 0.5 - Math.sin(koi.swimTime) * 0.3;
          const finLen = 34;

          // Left Fin (curved crystal wing)
          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.quadraticCurveTo(
            seg.x + Math.cos(finAngle1) * finLen * 0.6,
            seg.y + Math.sin(finAngle1) * finLen * 0.6,
            seg.x + Math.cos(finAngle1) * finLen,
            seg.y + Math.sin(finAngle1) * finLen
          );
          ctx.strokeStyle = 'rgba(235, 215, 255, 0.65)';
          ctx.lineWidth = 3.5;
          ctx.stroke();

          // Translucent fin membrane
          ctx.lineTo(
            seg.x + Math.cos(finAngle1 - 0.4) * (finLen * 0.65),
            seg.y + Math.sin(finAngle1 - 0.4) * (finLen * 0.65)
          );
          ctx.closePath();
          ctx.fillStyle = 'rgba(235, 190, 250, 0.25)';
          ctx.fill();

          // Right Fin
          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.quadraticCurveTo(
            seg.x + Math.cos(finAngle2) * finLen * 0.6,
            seg.y + Math.sin(finAngle2) * finLen * 0.6,
            seg.x + Math.cos(finAngle2) * finLen,
            seg.y + Math.sin(finAngle2) * finLen
          );
          ctx.strokeStyle = 'rgba(235, 215, 255, 0.65)';
          ctx.lineWidth = 3.5;
          ctx.stroke();

          ctx.lineTo(
            seg.x + Math.cos(finAngle2 + 0.4) * (finLen * 0.65),
            seg.y + Math.sin(finAngle2 + 0.4) * (finLen * 0.65)
          );
          ctx.closePath();
          ctx.fillStyle = 'rgba(235, 190, 250, 0.25)';
          ctx.fill();
        }

        // Translucent Caudal Butterfly Tail Fin at end
        if (i === KOI_SEGMENTS - 1) {
          const tailAngle = Math.atan2(seg.y - koi.segments[i - 1].y, seg.x - koi.segments[i - 1].x);
          const wag = Math.sin(koi.swimTime * 1.2) * 0.52;
          const tailLen = 42;

          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag + 0.42) * tailLen,
            seg.y + Math.sin(tailAngle + wag + 0.42) * tailLen
          );
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag) * (tailLen * 0.72),
            seg.y + Math.sin(tailAngle + wag) * (tailLen * 0.72)
          );
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag - 0.42) * tailLen,
            seg.y + Math.sin(tailAngle + wag - 0.42) * tailLen
          );
          ctx.closePath();

          const tailGrad = ctx.createLinearGradient(
            seg.x,
            seg.y,
            seg.x + Math.cos(tailAngle + wag) * tailLen,
            seg.y + Math.sin(tailAngle + wag) * tailLen
          );
          tailGrad.addColorStop(0, 'rgba(255, 255, 255, 0.68)');
          tailGrad.addColorStop(0.4, 'rgba(235, 190, 250, 0.45)');
          tailGrad.addColorStop(1, 'rgba(180, 195, 255, 0.18)');

          ctx.fillStyle = tailGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Koi Head Jewel Glow (Shining crystal star on head)
      ctx.beginPath();
      ctx.arc(koi.x, koi.y, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.shadowColor = 'rgba(255, 255, 255, 0.85)';
      ctx.shadowBlur = 12;
      ctx.fill();

      // Subtle inner crystal core
      ctx.beginPath();
      ctx.arc(koi.x, koi.y, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(215, 235, 255, 1)';
      ctx.fill();

      ctx.restore();

      // 3. AMBIENT LOTUS FIREFLIES
      for (const f of fireflies) {
        f.x += f.vx;
        f.y += f.vy;
        f.pulse += 0.035;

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
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Day Plate (Dusk Lotus Pond fallback still image) */}
      <div
        ref={dayPlateRef}
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
        style={{
          backgroundImage: `url("${DAY_PLATE_URL}")`,
          opacity: 1,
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
        className="absolute inset-0 w-full h-full object-cover mix-blend-screen transition-opacity duration-700"
        style={{
          opacity: 0.9,
          filter: 'contrast(1.08) saturate(1.15) brightness(0.92)',
        }}
        src={VIDEO_URL}
      />

      {/* 3. Deep Violet Crossfade Gradient (Middle Sections) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 50% 30%, rgba(20, 10, 55, 0.65) 0%, rgba(13, 8, 48, 0.92) 100%)',
          opacity: 0.78,
        }}
      />

      {/* 4. Night Plate (Dim glowing lotuses behind footer) */}
      <div
        ref={nightPlateRef}
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-700 mix-blend-lighten"
        style={{
          backgroundImage: `url("${NIGHT_PLATE_URL}")`,
          opacity: 0,
        }}
      />

      {/* 5. Canvas Ripple Lens & Ethereal Crystal Koi Fish Overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
