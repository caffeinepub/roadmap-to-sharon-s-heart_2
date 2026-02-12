import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  left: number;
  delay: number;
  duration: number;
  emoji: string;
}

export function HeartFloodEffect() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const emojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞'];
    
    // Initial burst
    const initialHearts: Heart[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 2,
      emoji: emojis[Math.floor(Math.random() * emojis.length)]
    }));
    
    setHearts(initialHearts);

    // Continuous spawning
    const interval = setInterval(() => {
      setHearts(prev => {
        const newHeart: Heart = {
          id: Date.now() + Math.random(),
          left: Math.random() * 100,
          delay: 0,
          duration: 4 + Math.random() * 2,
          emoji: emojis[Math.floor(Math.random() * emojis.length)]
        };
        
        // Keep only recent hearts to prevent memory issues
        const recentHearts = prev.slice(-50);
        return [...recentHearts, newHeart];
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="heart-flood-container">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  );
}
