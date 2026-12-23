import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
} from 'lucide-react';
import {
  ATTEMPT_WINDOW_MINUTES,
  ATTEMPT_WINDOW_MS,
  MAX_WRONG_ATTEMPTS,
  PUZZLE_PAGES,
} from '../config/puzzles';
import {
  formatCountdown,
  type PageAttemptStatus,
} from '../hooks/usePuzzleProgress';

export interface ValidationFeedback {
  type: 'error' | 'success' | 'info';
  message: string;
}

interface PageActionBarProps {
  pageId: number;
  keyChar: string;
  solved: boolean;
  attemptStatus: PageAttemptStatus;
  feedback: ValidationFeedback | null;
  onSubmit: () => void;
  onGoToNextPage?: () => void;
}

export function PageActionBar({
  pageId,
  keyChar,
  solved,
  attemptStatus,
  feedback,
  onSubmit,
  onGoToNextPage,
}: PageActionBarProps) {
  const { activeWrongAttempts, remainingAttempts, isLocked, windowResetMs } =
    attemptStatus;
  const hasNextReadyPage = PUZZLE_PAGES.some(
    (p) => p.id === pageId + 1 && p.status === 'ready'
  );

  return (
    <div className="mt-8 border-t border-[#E2E5EA] pt-6">
      {/* Gelöst-Banner */}
      {solved && (
        <div
          role="status"
          className="flex flex-col justify-between gap-4 rounded-xl border border-[#047857]/30 bg-[#047857]/6 p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#14181F]">
                Seite {String(pageId).padStart(2, '0')} korrekt gelöst — Zeichen{' '}
                <span className="font-mono font-bold text-[#047857]">
                  „{keyChar}“
                </span>{' '}
                freigeschaltet
              </p>
              <p className="mt-0.5 text-sm text-[#525B6B]">
                Das Zeichen wurde automatisch an Position {pageId} oben im
                Passwort-Feld eingetragen und lokal gespeichert.
              </p>
            </div>
          </div>

          {hasNextReadyPage && onGoToNextPage && (
            <button
              type="button"
              onClick={onGoToNextPage}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
            >
              Weiter zu Seite {String(pageId + 1).padStart(2, '0')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Aktiver / Gesperrter Validierungsbereich */}
      {!solved && (
        <div className="space-y-4">
          {/* Rückmeldung nach Klick auf OK */}
          {feedback && feedback.type === 'error' && !isLocked && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-[#B91C1C]/30 bg-[#B91C1C]/6 p-4 text-sm text-[#14181F]"
            >
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[#B91C1C]">
                  Prüfung nicht bestanden
                </p>
                <p className="mt-0.5 text-[#14181F]">{feedback.message}</p>
              </div>
            </div>
          )}

          {/* Sperr-Hinweis mit Countdown bei 3 Fehlversuchen */}
          {isLocked && (
            <div
              role="alert"
              className="flex flex-col justify-between gap-3 rounded-xl border border-[#B91C1C]/35 bg-[#B91C1C]/6 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <Lock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#B91C1C]">
                    Prüfung vorübergehend gesperrt (3 von 3 Fehlversuchen)
                  </p>
                  <p className="mt-0.5 text-sm text-[#525B6B]">
                    Innerhalb von {ATTEMPT_WINDOW_MINUTES} Minuten sind maximal{' '}
                    {MAX_WRONG_ATTEMPTS}{' '}
                    Fehlversuche je Seite erlaubt. Du kannst deine Eingaben
                    bereits überarbeiten, während der Timer läuft.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-[#B91C1C]/25 bg-white px-4 py-2.5 text-[#B91C1C] shrink-0">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-base font-semibold tabular-nums">
                  {formatCountdown(windowResetMs)}
                </span>
              </div>
            </div>
          )}

          {/* Fußleiste mit Versuchszähler, Timer-Countdown und OK-Button */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#525B6B]">
              <span className="inline-flex items-center gap-1.5">
                <span className="font-medium text-[#14181F] tabular-nums">
                  {remainingAttempts} / {MAX_WRONG_ATTEMPTS} Versuche frei
                </span>
              </span>

              <span className="hidden text-[#D5D9E0] sm:inline" aria-hidden="true">
                ·
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className={`h-4 w-4 ${
                    isLocked
                      ? 'text-[#B91C1C]'
                      : activeWrongAttempts > 0
                        ? 'text-[#B45309]'
                        : 'text-[#525B6B]'
                  }`}
                  aria-hidden="true"
                />
                {activeWrongAttempts > 0 ? (
                  <span className="tabular-nums">
                    {isLocked ? 'Freigabe in ' : 'Nächster Versuch erneuert sich in '}
                    <strong
                      className={`font-mono font-semibold ${
                        isLocked ? 'text-[#B91C1C]' : 'text-[#B45309]'
                      }`}
                    >
                      {formatCountdown(windowResetMs)}
                    </strong>
                  </span>
                ) : (
                  <span className="tabular-nums">
                    Zeitfenster:{' '}
                    <strong className="font-mono font-medium text-[#14181F]">
                      {formatCountdown(ATTEMPT_WINDOW_MS)}
                    </strong>
                  </span>
                )}
              </span>
            </div>

            <button
              type="button"
              onClick={onSubmit}
              disabled={isLocked}
              className={`inline-flex min-h-[44px] items-center justify-center rounded-lg px-7 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isLocked
                  ? 'cursor-not-allowed bg-[#E2E5EA] text-[#8B93A1]'
                  : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] active:scale-[0.99]'
              }`}
            >
              {isLocked
                ? `Gesperrt (${formatCountdown(windowResetMs)})`
                : 'OK — Prüfen'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
