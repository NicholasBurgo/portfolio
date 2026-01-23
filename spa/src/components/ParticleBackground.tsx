import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const particlesRef = useRef<any[]>([]);
  const codeBubblesRef = useRef<any[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let cx = width / 2;
    let cy = height / 2;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      cx = width / 2;
      cy = height / 2;
    };

    resize();
    window.addEventListener("resize", resize);

    // Gravity well properties (home page only)
    const gravityWell = {
      x: cx,
      y: cy,
      radiusX: 350,
      radiusY: 70,
      strength: 0.01,
      eventHorizonX: 350,
      eventHorizonY: 70,
    };

    const PARTICLE_COUNT = 60;
    const CODE_BUBBLE_COUNT = 8;
    const codeSymbols = ["()", "{}", "[]", "<>"];
    const codeTechs = [
      "React",
      "FastAPI",
      "PostgreSQL",
      "C#",
      "Unity",
      "Blender",
      "Lua",
      "HTML",
      "CSS",
      "JavaScript",
      "SQL",
    ];

    function randomBetween(a: number, b: number) {
      return a + Math.random() * (b - a);
    }

    function resetCodeBubble(bubble: any, index: number) {
      const totalBubbles = CODE_BUBBLE_COUNT;
      const angleStep = (2 * Math.PI) / totalBubbles;
      const angle = angleStep * index + Math.random() * angleStep * 0.3;

      const spawnDistance = Math.max(width, height) * (0.45 + Math.random() * 0.1);

      bubble.x = Math.cos(angle) * spawnDistance;
      bubble.y = Math.sin(angle) * spawnDistance;
      bubble.z = randomBetween(0.8, 1.2);

      const useSymbol = Math.random() < 0.4;
      bubble.text = useSymbol
        ? codeSymbols[Math.floor(Math.random() * codeSymbols.length)]
        : codeTechs[Math.floor(Math.random() * codeTechs.length)];

      bubble.size = randomBetween(25, 32);
      bubble.opacity = randomBetween(0.25, 0.45);

      const speed = randomBetween(0.3, 0.6);
      const angleToCenter = Math.atan2(-bubble.y, -bubble.x);
      const tangentialAngle = angleToCenter + Math.PI / 2;

      bubble.vx =
        Math.cos(angleToCenter) * speed * 0.35 +
        Math.cos(tangentialAngle) * speed * 0.65;
      bubble.vy =
        Math.sin(angleToCenter) * speed * 0.35 +
        Math.sin(tangentialAngle) * speed * 0.65;
    }

    function resetParticle(p: any) {
      // Spawn particles from all four sides for constant stream
      const spawnSide = Math.floor(Math.random() * 4);

      let spawnX, spawnY;

      if (spawnSide === 0) {
        spawnX = -(width * 0.45 + Math.random() * width * 0.1);
        spawnY = (Math.random() - 0.5) * height * 0.6;
      } else if (spawnSide === 1) {
        spawnX = width * 0.45 + Math.random() * width * 0.1;
        spawnY = (Math.random() - 0.5) * height * 0.6;
      } else if (spawnSide === 2) {
        spawnX = (Math.random() - 0.5) * width * 0.6;
        spawnY = -(height * 0.45 + Math.random() * height * 0.1);
      } else {
        spawnX = (Math.random() - 0.5) * width * 0.6;
        spawnY = height * 0.45 + Math.random() * height * 0.1;
      }

      p.x = spawnX;
      p.y = spawnY;
      p.z = randomBetween(0.5, 1.5);
      p.size = randomBetween(0.5, 1.5);
      p.opacity = randomBetween(0.3, 0.8);
      p.speed = randomBetween(0.0002, 0.0008);
      p.twinkle = randomBetween(0, 1);
      p.twinkleSpeed = randomBetween(0.01, 0.04);

      const colorChoice = Math.random();
      if (colorChoice < 0.4) {
        p.color = "#4fc3f7";
      } else if (colorChoice < 0.7) {
        p.color = "#ffffff";
      } else if (colorChoice < 0.85) {
        p.color = "#81d4fa";
      } else {
        p.color = "#b3e5fc";
      }

      const speed = randomBetween(0.3, 0.6);
      const angleToCenter = Math.atan2(-p.y, -p.x);
      const tangentialAngle = angleToCenter + Math.PI / 2;

      p.vx =
        Math.cos(angleToCenter) * speed * 0.35 +
        Math.cos(tangentialAngle) * speed * 0.65;
      p.vy =
        Math.sin(angleToCenter) * speed * 0.35 +
        Math.sin(tangentialAngle) * speed * 0.65;
    }

    // Initialize particles
    let particles: any[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p: any = {};
      resetParticle(p);

      if (i < PARTICLE_COUNT * 0.6) {
        const progress = 0.2 + Math.random() * 0.6;
        p.x *= 1 - progress * 0.7;
        p.y *= 1 - progress * 0.7;

        if (typeof p.vx !== 'number' || isNaN(p.vx) || !isFinite(p.vx)) {
          p.vx = 0;
        }
        if (typeof p.vy !== 'number' || isNaN(p.vy) || !isFinite(p.vy)) {
          p.vy = 0;
        }

        const currentSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 0.5;
        const angleToCenter = Math.atan2(-p.y, -p.x);
        const tangentialAngle = angleToCenter + Math.PI / 2;

        const newVx =
          Math.cos(angleToCenter) * currentSpeed * 0.35 +
          Math.cos(tangentialAngle) * currentSpeed * 0.65;
        const newVy =
          Math.sin(angleToCenter) * currentSpeed * 0.35 +
          Math.sin(tangentialAngle) * currentSpeed * 0.65;

        if (isFinite(newVx) && isFinite(newVy)) {
          p.vx = newVx;
          p.vy = newVy;
        } else {
          resetParticle(p);
        }
      }

      particles.push(p);
    }
    particlesRef.current = particles;

    // Initialize code bubbles
    let codeBubbles: any[] = [];
    for (let i = 0; i < CODE_BUBBLE_COUNT; i++) {
      const bubble: any = {};
      resetCodeBubble(bubble, i);

      if (i < CODE_BUBBLE_COUNT * 0.5) {
        const progress = 0.3 + Math.random() * 0.5;
        bubble.x *= 1 - progress * 0.6;
        bubble.y *= 1 - progress * 0.6;

        const currentSpeed = Math.sqrt(bubble.vx * bubble.vx + bubble.vy * bubble.vy);
        const angleToCenter = Math.atan2(-bubble.y, -bubble.x);
        const tangentialAngle = angleToCenter + Math.PI / 2;

        bubble.vx =
          Math.cos(angleToCenter) * currentSpeed * 0.35 +
          Math.cos(tangentialAngle) * currentSpeed * 0.65;
        bubble.vy =
          Math.sin(angleToCenter) * currentSpeed * 0.35 +
          Math.sin(tangentialAngle) * currentSpeed * 0.65;
      }

      codeBubbles.push(bubble);
    }
    codeBubblesRef.current = codeBubbles;

    function isPointInOval(px: number, py: number, ox: number, oy: number, rx: number, ry: number) {
      const dx = px - ox;
      const dy = py - oy;
      return (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1;
    }

    function applyGravityWell(p: any): boolean {
      gravityWell.x = cx;
      gravityWell.y = cy;

      const screenX = cx + p.x;
      const screenY = cy + p.y;

      const dx = gravityWell.x - screenX;
      const dy = gravityWell.y - screenY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const maxDistance = Math.max(width, height) * 0.6;

      if (distance > 0 && distance < maxDistance) {
        if (typeof p.vx !== 'number' || isNaN(p.vx) || !isFinite(p.vx)) {
          p.vx = 0;
        }
        if (typeof p.vy !== 'number' || isNaN(p.vy) || !isFinite(p.vy)) {
          p.vy = 0;
        }
        
        const currentSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 0.5;
        const angleToBlackHole = Math.atan2(dy, dx);
        const tangentialAngle = angleToBlackHole + Math.PI / 2;
        const spiralInward = 0.35;
        const spiralTangential = 0.65;

        const targetVx =
          Math.cos(angleToBlackHole) * currentSpeed * spiralInward +
          Math.cos(tangentialAngle) * currentSpeed * spiralTangential;
        const targetVy =
          Math.sin(angleToBlackHole) * currentSpeed * spiralInward +
          Math.sin(tangentialAngle) * currentSpeed * spiralTangential;

        p.vx = p.vx * 0.95 + targetVx * 0.05;
        p.vy = p.vy * 0.95 + targetVy * 0.05;

        if (isNaN(p.vx) || !isFinite(p.vx)) p.vx = targetVx;
        if (isNaN(p.vy) || !isFinite(p.vy)) p.vy = targetVy;

        const newSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (newSpeed > 0 && isFinite(newSpeed) && isFinite(currentSpeed)) {
          p.vx = (p.vx / newSpeed) * currentSpeed;
          p.vy = (p.vy / newSpeed) * currentSpeed;
        }

        if (isNaN(p.vx) || !isFinite(p.vx) || isNaN(p.vy) || !isFinite(p.vy)) {
          resetParticle(p);
          return false;
        }

        if (
          isPointInOval(
            screenX,
            screenY,
            gravityWell.x,
            gravityWell.y,
            gravityWell.eventHorizonX,
            gravityWell.eventHorizonY
          )
        ) {
          resetParticle(p);
          return false;
        }
      }

      return true;
    }

    function draw() {
      if (!ctx || !canvas) {
        const newCtx = canvas?.getContext("2d");
        if (!newCtx) {
          if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
          }
          return;
        }
        ctx = newCtx;
      }
      
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        if (!applyGravityWell(p)) {
          continue;
        }

        if (typeof p.vx !== 'number' || isNaN(p.vx) || !isFinite(p.vx)) {
          p.vx = 0;
        }
        if (typeof p.vy !== 'number' || isNaN(p.vy) || !isFinite(p.vy)) {
          p.vy = 0;
        }
        
        const maxVelocity = 10;
        p.vx = Math.max(-maxVelocity, Math.min(maxVelocity, p.vx));
        p.vy = Math.max(-maxVelocity, Math.min(maxVelocity, p.vy));
        
        p.x += p.vx;
        p.y += p.vy;
        p.twinkle += p.twinkleSpeed;

        const screenX = cx + p.x;
        const screenY = cy + p.y;
        if (
          screenX < -50 ||
          screenX > width + 50 ||
          screenY < -50 ||
          screenY > height + 50
        ) {
          resetParticle(p);
          continue;
        }

        const perspective = 1 / p.z;
        const px = cx + p.x * perspective;
        const py = cy + p.y * perspective;
        const scale = (0.4 + 2 / p.z) * p.size;

        const twinkleAlpha = 0.3 + 0.7 * Math.sin(p.twinkle);
        const finalAlpha = p.opacity * (1.6 - p.z) * twinkleAlpha;

        const speed = Math.sqrt((p.vx || 0) ** 2 + (p.vy || 0) ** 2);
        if (speed > 0.1) {
          ctx.globalAlpha = finalAlpha * 0.2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px - (p.vx || 0) * 5, py - (p.vy || 0) * 5);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        ctx.globalAlpha = Math.max(0, Math.min(1, finalAlpha));
        ctx.beginPath();
        ctx.arc(px, py, scale, 0, 2 * Math.PI);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10 * (1.6 - p.z) * twinkleAlpha;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (p.opacity > 0.4 && scale > 1.2) {
          ctx.globalAlpha = finalAlpha * 0.2;
          ctx.beginPath();
          ctx.arc(px, py, scale * 2, 0, 2 * Math.PI);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
      }

      // Draw code bubbles
      for (let i = codeBubbles.length - 1; i >= 0; i--) {
        const bubble = codeBubbles[i];

        const screenX = cx + bubble.x;
        const screenY = cy + bubble.y;
        const dx = gravityWell.x - screenX;
        const dy = gravityWell.y - screenY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = Math.max(width, height) * 0.6;

        if (distance > 0 && distance < maxDistance) {
          if (typeof bubble.vx !== 'number' || isNaN(bubble.vx) || !isFinite(bubble.vx)) {
            bubble.vx = 0;
          }
          if (typeof bubble.vy !== 'number' || isNaN(bubble.vy) || !isFinite(bubble.vy)) {
            bubble.vy = 0;
          }

          const currentSpeed = Math.sqrt(bubble.vx * bubble.vx + bubble.vy * bubble.vy) || 0.5;
          const angleToBlackHole = Math.atan2(dy, dx);
          const tangentialAngle = angleToBlackHole + Math.PI / 2;
          const spiralInward = 0.35;
          const spiralTangential = 0.65;

          const targetVx =
            Math.cos(angleToBlackHole) * currentSpeed * spiralInward +
            Math.cos(tangentialAngle) * currentSpeed * spiralTangential;
          const targetVy =
            Math.sin(angleToBlackHole) * currentSpeed * spiralInward +
            Math.sin(tangentialAngle) * currentSpeed * spiralTangential;

          if (isNaN(targetVx) || !isFinite(targetVx) || isNaN(targetVy) || !isFinite(targetVy)) {
            resetCodeBubble(bubble, i);
            continue;
          }

          bubble.vx = bubble.vx * 0.95 + targetVx * 0.05;
          bubble.vy = bubble.vy * 0.95 + targetVy * 0.05;

          if (isNaN(bubble.vx) || !isFinite(bubble.vx)) bubble.vx = targetVx;
          if (isNaN(bubble.vy) || !isFinite(bubble.vy)) bubble.vy = targetVy;

          const newSpeed = Math.sqrt(bubble.vx * bubble.vx + bubble.vy * bubble.vy);
          if (newSpeed > 0 && isFinite(newSpeed) && isFinite(currentSpeed)) {
            bubble.vx = (bubble.vx / newSpeed) * currentSpeed;
            bubble.vy = (bubble.vy / newSpeed) * currentSpeed;
          }

          if (isNaN(bubble.vx) || !isFinite(bubble.vx) || isNaN(bubble.vy) || !isFinite(bubble.vy)) {
            resetCodeBubble(bubble, i);
            continue;
          }

          if (
            isPointInOval(
              screenX,
              screenY,
              gravityWell.x,
              gravityWell.y,
              gravityWell.eventHorizonX,
              gravityWell.eventHorizonY
            )
          ) {
            resetCodeBubble(bubble, i);
            continue;
          }
        }

        if (typeof bubble.vx !== 'number' || isNaN(bubble.vx) || !isFinite(bubble.vx)) {
          bubble.vx = 0;
        }
        if (typeof bubble.vy !== 'number' || isNaN(bubble.vy) || !isFinite(bubble.vy)) {
          bubble.vy = 0;
        }
        
        const maxBubbleVelocity = 10;
        bubble.vx = Math.max(-maxBubbleVelocity, Math.min(maxBubbleVelocity, bubble.vx));
        bubble.vy = Math.max(-maxBubbleVelocity, Math.min(maxBubbleVelocity, bubble.vy));
        
        bubble.x += bubble.vx;
        bubble.y += bubble.vy;

        if (
          screenX < -100 ||
          screenX > width + 100 ||
          screenY < -100 ||
          screenY > height + 100
        ) {
          resetCodeBubble(bubble, i);
          continue;
        }

        const perspective = 1 / bubble.z;
        const bx = cx + bubble.x * perspective;
        const by = cy + bubble.y * perspective;
        const bubbleRadius = bubble.size * perspective;

        ctx.globalAlpha = bubble.opacity * 0.2;
        ctx.fillStyle = "rgba(79, 195, 247, 0.1)";
        ctx.beginPath();
        ctx.arc(bx, by, bubbleRadius, 0, 2 * Math.PI);
        ctx.fill();

        ctx.globalAlpha = bubble.opacity * 0.4;
        ctx.strokeStyle = "#4fc3f7";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, by, bubbleRadius, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.globalAlpha = bubble.opacity * 0.8;
        ctx.fillStyle = "#ffffff";
        ctx.font = `${Math.floor(bubbleRadius * 0.6)}px 'Inter', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(bubble.text, bx, by);
      }

      ctx.globalAlpha = 1;
      animationFrameRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        pointerEvents: "none",
      }}
    />
  );
}
