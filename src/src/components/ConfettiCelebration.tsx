import React, { useEffect, useState } from 'react';

export const ConfettiCelebration: React.FC = () => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; size: number; rotation: number; speedX: number; speedY: number }>>([]);

  useEffect(() => {
    const colors = ['#f59e0b', '#10b981', '#06b6d4', '#ec4899', '#8b5cf6', '#f43f5e', '#3b82f6'];
    const newParticles = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      x: 50 + (Math.random() * 40 - 20),
      y: 40 + (Math.random() * 20 - 10),
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 12 + 8,
      rotation: Math.random() * 360,
      speedX: (Math.random() - 0.5) * 80,
      speedY: (Math.random() - 0.8) * 90,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-md animate-bounce"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            transform: `rotate(${p.rotation}deg)`,
            transition: 'all 1.5s cubic-bezier(0.25, 1, 0.5, 1)',
            opacity: 0.9,
            boxShadow: `0 0 10px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
};
