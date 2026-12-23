import { ArrowLeft, Layers } from 'lucide-react';
import {
  ATTEMPT_WINDOW_MINUTES,
  PUZZLE_PAGES,
  type PuzzlePageConfig,
} from '../config/puzzles';
import type { PageProgress } from '../hooks/usePuzzleProgress';

interface PlaceholderPageProps {
  page: PuzzlePageConfig;
  pagesState: Record<number, PageProgress>;
  onSelectPage: (pageId: number) => void;
}

export function PlaceholderPage({
  page,
  pagesState,
  onSelectPage,
}: PlaceholderPageProps) {
  const readyPages = PUZZLE_PAGES.filter((p) => p.status === 'ready');

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-dashed border-[#CBD1DA] bg-white p-8 text-center sm:p-10">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2E5EA] bg-[#F7F7F4] text-[#525B6B]">
        <Layers className="h-5 w-5" aria-hidden="true" />
      </div>

      <p className="font-mono text-xs font-medium text-[#525B6B] tabular-nums">
        Seite {String(page.id).padStart(2, '0')} von 10 · Schlüssel-Position {page.id}
      </p>

      <h3 className="mt-2 text-xl font-semibold text-[#14181F]">
        Diese Rätselseite wird später ergänzt
      </h3>

      <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#525B6B]">
        Fortschrittsspeicher, {ATTEMPT_WINDOW_MINUTES}-Minuten-Versuchslimit und die automatische
        Eintragung an Position {page.id} des Passworts sind bereits vollständig
        vorbereitet.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        {readyPages.map((readyPage) => {
          const isSolved = Boolean(pagesState[readyPage.id]?.solved);
          return (
            <button
              key={readyPage.id}
              type="button"
              onClick={() => onSelectPage(readyPage.id)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E2E5EA] bg-[#F7F7F4] px-4 py-2 text-xs font-medium text-[#14181F] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Seite {String(readyPage.id).padStart(2, '0')}: {readyPage.shortTitle}
                {isSolved ? ' (gelöst)' : ''}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
