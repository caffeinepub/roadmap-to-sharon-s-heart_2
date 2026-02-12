import { ReactNode } from 'react';

interface GuideSpeechProps {
  message: string | ReactNode;
  showGuide?: boolean;
}

export function GuideSpeech({ message, showGuide = true }: GuideSpeechProps) {
  return (
    <div className="flex flex-col items-center gap-6 animate-fade-in">
      {showGuide && (
        <div className="guide-avatar">
          <img 
            src="/assets/generated/guide-man.dim_512x512.png" 
            alt="Guide"
            className="w-32 h-32 object-contain drop-shadow-xl"
          />
        </div>
      )}
      <div className="speech-bubble">
        <div className="text-lg leading-relaxed">
          {message}
        </div>
      </div>
    </div>
  );
}
