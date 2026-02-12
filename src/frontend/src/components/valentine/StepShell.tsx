import { ReactNode } from 'react';

interface StepShellProps {
  children: ReactNode;
}

export function StepShell({ children }: StepShellProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 step-container">
      <div className="w-full max-w-2xl step-content">
        {children}
      </div>
    </div>
  );
}
