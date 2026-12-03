import { useEffect, useState } from 'react';

export default function Confetti({ trigger }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!trigger) return;

    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      color: ['#3b82f6', '#a855f7', '#22c55e', '#eab308', '#ef4444'][
        Math.floor(Math.random() * 5)
      ],
      size: Math.random() * 8 + 4
    }));

    const createTimer = setTimeout(() => setParticles(newParticles), 0);
    const clearTimer = setTimeout(() => setParticles([]), 3000);
    return () => {
      clearTimeout(createTimer);
      clearTimeout(clearTimer);
    };
  }, [trigger]);

  if (!particles.length) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-fall"
          style={{
            left: `${p.left}%`,
            top: '-10px',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: '50%',
            animationDelay: `${p.delay}s`,
            animationDuration: '2s'
          }}
        />
      ))}
    </div>
  );
}