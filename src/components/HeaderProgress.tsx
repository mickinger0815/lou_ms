import { useState } from 'react';
import { Check, Copy, Lock, RotateCcw } from 'lucide-react';
import { PUZZLE_PAGES } from '../config/puzzles';
import type { PageAttemptStatus, PageProgress } from '../hooks/usePuzzleProgress';

interface HeaderProgressProps {
  activePageId: number;
  solvedCount: number;
  unlockedChars: { pageId: number; char: string | null }[];
  pagesState: Record<number, PageProgress>;
  recentlyUnlockedPageId: number | null;
  getAttemptStatus: (pageId: number) => PageAttemptStatus;
  onSelectPage: (pageId: number) => void;
  onResetProgress: () => void;
}

export function HeaderProgress({
  activePageId,
  solvedCount,
  unlockedChars,
  pagesState,
  recentlyUnlockedPageId,
  getAttemptStatus,
  onSelectPage,
  onResetProgress,
}: HeaderProgressProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [copied, setCopied] = useState(false);

  const progressPercent = Math.round((solvedCount / PUZZLE_PAGES.length) * 100);
  const currentKeyString = unlockedChars
    .map((slot) => slot.char ?? '_')
    .join('');
  const allSolved = solvedCount === PUZZLE_PAGES.length;

  const handleCopyKey = async () => {
    if (solvedCount === 0) return;
    try {
      await navigator.clipboard.writeText(currentKeyString);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <header className="w-full border-b border-[#E2E5EA] bg-[#FFFFFF]">
      {/* Oberste Zeile: Durchgängiger Fortschrittsbalken */}
      <div
        className="h-2 w-full bg-[#E9ECEF]"
        role="progressbar"
        aria-valuenow={solvedCount}
        aria-valuemin={0}
        aria-valuemax={PUZZLE_PAGES.length}
        aria-label={`Gesamtfortschritt: ${solvedCount} von ${PUZZLE_PAGES.length} Seiten gelöst`}
      >
        <div
          className={`h-full transition-all duration-300 ease-out ${
            allSolved ? 'bg-[#047857]' : 'bg-[#1D4ED8]'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto max-w-[1160px] px-4 py-4 sm:px-6 lg:px-8">
        {/* Kopfzeile: Titel, Fortschrittstext und Zurücksetzen */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[#14181F] whitespace-nowrap shrink-0">
              Schlüsselpfad
            </span>
            <span className="hidden text-xs text-[#525B6B] sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-[#525B6B] tabular-nums whitespace-nowrap shrink-0">
              {solvedCount} / {PUZZLE_PAGES.length} gelöst ({progressPercent} %)
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#525B6B] transition-colors hover:bg-[#F1F2EE] hover:text-[#14181F] focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Zurücksetzen
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-[#E2E5EA] bg-[#F7F7F4] px-2.5 py-1">
                <span className="text-xs text-[#14181F] whitespace-nowrap">
                  Fortschritt löschen?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-md bg-[#B91C1C] px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-[#991B1B] whitespace-nowrap shrink-0"
                >
                  Ja, löschen
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md px-2 py-1 text-xs font-medium text-[#525B6B] transition-colors hover:text-[#14181F] whitespace-nowrap shrink-0"
                >
                  Abbrechen
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 10-stelliges Passwort- / Key-Feld */}
        <div className="mt-4 rounded-xl border border-[#E2E5EA] bg-[#F7F7F4] p-3.5 sm:p-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-[#525B6B]">
              <span className="font-medium text-[#14181F]">
                10-stelliges Passwort
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Jede gelöste Seite trägt ihren Buchstaben automatisch ein
              </span>
            </div>

            {solvedCount > 0 && (
              <button
                type="button"
                onClick={handleCopyKey}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8]/8 whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                    <span className="text-[#047857]">Kopiert</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Schlüssel kopieren</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div
            className="grid grid-cols-5 gap-2 sm:grid-cols-10"
            role="group"
            aria-label="Freigeschaltete Passwort-Zeichen"
          >
            {unlockedChars.map(({ pageId, char }) => {
              const page = PUZZLE_PAGES[pageId - 1];
              const isActive = activePageId === pageId;
              const isSolved = char !== null;
              const isUpcoming = page.status === 'upcoming';
              const isNewlyRevealed = recentlyUnlockedPageId === pageId;

              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => onSelectPage(pageId)}
                  aria-label={`Position ${pageId}: ${
                    isSolved
                      ? `Buchstabe ${char} freigeschaltet`
                      : isUpcoming
                        ? 'Noch in Vorbereitung'
                        : 'Noch nicht gelöst'
                  }`}
                  className={`group relative flex h-12 flex-col items-center justify-center rounded-lg border font-mono transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isSolved
                      ? 'border-[#047857]/40 bg-[#FFFFFF] text-[#047857]'
                      : isActive
                        ? 'border-[#1D4ED8] bg-[#FFFFFF] text-[#1D4ED8] ring-2 ring-[#1D4ED8]/15'
                        : isUpcoming
                          ? 'border-dashed border-[#D5D9E0] bg-[#F1F2EE]/70 text-[#8B93A1] hover:border-[#B6BDC9]'
                          : 'border-[#D5D9E0] bg-[#FFFFFF] text-[#8B93A1] hover:border-[#9CA3AF]'
                  }`}
                >
                  <span className="absolute top-1 left-1.5 text-[10px] font-normal text-[#8B93A1] tabular-nums">
                    {String(pageId).padStart(2, '0')}
                  </span>
                  {isSolved ? (
                    <span
                      className={`text-lg font-semibold tracking-wider text-[#14181F] ${
                        isNewlyRevealed ? 'animate-key-reveal' : ''
                      }`}
                    >
                      {char}
                    </span>
                  ) : (
                    <span className="text-base font-normal select-none">
                      {isUpcoming ? '·' : '—'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 10-Seiten-Navigation */}
        <nav
          aria-label="Rätselseiten 1 bis 10"
          className="mt-3.5 flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {PUZZLE_PAGES.map((page) => {
            const isActive = activePageId === page.id;
            const isSolved = Boolean(pagesState[page.id]?.solved);
            const attemptStatus = getAttemptStatus(page.id);
            const isLocked = attemptStatus.isLocked;
            const isUpcoming = page.status === 'upcoming';

            return (
              <button
                key={page.id}
                type="button"
                onClick={() => onSelectPage(page.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? 'border-[#14181F] bg-[#14181F] text-white'
                    : isSolved
                      ? 'border-[#047857]/30 bg-[#047857]/6 text-[#047857] hover:bg-[#047857]/12'
                      : isLocked
                        ? 'border-[#B91C1C]/30 bg-[#B91C1C]/6 text-[#B91C1C] hover:bg-[#B91C1C]/12'
                        : isUpcoming
                          ? 'border-transparent bg-transparent text-[#8B93A1] hover:bg-[#F1F2EE] hover:text-[#525B6B]'
                          : 'border-[#E2E5EA] bg-[#FFFFFF] text-[#14181F] hover:border-[#B6BDC9] hover:bg-[#F7F7F4]'
                }`}
              >
                <span className="font-mono tabular-nums">
                  {String(page.id).padStart(2, '0')}
                </span>
                <span className="hidden md:inline">
                  {page.status === 'ready' ? page.shortTitle : 'Offen'}
                </span>
                {isSolved && (
                  <Check
                    className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-[#047857]'}`}
                    aria-hidden="true"
                  />
                )}
                {!isSolved && isLocked && (
                  <Lock
                    className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-[#B91C1C]'}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
