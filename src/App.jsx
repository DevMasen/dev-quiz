import { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { useQuizSession } from './hooks/useQuizSession'
import { LANGUAGES } from './data/languageMeta'
import { getRankTitle } from './utils/quizUtils'
import './App.css'

function LanguageCard({ language, onSelect, isSelected }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(language)}
      className={`
        relative flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-200
        ${isSelected
          ? 'border-violet-500 bg-violet-500/10 shadow-lg shadow-violet-500/10'
          : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-800/50'}
      `}
    >
      <div className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4"
           style={{ backgroundColor: language.bgColor }}>
        {language.iconLetter}
      </div>
      <h3 className="text-xl font-bold text-white mb-1">{language.name}</h3>
      <p className="text-xs text-zinc-400 mb-2">{language.category}</p>
      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full border"
            style={{
              backgroundColor: language.bgColor,
              color: language.color,
              borderColor: language.color + '80'
            }}>
        {language.badge}
      </span>
    </button>
  )
}

function DifficultySelector({ selected, onChange }) {
  const difficulties = [
    { value: 'all', label: 'All', desc: 'Mixed difficulty' },
    { value: 'easy', label: 'Easy', desc: 'Fundamentals' },
    { value: 'medium', label: 'Medium', desc: 'Real-world scenarios' },
    { value: 'hard', label: 'Hard', desc: 'Deep internals' },
  ]

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {difficulties.map(d => (
        <button
          key={d.value}
          type="button"
          onClick={() => onChange(d.value)}
          className={`
            px-4 py-2 rounded-lg text-sm font-medium transition-all
            ${selected === d.value
              ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
              : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800'}
          `}
        >
          {d.label}
        </button>
      ))}
    </div>
  )
}

