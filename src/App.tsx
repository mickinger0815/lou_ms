/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, Clock, Lock } from 'lucide-react';
import {
  ATTEMPT_WINDOW_MS,
  MAX_WRONG_ATTEMPTS,
  PUZZLE_PAGES,
  TECH_QUIZ_QUESTIONS,
  TENERIFFA_QUESTIONS,
  YES_NO_2025_2026_QUESTIONS,
  YOUTH_WORDS_QUESTIONS,
  VINTAGE_WORDS_QUESTIONS,
  GAMING_QUESTIONS,
  CRYPTO_QUESTIONS,
} from './config/puzzles';
import {
  formatCountdown,
  usePuzzleProgress,
} from './hooks/usePuzzleProgress';
import { HeaderProgress } from './components/HeaderProgress';
import { CrosswordPuzzle } from './components/CrosswordPuzzle';
import { TechMcqQuiz } from './components/TechMcqQuiz';
import { DrivingExamQuiz } from './components/DrivingExamQuiz';
import { YesNoQuiz } from './components/YesNoQuiz';
import { InstantSolvePage } from './components/InstantSolvePage';
import { PlaceholderPage } from './components/PlaceholderPage';

export default function App() {
  const {
    state,
    solvedCount,
    unlockedChars,
    recentlyUnlockedPageId,
    setActivePageId,
    updateCrosswordDraft,
    updateMcqDraft,
    toggleDrivingOption,
    recordAttempt,
    resetAllProgress,
    getAttemptStatus,
  } = usePuzzleProgress();

  const activePage =
    PUZZLE_PAGES.find((p) => p.id === state.activePageId) ?? PUZZLE_PAGES[0];
  const activePageProgress = state.pages[activePage.id];
  const activeSolved = Boolean(activePageProgress?.solved);
  const activeAttemptStatus = getAttemptStatus(activePage.id);

  const readyCount = PUZZLE_PAGES.filter((p) => p.status === 'ready').length;
  const upcomingCount = PUZZLE_PAGES.length - readyCount;

  const handleGoToNextPage = () => {
    if (activePage.id < PUZZLE_PAGES.length) {
      setActivePageId(activePage.id + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F4] text-[#14181F]">
      <HeaderProgress
        activePageId={activePage.id}
        solvedCount={solvedCount}
        unlockedChars={unlockedChars}
        pagesState={state.pages}
        recentlyUnlockedPageId={recentlyUnlockedPageId}
        getAttemptStatus={getAttemptStatus}
        onSelectPage={(pageId) => {
          setActivePageId(pageId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onResetProgress={resetAllProgress}
      />

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Seitenkopf der aktiven Rätsel-Station */}
        <section
          aria-labelledby="active-page-heading"
          className="rounded-2xl border border-[#E2E5EA] bg-[#FFFFFF] p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E2E5EA] pb-6 md:flex-row md:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B6B]">
                <span className="font-mono font-semibold text-[#14181F] tabular-nums">
                  Seite {String(activePage.id).padStart(2, '0')} / 10
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePage.category}</span>
                <span aria-hidden="true">·</span>
                <span>Schlüssel-Position {activePage.id}</span>
              </div>

              <h1
                id="active-page-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-[#14181F] sm:text-3xl"
              >
                {activePage.title}
              </h1>

              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#525B6B] sm:text-base">
                {activePage.subtitle}
              </p>
            </div>

            {/* Kompakter Seiten-Status & Live-Countdown-Timer im Seitenkopf */}
            {activePage.status === 'ready' && (
              <div className="flex flex-wrap items-center gap-4 text-sm shrink-0">
                {activeSolved ? (
                  <div className="inline-flex items-center gap-2 text-[#047857]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span className="font-medium">
                      Gelöst · Zeichen{' '}
                      <span className="font-mono font-semibold">
                        {activePage.keyChar}
                      </span>
                    </span>
                  </div>
                ) : activeAttemptStatus.isLocked ? (
                  <div className="inline-flex items-center gap-2 text-[#B91C1C]">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span className="font-medium tabular-nums">
                      Gesperrt ·{' '}
                      <span className="font-mono font-semibold">
                        {formatCountdown(activeAttemptStatus.windowResetMs)}
                      </span>
                    </span>
                  </div>
                ) : activePage.kind === 'instant' ? null : (
                  <div className="flex items-center gap-3 text-xs text-[#525B6B] sm:text-sm">
                    <span className="font-medium text-[#14181F] tabular-nums">
                      {activeAttemptStatus.remainingAttempts} /{' '}
                      {MAX_WRONG_ATTEMPTS} Versuche
                    </span>
                    <span className="text-[#D5D9E0]" aria-hidden="true">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Clock
                        className={`h-4 w-4 ${
                          activeAttemptStatus.activeWrongAttempts > 0
                            ? 'text-[#B45309]'
                            : 'text-[#525B6B]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-mono font-medium ${
                          activeAttemptStatus.activeWrongAttempts > 0
                            ? 'text-[#B45309]'
                            : 'text-[#14181F]'
                        }`}
                      >
                        {formatCountdown(
                          activeAttemptStatus.activeWrongAttempts > 0
                            ? activeAttemptStatus.windowResetMs
                            : ATTEMPT_WINDOW_MS
                        )}
                      </span>
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Inhalt der gewählten Rätselseite */}
          {activePage.kind === 'crossword' && (
            <CrosswordPuzzle
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              draft={state.drafts.crossword}
              attemptStatus={activeAttemptStatus}
              onChangeDraft={updateCrosswordDraft}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'mcq' && (
            <TechMcqQuiz
              key={activePage.id}
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              questions={TECH_QUIZ_QUESTIONS}
              draft={state.drafts.mcq}
              attemptStatus={activeAttemptStatus}
              onSelectOption={updateMcqDraft}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'driving' && (
            <DrivingExamQuiz
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              draft={state.drafts.driving}
              attemptStatus={activeAttemptStatus}
              onToggleOption={toggleDrivingOption}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'teneriffa' && (
            <TechMcqQuiz
              key={activePage.id}
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              questions={TENERIFFA_QUESTIONS}
              draft={state.drafts.mcq}
              attemptStatus={activeAttemptStatus}
              onSelectOption={updateMcqDraft}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'yesno' && (
            <YesNoQuiz
              key={activePage.id}
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              questions={YES_NO_2025_2026_QUESTIONS}
              draft={state.drafts.mcq}
              attemptStatus={activeAttemptStatus}
              onSelectAnswer={updateMcqDraft}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'youth' && (
            <TechMcqQuiz
              key={activePage.id}
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              questions={YOUTH_WORDS_QUESTIONS}
              draft={state.drafts.mcq}
              attemptStatus={activeAttemptStatus}
              onSelectOption={updateMcqDraft}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'instant' && (
            <InstantSolvePage
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              onSolve={() => recordAttempt(activePage.id, true)}
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'vintage' && (
            <TechMcqQuiz
              key={activePage.id}
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              questions={VINTAGE_WORDS_QUESTIONS}
              draft={state.drafts.mcq}
              attemptStatus={activeAttemptStatus}
              onSelectOption={updateMcqDraft}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'gaming' && (
            <TechMcqQuiz
              key={activePage.id}
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              questions={GAMING_QUESTIONS}
              draft={state.drafts.mcq}
              attemptStatus={activeAttemptStatus}
              onSelectOption={updateMcqDraft}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'crypto' && (
            <TechMcqQuiz
              key={activePage.id}
              pageId={activePage.id}
              keyChar={activePage.keyChar}
              solved={activeSolved}
              questions={CRYPTO_QUESTIONS}
              draft={state.drafts.mcq}
              attemptStatus={activeAttemptStatus}
              onSelectOption={updateMcqDraft}
              onSubmitAttempt={(isCorrect) =>
                recordAttempt(activePage.id, isCorrect)
              }
              onGoToNextPage={handleGoToNextPage}
            />
          )}

          {activePage.kind === 'placeholder' && (
            <PlaceholderPage
              page={activePage}
              pagesState={state.pages}
              onSelectPage={setActivePageId}
            />
          )}
        </section>
      </main>

      <footer className="mt-auto border-t border-[#E2E5EA] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-[#525B6B] sm:px-6 lg:px-8">
          <span>
            Schlüsselpfad · Fortschritt und Timer werden lokal im Browser
            gespeichert.
          </span>
          <span className="tabular-nums">
            {upcomingCount === 0
              ? `Alle ${readyCount} Seiten aktiv`
              : `${readyCount} Seiten aktiv · ${upcomingCount} Seiten vorbereitet`}
          </span>
        </div>
      </footer>
    </div>
  );
}
