/**
 * Returns a randomized copy of an array using Fisher-Yates shuffle
 */
export const shuffleArray = array => {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

/**
 * Calculates score with bonus points for streaks and remaining time
 */
export const calculateScore = ({
  isCorrect,
  streak = 0,
  timeRemainingSeconds = 0,
  basePoints = 100,
}) => {
  if (!isCorrect) return 0;
  // +100 base, +10 per streak point up to 50, +2 per remaining second
  const streakBonus = Math.min(streak * 10, 50);
  const timeBonus = Math.max(0, timeRemainingSeconds * 2);
  return basePoints + streakBonus + timeBonus;
};

/**
 * Maps percentage score to developer seniority title and badge styling
 */
export const getRankTitle = percentage => {
  if (percentage >= 90) {
    return {
      title: 'Principal Architect 🏆',
      message: 'Flawless execution! You command total mastery of the language runtime.',
      badgeClass: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    };
  }
  if (percentage >= 75) {
    return {
      title: 'Senior Developer ⚡',
      message: 'Impressive skill! Solid mental model and deep technical understanding.',
      badgeClass: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/40',
    };
  }
  if (percentage >= 50) {
    return {
      title: 'Fullstack Journeyman 🛠️',
      message: 'Good foundation! A little more code review and practice will elevate your ranking.',
      badgeClass: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    };
  }
  return {
    title: 'Code Apprentice 📖',
    message: 'Every great engineer starts here. Review the detailed explanations and try again!',
    badgeClass: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
  };
};

const STORAGE_KEY = 'devquiz_history_v1';

export const saveQuizResult = resultRecord => {
  try {
    const existing = getQuizHistory();
    const updated = [
      {
        ...resultRecord,
        timestamp: new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 50); // Keep last 50
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Unable to persist quiz result to localStorage', e);
  }
};

export const getQuizHistory = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};
