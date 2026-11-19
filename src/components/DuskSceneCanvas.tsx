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
      active: false,
      lastMoveTime: performance.now(),
    };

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

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
      mouse.lastMoveTime = performance.now();

      // Emit water ripples on movement
      if (Math.random() > 0.65 && ripples.length < 24) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4,
          maxRadius: Math.random() * 80 + 40,
          alpha: 0.45,
          speed: Math.random() * 1.4 + 1.1,
        });
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      for (let i = 0; i < 2; i++) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4 + i * 10,
          maxRadius: 90 + i * 25,
          alpha: 0.65 - i * 0.15,
          speed: 2.0 + i * 0.7,
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);

    // Ambient lotus fireflies/sparks
    const fireflies = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.3 - 0.15,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.4 ? 'rgba(210, 204, 255,' : 'rgba(255, 180, 220,',
      pulse: Math.random() * Math.PI * 2,
    }));

    // ========================================================
    // MAJESTIC JAPANESE NISHIKIGOI FISH MODEL
    // Anatomical profile: Smooth polygon body contour, 
    // flowing pectoral fins, undulating veil caudal tail, Kohaku spots.
    // ========================================================
    const KOI_SEGMENTS = 16;
    // Anatomical width along the fish spine (snout -> gills -> belly -> tail stem)
    const BODY_PROFILE = [
      7, 13, 18, 22, 23.5, 23, 21.5, 19, 16.5, 14, 11.5, 9, 7, 5.5, 4.2, 3.2
    ];

    const koi = {
      x: width * 0.55,
      y: height * 0.35,
      angle: -0.3,
      speed: 2.2,
      baseSpeed: 2.0,
      turnSpeed: 0.05,
      targetX: width * 0.55,
      targetY: height * 0.35,
      swimTime: 0,
      segments: Array.from({ length: KOI_SEGMENTS }, (_, i) => ({
        x: width * 0.55 - i * 11,
        y: height * 0.35,
        width: BODY_PROFILE[i] || 4,
      })),
    };

    let time = 0;

    const render = () => {
      time += 0.02;
      koi.swimTime += 0.085;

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
        ctx.ellipse(r.x, r.y, r.radius * 1.3, r.radius * 0.72, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(180, 205, 255, ${r.alpha * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner harmonic ring
        if (r.radius > 16) {
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, (r.radius - 12) * 1.3, (r.radius - 12) * 0.72, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(220, 214, 255, ${r.alpha * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. KOI TARGET & MOTION
      const distToMouse = Math.hypot(mouse.x - koi.x, mouse.y - koi.y);
      const isMouseActive = mouse.active && performance.now() - mouse.lastMoveTime < 3000;

      if (isMouseActive) {
        if (distToMouse > 160) {
          koi.targetX = mouse.x;
          koi.targetY = mouse.y;
        } else {
          // Playful orbit around cursor
          koi.targetX = mouse.x + Math.cos(time * 0.9) * 130;
          koi.targetY = mouse.y + Math.sin(time * 0.9) * 80;
        }
      } else {
        // Natural figure-8 lotus patrol in the background
        koi.targetX = width * 0.5 + Math.cos(time * 0.45) * (width * 0.26);
        koi.targetY = height * 0.42 + Math.sin(time * 0.9) * (height * 0.18);
      }

      // Smooth turning angle calculation
      const targetAngle = Math.atan2(koi.targetY - koi.y, koi.targetX - koi.x);
      let angleDiff = targetAngle - koi.angle;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      koi.angle += angleDiff * koi.turnSpeed;

      // Hydrodynamic thrust
      const speedMod = 1 + Math.sin(koi.swimTime) * 0.3;
      const catchup = Math.min(2.0, Math.max(1, distToMouse / 220));
      koi.speed = koi.baseSpeed * speedMod * catchup;

      koi.x += Math.cos(koi.angle) * koi.speed;
      koi.y += Math.sin(koi.angle) * koi.speed;

      // Update multi-segment spine with swimming wave
      koi.segments[0].x = koi.x;
      koi.segments[0].y = koi.y;

      for (let i = 1; i < KOI_SEGMENTS; i++) {
        const prev = koi.segments[i - 1];
        const curr = koi.segments[i];
        const segDist = 11;
        const wave = Math.sin(koi.swimTime - i * 0.42) * (i * 0.85);

        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        let segAngle = Math.atan2(dy, dx);
        if (i === 1) segAngle = koi.angle + Math.PI;

        curr.x = prev.x + Math.cos(segAngle + wave * 0.05) * segDist;
        curr.y = prev.y + Math.sin(segAngle + wave * 0.05) * segDist;
      }

      // Tail ripple emission
      if (Math.random() > 0.88 && ripples.length < 24) {
        const tailSeg = koi.segments[KOI_SEGMENTS - 1];
        ripples.push({
          x: tailSeg.x,
          y: tailSeg.y,
          radius: 3,
          maxRadius: 40,
          alpha: 0.3,
          speed: 1.0,
        });
      }

      // ========================================================
      // 3. RENDER REALISTIC JAPANESE KOI (SMOOTH SILHOUETTE & FINS)
      // ========================================================
      ctx.save();

      // Compute left and right flank contour points along the spine
      const leftPoints: Array<{ x: number; y: number }> = [];
      const rightPoints: Array<{ x: number; y: number }> = [];

      for (let i = 0; i < KOI_SEGMENTS; i++) {
        const seg = koi.segments[i];
        const prev = i > 0 ? koi.segments[i - 1] : null;
        const next = i < KOI_SEGMENTS - 1 ? koi.segments[i + 1] : null;

        let segAngle = koi.angle;
        if (prev && next) {
          segAngle = Math.atan2(prev.y - next.y, prev.x - next.x);
        } else if (prev) {
          segAngle = Math.atan2(prev.y - seg.y, prev.x - seg.x);
        } else if (next) {
          segAngle = Math.atan2(seg.y - next.y, seg.x - next.x);
        }

        const normAngle = segAngle + Math.PI * 0.5;
        const w = seg.width;

        leftPoints.push({
          x: seg.x + Math.cos(normAngle) * w,
          y: seg.y + Math.sin(normAngle) * w,
        });
        rightPoints.push({
          x: seg.x - Math.cos(normAngle) * w,
          y: seg.y - Math.sin(normAngle) * w,
        });
      }

      // Soft water depth shadow
      ctx.shadowColor = 'rgba(15, 8, 45, 0.4)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetX = 12;
      ctx.shadowOffsetY = 16;

      // --- A. PECTORAL FINS (Vây ngực đập nhịp nhàng) ---
      const pecAngle = koi.angle;
      const pecWave = Math.sin(koi.swimTime * 1.4) * 0.32;
      const pecLen = 34;

      // Left Pectoral Fin
      const leftPecBase = leftPoints[2];
      const leftPecDir = pecAngle + Math.PI * 0.5 + pecWave;
      ctx.beginPath();
      ctx.moveTo(leftPecBase.x, leftPecBase.y);
      ctx.quadraticCurveTo(
        leftPecBase.x + Math.cos(leftPecDir - 0.3) * pecLen * 0.7,
        leftPecBase.y + Math.sin(leftPecDir - 0.3) * pecLen * 0.7,
        leftPecBase.x + Math.cos(leftPecDir) * pecLen,
        leftPecBase.y + Math.sin(leftPecDir) * pecLen
      );
      ctx.quadraticCurveTo(
        leftPecBase.x + Math.cos(leftPecDir + 0.4) * pecLen * 0.8,
        leftPecBase.y + Math.sin(leftPecDir + 0.4) * pecLen * 0.8,
        leftPecBase.x - Math.cos(pecAngle) * 6,
        leftPecBase.y - Math.sin(pecAngle) * 6
      );
      ctx.closePath();
      const leftFinGrad = ctx.createLinearGradient(
        leftPecBase.x,
        leftPecBase.y,
        leftPecBase.x + Math.cos(leftPecDir) * pecLen,
        leftPecBase.y + Math.sin(leftPecDir) * pecLen
      );
      leftFinGrad.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
      leftFinGrad.addColorStop(0.5, 'rgba(230, 220, 255, 0.45)');
      leftFinGrad.addColorStop(1, 'rgba(180, 160, 255, 0.15)');
      ctx.fillStyle = leftFinGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Right Pectoral Fin
      const rightPecBase = rightPoints[2];
      const rightPecDir = pecAngle - Math.PI * 0.5 - pecWave;
      ctx.beginPath();
      ctx.moveTo(rightPecBase.x, rightPecBase.y);
      ctx.quadraticCurveTo(
        rightPecBase.x + Math.cos(rightPecDir + 0.3) * pecLen * 0.7,
        rightPecBase.y + Math.sin(rightPecDir + 0.3) * pecLen * 0.7,
        rightPecBase.x + Math.cos(rightPecDir) * pecLen,
        rightPecBase.y + Math.sin(rightPecDir) * pecLen
      );
      ctx.quadraticCurveTo(
        rightPecBase.x + Math.cos(rightPecDir - 0.4) * pecLen * 0.8,
        rightPecBase.y + Math.sin(rightPecDir - 0.4) * pecLen * 0.8,
        rightPecBase.x - Math.cos(pecAngle) * 6,
        rightPecBase.y - Math.sin(pecAngle) * 6
      );
      ctx.closePath();
      const rightFinGrad = ctx.createLinearGradient(
        rightPecBase.x,
        rightPecBase.y,
        rightPecBase.x + Math.cos(rightPecDir) * pecLen,
        rightPecBase.y + Math.sin(rightPecDir) * pecLen
      );
      rightFinGrad.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
      rightFinGrad.addColorStop(0.5, 'rgba(230, 220, 255, 0.45)');
      rightFinGrad.addColorStop(1, 'rgba(180, 160, 255, 0.15)');
      ctx.fillStyle = rightFinGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // --- B. PELVIC / VENTRAL FINS (Vây bụng tại segment 8) ---
      const pelvLen = 18;
      const leftPelv = leftPoints[8];
      const rightPelv = rightPoints[8];
      ctx.fillStyle = 'rgba(240, 230, 255, 0.35)';
      ctx.beginPath();
      ctx.ellipse(leftPelv.x, leftPelv.y, pelvLen * 0.4, pelvLen, pecAngle + 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(rightPelv.x, rightPelv.y, pelvLen * 0.4, pelvLen, pecAngle - 0.3, 0, Math.PI * 2);
      ctx.fill();

      // --- C. DORSAL FIN (Vây lưng dọc sống lưng từ seg 4 -> 10) ---
      ctx.beginPath();
      ctx.moveTo(koi.segments[4].x, koi.segments[4].y);
      for (let i = 5; i <= 10; i++) {
        const seg = koi.segments[i];
        const ridgeH = Math.sin(((i - 4) / 6) * Math.PI) * 7;
        const norm = koi.angle + Math.PI * 0.5;
        ctx.lineTo(seg.x + Math.cos(norm) * ridgeH * 0.5, seg.y + Math.sin(norm) * ridgeH * 0.5);
      }
      for (let i = 10; i >= 4; i--) {
        ctx.lineTo(koi.segments[i].x, koi.segments[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.fill();

      // --- D. CONTINUOUS SMOOTH BODY SILHOUETTE (THÂN CÁ UỐN LƯỢN HOÀN TOÀN MỊN) ---
      ctx.beginPath();
      const head = koi.segments[0];
      const headAngle = koi.angle;

      // Rounded snout
      ctx.arc(
        head.x + Math.cos(headAngle) * 3,
        head.y + Math.sin(headAngle) * 3,
        head.width * 0.85,
        headAngle - Math.PI * 0.5,
        headAngle + Math.PI * 0.5
      );

      // Left flank spline
      for (let i = 1; i < KOI_SEGMENTS; i++) {
        const p = leftPoints[i];
        const prev = leftPoints[i - 1];
        const cpX = (prev.x + p.x) * 0.5;
        const cpY = (prev.y + p.y) * 0.5;
        ctx.quadraticCurveTo(prev.x, prev.y, cpX, cpY);
      }
      const lastLeft = leftPoints[KOI_SEGMENTS - 1];
      ctx.lineTo(lastLeft.x, lastLeft.y);

      // Tail peduncle curve
      const tailSeg = koi.segments[KOI_SEGMENTS - 1];
      ctx.lineTo(tailSeg.x, tailSeg.y);

      // Right flank spline (back to head)
      const lastRight = rightPoints[KOI_SEGMENTS - 1];
      ctx.lineTo(lastRight.x, lastRight.y);
      for (let i = KOI_SEGMENTS - 2; i >= 0; i--) {
        const p = rightPoints[i];
        const next = rightPoints[i + 1];
        const cpX = (next.x + p.x) * 0.5;
        const cpY = (next.y + p.y) * 0.5;
        ctx.quadraticCurveTo(next.x, next.y, cpX, cpY);
      }
      ctx.closePath();

      // Body Gradient: Pearlescent white/lavender Nishikigoi base
      const bodyGrad = ctx.createLinearGradient(head.x, head.y, tailSeg.x, tailSeg.y);
      bodyGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      bodyGrad.addColorStop(0.3, 'rgba(240, 235, 255, 0.88)');
      bodyGrad.addColorStop(0.7, 'rgba(215, 200, 255, 0.82)');
      bodyGrad.addColorStop(1, 'rgba(185, 170, 240, 0.7)');

      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // --- E. NISHIKIGOI KOHAKU SPOTS (Mảng hoa văn đỏ cam cá chép Nhật) ---
      // Head Crown Patch
      ctx.save();
      ctx.clip(); // Clip inside fish body!

      // 1. Head Coral Red Patch
      const headPatchGrad = ctx.createRadialGradient(
        head.x - Math.cos(headAngle) * 5,
        head.y - Math.sin(headAngle) * 5,
        2,
        head.x - Math.cos(headAngle) * 5,
        head.y - Math.sin(headAngle) * 5,
        15
      );
      headPatchGrad.addColorStop(0, 'rgba(255, 95, 60, 0.85)');
      headPatchGrad.addColorStop(0.6, 'rgba(255, 130, 80, 0.7)');
      headPatchGrad.addColorStop(1, 'rgba(255, 130, 80, 0)');
      ctx.fillStyle = headPatchGrad;
      ctx.beginPath();
      ctx.ellipse(
        head.x - Math.cos(headAngle) * 4,
        head.y - Math.sin(headAngle) * 4,
        13,
        9,
        headAngle,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // 2. Torso Kohaku Patch
      const torsoSeg = koi.segments[4];
      const torsoPatchGrad = ctx.createRadialGradient(
        torsoSeg.x,
        torsoSeg.y,
        3,
        torsoSeg.x,
        torsoSeg.y,
        18
      );
      torsoPatchGrad.addColorStop(0, 'rgba(255, 90, 45, 0.8)');
      torsoPatchGrad.addColorStop(0.55, 'rgba(255, 125, 75, 0.65)');
      torsoPatchGrad.addColorStop(1, 'rgba(255, 125, 75, 0)');
      ctx.fillStyle = torsoPatchGrad;
      ctx.beginPath();
      ctx.ellipse(torsoSeg.x, torsoSeg.y, 16, 11, koi.angle + 0.1, 0, Math.PI * 2);
      ctx.fill();

      // 3. Lower Flank Patch
      const lowerSeg = koi.segments[8];
      const lowerGrad = ctx.createRadialGradient(
        lowerSeg.x,
        lowerSeg.y,
        2,
        lowerSeg.x,
        lowerSeg.y,
        14
      );
      lowerGrad.addColorStop(0, 'rgba(255, 95, 50, 0.75)');
      lowerGrad.addColorStop(0.6, 'rgba(255, 135, 80, 0.55)');
      lowerGrad.addColorStop(1, 'rgba(255, 135, 80, 0)');
      ctx.fillStyle = lowerGrad;
      ctx.beginPath();
      ctx.ellipse(lowerSeg.x, lowerSeg.y, 13, 8, koi.angle - 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Subtle scale ridge highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(head.x, head.y);
      for (let i = 1; i < KOI_SEGMENTS - 2; i++) {
        ctx.lineTo(koi.segments[i].x, koi.segments[i].y);
      }
      ctx.stroke();

      ctx.restore(); // Restore clip

      // --- F. REALISTIC KOI EYES (Mắt cá hai bên đầu) ---
      const eyeOffsetAngle = 0.72;
      const eyeDist = 9.5;
      const leftEyeX = head.x + Math.cos(headAngle + eyeOffsetAngle) * eyeDist;
      const leftEyeY = head.y + Math.sin(headAngle + eyeOffsetAngle) * eyeDist;
      const rightEyeX = head.x + Math.cos(headAngle - eyeOffsetAngle) * eyeDist;
      const rightEyeY = head.y + Math.sin(headAngle - eyeOffsetAngle) * eyeDist;

      // Left eye
      ctx.beginPath();
      ctx.arc(leftEyeX, leftEyeY, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(leftEyeX + Math.cos(headAngle) * 0.8, leftEyeY + Math.sin(headAngle) * 0.8, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = '#0b0622';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(leftEyeX + Math.cos(headAngle) * 1.2, leftEyeY + Math.sin(headAngle) * 1.2, 0.6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Right eye
      ctx.beginPath();
      ctx.arc(rightEyeX, rightEyeY, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightEyeX + Math.cos(headAngle) * 0.8, rightEyeY + Math.sin(headAngle) * 0.8, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = '#0b0622';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightEyeX + Math.cos(headAngle) * 1.2, rightEyeY + Math.sin(headAngle) * 1.2, 0.6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // --- G. DELICATE KOI BARBELS (Râu cá Koi nhô ra phía trước) ---
      const snoutX = head.x + Math.cos(headAngle) * 6;
      const snoutY = head.y + Math.sin(headAngle) * 6;
      const barbelWag = Math.sin(koi.swimTime * 1.6) * 0.2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 1;

      // Left barbel
      ctx.beginPath();
      ctx.moveTo(snoutX, snoutY);
      ctx.quadraticCurveTo(
        snoutX + Math.cos(headAngle + 0.6 + barbelWag) * 8,
        snoutY + Math.sin(headAngle + 0.6 + barbelWag) * 8,
        snoutX + Math.cos(headAngle + 0.8 + barbelWag) * 13,
        snoutY + Math.sin(headAngle + 0.8 + barbelWag) * 13
      );
      ctx.stroke();

      // Right barbel
      ctx.beginPath();
      ctx.moveTo(snoutX, snoutY);
      ctx.quadraticCurveTo(
        snoutX + Math.cos(headAngle - 0.6 - barbelWag) * 8,
        snoutY + Math.sin(headAngle - 0.6 - barbelWag) * 8,
        snoutX + Math.cos(headAngle - 0.8 - barbelWag) * 13,
        snoutY + Math.sin(headAngle - 0.8 - barbelWag) * 13
      );
      ctx.stroke();

      // --- H. CAUDAL TAIL FIN (VÂY ĐUÔI VOAN UỐN LƯỢN XÒE RỘNG) ---
      const tailBase = koi.segments[KOI_SEGMENTS - 1];
      const prevTail = koi.segments[KOI_SEGMENTS - 2];
      const tailAngle = Math.atan2(tailBase.y - prevTail.y, tailBase.x - prevTail.x);
      const wag = Math.sin(koi.swimTime * 1.25) * 0.6;
      const tailLen = 46;

      ctx.beginPath();
      ctx.moveTo(tailBase.x, tailBase.y);

      // Top lobe of caudal fin
      ctx.bezierCurveTo(
        tailBase.x + Math.cos(tailAngle + wag + 0.35) * (tailLen * 0.5),
        tailBase.y + Math.sin(tailAngle + wag + 0.35) * (tailLen * 0.5),
        tailBase.x + Math.cos(tailAngle + wag + 0.55) * (tailLen * 0.85),
        tailBase.y + Math.sin(tailAngle + wag + 0.55) * (tailLen * 0.85),
        tailBase.x + Math.cos(tailAngle + wag + 0.45) * tailLen,
        tailBase.y + Math.sin(tailAngle + wag + 0.45) * tailLen
      );

      // Tail fork notch
      ctx.quadraticCurveTo(
        tailBase.x + Math.cos(tailAngle + wag) * (tailLen * 0.72),
        tailBase.y + Math.sin(tailAngle + wag) * (tailLen * 0.72),
        tailBase.x + Math.cos(tailAngle + wag - 0.45) * tailLen,
        tailBase.y + Math.sin(tailAngle + wag - 0.45) * tailLen
      );

      // Bottom lobe of caudal fin
      ctx.bezierCurveTo(
        tailBase.x + Math.cos(tailAngle + wag - 0.55) * (tailLen * 0.85),
        tailBase.y + Math.sin(tailAngle + wag - 0.55) * (tailLen * 0.85),
        tailBase.x + Math.cos(tailAngle + wag - 0.35) * (tailLen * 0.5),
        tailBase.y + Math.sin(tailAngle + wag - 0.35) * (tailLen * 0.5),
        tailBase.x,
        tailBase.y
      );
      ctx.closePath();

      const tailGrad = ctx.createLinearGradient(
        tailBase.x,
        tailBase.y,
        tailBase.x + Math.cos(tailAngle + wag) * tailLen,
        tailBase.y + Math.sin(tailAngle + wag) * tailLen
      );
      tailGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
      tailGrad.addColorStop(0.4, 'rgba(255, 160, 120, 0.6)');
      tailGrad.addColorStop(0.75, 'rgba(220, 200, 255, 0.4)');
      tailGrad.addColorStop(1, 'rgba(180, 150, 255, 0.1)');
      ctx.fillStyle = tailGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Tail fin ray filaments
      for (let r = -3; r <= 3; r++) {
        const rayAngle = tailAngle + wag + (r * 0.12);
        const rayLen = tailLen * (1 - Math.abs(r) * 0.08);
        ctx.beginPath();
        ctx.moveTo(tailBase.x, tailBase.y);
        ctx.lineTo(
          tailBase.x + Math.cos(rayAngle) * rayLen,
          tailBase.y + Math.sin(rayAngle) * rayLen
        );
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      ctx.restore();

      // ========================================================
      // 4. AMBIENT LOTUS FIREFLIES
      // ========================================================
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
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Day Plate (Dusk Lotus Pond fallback still image) */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{
          backgroundImage: `url("${DAY_PLATE_URL}")`,
          opacity: Math.max(0, 1 - scrollProgress * 1.5),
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
          filter: 'contrast(1.08) saturate(1.15) brightness(0.92)',
        }}
        src={VIDEO_URL}
      />

      {/* 3. Deep Violet Crossfade Gradient (Middle Sections) */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 50% 30%, rgba(20, 10, 55, 0.65) 0%, rgba(13, 8, 48, 0.92) 100%)',
          opacity: 0.75 + scrollProgress * 0.2,
        }}
      />

      {/* 4. Night Plate (Dim glowing lotuses and stars behind footer) */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 mix-blend-lighten"
        style={{
          backgroundImage: `url("${NIGHT_PLATE_URL}")`,
          opacity: Math.max(0, (scrollProgress - 0.4) * 1.6),
        }}
      />

      {/* 5. Canvas Ripple Lens & Majestic Swimming Japanese Koi Fish Overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
