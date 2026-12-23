import { useState } from 'react';
import type { YesNoQuestion } from '../config/puzzles';
import type { PageAttemptStatus } from '../hooks/usePuzzleProgress';
import { PageActionBar, type ValidationFeedback } from './PageActionBar';

interface YesNoQuizProps {
  pageId: number;
  keyChar: string;
  solved: boolean;
  questions: YesNoQuestion[];
  draft: Record<string, string>;
  attemptStatus: PageAttemptStatus;
  onSelectAnswer: (questionId: string, answer: 'ja' | 'nein') => void;
  onSubmitAttempt: (isCorrect: boolean) => { accepted: boolean };
  onGoToNextPage: () => void;
}

export function YesNoQuiz({
  pageId,
  keyChar,
  solved,
  questions,
  draft,
  attemptStatus,
  onSelectAnswer,
  onSubmitAttempt,
  onGoToNextPage,
}: YesNoQuizProps) {
  const [feedback, setFeedback] = useState<ValidationFeedback | null>(null);

  const answeredCount = questions.filter(
    (q) => draft[q.id] === 'ja' || draft[q.id] === 'nein'
  ).length;

  const handleValidate = () => {
    if (solved || attemptStatus.isLocked) return;

    if (answeredCount < questions.length) {
      const missing = questions.length - answeredCount;
      setFeedback({
        type: 'error',
        message: `Bitte beantworte noch ${missing} ${
          missing === 1 ? 'offene Aussage' : 'offene Aussagen'
        } mit Ja oder Nein. Es wurde noch kein Fehlversuch gezählt.`,
      });
      return;
    }

    let correctCount = 0;
    for (const q of questions) {
      if (draft[q.id] === q.correctAnswer) {
        correctCount++;
      }
    }

    if (correctCount === questions.length) {
      onSubmitAttempt(true);
      setFeedback(null);
      return;
    }

    onSubmitAttempt(false);
    setFeedback({
      type: 'error',
      message: `${correctCount} von ${questions.length} Aussagen sind korrekt eingeschätzt. Prüfe deine Antworten und versuche es erneut.`,
    });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between text-xs text-[#525B6B]">
        <span>Ja / Nein — entscheide dich bei jeder Aussage für eine Antwort</span>
        <span className="font-medium text-[#14181F] tabular-nums">
          {solved ? questions.length : answeredCount} / {questions.length}{' '}
          beantwortet
        </span>
      </div>

      <div className="divide-y divide-[#E2E5EA] rounded-xl border border-[#E2E5EA] bg-white">
        {questions.map((q, index) => {
          const selected = solved ? q.correctAnswer : draft[q.id];

          return (
            <fieldset
              key={q.id}
              className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <legend className="sr-only">{q.statement}</legend>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2 text-xs text-[#525B6B]">
                  <span className="font-mono font-medium tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{q.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{q.year}</span>
                </div>
                <p className="text-sm font-medium leading-relaxed text-[#14181F] sm:text-base">
                  {q.statement}
                </p>
              </div>

              <div
                className="grid grid-cols-2 gap-2 sm:w-44 sm:shrink-0"
                role="radiogroup"
                aria-label={q.statement}
              >
                {(['ja', 'nein'] as const).map((option) => {
                  const isSelected = selected === option;
                  const label = option === 'ja' ? 'Ja' : 'Nein';

                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={solved}
                      onClick={() => {
                        onSelectAnswer(q.id, option);
                        setFeedback(null);
                      }}
                      className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        solved && isSelected
                          ? 'border-[#047857]/40 bg-[#047857]/6 text-[#14181F]'
                          : isSelected
                            ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#14181F]'
                            : solved
                              ? 'border-[#E2E5EA] bg-[#F7F7F4]/60 text-[#8B93A1]'
                              : 'border-[#E2E5EA] bg-[#FFFFFF] text-[#14181F] hover:border-[#B6BDC9] hover:bg-[#F7F7F4]'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          solved && isSelected
                            ? 'border-[#047857] bg-[#047857]'
                            : isSelected
                              ? 'border-[#1D4ED8] bg-[#1D4ED8]'
                              : 'border-[#B6BDC9] bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        )}
                      </span>
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>

      <PageActionBar
        pageId={pageId}
        keyChar={keyChar}
        solved={solved}
        attemptStatus={attemptStatus}
        feedback={feedback}
        onSubmit={handleValidate}
        onGoToNextPage={onGoToNextPage}
      />
    </div>
  );
}
