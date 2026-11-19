'use client';

import React, { useEffect, useRef } from 'react';

export default function DuskSceneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
          alpha: 0.35,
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
          alpha: 0.55 - i * 0.15,
          speed: 1.8 + i * 0.6,
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);

    // Minimalist ambient fireflies/sparks (monochrome white & neon lime)
    const fireflies = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.3 - 0.1,
      radius: Math.random() * 1.8 + 0.8,
      color: Math.random() > 0.4 ? 'rgba(255, 255, 255,' : 'rgba(132, 204, 22,',
      pulse: Math.random() * Math.PI * 2,
    }));

    // ========================================================
    // ETHEREAL CRYSTAL KOI FISH (MINIMALIST LUXURY EDITION)
    // - Luminous crystal silver-white core with subtle neon lime luminescence
    // - Smooth 60fps swimming hydrodynamics
    // - Delicate crystal caudal tail & pectoral fins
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

      const isLight = typeof document !== 'undefined' && document.documentElement.classList.contains('light');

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
        ctx.strokeStyle = isLight
          ? `rgba(15, 23, 42, ${r.alpha * 0.16})`
          : `rgba(255, 255, 255, ${r.alpha * 0.28})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Inner harmonic wave
        if (r.radius > 16) {
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, (r.radius - 12) * 1.3, (r.radius - 12) * 0.72, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isLight
            ? `rgba(101, 163, 13, ${r.alpha * 0.22})`
            : `rgba(132, 204, 22, ${r.alpha * 0.18})`;
          ctx.lineWidth = 0.8;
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
        // Natural figure-8 pond patrol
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

      // Render Koi Crystal Body
      ctx.save();
      ctx.shadowColor = 'rgba(132, 204, 22, 0.35)';
      ctx.shadowBlur = 20;

      // Draw spine segments from tail to head
      for (let i = KOI_SEGMENTS - 1; i >= 0; i--) {
        const seg = koi.segments[i];
        const segW = seg.width;

        // Crystal silver & neon lime luminescence
        const grad = ctx.createRadialGradient(seg.x, seg.y, 2, seg.x, seg.y, segW + 6);
        const alpha = Math.min(0.72, 0.25 + (1 - i / KOI_SEGMENTS) * 0.48);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha + 0.22})`);
        grad.addColorStop(0.4, `rgba(240, 248, 255, ${alpha * 0.9})`);
        grad.addColorStop(0.75, `rgba(163, 230, 53, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(132, 204, 22, 0)');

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
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.lineWidth = 3;
          ctx.stroke();

          // Translucent fin membrane
          ctx.lineTo(
            seg.x + Math.cos(finAngle1 - 0.4) * (finLen * 0.65),
            seg.y + Math.sin(finAngle1 - 0.4) * (finLen * 0.65)
          );
          ctx.closePath();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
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
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.lineTo(
            seg.x + Math.cos(finAngle2 + 0.4) * (finLen * 0.65),
            seg.y + Math.sin(finAngle2 + 0.4) * (finLen * 0.65)
          );
          ctx.closePath();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.fill();
        }

        // Translucent Caudal Tail Fin at end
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
          tailGrad.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
          tailGrad.addColorStop(0.5, 'rgba(163, 230, 53, 0.35)');
          tailGrad.addColorStop(1, 'rgba(255, 255, 255, 0.1)');

          ctx.fillStyle = tailGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Koi Head Jewel Glow
      ctx.beginPath();
      ctx.arc(koi.x, koi.y, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.shadowColor = 'rgba(132, 204, 22, 0.85)';
      ctx.shadowBlur = 14;
      ctx.fill();

      // Subtle inner crystal core
      ctx.beginPath();
      ctx.arc(koi.x, koi.y, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = '#84cc16';
      ctx.fill();

      ctx.restore();

      // 3. AMBIENT FIREFLIES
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
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#08080a]">
      {/* Subtle modern ambient spotlight at top (0.05 opacity neon lime on obsidian) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% -10%, rgba(132, 204, 22, 0.05) 0%, rgba(8, 8, 10, 0) 75%)',
        }}
      />

      {/* Interactive Water Ripple & Crystal Koi Fish Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
