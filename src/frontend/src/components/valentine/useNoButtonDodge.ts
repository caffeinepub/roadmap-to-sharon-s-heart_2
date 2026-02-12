import { useRef, useEffect, useState } from 'react';

export function useNoButtonDodge() {
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [isDodging, setIsDodging] = useState(false);
  const originalPosition = useRef<{ top: number; left: number } | null>(null);
  const hasDodged = useRef(false);

  useEffect(() => {
    const button = noButtonRef.current;
    if (!button || dodgeCount >= 5) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (dodgeCount >= 5 || hasDodged.current) return;

      const rect = button.getBoundingClientRect();
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(
        Math.pow(e.clientX - buttonCenterX, 2) + 
        Math.pow(e.clientY - buttonCenterY, 2)
      );

      // If cursor is within 100px, dodge
      if (distance < 100) {
        // Capture original position on first dodge
        if (!originalPosition.current) {
          originalPosition.current = {
            top: rect.top,
            left: rect.left
          };
        }

        hasDodged.current = true;
        setIsDodging(true);
        
        // Calculate dodge direction away from cursor
        const angle = Math.atan2(buttonCenterY - e.clientY, buttonCenterX - e.clientX);
        
        // Reduced dodge distance: 60-100px from original position
        const dodgeRadius = 60 + Math.random() * 40;
        
        // Calculate new position relative to ORIGINAL position
        const originalCenterX = originalPosition.current.left + rect.width / 2;
        const originalCenterY = originalPosition.current.top + rect.height / 2;
        
        const targetX = originalCenterX + Math.cos(angle) * dodgeRadius;
        const targetY = originalCenterY + Math.sin(angle) * dodgeRadius;

        // Clamp to viewport with padding to keep button fully visible
        const padding = 20;
        const maxX = window.innerWidth - rect.width - padding;
        const maxY = window.innerHeight - rect.height - padding;
        const clampedX = Math.max(padding, Math.min(targetX - rect.width / 2, maxX));
        const clampedY = Math.max(padding, Math.min(targetY - rect.height / 2, maxY));

        button.style.position = 'fixed';
        button.style.left = `${clampedX}px`;
        button.style.top = `${clampedY}px`;
        button.style.transition = 'all 0.3s ease-out';

        setDodgeCount(prev => {
          const newCount = prev + 1;
          
          // Return to original position after 5 dodges
          if (newCount >= 5 && originalPosition.current) {
            setTimeout(() => {
              if (button) {
                button.style.position = '';
                button.style.left = '';
                button.style.top = '';
                button.style.transition = '';
                setIsDodging(false);
              }
            }, 500);
          }
          
          return newCount;
        });

        // Reset dodge detection after delay to allow next dodge
        setTimeout(() => {
          setIsDodging(false);
          hasDodged.current = false;
        }, 600);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [dodgeCount]);

  return { noButtonRef, isDodging };
}
