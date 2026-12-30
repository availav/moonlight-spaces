import React, { useEffect, useRef } from 'react';

function getCurrentTheme() {
  const month = new Date().getMonth(); // 0 = Jan ... 11 = Dec
  if (month === 11 || month === 0) return 'snow';
  if (month === 1 || month === 2) return 'holi';
  if (month === 9 || month === 10) return 'diwali';
  return null;
}

const HOLI_COLORS = [
  '#E06384', // gulal rose
  '#E6A93B', // marigold yellow
  '#45A89A', // festive teal
  '#9D6BC2', // soft purple
  '#E87A4F'  // coral orange
];

const DIWALI_COLORS = [
  '#FFD479', // warm gold
  '#F5A623', // amber
  '#FFF1C9', // champagne white
  '#E8835C'  // copper spark
];

// Helper: Draw a 6-pointed snowflake
function drawSnowflake(ctx, x, y, r, angle, opacity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.shadowColor = 'rgba(28, 27, 25, 0.22)';
  ctx.shadowBlur = 3;
  ctx.lineWidth = Math.max(1, r * 0.14);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.stroke();

    // Small side branches near tip
    const b1 = -r * 0.62;
    const bLen = r * 0.32;
    ctx.beginPath();
    ctx.moveTo(0, b1);
    ctx.lineTo(-bLen, b1 - bLen * 0.65);
    ctx.moveTo(0, b1);
    ctx.lineTo(bLen, b1 - bLen * 0.65);
    ctx.stroke();

    ctx.rotate(Math.PI / 3);
  }
  ctx.restore();
}

