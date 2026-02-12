import { useState, useEffect } from 'react';
import { StepShell } from './StepShell';
import { GuideSpeech } from './GuideSpeech';
import { Button } from '@/components/ui/button';
import { DIALOGUE } from '../../story/dialogue';

interface IntroStepProps {
  message?: string;
  onComplete: () => void;
}

export function IntroStep({ message = DIALOGUE.intro, onComplete }: IntroStepProps) {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <StepShell>
      <div className="text-center space-y-8">
        <h1 className="page-title">Roadmap to Sharon's Heart ♥️</h1>
        <GuideSpeech message={message} />
        {showButton && (
          <div className="animate-fade-in">
            <Button 
              onClick={onComplete}
              size="lg"
              className="btn-primary"
            >
              Continue
            </Button>
          </div>
        )}
      </div>
    </StepShell>
  );
}
