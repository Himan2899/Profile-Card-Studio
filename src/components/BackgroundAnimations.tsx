import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface FloatingShape {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
}

export const BackgroundAnimations = () => {
  const [shapes, setShapes] = useState<FloatingShape[]>([]);

  useEffect(() => {
    const colors = [
      "var(--aurora-purple)",
      "var(--aurora-pink)", 
      "var(--aurora-cyan)",
      "var(--aurora-blue)",
      "var(--aurora-green)"
    ];

    const newShapes: FloatingShape[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 200 + 50,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 10 + 10
    }));

    setShapes(newShapes);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Animated Aurora Background */}
      <div className="absolute inset-0 bg-aurora animate-aurora-flow opacity-20" />
      
      {/* Floating Shapes */}
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full blur-xl"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: `${shape.size}px`,
            height: `${shape.size}px`,
            background: `radial-gradient(circle, hsl(${shape.color} / 0.3) 0%, transparent 70%)`
          }}
          animate={{
            x: [0, 100, -100, 0],
            y: [0, -100, 100, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Glowing Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--aurora-cyan) / 0.4) 0%, transparent 70%)",
          filter: "blur(20px)"
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--aurora-pink) / 0.4) 0%, transparent 70%)",
          filter: "blur(25px)"
        }}
        animate={{
          scale: [1.2, 0.8, 1.2],
          opacity: [0.4, 0.7, 0.4]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 gap-4 h-full">
          {Array.from({ length: 144 }, (_, i) => (
            <motion.div
              key={i}
              className="border border-primary/20"
              animate={{
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.01
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};