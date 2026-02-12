import { useState } from 'react';
import { StepShell } from './StepShell';
import { GuideSpeech } from './GuideSpeech';
import { Button } from '@/components/ui/button';
import { DIALOGUE } from '../../story/dialogue';
import { useNoButtonDodge } from './useNoButtonDodge';

interface ValentinePromptStepProps {
  onYes: () => void;
}

export function ValentinePromptStep({ onYes }: ValentinePromptStepProps) {
  const [noClickCount, setNoClickCount] = useState(0);
  const [message, setMessage] = useState(DIALOGUE.valentineQuestion);
  const { noButtonRef, isDodging } = useNoButtonDodge();

  const noMessages = [
    DIALOGUE.noResponse1,
    DIALOGUE.noResponse2,
    DIALOGUE.noResponse3,
    DIALOGUE.noResponse4,
    DIALOGUE.noResponse5
  ];

  const handleNoClick = () => {
    if (!isDodging && noClickCount < 5) {
      const newCount = noClickCount + 1;
      setNoClickCount(newCount);
      setMessage(noMessages[newCount - 1]);
    }
  };

  // Calculate button sizes based on no clicks
  const yesScale = 1 + (noClickCount * 0.3);
  const noOpacity = noClickCount >= 5 ? 0 : 1;
  const noPointerEvents = noClickCount >= 5 ? 'none' : 'auto';

  return (
    <StepShell>
      <div className="text-center space-y-8">
        <h1 className="page-title">Roadmap to Sharon's Heart ♥️</h1>
        
        <GuideSpeech message={message} />

        <div className="relative flex gap-4 justify-center items-center min-h-[80px]">
          <Button 
            onClick={onYes}
            size="lg"
            className="btn-primary transition-all duration-300"
            style={{
              transform: `scale(${yesScale})`,
              zIndex: 10
            }}
          >
            Yes
          </Button>
          
          <Button 
            ref={noButtonRef}
            onClick={handleNoClick}
            size="lg"
            variant="outline"
            className="btn-secondary transition-all duration-300"
            style={{
              opacity: noOpacity,
              pointerEvents: noPointerEvents as any
            }}
          >
            No
          </Button>
        </div>

        {isDodging && (
          <p className="text-sm text-muted-foreground animate-pulse">
            Oops! The button is shy... 😊
          </p>
        )}
      </div>
    </StepShell>
  );
}
