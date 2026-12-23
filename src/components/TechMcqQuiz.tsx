import { useState } from 'react';
import { Check } from 'lucide-react';
import { TECH_QUIZ_QUESTIONS } from '../config/puzzles';
import type { PageAttemptStatus } from '../hooks/usePuzzleProgress';
import { PageActionBar, type ValidationFeedback } from './PageActionBar';

interface TechMcqQuizProps {
  pageId: number;
  keyChar: string;
  solved: boolean;
  draft: Record<string, string>;
  attemptStatus: PageAttemptStatus;
  onSelectOption: (questionId: string, optionId: string) => void;
  onSubmitAttempt: (isCorrect: boolean) => { accepted: boolean };
  onGoToNextPage: () => void;
}

export function TechMcqQuiz({
  pageId,
  keyChar,
  solved,
  draft,
  attemptStatus,
  onSelectOption,
  onSubmitAttempt,
  onGoToNextPage,
}: TechMcqQuizProps) {
  const [feedback, setFeedback] = useState<ValidationFeedback | null>(null);

  const answeredCount = TECH_QUIZ_QUESTIONS.filter((q) => Boolean(draft[q.id])).length;

  const handleValidate = () => {
    if (solved || attemptStatus.isLocked) return;

    if (answeredCount < TECH_QUIZ_QUESTIONS.length) {
      const missing = TECH_QUIZ_QUESTIONS.length - answeredCount;
      setFeedback({
        type: 'error',
        message: `Bitte beantworte noch ${missing} ${
          missing === 1 ? 'offene Frage' : 'offene Fragen'
        }, bevor du auf OK drückst. Es wurde noch kein Fehlversuch gezählt.`,
      });
      return;
    }

    let correctCount = 0;
    for (const q of TECH_QUIZ_QUESTIONS) {
      if (draft[q.id] === q.correctOptionId) {
        correctCount++;
      }
    }

    if (correctCount === TECH_QUIZ_QUESTIONS.length) {
      onSubmitAttempt(true);
      setFeedback(null);
      return;
    }

    onSubmitAttempt(false);
    setFeedback({
      type: 'error',
      message: `${correctCount} von ${TECH_QUIZ_QUESTIONS.length} Fragen sind korrekt beantwortet. Prüfe deine Antworten und versuche es erneut.`,
    });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between text-xs text-[#525B6B]">
        <span>Einfachauswahl — genau eine Antwort pro Frage ist richtig</span>
        <span className="font-medium text-[#14181F] tabular-nums">
          {solved ? TECH_QUIZ_QUESTIONS.length : answeredCount} /{' '}
          {TECH_QUIZ_QUESTIONS.length} beantwortet
        </span>
      </div>

      <div className="space-y-6">
        {TECH_QUIZ_QUESTIONS.map((q, index) => {
          const selectedOptionId = solved ? q.correctOptionId : draft[q.id];

          return (
            <fieldset
              key={q.id}
              className="rounded-xl border border-[#E2E5EA] bg-white p-5 sm:p-6"
            >
              <legend className="sr-only">{q.question}</legend>
              <div className="mb-1.5 flex items-center gap-2 text-xs text-[#525B6B]">
                <span className="font-mono font-medium tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{q.topic}</span>
              </div>

              <p className="mb-4 text-base font-medium leading-relaxed text-[#14181F]">
                {q.question}
              </p>

              <div className="space-y-2.5" role="radiogroup" aria-label={q.question}>
                {q.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={solved}
                      onClick={() => {
                        onSelectOption(q.id, opt.id);
                        setFeedback(null);
                      }}
                      className={`flex min-h-[48px] w-full items-center gap-3.5 rounded-lg border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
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
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          solved && isSelected
                            ? 'border-[#047857] bg-[#047857] text-white'
                            : isSelected
                              ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                              : 'border-[#B6BDC9] bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <span className="leading-snug">{opt.label}</span>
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
