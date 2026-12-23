import { useState } from 'react';
import { Check } from 'lucide-react';
import { DRIVING_QUESTIONS } from '../config/puzzles';
import type { PageAttemptStatus } from '../hooks/usePuzzleProgress';
import { PageActionBar, type ValidationFeedback } from './PageActionBar';

interface DrivingExamQuizProps {
  pageId: number;
  keyChar: string;
  solved: boolean;
  draft: Record<string, string[]>;
  attemptStatus: PageAttemptStatus;
  onToggleOption: (
    questionId: string,
    optionId: string,
    singleChoice: boolean
  ) => void;
  onSubmitAttempt: (isCorrect: boolean) => { accepted: boolean };
  onGoToNextPage: () => void;
}

function sameSelection(selected: string[], expected: string[]): boolean {
  if (selected.length !== expected.length) return false;
  const sortedA = [...selected].sort();
  const sortedB = [...expected].sort();
  return sortedA.every((val, idx) => val === sortedB[idx]);
}

export function DrivingExamQuiz({
  pageId,
  keyChar,
  solved,
  draft,
  attemptStatus,
  onToggleOption,
  onSubmitAttempt,
  onGoToNextPage,
}: DrivingExamQuizProps) {
  const [feedback, setFeedback] = useState<ValidationFeedback | null>(null);

  const answeredCount = DRIVING_QUESTIONS.filter(
    (q) => (draft[q.id]?.length ?? 0) > 0
  ).length;

  const handleValidate = () => {
    if (solved || attemptStatus.isLocked) return;

    if (answeredCount < DRIVING_QUESTIONS.length) {
      const missing = DRIVING_QUESTIONS.length - answeredCount;
      setFeedback({
        type: 'error',
        message: `Bitte wähle bei noch ${missing} ${
          missing === 1 ? 'Frage' : 'Fragen'
        } mindestens eine Antwort aus. Es wurde noch kein Fehlversuch gezählt.`,
      });
      return;
    }

    let correctCount = 0;
    for (const q of DRIVING_QUESTIONS) {
      const selected = draft[q.id] ?? [];
      if (sameSelection(selected, q.correctOptionIds)) {
        correctCount++;
      }
    }

    if (correctCount === DRIVING_QUESTIONS.length) {
      onSubmitAttempt(true);
      setFeedback(null);
      return;
    }

    onSubmitAttempt(false);
    setFeedback({
      type: 'error',
      message: `${correctCount} von ${DRIVING_QUESTIONS.length} Prüfungsfragen sind vollständig richtig. Prüfe deine Antworten und versuche es erneut.`,
    });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525B6B]">
        <span>
          Runde Felder: eine Antwort · Eckige Felder: mehrere Antworten möglich
        </span>
        <span className="font-medium text-[#14181F] tabular-nums">
          {solved ? DRIVING_QUESTIONS.length : answeredCount} /{' '}
          {DRIVING_QUESTIONS.length} bearbeitet
        </span>
      </div>

      <div className="space-y-6">
        {DRIVING_QUESTIONS.map((q) => {
          const isSingleChoice = q.correctOptionIds.length === 1;
          const selectedIds = solved ? q.correctOptionIds : draft[q.id] ?? [];

          return (
            <fieldset
              key={q.id}
              className="rounded-xl border border-[#E2E5EA] bg-white p-5 sm:p-6"
            >
              <legend className="sr-only">{q.question}</legend>
              <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-[#525B6B]">
                <span className="font-mono font-medium">{q.code}</span>
                <span aria-hidden="true">·</span>
                <span>{q.topic}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {isSingleChoice ? 'Eine Antwort' : 'Mehrere Antworten'}
                </span>
              </div>

              <p className="mb-4 text-base font-medium leading-relaxed text-[#14181F]">
                {q.question}
              </p>

              <div
                className="space-y-2.5"
                role={isSingleChoice ? 'radiogroup' : 'group'}
                aria-label={q.question}
              >
                {q.options.map((opt) => {
                  const isChecked = selectedIds.includes(opt.id);

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role={isSingleChoice ? 'radio' : 'checkbox'}
                      aria-checked={isChecked}
                      disabled={solved}
                      onClick={() => {
                        onToggleOption(q.id, opt.id, isSingleChoice);
                        setFeedback(null);
                      }}
                      className={`flex min-h-[48px] w-full items-center gap-3.5 rounded-lg border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        solved && isChecked
                          ? 'border-[#047857]/40 bg-[#047857]/6 text-[#14181F]'
                          : isChecked
                            ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#14181F]'
                            : solved
                              ? 'border-[#E2E5EA] bg-[#F7F7F4]/60 text-[#8B93A1]'
                              : 'border-[#E2E5EA] bg-[#FFFFFF] text-[#14181F] hover:border-[#B6BDC9] hover:bg-[#F7F7F4]'
                      }`}
                    >
                      {isSingleChoice ? (
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            solved && isChecked
                              ? 'border-[#047857] bg-[#047857]'
                              : isChecked
                                ? 'border-[#1D4ED8] bg-[#1D4ED8]'
                                : 'border-[#B6BDC9] bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {isChecked && (
                            <span className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </span>
                      ) : (
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                            solved && isChecked
                              ? 'border-[#047857] bg-[#047857] text-white'
                              : isChecked
                                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                : 'border-[#B6BDC9] bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {isChecked && (
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          )}
                        </span>
                      )}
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
