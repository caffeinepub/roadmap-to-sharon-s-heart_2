import { useState } from 'react';
import { StepShell } from './StepShell';
import { GuideSpeech } from './GuideSpeech';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { validateAnswer } from '../../story/quizLogic';
import { DIALOGUE } from '../../story/dialogue';
import { Laugh } from 'lucide-react';

interface QuizLevelStepProps {
  level: number;
  question: string;
  onSuccess: () => void;
}

export function QuizLevelStep({ level, question, onSuccess }: QuizLevelStepProps) {
  const [answer, setAnswer] = useState('');
  const [showError, setShowError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateAnswer(level, answer)) {
      setShowError(false);
      setShowSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 1500);
    } else {
      setShowError(true);
      setShowSuccess(false);
    }
  };

  const getSuccessMessage = () => {
    if (level === 1) return DIALOGUE.level1Success;
    if (level === 2) return DIALOGUE.level2Success;
    return DIALOGUE.level3Success;
  };

  return (
    <StepShell>
      <div className="text-center space-y-8">
        <h1 className="page-title">Roadmap to Sharon's Heart ♥️</h1>
        
        {showSuccess ? (
          <GuideSpeech message={getSuccessMessage()} />
        ) : showError ? (
          <div className="space-y-4">
            <GuideSpeech 
              message={
                <div className="flex items-center justify-center gap-3">
                  <Laugh className="w-8 h-8 text-destructive animate-bounce" />
                  <span>{DIALOGUE.wrongAnswer}</span>
                  <Laugh className="w-8 h-8 text-destructive animate-bounce" />
                </div>
              } 
            />
          </div>
        ) : (
          <GuideSpeech message={`Level ${level}: ${question}`} />
        )}

        {!showSuccess && (
          <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
            <Input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Your answer..."
              className="text-center text-lg quiz-input"
              autoFocus
            />
            <Button 
              type="submit"
              size="lg"
              className="btn-primary"
              disabled={!answer.trim()}
            >
              Submit Answer
            </Button>
          </form>
        )}
      </div>
    </StepShell>
  );
}
