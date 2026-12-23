import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PUZZLE_PAGES } from '../config/puzzles';

interface InstantSolvePageProps {
  pageId: number;
  keyChar: string;
  solved: boolean;
  onSolve: () => void;
  onGoToNextPage: () => void;
}

export function InstantSolvePage({
  pageId,
  keyChar,
  solved,
  onSolve,
  onGoToNextPage,
}: InstantSolvePageProps) {
  const hasNextReadyPage = PUZZLE_PAGES.some(
    (p) => p.id === pageId + 1 && p.status === 'ready'
  );

  if (solved) {
    return (
      <div
        role="status"
        className="mx-auto flex max-w-2xl flex-col justify-between gap-4 rounded-xl border border-[#047857]/30 bg-[#047857]/6 p-5 sm:flex-row sm:items-center"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold text-[#14181F]">
              Seite {String(pageId).padStart(2, '0')} gelöst — Zeichen{' '}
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

        {hasNextReadyPage && (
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
    );
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-xl border border-[#E2E5EA] bg-[#F7F7F4] px-6 py-12 text-center">
      <button
        type="button"
        onClick={onSolve}
        className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1D4ED8] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap"
      >
        Seite {String(pageId).padStart(2, '0')} automatisch lösen
      </button>
    </div>
  );
}