function SelectionScreen({ languages, onStart }) {
  const [selectedLanguage, setSelectedLanguage] = useState(null)
  const [difficulty, setDifficulty] = useState('all')

  const handleStart = () => {
    if (selectedLanguage) {
      onStart(selectedLanguage, difficulty)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Header phase="selection" onQuit={() => {}} />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              Battle-test your engineering knowledge
            </h1>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Pick a language, choose your difficulty, and see where you rank.
              From syntax quirks to runtime internals — no fluff, just signal.
            </p>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-zinc-300 mb-4">Difficulty</label>
            <DifficultySelector selected={difficulty} onChange={setDifficulty} />
          </div>

          <label className="block text-sm font-medium text-zinc-300 mb-4">Choose a Language</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
            {languages.map(lang => (
              <LanguageCard
                key={lang.id}
                language={lang}
                isSelected={selectedLanguage?.id === lang.id}
                onSelect={setSelectedLanguage}
              />
            ))}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={handleStart}
              disabled={!selectedLanguage}
              className={`
                px-10 py-4 rounded-xl font-bold text-lg transition-all
                ${selectedLanguage
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-500 text-white hover:from-violet-500 hover:to-indigo-400 shadow-lg shadow-violet-500/25'
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'}
              `}
            >
              Start Quiz
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

function QuestionCard({ question, selectedAnswer, isSubmitted, onSelect, timeLeft, enableTimer }) {
  const isCorrect = selectedAnswer === question.correctIndex
  const showExplanation = isSubmitted

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sm:p-8">
      {question.codeSnippet && (
        <pre className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 mb-6 overflow-x-auto">
          <code className="text-sm text-zinc-200 font-mono">{question.codeSnippet}</code>
        </pre>
      )}

      <p className="text-lg sm:text-xl text-white mb-6 leading-relaxed">{question.question}</p>

      <div className="space-y-3" role="radiogroup" aria-label="Answer options">
        {question.options.map((option, idx) => {
          const isSelected = selectedAnswer === idx
          let variant = 'default'

          if (showExplanation) {
            if (idx === question.correctIndex) variant = 'correct'
            else if (isSelected) variant = 'incorrect'
          } else if (isSelected) {
            variant = 'selected'
          }

          const baseClasses = 'w-full text-left px-4 py-3.5 rounded-xl font-medium text-base transition-all'
          const variantClasses = {
            default: 'bg-zinc-950 border border-zinc-800 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-900',
            selected: 'bg-violet-500/20 border-violet-500/50 text-violet-200',
            correct: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300',
            incorrect: 'bg-rose-500/20 border-rose-500/50 text-rose-300',
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => !isSubmitted && onSelect(idx)}
              disabled={isSubmitted}
              className={`${baseClasses} ${variantClasses[variant]}`}
              style={{ opacity: isSubmitted && !isSelected && variant !== 'correct' ? 0.6 : 1 }}
            >
              <span className="flex items-center gap-3">
                <span className={`
                  w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                  ${variant === 'correct' ? 'bg-emerald-500 text-white' : ''}
                  ${variant === 'incorrect' ? 'bg-rose-500 text-white' : ''}
                  ${variant === 'selected' && !showExplanation ? 'bg-violet-500 text-white' : ''}
                  ${variant === 'default' ? 'border-2 border-zinc-600 text-transparent' : ''}
                `}>
                  {showExplanation && (variant === 'correct' || variant === 'incorrect') && (
                    variant === 'correct' ? '✓' : '✗'
                  )}
                </span>
                <span>{option}</span>
              </span>
            </button>
          )
        })}
      </div>

      {showExplanation && question.explanation && (
        <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <div className="flex items-start gap-3">
            <span className="text-emerald-400 mt-0.5">💡</span>
            <p className="text-emerald-300 text-sm leading-relaxed">{question.explanation}</p>
          </div>
        </div>
      )}
    </div>
  )
}

function Timer({ timeLeft, enableTimer, onToggle }) {
  if (!enableTimer) return null

  const isCritical = timeLeft <= 5

  return (
    <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
      <div className="relative w-48 h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-linear"
          style={{
            width: `${(timeLeft / 25) * 100}%`,
            backgroundColor: isCritical ? '#f43f5e' : '#8b5cf6',
          }}
        />
      </div>
      <span className={`
        font-mono font-bold tabular-nums w-10 text-right
        ${isCritical ? 'text-rose-400 animate-pulse' : 'text-violet-400'}
      `}>
        {timeLeft}s
      </span>
      <button
        type="button"
        onClick={onToggle}
        className="text-xs text-zinc-400 hover:text-white px-2 py-1 rounded hover:bg-zinc-800 transition"
        aria-label="Toggle timer"
      >
        Timer: ON
      </button>
    </div>
  )
}

function QuizScreen({ state, actions }) {
  const { currentQuestion, selectedAnswer, isAnswerSubmitted, score, streak, timeLeft, enableTimer, setEnableTimer } = state
  const { handleSelectOption, nextQuestion, quitQuiz } = actions

  if (!currentQuestion) return null

  const progress = ((state.currentIndex + 1) / state.questions.length) * 100

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Header
        phase="quiz"
        selectedLanguage={state.selectedLanguage}
        score={score}
        streak={streak}
        onQuit={quitQuiz}
      />

      <main className="flex-1 flex flex-col px-4 py-6 sm:py-8">
        <div className="max-w-3xl w-full mx-auto flex flex-col flex-1">
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-zinc-400">Question {state.currentIndex + 1} of {state.questions.length}</span>
              <span className="font-mono font-bold text-violet-400">{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <Timer timeLeft={timeLeft} enableTimer={enableTimer} onToggle={() => setEnableTimer(!enableTimer)} />

          <div className="flex-1 flex flex-col justify-center mt-6">
            <QuestionCard
              question={currentQuestion}
              selectedAnswer={selectedAnswer}
              isSubmitted={isAnswerSubmitted}
              onSelect={handleSelectOption}
              timeLeft={timeLeft}
              enableTimer={enableTimer}
            />
          </div>

          {isAnswerSubmitted && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={nextQuestion}
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-bold text-lg hover:from-violet-500 hover:to-indigo-400 transition-all shadow-lg shadow-violet-500/25"
              >
                {state.currentIndex + 1 < state.questions.length ? 'Next Question' : 'See Results'}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function ResultsScreen({ state, actions }) {
  const { selectedLanguage, score, answersHistory, questions, maxStreak, difficulty, restartQuiz, quitQuiz } = state
  const correctCount = answersHistory.filter(a => a.isCorrect).length
  const percentage = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0
  const rank = getRankTitle(percentage)

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Header
        phase="results"
        selectedLanguage={selectedLanguage}
        score={score}
        streak={maxStreak}
        onQuit={quitQuiz}
      />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full text-center">
          <div className="mb-8">
            <div className="w-28 h-28 mx-auto mb-6 rounded-2xl flex items-center justify-center text-5xl"
                 style={{ backgroundColor: selectedLanguage?.bgColor }}>
              {selectedLanguage?.iconLetter}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">{selectedLanguage?.name}</h1>
            <p className="text-zinc-400">Difficulty: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</p>
          </div>

          <div className={`
            mx-auto mb-8 px-6 py-4 rounded-xl border text-center
            ${rank.badgeClass}
          `}>
            <p className="text-2xl font-bold text-white mb-1">{rank.title}</p>
            <p className="text-sm opacity-90">{rank.message}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <StatCard label="Final Score" value={score.toLocaleString()} icon="🏆" color="violet" />
            <StatCard label="Accuracy" value={`${percentage}%`} icon="🎯" color={percentage >= 75 ? 'emerald' : percentage >= 50 ? 'amber' : 'rose'} />
            <StatCard label="Max Streak" value={maxStreak} icon="🔥" color="amber" />
          </div>

          <div className="space-y-3 mb-8">
            <DetailRow label="Correct Answers" value={`${correctCount} / ${questions.length}`} />
            <DetailRow label="Questions Answered" value={answersHistory.length} />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={restartQuiz}
              className="flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-bold hover:from-violet-500 hover:to-indigo-400 transition-all shadow-lg shadow-violet-500/25"
            >
              Play Again
            </button>
            <button
              type="button"
              onClick={quitQuiz}
              className="flex-1 px-6 py-3.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-300 font-bold hover:bg-zinc-800 hover:border-zinc-600 transition"
            >
              Choose Topic
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

function StatCard({ label, value, icon, color }) {
  const colors = {
    violet: 'bg-violet-500/20 border-violet-500/30 text-violet-300',
    emerald: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300',
    amber: 'bg-amber-500/20 border-amber-500/30 text-amber-300',
    rose: 'bg-rose-500/20 border-rose-500/30 text-rose-300',
  }

  return (
    <div className={`p-4 rounded-xl border ${colors[color]} text-center`}>
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs font-medium uppercase tracking-wider opacity-80">{label}</div>
    </div>
  )
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between items-center px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl">
      <span className="text-zinc-400">{label}</span>
      <span className="font-bold text-white">{value}</span>
    </div>
  )
}

export default function App() {
  const quiz = useQuizSession()

  const renderPhase = () => {
    switch (quiz.phase) {
      case 'quiz':
        return <QuizScreen state={quiz} actions={quiz} />
      case 'results':
        return <ResultsScreen state={quiz} actions={quiz} />
      case 'selection':
      default:
        return <SelectionScreen languages={LANGUAGES} onStart={quiz.startQuiz} />
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
      {renderPhase()}
    </div>
  )
}