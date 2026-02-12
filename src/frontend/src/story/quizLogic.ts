export function validateLevel1(answer: string): boolean {
  const normalized = answer.trim().toLowerCase();
  return normalized === 'liz';
}

export function validateLevel2(answer: string): boolean {
  const normalized = answer.trim().toLowerCase();
  const validAnswers = [
    'july 29',
    'july 29 2023'
  ];
  return validAnswers.includes(normalized);
}

export function validateLevel3(answer: string): boolean {
  const normalized = answer.trim().toLowerCase();
  return normalized === 'liz';
}

export function validateAnswer(level: number, answer: string): boolean {
  switch (level) {
    case 1:
      return validateLevel1(answer);
    case 2:
      return validateLevel2(answer);
    case 3:
      return validateLevel3(answer);
    default:
      return false;
  }
}
