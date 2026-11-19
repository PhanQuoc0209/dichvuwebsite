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

    // Ambient diamond crystal sparkles drifting from the fish
    interface Sparkle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      life: number;
      maxLife: number;
      color: string;
    }
    const sparkles: Sparkle[] = [];

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
      mouse.lastMoveTime = performance.now();

      // Emit gentle ripples
      if (Math.random() > 0.7 && ripples.length < 18) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4,
          maxRadius: Math.random() * 60 + 35,
          alpha: 0.4,
          speed: Math.random() * 1.3 + 1.0,
        });
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      for (let i = 0; i < 2; i++) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4 + i * 8,
          maxRadius: 80 + i * 20,
          alpha: 0.6 - i * 0.15,
          speed: 1.8 + i * 0.6,
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);

    // Ambient lotus fireflies/sparks
    const fireflies = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.25 - 0.1,
      radius: Math.random() * 1.8 + 0.8,
      color: Math.random() > 0.4 ? 'rgba(215, 195, 255,' : 'rgba(255, 180, 230,',
      pulse: Math.random() * Math.PI * 2,
    }));

    // ========================================================
    // LUMINOUS CRYSTAL-GLASS KOI FISH (MATCHING USER IMAGE EXACTLY)
    // - Prismatic cut-crystal facets (amethyst, magenta pink, cyan, diamond white)
    // - Multi-feathered pointed crystal pectoral fins
    // - Crystalline serrated dorsal crest
    // - Radiant bifurcated crystal butterfly caudal tail fin
    // ========================================================
    const KOI_SEGMENTS = 16;
    // Anatomical width profile along the spine
    const BODY_PROFILE = [
      8, 14, 19, 23.5, 25, 24.5, 23, 20.5, 17.5, 14.5, 12, 9.5, 7.5, 5.5, 4, 2.5
    ];

    // Seeded random facet colors for permanent jewel glints
    const FACET_SHADES = [
      'rgba(244, 114, 182, 0.65)', // electric crystal pink
      'rgba(192, 132, 252, 0.6)',  // amethyst purple
      'rgba(224, 231, 255, 0.75)', // crystal diamond white
      'rgba(147, 197, 253, 0.55)', // sky cyan
      'rgba(232, 121, 249, 0.65)', // magenta lilac
      'rgba(168, 85, 247, 0.55)',  // royal violet
    ];

    const koi = {
      x: width * 0.55,
      y: height * 0.38,
      angle: -0.3,
      speed: 2.1,
      baseSpeed: 1.9,
      turnSpeed: 0.055,
      targetX: width * 0.55,
      targetY: height * 0.38,
      swimTime: 0,
      segments: Array.from({ length: KOI_SEGMENTS }, (_, i) => ({
        x: width * 0.55 - i * 11,
        y: height * 0.38,
        width: BODY_PROFILE[i] || 4,
      })),
    };

    let time = 0;

    const render = () => {
      time += 0.02;
      koi.swimTime += 0.085;

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse coordinate interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // 1. RIPPLE RENDERING
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.alpha -= 0.008;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius * 1.3, r.radius * 0.72, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(205, 190, 255, ${r.alpha * 0.35})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      // 2. KOI TARGETING & HYDRODYNAMICS
      const distToMouse = Math.hypot(mouse.x - koi.x, mouse.y - koi.y);
      const isMouseActive = mouse.active && performance.now() - mouse.lastMoveTime < 2800;

      if (isMouseActive) {
        if (distToMouse > 150) {
          koi.targetX = mouse.x;
          koi.targetY = mouse.y;
        } else {
          // Playful orbit around the pointer
          koi.targetX = mouse.x + Math.cos(time * 0.95) * 125;
          koi.targetY = mouse.y + Math.sin(time * 0.95) * 75;
        }
      } else {
        // Natural figure-8 lotus patrol
        koi.targetX = width * 0.52 + Math.cos(time * 0.45) * (width * 0.24);
        koi.targetY = height * 0.4 + Math.sin(time * 0.9) * (height * 0.16);
      }

      // Smooth turning angle
      const targetAngle = Math.atan2(koi.targetY - koi.y, koi.targetX - koi.x);
      let angleDiff = targetAngle - koi.angle;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      koi.angle += angleDiff * koi.turnSpeed;

      // Natural speed acceleration
      const speedMod = 1 + Math.sin(koi.swimTime) * 0.28;
      const catchup = Math.min(2.1, Math.max(1, distToMouse / 200));
      koi.speed = koi.baseSpeed * speedMod * catchup;

      koi.x += Math.cos(koi.angle) * koi.speed;
      koi.y += Math.sin(koi.angle) * koi.speed;

      // Update multi-segment spine wave
      koi.segments[0].x = koi.x;
      koi.segments[0].y = koi.y;

      for (let i = 1; i < KOI_SEGMENTS; i++) {
        const prev = koi.segments[i - 1];
        const curr = koi.segments[i];
        const segDist = 11;
        const wave = Math.sin(koi.swimTime - i * 0.42) * (i * 0.88);

        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        let segAngle = Math.atan2(dy, dx);
        if (i === 1) segAngle = koi.angle + Math.PI;

        curr.x = prev.x + Math.cos(segAngle + wave * 0.05) * segDist;
        curr.y = prev.y + Math.sin(segAngle + wave * 0.05) * segDist;
      }

      // Spawn crystal sparkle from the tail
      if (Math.random() > 0.65 && sparkles.length < 24) {
        const tailSeg = koi.segments[KOI_SEGMENTS - 1];
        sparkles.push({
          x: tailSeg.x + (Math.random() - 0.5) * 14,
          y: tailSeg.y + (Math.random() - 0.5) * 14,
          vx: -Math.cos(koi.angle) * 0.8 + (Math.random() - 0.5) * 0.4,
          vy: -Math.sin(koi.angle) * 0.8 + (Math.random() - 0.5) * 0.4,
          size: Math.random() * 3 + 2,
          alpha: 0.9,
          life: 0,
          maxLife: 45,
          color: Math.random() > 0.5 ? '#f472b6' : '#c084fc',
        });
      }

      // 3. RENDER AMBIENT SPARKLES
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life++;
        s.alpha = Math.max(0, 1 - s.life / s.maxLife);

        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha * 0.75;
        // 4-pointed diamond star
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - s.size);
        ctx.lineTo(s.x + s.size * 0.35, s.y);
        ctx.lineTo(s.x, s.y + s.size);
        ctx.lineTo(s.x - s.size * 0.35, s.y);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // ========================================================
      // 4. RENDER PRISMATIC CRYSTAL-GLASS KOI
      // ========================================================
      ctx.save();

      // Compute flank contour points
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

      // Crystal underwater glow
      ctx.shadowColor = 'rgba(216, 120, 255, 0.55)';
      ctx.shadowBlur = 26;

      // --- A. MULTI-LAYERED CRYSTAL FEATHERED PECTORAL FINS ---
      const pecAngle = koi.angle;
      const pecWave = Math.sin(koi.swimTime * 1.4) * 0.35;
      const leftPecBase = leftPoints[2];
      const rightPecBase = rightPoints[2];

      // Draw 3-layered crystal plumes for Left & Right fins
      const drawCrystalFinPlumes = (baseX: number, baseY: number, dir: number) => {
        const plumes = [
          { len: 40, spread: 0.0, color: 'rgba(244, 114, 182, 0.75)' },
          { len: 34, spread: 0.28, color: 'rgba(192, 132, 252, 0.65)' },
          { len: 27, spread: -0.25, color: 'rgba(147, 197, 253, 0.55)' },
          { len: 20, spread: 0.5, color: 'rgba(255, 255, 255, 0.7)' },
        ];

        plumes.forEach((p) => {
          const plumeAngle = dir + p.spread;
          const tipX = baseX + Math.cos(plumeAngle) * p.len;
          const tipY = baseY + Math.sin(plumeAngle) * p.len;
          const midW = 5.5;

          ctx.beginPath();
          ctx.moveTo(baseX, baseY);
          ctx.lineTo(
            baseX + Math.cos(plumeAngle - 0.2) * (p.len * 0.5) - Math.sin(plumeAngle) * midW,
            baseY + Math.sin(plumeAngle - 0.2) * (p.len * 0.5) + Math.cos(plumeAngle) * midW
          );
          ctx.lineTo(tipX, tipY);
          ctx.lineTo(
            baseX + Math.cos(plumeAngle + 0.2) * (p.len * 0.5) + Math.sin(plumeAngle) * midW,
            baseY + Math.sin(plumeAngle + 0.2) * (p.len * 0.5) - Math.cos(plumeAngle) * midW
          );
          ctx.closePath();

          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
        });
      };

      // Left pectoral fin (crystal plumes)
      drawCrystalFinPlumes(leftPecBase.x, leftPecBase.y, pecAngle + Math.PI * 0.5 + pecWave);
      // Right pectoral fin (crystal plumes)
      drawCrystalFinPlumes(rightPecBase.x, rightPecBase.y, pecAngle - Math.PI * 0.5 - pecWave);

      // --- B. CRYSTAL PELVIC FINS (Segment 8) ---
      const leftPelv = leftPoints[8];
      const rightPelv = rightPoints[8];
      drawCrystalFinPlumes(leftPelv.x, leftPelv.y, pecAngle + Math.PI * 0.6);
      drawCrystalFinPlumes(rightPelv.x, rightPelv.y, pecAngle - Math.PI * 0.6);

      // --- C. SERRATED CRYSTAL DORSAL CREST (Vây lưng gai pha lê) ---
      for (let i = 4; i <= 9; i++) {
        const seg = koi.segments[i];
        const spikeH = Math.sin(((i - 4) / 5) * Math.PI) * 13;
        const norm = koi.angle + Math.PI * 0.5;
        const tipX = seg.x + Math.cos(norm) * spikeH;
        const tipY = seg.y + Math.sin(norm) * spikeH;

        ctx.beginPath();
        ctx.moveTo(seg.x - Math.cos(koi.angle) * 3, seg.y - Math.sin(koi.angle) * 3);
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(seg.x + Math.cos(koi.angle) * 3, seg.y + Math.sin(koi.angle) * 3);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? 'rgba(244, 114, 182, 0.7)' : 'rgba(192, 132, 252, 0.65)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // --- D. BASE CRYSTAL BODY SILHOUETTE ---
      const head = koi.segments[0];
      const headAngle = koi.angle;
      const tailSeg = koi.segments[KOI_SEGMENTS - 1];

      ctx.beginPath();
      // Rounded crystal snout
      ctx.arc(
        head.x + Math.cos(headAngle) * 3,
        head.y + Math.sin(headAngle) * 3,
        head.width * 0.85,
        headAngle - Math.PI * 0.5,
        headAngle + Math.PI * 0.5
      );

      // Left flank
      for (let i = 1; i < KOI_SEGMENTS; i++) {
        const p = leftPoints[i];
        const prev = leftPoints[i - 1];
        ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + p.x) * 0.5, (prev.y + p.y) * 0.5);
      }
      ctx.lineTo(tailSeg.x, tailSeg.y);

      // Right flank
      for (let i = KOI_SEGMENTS - 1; i >= 1; i--) {
        const p = rightPoints[i];
        const prev = rightPoints[i - 1];
        ctx.quadraticCurveTo(p.x, p.y, (p.x + prev.x) * 0.5, (p.y + prev.y) * 0.5);
      }
      ctx.closePath();

      // Translucent luminous crystal body fill
      const crystalGrad = ctx.createLinearGradient(head.x, head.y, tailSeg.x, tailSeg.y);
      crystalGrad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      crystalGrad.addColorStop(0.25, 'rgba(244, 114, 182, 0.78)'); // electric crystal pink
      crystalGrad.addColorStop(0.65, 'rgba(192, 132, 252, 0.72)'); // amethyst crystal purple
      crystalGrad.addColorStop(0.88, 'rgba(129, 140, 248, 0.65)'); // periwinkle
      crystalGrad.addColorStop(1, 'rgba(99, 102, 241, 0.45)');

      ctx.fillStyle = crystalGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // --- E. PRISMATIC CUT-CRYSTAL FACETS MESH (VẢY LĂNG KÍNH PHA LÊ KIM CƯƠNG) ---
      for (let i = 0; i < KOI_SEGMENTS - 1; i++) {
        const s1 = koi.segments[i];
        const s2 = koi.segments[i + 1];
        const l1 = leftPoints[i];
        const l2 = leftPoints[i + 1];
        const r1 = rightPoints[i];
        const r2 = rightPoints[i + 1];

        // Left crystal diamond facet
        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(l1.x, l1.y);
        ctx.lineTo(l2.x, l2.y);
        ctx.lineTo(s2.x, s2.y);
        ctx.closePath();
        ctx.fillStyle = FACET_SHADES[(i * 2) % FACET_SHADES.length];
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 0.75;
        ctx.stroke();

        // Right crystal diamond facet
        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(r1.x, r1.y);
        ctx.lineTo(r2.x, r2.y);
        ctx.lineTo(s2.x, s2.y);
        ctx.closePath();
        ctx.fillStyle = FACET_SHADES[(i * 2 + 1) % FACET_SHADES.length];
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 0.75;
        ctx.stroke();

        // Central spine facet triangle
        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo((l1.x + r1.x) * 0.5, (l1.y + r1.y) * 0.5);
        ctx.lineTo(s2.x, s2.y);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fill();
      }

      // --- F. CRYSTAL HEAD DETAILS & EYES ---
      const eyeOffsetAngle = 0.72;
      const eyeDist = 9.5;
      const leftEyeX = head.x + Math.cos(headAngle + eyeOffsetAngle) * eyeDist;
      const leftEyeY = head.y + Math.sin(headAngle + eyeOffsetAngle) * eyeDist;
      const rightEyeX = head.x + Math.cos(headAngle - eyeOffsetAngle) * eyeDist;
      const rightEyeY = head.y + Math.sin(headAngle - eyeOffsetAngle) * eyeDist;

      // Left faceted eye
      ctx.beginPath();
      ctx.arc(leftEyeX, leftEyeY, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(leftEyeX, leftEyeY, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = '#7c3aed';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(leftEyeX + Math.cos(headAngle) * 0.8, leftEyeY + Math.sin(headAngle) * 0.8, 0.9, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Right faceted eye
      ctx.beginPath();
      ctx.arc(rightEyeX, rightEyeY, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightEyeX, rightEyeY, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = '#7c3aed';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightEyeX + Math.cos(headAngle) * 0.8, rightEyeY + Math.sin(headAngle) * 0.8, 0.9, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Glowing whisker barbels
      const snoutX = head.x + Math.cos(headAngle) * 6;
      const snoutY = head.y + Math.sin(headAngle) * 6;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(snoutX, snoutY);
      ctx.quadraticCurveTo(
        snoutX + Math.cos(headAngle + 0.6) * 8,
        snoutY + Math.sin(headAngle + 0.6) * 8,
        snoutX + Math.cos(headAngle + 0.8) * 14,
        snoutY + Math.sin(headAngle + 0.8) * 14
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(snoutX, snoutY);
      ctx.quadraticCurveTo(
        snoutX + Math.cos(headAngle - 0.6) * 8,
        snoutY + Math.sin(headAngle - 0.6) * 8,
        snoutX + Math.cos(headAngle - 0.8) * 14,
        snoutY + Math.sin(headAngle - 0.8) * 14
      );
      ctx.stroke();

      // --- G. RADIANT CRYSTAL BUTTERFLY TAIL FIN (VÂY ĐUÔI BƯỚM PHA LÊ LỘNG LẪY) ---
      const tailBase = koi.segments[KOI_SEGMENTS - 1];
      const prevTail = koi.segments[KOI_SEGMENTS - 2];
      const tailAngle = Math.atan2(tailBase.y - prevTail.y, tailBase.x - prevTail.x);
      const wag = Math.sin(koi.swimTime * 1.3) * 0.58;

      // Draw multi-feathered crystal plumes forming the butterfly tail
      const tailRays = [
        // Upper Lobe Rays
        { angleOffset: wag + 0.65, len: 48, w: 7, color: 'rgba(244, 114, 182, 0.85)' },
        { angleOffset: wag + 0.48, len: 52, w: 8, color: 'rgba(232, 121, 249, 0.8)' },
        { angleOffset: wag + 0.32, len: 44, w: 7, color: 'rgba(192, 132, 252, 0.75)' },
        { angleOffset: wag + 0.16, len: 32, w: 5, color: 'rgba(147, 197, 253, 0.7)' },
        // Lower Lobe Rays
        { angleOffset: wag - 0.16, len: 32, w: 5, color: 'rgba(147, 197, 253, 0.7)' },
        { angleOffset: wag - 0.32, len: 44, w: 7, color: 'rgba(192, 132, 252, 0.75)' },
        { angleOffset: wag - 0.48, len: 52, w: 8, color: 'rgba(232, 121, 249, 0.8)' },
        { angleOffset: wag - 0.65, len: 48, w: 7, color: 'rgba(244, 114, 182, 0.85)' },
      ];

      tailRays.forEach((r) => {
        const rAngle = tailAngle + r.angleOffset;
        const tipX = tailBase.x + Math.cos(rAngle) * r.len;
        const tipY = tailBase.y + Math.sin(rAngle) * r.len;

        ctx.beginPath();
        ctx.moveTo(tailBase.x, tailBase.y);
        ctx.lineTo(
          tailBase.x + Math.cos(rAngle - 0.1) * (r.len * 0.5) - Math.sin(rAngle) * (r.w * 0.5),
          tailBase.y + Math.sin(rAngle - 0.1) * (r.len * 0.5) + Math.cos(rAngle) * (r.w * 0.5)
        );
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(
          tailBase.x + Math.cos(rAngle + 0.1) * (r.len * 0.5) + Math.sin(rAngle) * (r.w * 0.5),
          tailBase.y + Math.sin(rAngle + 0.1) * (r.len * 0.5) - Math.cos(rAngle) * (r.w * 0.5)
        );
        ctx.closePath();

        ctx.fillStyle = r.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      ctx.restore();

      // ========================================================
      // 5. AMBIENT LOTUS FIREFLIES
      // ========================================================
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

      {/* 5. Canvas Ripple Lens & Luminous Crystal Koi Fish Overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
