import { StepShell } from './StepShell';
import { GuideSpeech } from './GuideSpeech';
import { Button } from '@/components/ui/button';
import { DIALOGUE } from '../../story/dialogue';
import { Heart } from 'lucide-react';

interface EndingStepProps {
  onRestart: () => void;
}

export function EndingStep({ onRestart }: EndingStepProps) {
  // Split the ending message to separate the main message from the final wish
  const endingParts = DIALOGUE.ending.split('\n\n');
  const mainMessage = endingParts[0];
  const valentineWish = endingParts[1];

  return (
    <StepShell>
      <div className="text-center space-y-8">
        <h1 className="page-title flex items-center justify-center gap-3">
          <Heart className="w-10 h-10 text-primary fill-primary animate-pulse" />
          Roadmap to Sharon's Heart
          <Heart className="w-10 h-10 text-primary fill-primary animate-pulse" />
        </h1>
        
        <GuideSpeech message={mainMessage} />

        {valentineWish && (
          <p className="text-2xl md:text-3xl font-semibold text-primary animate-fade-in mt-6">
            {valentineWish}
          </p>
        )}

        <div className="space-y-4 animate-fade-in">
          <div className="text-6xl animate-bounce">
            🎉 💕 🎊
          </div>
          
          <Button 
            onClick={onRestart}
            size="lg"
            variant="outline"
            className="btn-secondary mt-8"
          >
            Start Over
          </Button>
        </div>

        <footer className="mt-16 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} · Built with <Heart className="inline w-4 h-4 text-primary fill-primary" /> using{' '}
            <a 
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </StepShell>
  );
}
