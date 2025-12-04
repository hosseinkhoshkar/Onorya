import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  originalX: number;
  originalY: number;
  autonomousVx: number;
  autonomousVy: number;
}

export function NeuronBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const nodesRef = useRef<Node[]>([]);
  const animationRef = useRef<number | undefined>(undefined);
  const lastMouseMoveRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initNodes();
    };

    const initNodes = () => {
      const nodeCount = Math.floor((canvas.width * canvas.height) / 12000);
      nodesRef.current = Array.from({ length: nodeCount }, (_, i) => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        return {
          x,
          y,
          originalX: x,
          originalY: y,
          vx: 0,
          vy: 0,
          autonomousVx: (Math.random() - 0.5) * 0.3,
          autonomousVy: (Math.random() - 0.5) * 0.3,
        };
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      lastMouseMoveRef.current = Date.now();
    };

    const drawNodes = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const nodes = nodesRef.current;
      const mouse = mouseRef.current;
      const timeSinceMouseMove = Date.now() - lastMouseMoveRef.current;

      nodes.forEach((node) => {
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 200;

        if (dist < maxDist && dist > 0 && timeSinceMouseMove < 100) {
          const force = (maxDist - dist) / maxDist;
          node.vx -= (dx / dist) * force * 0.3;
          node.vy -= (dy / dist) * force * 0.3;
        }

        const returnToOriginalX = node.originalX - node.x;
        const returnToOriginalY = node.originalY - node.y;
        const returnDist = Math.sqrt(
          returnToOriginalX * returnToOriginalX +
            returnToOriginalY * returnToOriginalY
        );

        if (returnDist > 1) {
          const returnForce = 0.02;
          node.vx += returnToOriginalX * returnForce;
          node.vy += returnToOriginalY * returnForce;
        }

        node.vx += node.autonomousVx * 0.3;
        node.vy += node.autonomousVy * 0.3;

        node.x += node.vx;
        node.y += node.vy;

        node.vx *= 0.92;
        node.vy *= 0.92;

        const maxDistFromOriginal = 50;
        const distFromOriginal = Math.sqrt(
          Math.pow(node.x - node.originalX, 2) +
            Math.pow(node.y - node.originalY, 2)
        );

        if (distFromOriginal > maxDistFromOriginal) {
          const angle = Math.atan2(
            node.y - node.originalY,
            node.x - node.originalX
          );
          node.x = node.originalX + Math.cos(angle) * maxDistFromOriginal;
          node.y = node.originalY + Math.sin(angle) * maxDistFromOriginal;
        }

        if (
          Math.abs(node.x - node.originalX) < 30 &&
          Math.abs(node.y - node.originalY) < 30
        ) {
          if (Math.random() < 0.005) {
            node.autonomousVx = (Math.random() - 0.5) * 0.3;
            node.autonomousVy = (Math.random() - 0.5) * 0.3;
          }
        }
      });

      nodes.forEach((node, i) => {
        nodes.slice(i + 1).forEach((otherNode) => {
          const dx = otherNode.x - node.x;
          const dy = otherNode.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const opacity = (1 - dist / 150) * 0.3;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.stroke();
          }
        });
      });

      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.fillStyle = "rgba(139, 92, 246, 0.7)";
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = "rgba(139, 92, 246, 0.3)";
        ctx.arc(node.x, node.y, 8, 0, Math.PI * 2);
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(drawNodes);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    canvas.addEventListener("mousemove", handleMouseMove);
    drawNodes();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("mousemove", handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-10"
      style={{ opacity: 0.6 }}
    />
  );
}
