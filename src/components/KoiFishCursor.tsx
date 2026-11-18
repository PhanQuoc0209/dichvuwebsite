'use client';

import React, { useEffect, useRef } from 'react';

export default function KoiFishCursor() {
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

    // Mouse coordinates
    const mouse = {
      x: width * 0.5,
      y: height * 0.4,
      targetX: width * 0.5,
      targetY: height * 0.4,
      active: false,
      lastMoveTime: performance.now(),
      clickRipple: false
    };

    const ripples: Array<{
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      alpha: number;
      speed: number;
    }> = [];

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
      mouse.lastMoveTime = performance.now();

      // Emit water ripples on movement
      if (Math.random() > 0.4 && ripples.length < 30) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 6,
          maxRadius: Math.random() * 60 + 40,
          alpha: 0.5,
          speed: Math.random() * 1.6 + 1.2
        });
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      for (let i = 0; i < 3; i++) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4 + i * 8,
          maxRadius: 100 + i * 30,
          alpha: 0.7 - i * 0.15,
          speed: 2.2 + i * 0.8
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);

    // Multi-segment 3D Crystal Glass Koi Fish
    const KOI_SEGMENTS = 14;
    const koi = {
      x: width * 0.5,
      y: height * 0.4,
      angle: -0.2,
      speed: 2.4,
      baseSpeed: 2.2,
      turnSpeed: 0.08,
      targetX: width * 0.5,
      targetY: height * 0.4,
      swimTime: 0,
      segments: Array.from({ length: KOI_SEGMENTS }, (_, i) => ({
        x: width * 0.5 - i * 11,
        y: height * 0.4,
        width: Math.max(3.5, 23 * Math.sin(((i + 1) / KOI_SEGMENTS) * Math.PI * 0.86))
      }))
    };

    let time = 0;

    const render = () => {
      time += 0.025;
      koi.swimTime += 0.1;

      ctx.clearRect(0, 0, width, height);

      // Mouse smooth interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.15;
      mouse.y += (mouse.targetY - mouse.y) * 0.15;

      // 1. Render Water Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.alpha -= 0.009;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius * 1.25, r.radius * 0.75, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(180, 205, 255, ${r.alpha * 0.55})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Inner harmonic wave
        if (r.radius > 18) {
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, (r.radius - 12) * 1.25, (r.radius - 12) * 0.75, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(225, 215, 255, ${r.alpha * 0.3})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Koi Target Positioning (Swims directly to mouse cursor!)
      const distToMouse = Math.hypot(mouse.x - koi.x, mouse.y - koi.y);
      const isIdle = performance.now() - mouse.lastMoveTime > 2500;

      if (isIdle) {
        // When user stops moving, Koi playfully circles around the pointer
        koi.targetX = mouse.x + Math.cos(time * 1.2) * 85;
        koi.targetY = mouse.y + Math.sin(time * 1.2) * 55;
      } else {
        // Actively swims toward the cursor
        if (distToMouse > 40) {
          koi.targetX = mouse.x;
          koi.targetY = mouse.y;
        } else {
          // Slow down near cursor, slight wave
          koi.targetX = mouse.x + Math.cos(koi.angle) * 20;
          koi.targetY = mouse.y + Math.sin(koi.angle) * 20;
        }
      }

      // Turning angle calculation
      const targetAngle = Math.atan2(koi.targetY - koi.y, koi.targetX - koi.x);
      let angleDiff = targetAngle - koi.angle;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      koi.angle += angleDiff * koi.turnSpeed;

      // Speed adjustment (speeds up when catching up to mouse)
      const catchupFactor = Math.min(3.2, Math.max(1, distToMouse / 90));
      koi.speed = (koi.baseSpeed + Math.sin(koi.swimTime) * 0.8) * catchupFactor;

      koi.x += Math.cos(koi.angle) * koi.speed;
      koi.y += Math.sin(koi.angle) * koi.speed;

      // Multi-segment spine propagation with swimming wave
      koi.segments[0].x = koi.x;
      koi.segments[0].y = koi.y;

      for (let i = 1; i < KOI_SEGMENTS; i++) {
        const prev = koi.segments[i - 1];
        const curr = koi.segments[i];
        const segDist = 10.5;
        const wave = Math.sin(koi.swimTime - i * 0.42) * (i * 0.85);

        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        let segAngle = Math.atan2(dy, dx);
        if (i === 1) segAngle = koi.angle + Math.PI;

        curr.x = prev.x + Math.cos(segAngle + wave * 0.05) * segDist;
        curr.y = prev.y + Math.sin(segAngle + wave * 0.05) * segDist;
      }

      // 3. Render Ethereal Crystal Koi Fish
      ctx.save();
      // Outer luminous glow
      ctx.shadowColor = 'rgba(120, 110, 255, 0.65)';
      ctx.shadowBlur = 28;

      // Draw segments from tail to head
      for (let i = KOI_SEGMENTS - 1; i >= 0; i--) {
        const seg = koi.segments[i];
        const segW = seg.width;

        // Radiant crystal gradient
        const grad = ctx.createRadialGradient(seg.x, seg.y, 2, seg.x, seg.y, segW + 6);
        const alpha = Math.min(0.85, 0.35 + (1 - i / KOI_SEGMENTS) * 0.5);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha + 0.15})`);
        grad.addColorStop(0.35, `rgba(195, 210, 255, ${alpha})`);
        grad.addColorStop(0.7, `rgba(150, 120, 255, ${alpha * 0.75})`);
        grad.addColorStop(1, 'rgba(100, 70, 220, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(seg.x, seg.y, segW, 0, Math.PI * 2);
        ctx.fill();

        // Pectoral Fins on segment 3
        if (i === 3) {
          const finAngle1 = koi.angle + Math.PI * 0.48 + Math.sin(koi.swimTime) * 0.35;
          const finAngle2 = koi.angle - Math.PI * 0.48 - Math.sin(koi.swimTime) * 0.35;
          const finLen = 30;

          // Left Fin
          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.quadraticCurveTo(
            seg.x + Math.cos(finAngle1) * finLen * 0.6,
            seg.y + Math.sin(finAngle1) * finLen * 0.6,
            seg.x + Math.cos(finAngle1) * finLen,
            seg.y + Math.sin(finAngle1) * finLen
          );
          ctx.strokeStyle = 'rgba(230, 240, 255, 0.65)';
          ctx.lineWidth = 3.5;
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
          ctx.strokeStyle = 'rgba(230, 240, 255, 0.65)';
          ctx.lineWidth = 3.5;
          ctx.stroke();
        }

        // Translucent Caudal Tail Fin at end
        if (i === KOI_SEGMENTS - 1) {
          const tailAngle = Math.atan2(seg.y - koi.segments[i - 1].y, seg.x - koi.segments[i - 1].x);
          const wag = Math.sin(koi.swimTime * 1.3) * 0.55;
          const tailLen = 36;

          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag + 0.42) * tailLen,
            seg.y + Math.sin(tailAngle + wag + 0.42) * tailLen
          );
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag) * (tailLen * 0.68),
            seg.y + Math.sin(tailAngle + wag) * (tailLen * 0.68)
          );
          ctx.lineTo(
            seg.x + Math.cos(tailAngle + wag - 0.42) * tailLen,
            seg.y + Math.sin(tailAngle + wag - 0.42) * tailLen
          );
          ctx.closePath();
          ctx.fillStyle = 'rgba(225, 235, 255, 0.6)';
          ctx.fill();
        }
      }

      // Head Glowing Jewel Light
      ctx.beginPath();
      ctx.arc(koi.x, koi.y, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.fill();

      // Delicate whiskers
      const whiskerL = koi.angle + 0.4;
      const whiskerR = koi.angle - 0.4;
      ctx.beginPath();
      ctx.moveTo(koi.x, koi.y);
      ctx.lineTo(koi.x + Math.cos(whiskerL) * 14, koi.y + Math.sin(whiskerL) * 14);
      ctx.moveTo(koi.x, koi.y);
      ctx.lineTo(koi.x + Math.cos(whiskerR) * 14, koi.y + Math.sin(whiskerR) * 14);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30 w-full h-full select-none"
    />
  );
}