// Helper: Draw a water balloon with highlight & knot
function drawBalloon(ctx, b) {
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(Math.sin(b.wobble) * 0.12);

  // Knot at bottom
  ctx.fillStyle = b.color;
  ctx.beginPath();
  ctx.moveTo(-3, b.r * 1.15);
  ctx.lineTo(3, b.r * 1.15);
  ctx.lineTo(0, b.r * 0.92);
  ctx.closePath();
  ctx.fill();

  // Balloon body (slightly oval teardrop)
  ctx.globalAlpha = 0.72;
  ctx.fillStyle = b.color;
  ctx.beginPath();
  ctx.ellipse(0, 0, b.r * 0.88, b.r * 1.05, 0, 0, Math.PI * 2);
  ctx.fill();

  // Glossy shine highlight
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-b.r * 0.3, -b.r * 0.34, b.r * 0.2, b.r * 0.36, -0.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Helper: Create a color splash patch when two balloons collide
function createSplash(x, y, color) {
  const blobs = Array.from({ length: 14 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 28 + 4;
    return {
      ox: Math.cos(angle) * dist,
      oy: Math.sin(angle) * dist,
      r: Math.random() * 10 + 4
    };
  });
  return { x, y, color, alpha: 0.42, radius: 18, blobs };
}

export default function SeasonalEffect({ forceTheme = null }) {
  const canvasRef = useRef(null);
  const activeTheme = forceTheme || getCurrentTheme();

  useEffect(() => {
    if (!activeTheme) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // ------------------------------------------------------------------
    // 1. SNOW — 6-pointed rotating snowflakes
    // ------------------------------------------------------------------
    if (activeTheme === 'snow') {
      const flakes = Array.from({ length: 34 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 6 + 6, // larger 6–12px snowflake radius
        speedY: Math.random() * 0.7 + 0.45,
        drift: Math.random() * 0.5 - 0.25,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        opacity: Math.random() * 0.35 + 0.55
      }));

      const draw = () => {
        ctx.clearRect(0, 0, width, height);
        for (const f of flakes) {
          drawSnowflake(ctx, f.x, f.y, f.r, f.angle, f.opacity);
          f.y += f.speedY;
          f.x += f.drift + Math.sin(f.y * 0.015) * 0.3;
          f.angle += f.spin;

          if (f.y > height + 20) {
            f.y = -20;
            f.x = Math.random() * width;
          }
          if (f.x > width + 20) f.x = -20;
          if (f.x < -20) f.x = width + 20;
        }
        animationId = requestAnimationFrame(draw);
      };
      draw();
    }

    // ------------------------------------------------------------------
    // 2. HOLI — Floating balloons that collide & burst into color patches
    // ------------------------------------------------------------------
    if (activeTheme === 'holi') {
      const spawnBalloon = () => {
        const fromLeft = Math.random() > 0.5;
        return {
          x: fromLeft ? Math.random() * (width * 0.8) : Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 7 + 13,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.2,
          wobble: Math.random() * Math.PI * 2,
          color: HOLI_COLORS[Math.floor(Math.random() * HOLI_COLORS.length)]
        };
      };

      const balloons = Array.from({ length: 12 }, spawnBalloon);
      const splashes = [];

      const draw = () => {
        ctx.clearRect(0, 0, width, height);

        // Draw fading color splash patches behind balloons
        for (let i = splashes.length - 1; i >= 0; i--) {
          const s = splashes[i];
          ctx.save();
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
          for (const blob of s.blobs) {
            ctx.beginPath();
            ctx.arc(s.x + blob.ox, s.y + blob.oy, blob.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          s.alpha -= 0.0022;
          s.radius += 0.08;
          if (s.alpha <= 0) splashes.splice(i, 1);
        }

        // Move & draw balloons
        for (const b of balloons) {
          b.x += b.vx;
          b.y += b.vy;
          b.wobble += 0.03;

          if (b.x < -30) b.x = width + 30;
          if (b.x > width + 30) b.x = -30;
          if (b.y < -30) b.y = height + 30;
          if (b.y > height + 30) b.y = -30;

          drawBalloon(ctx, b);
        }

        // Check balloon-to-balloon collisions -> create color splash patch
        for (let i = 0; i < balloons.length; i++) {
          for (let j = i + 1; j < balloons.length; j++) {
            const a = balloons[i];
            const b = balloons[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);

            if (dist < a.r + b.r) {
              const midX = (a.x + b.x) / 2;
              const midY = (a.y + b.y) / 2;
              splashes.push(createSplash(midX, midY, a.color));
              splashes.push(createSplash(midX + 6, midY - 6, b.color));

              // Respawn both balloons at edges so they keep colliding cleanly
              Object.assign(a, spawnBalloon(), {
                x: Math.random() > 0.5 ? -20 : width + 20,
                y: Math.random() * height
              });
              Object.assign(b, spawnBalloon(), {
                x: Math.random() * width,
                y: height + 20
              });
            }
          }
        }

        animationId = requestAnimationFrame(draw);
      };
      draw();
    }

    // ------------------------------------------------------------------
    // 3. DIWALI — 3–4 Skyshots launching & bursting into golden sprinkles
    // ------------------------------------------------------------------
    if (activeTheme === 'diwali') {
      const rockets = [];
      const sparks = [];
      let launchTimer = 0;

      const launchRocket = () => {
        rockets.push({
          x: Math.random() * (width * 0.72) + width * 0.14,
          y: height + 10,
          targetY: Math.random() * (height * 0.34) + height * 0.12,
          speed: Math.random() * 2.5 + 5.5,
          color: DIWALI_COLORS[Math.floor(Math.random() * DIWALI_COLORS.length)],
          trail: []
        });
      };

      const burst = (x, y, baseColor) => {
        const sparkCount = 46;
        for (let i = 0; i < sparkCount; i++) {
          const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.15;
          const speed = Math.random() * 3.2 + 1.2;
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: Math.random() * 0.012 + 0.01,
            size: Math.random() * 2.2 + 1.2,
            color:
              Math.random() > 0.35
                ? baseColor
                : DIWALI_COLORS[Math.floor(Math.random() * DIWALI_COLORS.length)]
          });
        }
      };

      // Launch initial pair right away so user sees it instantly
      launchRocket();
      setTimeout(() => {
        if (rockets.length < 4) launchRocket();
      }, 450);

      const draw = () => {
        ctx.clearRect(0, 0, width, height);

        launchTimer++;
        if (launchTimer > 85 && rockets.length < 4) {
          launchRocket();
          launchTimer = 0;
        }

        // Update & draw rising rockets
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 10) r.trail.shift();

          // Glowing trail
          for (let t = 0; t < r.trail.length; t++) {
            const pt = r.trail[t];
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, (t / r.trail.length) * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 212, 121, ${(t / r.trail.length) * 0.65})`;
            ctx.fill();
          }

          // Rocket head
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = r.color;
          ctx.shadowColor = r.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;

          r.y -= r.speed;

          if (r.y <= r.targetY) {
            burst(r.x, r.y, r.color);
            rockets.splice(i, 1);
          }
        }

        // Update & draw firework sprinkle sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.045; // light gravity droop
          s.vx *= 0.985;
          s.alpha -= s.decay;

          if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        animationId = requestAnimationFrame(draw);
      };
      draw();
    }

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeTheme]);

  if (!activeTheme) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none"
    />
  );
}