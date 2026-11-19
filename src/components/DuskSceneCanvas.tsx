'use client';

import React, { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';

export default function DuskSceneCanvas() {
  const { showKoi } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!showKoi) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track scroll activity to yield 100% CPU/GPU to smooth scrolling
    let isScrolling = false;
    let scrollTimeout: NodeJS.Timeout;

    const onScroll = () => {
      isScrolling = true;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
      }, 120);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Mouse tracking with gentle smoothing (exponential moving average)
    const mouse = {
      x: width * 0.55,
      y: height * 0.4,
      targetX: width * 0.55,
      targetY: height * 0.4,
      active: false,
      lastMoveTime: performance.now(),
    };

    // Concentric water ripples (strictly capped for zero overhead)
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

      // Emit gentle ripples throttled
      if (Math.random() > 0.72 && ripples.length < 12) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4,
          maxRadius: Math.random() * 60 + 35,
          alpha: 0.35,
          speed: Math.random() * 1.2 + 0.9,
        });
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (ripples.length < 12) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 5,
          maxRadius: 85,
          alpha: 0.5,
          speed: 1.6,
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });

    // Minimalist ambient fireflies (monochrome silver & neon lime)
    const fireflies = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.25 - 0.08,
      radius: Math.random() * 1.5 + 0.8,
      color: Math.random() > 0.4 ? 'rgba(255, 255, 255,' : 'rgba(132, 204, 22,',
      pulse: Math.random() * Math.PI * 2,
    }));

    // ========================================================
    // ETHEREAL CRYSTAL KOI FISH (ZERO-LAG FORWARD KINEMATICS)
    // - Strict constant-distance constraint (VERLET IK): NEVER clumps or knots!
    // - Smooth continuous mouse follow (no sudden jumps or flips)
    // - GPU hardware accelerated radial gradients (ZERO software shadowBlur)
    // ========================================================
    const KOI_SEGMENTS = 14;
    const SEGMENT_DISTANCE = 12; // Strictly constant distance between vertebrae

    const koi = {
      x: width * 0.6,
      y: height * 0.35,
      angle: -0.3,
      speed: 2.0,
      baseSpeed: 1.8,
      swimTime: 0,
      segments: Array.from({ length: KOI_SEGMENTS }, (_, i) => ({
        x: width * 0.6 - i * SEGMENT_DISTANCE,
        y: height * 0.35,
        width: Math.max(3.2, 22 * Math.sin(((i + 1) / KOI_SEGMENTS) * Math.PI * 0.85)),
      })),
    };

    let time = 0;

    const render = () => {
      // If user is actively fast scrolling, yield main thread to keep scrolling buttery 120fps
      if (!isScrolling) {
        time += 0.02;
        koi.swimTime += 0.08;

        const isLight = typeof document !== 'undefined' && document.documentElement.classList.contains('light');

        ctx.clearRect(0, 0, width, height);

        // Smooth mouse follow (exponential moving average)
        mouse.x += (mouse.targetX - mouse.x) * 0.06;
        mouse.y += (mouse.targetY - mouse.y) * 0.06;

        // 1. RIPPLE SIMULATION
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += r.speed;
          r.alpha -= 0.008;

          if (r.alpha <= 0 || r.radius >= r.maxRadius) {
            ripples.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.ellipse(r.x, r.y, r.radius * 1.3, r.radius * 0.72, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isLight
            ? `rgba(15, 23, 42, ${r.alpha * 0.14})`
            : `rgba(255, 255, 255, ${r.alpha * 0.22})`;
          ctx.lineWidth = 1.0;
          ctx.stroke();

          // Inner harmonic wave
          if (r.radius > 16) {
            ctx.beginPath();
            ctx.ellipse(r.x, r.y, (r.radius - 12) * 1.3, (r.radius - 12) * 0.72, 0, 0, Math.PI * 2);
            ctx.strokeStyle = isLight
              ? `rgba(101, 163, 13, ${r.alpha * 0.18})`
              : `rgba(132, 204, 22, ${r.alpha * 0.15})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // 2. SMOOTH KOI TARGET TRACKING (Continuous, No Sudden Flips)
        const isMouseActive = mouse.active && performance.now() - mouse.lastMoveTime < 3000;
        let targetX: number;
        let targetY: number;

        if (isMouseActive) {
          const dx = mouse.x - koi.x;
          const dy = mouse.y - koi.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 90) {
            targetX = mouse.x;
            targetY = mouse.y;
            koi.speed = Math.min(3.8, koi.baseSpeed + dist * 0.006);
          } else {
            // Smooth orbit around cursor when close
            targetX = mouse.x + Math.cos(time * 0.9) * 85;
            targetY = mouse.y + Math.sin(time * 0.9) * 50;
            koi.speed = 2.0;
          }
        } else {
          // Natural idle figure-8 patrol
          targetX = width * 0.5 + Math.cos(time * 0.4) * (width * 0.24);
          targetY = height * 0.4 + Math.sin(time * 0.8) * (height * 0.16);
          koi.speed = koi.baseSpeed;
        }

        // Smooth turning with clamped turn rate (prevents fish from snapping/spinning into a knot)
        const targetAngle = Math.atan2(targetY - koi.y, targetX - koi.x);
        let angleDiff = targetAngle - koi.angle;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;

        const maxTurnRate = 0.055;
        koi.angle += Math.max(-maxTurnRate, Math.min(maxTurnRate, angleDiff));

        // Move head forward
        const forwardSpeed = koi.speed + Math.sin(koi.swimTime) * 0.35;
        koi.x += Math.cos(koi.angle) * forwardSpeed;
        koi.y += Math.sin(koi.angle) * forwardSpeed;

        // Update head position
        koi.segments[0].x = koi.x;
        koi.segments[0].y = koi.y;

        // 3. STRICT CONSTANT-DISTANCE INVERSE KINEMATICS (IMPOSSIBLE TO CLUMP)
        for (let i = 1; i < KOI_SEGMENTS; i++) {
          const prev = koi.segments[i - 1];
          const curr = koi.segments[i];

          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          const angle = Math.atan2(dy, dx);

          // Position is mathematically locked to exactly SEGMENT_DISTANCE behind preceding segment
          curr.x = prev.x + Math.cos(angle) * SEGMENT_DISTANCE;
          curr.y = prev.y + Math.sin(angle) * SEGMENT_DISTANCE;
        }

        // 4. RENDER KOI CRYSTAL BODY (Pure GPU Texture Gradients - Zero Software Blur)
        for (let i = KOI_SEGMENTS - 1; i >= 0; i--) {
          const seg = koi.segments[i];
          const segW = seg.width;

          // Natural undulating lateral sine wave applied only to visual offset
          const prev = koi.segments[Math.max(0, i - 1)];
          const spineAngle = Math.atan2(seg.y - prev.y, seg.x - prev.x) + Math.PI * 0.5;
          const wave = Math.sin(koi.swimTime * 1.4 - i * 0.5) * (Math.min(i, 7) * 0.9);

          const drawX = seg.x + Math.cos(spineAngle) * wave;
          const drawY = seg.y + Math.sin(spineAngle) * wave;

          // Multi-stop radial gradient provides beautiful crystal glow with 0ms blur cost
          const grad = ctx.createRadialGradient(drawX, drawY, 1, drawX, drawY, segW * 1.5);
          const alpha = Math.min(0.75, 0.25 + (1 - i / KOI_SEGMENTS) * 0.5);

          if (isLight) {
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha + 0.2})`);
            grad.addColorStop(0.35, `rgba(240, 248, 255, ${alpha * 0.85})`);
            grad.addColorStop(0.7, `rgba(132, 204, 22, ${alpha * 0.5})`);
            grad.addColorStop(1, 'rgba(132, 204, 22, 0)');
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha + 0.22})`);
            grad.addColorStop(0.4, `rgba(235, 245, 255, ${alpha * 0.9})`);
            grad.addColorStop(0.75, `rgba(163, 230, 53, ${alpha * 0.55})`);
            grad.addColorStop(1, 'rgba(132, 204, 22, 0)');
          }

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, drawY, segW, 0, Math.PI * 2);
          ctx.fill();

          // Pectoral Fins on segment 3
          if (i === 3) {
            const finLen = 30;
            const finAngle1 = koi.angle + Math.PI * 0.5 + Math.sin(koi.swimTime) * 0.25;
            const finAngle2 = koi.angle - Math.PI * 0.5 - Math.sin(koi.swimTime) * 0.25;

            // Left fin
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.quadraticCurveTo(
              drawX + Math.cos(finAngle1) * finLen * 0.6,
              drawY + Math.sin(finAngle1) * finLen * 0.6,
              drawX + Math.cos(finAngle1) * finLen,
              drawY + Math.sin(finAngle1) * finLen
            );
            ctx.lineTo(
              drawX + Math.cos(finAngle1 - 0.4) * (finLen * 0.65),
              drawY + Math.sin(finAngle1 - 0.4) * (finLen * 0.65)
            );
            ctx.closePath();
            ctx.fillStyle = isLight ? 'rgba(132, 204, 22, 0.22)' : 'rgba(255, 255, 255, 0.2)';
            ctx.fill();
            ctx.strokeStyle = isLight ? 'rgba(101, 163, 13, 0.5)' : 'rgba(255, 255, 255, 0.65)';
            ctx.lineWidth = 1.8;
            ctx.stroke();

            // Right fin
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.quadraticCurveTo(
              drawX + Math.cos(finAngle2) * finLen * 0.6,
              drawY + Math.sin(finAngle2) * finLen * 0.6,
              drawX + Math.cos(finAngle2) * finLen,
              drawY + Math.sin(finAngle2) * finLen
            );
            ctx.lineTo(
              drawX + Math.cos(finAngle2 + 0.4) * (finLen * 0.65),
              drawY + Math.sin(finAngle2 + 0.4) * (finLen * 0.65)
            );
            ctx.closePath();
            ctx.fillStyle = isLight ? 'rgba(132, 204, 22, 0.22)' : 'rgba(255, 255, 255, 0.2)';
            ctx.fill();
            ctx.strokeStyle = isLight ? 'rgba(101, 163, 13, 0.5)' : 'rgba(255, 255, 255, 0.65)';
            ctx.lineWidth = 1.8;
            ctx.stroke();
          }

          // Caudal Butterfly Tail Fin at end
          if (i === KOI_SEGMENTS - 1) {
            const tailAngle = Math.atan2(drawY - koi.segments[i - 1].y, drawX - koi.segments[i - 1].x);
            const wag = Math.sin(koi.swimTime * 1.4) * 0.45;
            const tailLen = 38;

            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(
              drawX + Math.cos(tailAngle + wag + 0.4) * tailLen,
              drawY + Math.sin(tailAngle + wag + 0.4) * tailLen
            );
            ctx.lineTo(
              drawX + Math.cos(tailAngle + wag) * (tailLen * 0.65),
              drawY + Math.sin(tailAngle + wag) * (tailLen * 0.65)
            );
            ctx.lineTo(
              drawX + Math.cos(tailAngle + wag - 0.4) * tailLen,
              drawY + Math.sin(tailAngle + wag - 0.4) * tailLen
            );
            ctx.closePath();

            const tailGrad = ctx.createLinearGradient(
              drawX,
              drawY,
              drawX + Math.cos(tailAngle + wag) * tailLen,
              drawY + Math.sin(tailAngle + wag) * tailLen
            );
            tailGrad.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
            tailGrad.addColorStop(0.5, 'rgba(163, 230, 53, 0.35)');
            tailGrad.addColorStop(1, 'rgba(255, 255, 255, 0.05)');

            ctx.fillStyle = tailGrad;
            ctx.fill();
            ctx.strokeStyle = isLight ? 'rgba(101, 163, 13, 0.4)' : 'rgba(255, 255, 255, 0.5)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Head jewel dot
        ctx.beginPath();
        ctx.arc(koi.x, koi.y, 6.0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(koi.x, koi.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#84cc16';
        ctx.fill();

        // 5. AMBIENT PARTICLES (LIGHTWEIGHT)
        for (const f of fireflies) {
          f.x += f.vx;
          f.y += f.vy;
          f.pulse += 0.035;

          if (f.x < 0) f.x = width;
          if (f.x > width) f.x = 0;
          if (f.y < 0) f.y = height;
          if (f.y > height) f.y = 0;

          const alpha = Math.sin(f.pulse) * 0.3 + 0.4;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${f.color} ${alpha})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(scrollTimeout);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, [showKoi]);

  if (!showKoi) {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#08080a] transition-colors duration-300">
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle at 50% -10%, rgba(132, 204, 22, 0.04) 0%, rgba(8, 8, 10, 0) 75%)',
          }}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#08080a] transition-colors duration-300">
      {/* Subtle modern ambient spotlight at top (neon lime on obsidian) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle at 50% -10%, rgba(132, 204, 22, 0.05) 0%, rgba(8, 8, 10, 0) 75%)',
        }}
      />

      {/* Interactive Water Ripple & Crystal Koi Fish Canvas (High-Performance 60/120fps) */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
