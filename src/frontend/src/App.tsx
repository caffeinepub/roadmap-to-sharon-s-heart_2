import { useState } from 'react';
import { IntroStep } from './components/valentine/IntroStep';
import { ContinueJourneyStep } from './components/valentine/ContinueJourneyStep';
import { QuizLevelStep } from './components/valentine/QuizLevelStep';
import { TreasureStep } from './components/valentine/TreasureStep';
import { ValentinePromptStep } from './components/valentine/ValentinePromptStep';
import { EndingStep } from './components/valentine/EndingStep';
import { HeartFloodEffect } from './components/valentine/HeartFloodEffect';
import { DIALOGUE } from './story/dialogue';

type Step = 
  | 'intro'
  | 'continue'
  | 'challenge-intro'
  | 'level1'
  | 'level2'
  | 'level3'
  | 'treasure'
  | 'valentine-prompt'
  | 'ending';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('intro');
  const [treasureActivated, setTreasureActivated] = useState(false);

  const handleIntroComplete = () => {
    setCurrentStep('continue');
  };

  const handleContinueYes = () => {
    setCurrentStep('challenge-intro');
  };

  const handleChallengeIntroComplete = () => {
    setCurrentStep('level1');
  };

  const handleLevel1Success = () => {
    setCurrentStep('level2');
  };

  const handleLevel2Success = () => {
    setCurrentStep('level3');
  };

  const handleLevel3Success = () => {
    setCurrentStep('treasure');
  };

  const handleTreasureActivated = () => {
    setTreasureActivated(true);
  };

  const handleTreasureComplete = () => {
    setCurrentStep('valentine-prompt');
  };

  const handleValentineYes = () => {
    setCurrentStep('ending');
  };

  const handleRestart = () => {
    setCurrentStep('intro');
    setTreasureActivated(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {treasureActivated && <HeartFloodEffect />}
      
      {currentStep === 'intro' && (
        <IntroStep onComplete={handleIntroComplete} />
      )}

      {currentStep === 'continue' && (
        <ContinueJourneyStep onYes={handleContinueYes} />
      )}

      {currentStep === 'challenge-intro' && (
        <IntroStep 
          message={DIALOGUE.challengeIntro}
          onComplete={handleChallengeIntroComplete}
        />
      )}

      {currentStep === 'level1' && (
        <QuizLevelStep
          level={1}
          question={DIALOGUE.level1Question}
          onSuccess={handleLevel1Success}
        />
      )}

      {currentStep === 'level2' && (
        <QuizLevelStep
          level={2}
          question={DIALOGUE.level2Question}
          onSuccess={handleLevel2Success}
        />
      )}

      {currentStep === 'level3' && (
        <QuizLevelStep
          level={3}
          question={DIALOGUE.level3Question}
          onSuccess={handleLevel3Success}
        />
      )}

      {currentStep === 'treasure' && (
        <TreasureStep
          onActivate={handleTreasureActivated}
          onComplete={handleTreasureComplete}
          isActivated={treasureActivated}
        />
      )}

      {currentStep === 'valentine-prompt' && (
        <ValentinePromptStep onYes={handleValentineYes} />
      )}

      {currentStep === 'ending' && (
        <EndingStep onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;
