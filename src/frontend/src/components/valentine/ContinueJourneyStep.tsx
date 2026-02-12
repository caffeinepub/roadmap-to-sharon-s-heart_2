import { useState } from 'react';
import { StepShell } from './StepShell';
import { GuideSpeech } from './GuideSpeech';
import { Button } from '@/components/ui/button';
import { DIALOGUE } from '../../story/dialogue';

interface ContinueJourneyStepProps {
  onYes: () => void;
}

export function ContinueJourneyStep({ onYes }: ContinueJourneyStepProps) {
  const [showNoMessage, setShowNoMessage] = useState(false);

  const handleNo = () => {
    setShowNoMessage(true);
  };

  const message = showNoMessage 
    ? DIALOGUE.continueNo 
    : `${DIALOGUE.continueGreeting}\n\n${DIALOGUE.continueQuestion}`;

  return (
    <StepShell>
      <div className="text-center space-y-8">
        <h1 className="page-title">Roadmap to Sharon's Heart ♥️</h1>
        <GuideSpeech 
          message={message} 
        />
        <div className="flex gap-4 justify-center animate-fade-in">
          <Button 
            onClick={onYes}
            size="lg"
            className="btn-primary"
          >
            Yes
          </Button>
          <Button 
            onClick={handleNo}
            size="lg"
            variant="outline"
            className="btn-secondary"
          >
            No
          </Button>
        </div>
      </div>
    </StepShell>
  );
}
