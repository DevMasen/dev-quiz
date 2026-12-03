import { useState, useEffect, useCallback, useRef } from 'react';
import { getQuestionsByLanguage } from '../data/questions';
import { shuffleArray, calculateScore, saveQuizResult } from '../utils/quizUtils';

const DEFAULT_TIME_PER_QUESTION = 25; // seconds

export const useQuizSession = () => {
  const [phase, setPhase] = useState('selection'); // 'selection' | 'quiz' | 'results'
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [difficulty, setDifficulty] = useState('all');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [answersHistory, setAnswersHistory] = useState([]);

  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME_PER_QUESTION);
  const [enableTimer, setEnableTimer] = useState(true);

  const timerRef = useRef(null);

  const currentQuestion = questions[currentIndex] || null;

  // Handles submitting an answer (either user click or timeout)
  const submitAnswer = useCallback(
    (chosenIndex = null) => {
      if (isAnswerSubmitted || !currentQuestion) return;

      const finalIndex = chosenIndex !== null ? chosenIndex : selectedAnswer;
      const isCorrect = finalIndex !== null && finalIndex === currentQuestion.correctIndex;

      const newStreak = isCorrect ? streak + 1 : 0;
      setStreak(newStreak);
      if (newStreak > maxStreak) {
        setMaxStreak(newStreak);
      }

      const pointsEarned = calculateScore({
        isCorrect,
        streak: newStreak,
        timeRemainingSeconds: enableTimer ? timeLeft : 0,
      });

      setScore(prev => prev + pointsEarned);
      setSelectedAnswer(finalIndex);
      setIsAnswerSubmitted(true);

      setAnswersHistory(prev => [
        ...prev,
        {
          question: currentQuestion,
          selectedIndex: finalIndex,
          isCorrect,
          pointsEarned,
        },
      ]);
    },
    [isAnswerSubmitted, currentQuestion, selectedAnswer, streak, maxStreak, enableTimer, timeLeft]
  );

  // Per-question countdown timer
  useEffect(() => {
    if (phase !== 'quiz' || !enableTimer || isAnswerSubmitted) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          submitAnswer(null); // time ran out, count as incorrect
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase, enableTimer, isAnswerSubmitted, currentIndex, submitAnswer]);

  // Start new quiz
  const startQuiz = (language, chosenDifficulty = 'all') => {
    let rawQuestions = getQuestionsByLanguage(language.id, chosenDifficulty);
    if (!rawQuestions.length) {
      // Fallback: load all questions for language regardless of difficulty
      rawQuestions = getQuestionsByLanguage(language.id, 'all');
    }

    if (!rawQuestions.length) {
      alert(`No questions currently available for ${language.name}. Please select another language.`);
      return;
    }

    const shuffled = shuffleArray(rawQuestions);
    setSelectedLanguage(language);
    setDifficulty(chosenDifficulty);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setAnswersHistory([]);
    setTimeLeft(DEFAULT_TIME_PER_QUESTION);
    setPhase('quiz');
  };

  // Select an option and auto-submit
  const handleSelectOption = index => {
    if (isAnswerSubmitted) return;
    submitAnswer(index);
  };

  // Move to next question or show results
  const nextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
      setTimeLeft(DEFAULT_TIME_PER_QUESTION);
    } else {
      // Completed quiz!
      const finalRecord = {
        languageId: selectedLanguage?.id,
        languageName: selectedLanguage?.name,
        difficulty,
        score,
        totalQuestions: questions.length,
        correctCount: answersHistory.filter(a => a.isCorrect).length + (selectedAnswer === currentQuestion?.correctIndex ? 1 : 0),
        maxStreak,
      };
      saveQuizResult(finalRecord);
      setPhase('results');
    }
  };

  // Restart quiz with same parameters
  const restartQuiz = () => {
    if (selectedLanguage) {
      startQuiz(selectedLanguage, difficulty);
    } else {
      setPhase('selection');
    }
  };

  // Reset to language selection
  const quitQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('selection');
    setSelectedLanguage(null);
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
  };

  return {
    phase,
    selectedLanguage,
    difficulty,
    questions,
    currentIndex,
    currentQuestion,
    selectedAnswer,
    isAnswerSubmitted,
    score,
    streak,
    maxStreak,
    answersHistory,
    timeLeft,
    enableTimer,
    setEnableTimer,
    startQuiz,
    handleSelectOption,
    nextQuestion,
    restartQuiz,
    quitQuiz,
  };
};
