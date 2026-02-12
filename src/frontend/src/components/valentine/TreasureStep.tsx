import { StepShell } from './StepShell';
import { GuideSpeech } from './GuideSpeech';
import { Button } from '@/components/ui/button';
import { DIALOGUE } from '../../story/dialogue';

interface TreasureStepProps {
  onActivate: () => void;
  onComplete: () => void;
  isActivated: boolean;
}

export function TreasureStep({ onActivate, onComplete, isActivated }: TreasureStepProps) {
  const handleTreasureClick = () => {
    if (!isActivated) {
      onActivate();
    }
  };

  return (
    <StepShell>
      <div className="text-center space-y-8">
        <h1 className="page-title">Roadmap to Sharon's Heart ♥️</h1>
        
        <GuideSpeech 
          message={isActivated ? DIALOGUE.treasurePost : DIALOGUE.treasurePre} 
        />

        {!isActivated ? (
          <div 
            className="treasure-container animate-fade-in cursor-pointer"
            onClick={handleTreasureClick}
          >
            <img 
              src="/assets/generated/treasure-chest.dim_768x768.png"
              alt="Treasure Chest"
              className="treasure-image"
            />
            <p className="text-sm text-muted-foreground mt-4 animate-pulse">
              Click to open the treasure
            </p>
          </div>
        ) : (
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
