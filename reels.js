/**
 * Akshay's Portfolio — Calm Generative Motion Reel Engine
 * Renders 7 distinct, smooth 60fps motion design reels inside <canvas>
 * elements so the Motion Videos section plays seamlessly offline and online
 * until Akshay drops in his real .mp4 / .webm files.
 */

(function () {
  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function drawGrain(ctx, w, h, alpha = 0.04) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#ffffff";
    const step = 18;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        if ((x * 13 + y * 29) % 17 < 3) {
          ctx.fillRect(x, y, 1.5, 1.5);
        }
      }
    }
    ctx.restore();
  }

  function renderShowreel(ctx, w, h, t) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#1d201d");
    grad.addColorStop(0.55, "#28302a");
    grad.addColorStop(1, "#2a231e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const g1x = w * (0.28 + Math.sin(t * 0.45) * 0.14);
    const g1y = h * (0.38 + Math.cos(t * 0.35) * 0.12);
    const r1 = Math.max(w, h) * 0.55;
    const rg1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, r1);
    rg1.addColorStop(0, "rgba(130, 152, 134, 0.36)");
    rg1.addColorStop(1, "rgba(130, 152, 134, 0)");
    ctx.fillStyle = rg1;
    ctx.fillRect(0, 0, w, h);

    const g2x = w * (0.76 + Math.cos(t * 0.4) * 0.12);
    const g2y = h * (0.66 + Math.sin(t * 0.5) * 0.1);
    const rg2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, r1 * 0.85);
    rg2.addColorStop(0, "rgba(186, 128, 102, 0.34)");
    rg2.addColorStop(1, "rgba(186, 128, 102, 0)");
    ctx.fillStyle = rg2;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.5;
    const base = Math.min(w, h);

    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 4; i++) {
      const radius = base * (0.21 + i * 0.082);
      const start = t * (0.35 + i * 0.09) * (i % 2 === 0 ? 1 : -1) + i * 1.1;
      const span = Math.PI * (0.6 + 0.35 * Math.sin(t * 0.7 + i));
      ctx.beginPath();
      ctx.arc(0, 0, radius, start, start + span);
      ctx.strokeStyle =
        i % 2 === 0 ? "rgba(242, 239, 232, 0.28)" : "rgba(189, 134, 110, 0.42)";
      ctx.lineWidth = i === 1 ? 2 : 1.1;
      ctx.stroke();
    }

    const orbX = Math.cos(t * 0.65) * base * 0.29;
    const orbY = Math.sin(t * 0.65) * base * 0.18;
    const orbGrad = ctx.createRadialGradient(orbX - 8, orbY - 8, 2, orbX, orbY, base * 0.068);
    orbGrad.addColorStop(0, "#f5f1e8");
    orbGrad.addColorStop(1, "#9aa99b");
    ctx.beginPath();
    ctx.arc(orbX, orbY, base * 0.062, 0, Math.PI * 2);
    ctx.fillStyle = orbGrad;
    ctx.fill();

    ctx.save();
    ctx.rotate(Math.sin(t * 0.5) * 0.28 - 0.18);
    ctx.fillStyle = "rgba(184, 126, 102, 0.85)";
    ctx.beginPath();
    ctx.roundRect(-base * 0.22, -base * 0.022, base * 0.18, base * 0.044, base * 0.022);
    ctx.fill();
    ctx.restore();

    const phrases = ["MOTION", "STILLNESS", "RHYTHM", "CRAFT"];
    const phase = (t * 0.34) % phrases.length;
    const idx = Math.floor(phase);
    const local = phase - idx;
    const alpha = Math.sin(Math.min(1, local) * Math.PI);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = `rgba(246, 244, 239, ${0.88 * alpha})`;
    ctx.font = `300 ${Math.max(16, base * 0.092)}px "Fraunces", Georgia, serif`;
    ctx.fillText(phrases[idx], 0, -base * 0.225 + Math.sin(local * Math.PI) * -5);
    ctx.restore();

    ctx.strokeStyle = "rgba(246, 244, 239, 0.14)";
    ctx.lineWidth = 1;
    const pad = Math.min(w, h) * 0.08;
    ctx.beginPath();
    ctx.moveTo(pad, h * 0.5);
    ctx.lineTo(pad + 14, h * 0.5);
    ctx.moveTo(w - pad - 14, h * 0.5);
    ctx.lineTo(w - pad, h * 0.5);
    ctx.stroke();

    drawGrain(ctx, w, h, 0.045);
  }

  function renderKineticType(ctx, w, h, t) {
    ctx.fillStyle = "#1c1d1a";
    ctx.fillRect(0, 0, w, h);

    const bandY = h * (0.5 + Math.sin(t * 0.45) * 0.08);
    const rg = ctx.createRadialGradient(w * 0.5, bandY, 10, w * 0.5, bandY, w * 0.6);
    rg.addColorStop(0, "rgba(110, 127, 114, 0.28)");
    rg.addColorStop(1, "rgba(28, 29, 26, 0)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    const rows = [
      { word: "QUIET  ·  RHYTHM  ·  FORM  ·  ", y: 0.24, speed: 36, serif: true, size: 0.125, color: "rgba(242, 239, 232, 0.22)" },
      { word: "Kinetic  Type  Study  ", y: 0.51, speed: -28, serif: true, size: 0.17, color: "#f3f0e8", italic: true },
      { word: "TEMPO  ·  EASE  ·  PAUSE  ·  ", y: 0.78, speed: 42, serif: false, size: 0.09, color: "rgba(181, 122, 99, 0.72)" }
    ];

    ctx.strokeStyle = "rgba(242, 239, 232, 0.1)";
    ctx.lineWidth = 1;
    [0.36, 0.65].forEach((r) => {
      ctx.beginPath();
      ctx.moveTo(0, h * r);
      ctx.lineTo(w, h * r);
      ctx.stroke();
    });

    rows.forEach((row, i) => {
      const fs = Math.max(16, h * row.size);
      ctx.font = `${row.italic ? "italic " : ""}300 ${fs}px ${row.serif ? '"Fraunces", Georgia, serif' : '"Plus Jakarta Sans", sans-serif'}`;
      ctx.fillStyle = row.color;
      ctx.textBaseline = "middle";
      const tw = ctx.measureText(row.word).width;
      const shift = (((t * row.speed) % tw) + tw) % tw;
      const yPos = h * row.y + Math.sin(t * 0.9 + i) * 4;
      for (let x = -shift - tw; x < w + tw; x += tw) {
        ctx.fillText(row.word, x, yPos);
      }
    });

    const cx = w * (0.2 + 0.6 * easeInOutSine((Math.sin(t * 0.6) + 1) * 0.5));
    ctx.fillStyle = "#b57a63";
    ctx.fillRect(cx, h * 0.42, 2.5, h * 0.18);

    drawGrain(ctx, w, h, 0.04);
  }

  function renderSolisFluid(ctx, w, h, t) {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#ede8dd");
    bg.addColorStop(1, "#dce3dc");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const sunX = w * (0.68 + Math.sin(t * 0.25) * 0.05);
    const sunY = h * (0.31 + Math.cos(t * 0.3) * 0.04);
    const sunR = Math.min(w, h) * 0.16;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, sunR * 1.4);
    sunGrad.addColorStop(0, "rgba(218, 165, 134, 0.9)");
    sunGrad.addColorStop(0.7, "rgba(218, 165, 134, 0.32)");
    sunGrad.addColorStop(1, "rgba(218, 165, 134, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 1.4, 0, Math.PI * 2);
    ctx.fill();

    const layers = [
      { base: 0.48, amp: 0.075, freq: 2.1, speed: 0.55, color: "rgba(155, 173, 157, 0.55)" },
      { base: 0.6, amp: 0.068, freq: 2.6, speed: -0.45, color: "rgba(110, 127, 114, 0.62)" },
      { base: 0.72, amp: 0.058, freq: 1.9, speed: 0.68, color: "rgba(181, 122, 99, 0.42)" },
      { base: 0.83, amp: 0.045, freq: 2.9, speed: -0.35, color: "rgba(56, 68, 60, 0.72)" }
    ];

    layers.forEach((L, idx) => {
      ctx.beginPath();
      ctx.moveTo(0, h);
      const steps = 48;
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const p = (i / steps) * Math.PI * L.freq;
        const y =
          h * L.base +
          Math.sin(p + t * L.speed + idx * 1.2) * h * L.amp +
          Math.cos(p * 0.6 - t * L.speed * 0.7) * h * L.amp * 0.45;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = L.color;
      ctx.fill();
    });

    ctx.save();
    ctx.translate(w * 0.24, h * 0.85);
    ctx.rotate(Math.sin(t * 0.5) * 0.05);
    ctx.strokeStyle = "rgba(38, 43, 38, 0.45)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-18, -h * 0.28, 16, -h * 0.54);
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const ly = -h * (0.18 + i * 0.1);
      const dir = i % 2 === 0 ? 1 : -1;
      ctx.save();
      ctx.translate(Math.sin(i) * 4, ly);
      ctx.rotate(dir * (0.55 + Math.sin(t * 0.7 + i) * 0.04));
      ctx.fillStyle = i === 3 ? "rgba(181, 122, 99, 0.5)" : "rgba(95, 114, 99, 0.48)";
      ctx.beginPath();
      ctx.ellipse(dir * 18, 0, 20, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    drawGrain(ctx, w, h, 0.03);
  }

  function renderOrbitalLoop(ctx, w, h, t) {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    bg.addColorStop(0, "#2b302d");
    bg.addColorStop(1, "#181a18");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.5;
    const base = Math.min(w, h);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.setLineDash([4, 8]);
    [0.18, 0.3, 0.42].forEach((r, i) => {
      ctx.beginPath();
      ctx.ellipse(0, 0, base * r * 1.4, base * r * 0.62, -0.22 + i * 0.08, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(235, 230, 219, 0.16)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.setLineDash([]);

    const bodies = [
      { rx: 0.42 * 1.4, ry: 0.42 * 0.62, speed: 0.55, offset: 0.2, tilt: -0.06, size: 0.055, c1: "#f5f1e8", c2: "#8f9e90" },
      { rx: 0.3 * 1.4, ry: 0.3 * 0.62, speed: -0.82, offset: 2.1, tilt: -0.14, size: 0.042, c1: "#e6b8a0", c2: "#9d624d" },
      { rx: 0.18 * 1.4, ry: 0.18 * 0.62, speed: 1.15, offset: 4.0, tilt: -0.22, size: 0.032, c1: "#e3e8e2", c2: "#586a5c" },
      { rx: 0.42 * 1.4, ry: 0.42 * 0.62, speed: 0.55, offset: 3.35, tilt: -0.06, size: 0.028, c1: "#f1e8dc", c2: "#8b8378" }
    ].map((b) => {
      const a = t * b.speed + b.offset;
      const x = Math.cos(a) * base * b.rx;
      const y = Math.sin(a) * base * b.ry;
      const z = Math.sin(a);
      return { ...b, x, y, z, drawR: base * b.size * (0.85 + 0.32 * (z + 1) * 0.5) };
    });

    const core = {
      x: 0,
      y: 0,
      z: 0,
      drawR: base * 0.115,
      c1: "#d9d4c9",
      c2: "#4d524c"
    };

    const all = [...bodies, core].sort((a, b) => a.z - b.z);
    all.forEach((p) => {
      const g = ctx.createRadialGradient(p.x - p.drawR * 0.32, p.y - p.drawR * 0.35, p.drawR * 0.08, p.x, p.y, p.drawR);
      g.addColorStop(0, p.c1);
      g.addColorStop(1, p.c2);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.drawR, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    });

    ctx.beginPath();
    ctx.ellipse(0, 0, base * 0.3 * 1.4, base * 0.3 * 0.62, -0.14, 0, Math.PI);
    ctx.strokeStyle = "rgba(246, 244, 239, 0.32)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.restore();
    drawGrain(ctx, w, h, 0.04);
  }

  function renderMonolithTitles(ctx, w, h, t) {
    ctx.fillStyle = "#e9e3d8";
    ctx.fillRect(0, 0, w, h);

    const beamX = w * ((Math.sin(t * 0.38) * 0.5 + 0.5) * 1.2 - 0.1);
    const beam = ctx.createLinearGradient(beamX - w * 0.18, 0, beamX + w * 0.18, h);
    beam.addColorStop(0, "rgba(255, 252, 244, 0)");
    beam.addColorStop(0.5, "rgba(255, 250, 238, 0.72)");
    beam.addColorStop(1, "rgba(255, 252, 244, 0)");
    ctx.fillStyle = beam;
    ctx.fillRect(0, 0, w, h);

    const count = 6;
    const gap = w * 0.04;
    const colW = (w - gap * (count + 1)) / count;
    const colors = ["#c8bfb1", "#6e7f72", "#b57a63", "#404540", "#9aa89b", "#d3cabd"];

    for (let i = 0; i < count; i++) {
      const x = gap + i * (colW + gap);
      const lift = Math.sin(t * 0.65 + i * 0.85) * h * 0.065;
      const topY = h * (0.31 + (i % 3) * 0.08) + lift;
      const colH = h - topY + 20;

      ctx.fillStyle = "rgba(38, 39, 35, 0.1)";
      ctx.fillRect(x + 12, topY + 14, colW, colH);

      ctx.fillStyle = colors[i];
      ctx.fillRect(x, topY, colW, colH);

      ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
      ctx.fillRect(x, topY, 2, colH);
    }

    ctx.strokeStyle = "rgba(34, 35, 32, 0.24)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.06, h * 0.245);
    ctx.lineTo(w * 0.94, h * 0.245);
    ctx.stroke();

    ctx.fillStyle = "#2b2c28";
    ctx.font = `400 ${Math.max(10, h * 0.032)}px "JetBrains Mono", monospace`;
    ctx.textBaseline = "bottom";
    ctx.fillText("MONOLITH  /  SEQUENCE 04", w * 0.06, h * 0.228);

    ctx.textAlign = "right";
    const frameNum = String(Math.floor((t * 24) % 999)).padStart(3, "0");
    ctx.fillText(`FR.${frameNum}`, w * 0.94, h * 0.228);
    ctx.textAlign = "left";

    drawGrain(ctx, w, h, 0.035);
  }

  /**
   * Reel 05: Verve Identity — Geometric Logo & Shape Morph
   */
  function renderMorphEmblem(ctx, w, h, t) {
    // Soft warm parchment background
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#f2eee6");
    bg.addColorStop(1, "#e7e1d5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle drafting grid
    ctx.strokeStyle = "rgba(50, 54, 48, 0.06)";
    ctx.lineWidth = 1;
    const gridStep = Math.max(24, Math.min(w, h) * 0.12);
    for (let x = (w % gridStep) * 0.5; x < w; x += gridStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = (h % gridStep) * 0.5; y < h; y += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const cx = w * 0.5;
    const cy = h * 0.5;
    const base = Math.min(w, h);
    const cycle = (t * 0.5) % 4;
    const seg = Math.floor(cycle);
    const frac = easeInOutCubic(cycle - seg);

    ctx.save();
    ctx.translate(cx, cy);

    // Outer optical guide ring
    ctx.strokeStyle = "rgba(99, 117, 104, 0.35)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, base * 0.31, 0, Math.PI * 2);
    ctx.stroke();

    // Tick marks around compass guide
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + t * 0.15;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * base * 0.31, Math.sin(a) * base * 0.31);
      ctx.lineTo(Math.cos(a) * base * 0.34, Math.sin(a) * base * 0.34);
      ctx.strokeStyle = i % 3 === 0 ? "rgba(176, 116, 93, 0.65)" : "rgba(42, 44, 40, 0.2)";
      ctx.stroke();
    }

    // Morphing main shape (smoothly transitions between rounded square, circle, diamond, capsule)
    const sizes = [
      { w: 0.36, h: 0.36, r: 0.05, rot: 0 },
      { w: 0.36, h: 0.36, r: 0.18, rot: Math.PI * 0.25 },
      { w: 0.44, h: 0.24, r: 0.12, rot: Math.PI * 0.5 },
      { w: 0.28, h: 0.28, r: 0.02, rot: Math.PI * 0.75 }
    ];
    const from = sizes[seg];
    const to = sizes[(seg + 1) % sizes.length];
    const lerp = (a, b) => a + (b - a) * frac;

    const mw = lerp(from.w, to.w) * base;
    const mh = lerp(from.h, to.h) * base;
    const mr = lerp(from.r, to.r) * base;
    const rot = lerp(from.rot, to.rot);

    ctx.save();
    ctx.rotate(rot);
    ctx.fillStyle = "#637568";
    ctx.beginPath();
    ctx.roundRect(-mw * 0.5, -mh * 0.5, mw, mh, Math.min(mr, Math.min(mw, mh) * 0.5));
    ctx.fill();
    ctx.restore();

    // Inner counter-rotating terracotta leaf/arch cutout
    ctx.save();
    ctx.rotate(-rot * 1.2);
    ctx.fillStyle = "#b0745d";
    ctx.beginPath();
    ctx.arc(0, 0, base * (0.08 + Math.sin(t * 1.5) * 0.012), 0, Math.PI * 2);
    ctx.fill();

    // Cream focal dot
    ctx.fillStyle = "#f6f4ef";
    ctx.beginPath();
    ctx.arc(base * 0.05, -base * 0.04, base * 0.024, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Subtle wordmark beneath emblem
    ctx.textAlign = "center";
    ctx.fillStyle = "#2a2c28";
    ctx.font = `400 ${Math.max(10, base * 0.042)}px "JetBrains Mono", monospace`;
    ctx.fillText("VERVE  ·  MARK 05", 0, base * 0.42);
    ctx.restore();

    drawGrain(ctx, w, h, 0.03);
  }

  /**
   * Reel 06: Tempo Audio — UI & Product Motion System
   */
  function renderProductReel(ctx, w, h, t) {
    // Deep matte slate-sage studio stage
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#1f2321");
    grad.addColorStop(1, "#2d2824");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const base = Math.min(w, h);
    const cx = w * 0.5;
    const cy = h * 0.52;

    // Soft ambient backlight
    const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, base * 0.72);
    glow.addColorStop(0, "rgba(143, 163, 148, 0.28)");
    glow.addColorStop(1, "rgba(31, 35, 33, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Back offset card (subtle parallax)
    const bx = cx - base * 0.24 + Math.sin(t * 0.7) * 8;
    const by = cy - base * 0.24 + Math.cos(t * 0.6) * 5;
    ctx.fillStyle = "rgba(246, 244, 239, 0.07)";
    ctx.strokeStyle = "rgba(246, 244, 239, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bx, by, base * 0.62, base * 0.42, 16);
    ctx.fill();
    ctx.stroke();

    // Primary modular UI card
    const cardW = base * 0.92;
    const cardH = base * 0.46;
    const cardX = cx - cardW * 0.5 + Math.cos(t * 0.55) * 6;
    const cardY = cy - cardH * 0.5 + Math.sin(t * 0.75) * 5;

    ctx.fillStyle = "rgba(246, 244, 239, 0.94)";
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 18);
    ctx.fill();

    // Card header pills
    ctx.fillStyle = "#637568";
    ctx.beginPath();
    ctx.arc(cardX + cardW * 0.09, cardY + cardH * 0.24, base * 0.032, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#2b2d28";
    ctx.font = `500 ${Math.max(10, base * 0.044)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = "middle";
    ctx.fillText("Tempo Focus", cardX + cardW * 0.15, cardY + cardH * 0.24);

    ctx.fillStyle = "#b0745d";
    ctx.beginPath();
    ctx.roundRect(cardX + cardW * 0.76, cardY + cardH * 0.17, cardW * 0.17, cardH * 0.14, 999);
    ctx.fill();

    // Live animated waveform bars
    const bars = 18;
    const barAreaW = cardW * 0.82;
    const barStartX = cardX + cardW * 0.09;
    const barCenterY = cardY + cardH * 0.62;
    const step = barAreaW / bars;

    for (let i = 0; i < bars; i++) {
      const wave =
        0.25 +
        0.75 *
          Math.abs(
            Math.sin(t * 2.2 + i * 0.42) * 0.65 + Math.cos(t * 1.4 - i * 0.28) * 0.35
          );
      const bh = Math.max(6, cardH * 0.38 * wave);
      ctx.fillStyle = i % 5 === 2 ? "#b0745d" : i > 11 ? "#c7c2b6" : "#637568";
      ctx.beginPath();
      ctx.roundRect(barStartX + i * step, barCenterY - bh * 0.5, step * 0.58, bh, 4);
      ctx.fill();
    }

    // Bottom floating status bar chip
    const progress = (t * 0.18) % 1;
    const trackW = cardW * 0.82;
    ctx.fillStyle = "rgba(42, 44, 40, 0.12)";
    ctx.beginPath();
    ctx.roundRect(barStartX, cardY + cardH * 0.86, trackW, 4, 2);
    ctx.fill();

    ctx.fillStyle = "#637568";
    ctx.beginPath();
    ctx.roundRect(barStartX, cardY + cardH * 0.86, trackW * progress, 4, 2);
    ctx.fill();

    drawGrain(ctx, w, h, 0.04);
  }

  const RENDERERS = {
    showreel: renderShowreel,
    "kinetic-type": renderKineticType,
    "solis-fluid": renderSolisFluid,
    "orbital-loop": renderOrbitalLoop,
    "monolith-titles": renderMonolithTitles,
    "morph-emblem": renderMorphEmblem,
    "product-reel": renderProductReel
  };

  class MotionReel {
    constructor(canvas, reelId, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.reelId = reelId;
      this.duration = options.duration || 38;
      this.loop = options.loop !== undefined ? options.loop : true;
      this.speed = options.speed || 1;
      this.onTimeUpdate = options.onTimeUpdate || null;
      this.currentTime = options.startTime || 0;
      this.playing = false;
      this.rafId = null;
      this.lastTs = null;
      this.width = 640;
      this.height = 360;

      this.resize = this.resize.bind(this);
      this.tick = this.tick.bind(this);

      this.resize();
      this.drawFrame();

      this.ro = new ResizeObserver(this.resize);
      this.ro.observe(this.canvas);
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = rect.width;
      this.height = rect.height;
      this.canvas.width = Math.round(rect.width * dpr);
      this.canvas.height = Math.round(rect.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.drawFrame();
    }

    drawFrame() {
      const fn = RENDERERS[this.reelId] || RENDERERS.showreel;
      fn(this.ctx, this.width, this.height, this.currentTime);
    }

    tick(ts) {
      if (!this.playing) return;
      if (this.lastTs === null) this.lastTs = ts;
      const dt = Math.min((ts - this.lastTs) / 1000, 0.08) * this.speed;
      this.lastTs = ts;

      this.currentTime += dt;
      if (this.currentTime >= this.duration) {
        if (this.loop) {
          this.currentTime = this.currentTime % this.duration;
        } else {
          this.currentTime = this.duration;
          this.playing = false;
        }
      }

      this.drawFrame();
      if (this.onTimeUpdate) {
        this.onTimeUpdate(this.currentTime, this.duration, this.playing);
      }

      if (this.playing) {
        this.rafId = requestAnimationFrame(this.tick);
      }
    }

    play() {
      if (this.playing) return;
      this.playing = true;
      this.lastTs = null;
      this.rafId = requestAnimationFrame(this.tick);
    }

    pause() {
      this.playing = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.lastTs = null;
    }

    seek(sec) {
      this.currentTime = Math.max(0, Math.min(this.duration, sec));
      this.drawFrame();
      if (this.onTimeUpdate) {
        this.onTimeUpdate(this.currentTime, this.duration, this.playing);
      }
    }

    setSpeed(mult) {
      this.speed = Math.max(0.25, Math.min(4, Number(mult) || 1));
    }

    setReel(reelId, duration) {
      this.reelId = reelId;
      this.duration = duration || 38;
      this.currentTime = 0;
      this.drawFrame();
      if (this.onTimeUpdate) {
        this.onTimeUpdate(this.currentTime, this.duration, this.playing);
      }
    }

    destroy() {
      this.pause();
      if (this.ro) this.ro.disconnect();
    }
  }

  window.MotionReel = MotionReel;
})();
