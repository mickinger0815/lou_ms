import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Eraser } from 'lucide-react';
import {
  CROSSWORD_COLS,
  CROSSWORD_ROWS,
  CROSSWORD_WORDS,
  type CrosswordDirection,
  type CrosswordWord,
} from '../config/puzzles';
import type { PageAttemptStatus } from '../hooks/usePuzzleProgress';
import { PageActionBar, type ValidationFeedback } from './PageActionBar';

interface CrosswordPuzzleProps {
  pageId: number;
  keyChar: string;
  solved: boolean;
  draft: Record<string, string>;
  attemptStatus: PageAttemptStatus;
  onChangeDraft: (nextGrid: Record<string, string>) => void;
  onSubmitAttempt: (isCorrect: boolean) => { accepted: boolean };
  onGoToNextPage: () => void;
}

interface CellMeta {
  row: number;
  col: number;
  expected: string;
  clueNumber?: number;
  acrossWord?: CrosswordWord;
  downWord?: CrosswordWord;
}

function cellKey(row: number, col: number): string {
  return `${row},${col}`;
}

export function CrosswordPuzzle({
  pageId,
  keyChar,
  solved,
  draft,
  attemptStatus,
  onChangeDraft,
  onSubmitAttempt,
  onGoToNextPage,
}: CrosswordPuzzleProps) {
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number }>({
    row: 0,
    col: 1,
  });
  const [direction, setDirection] = useState<CrosswordDirection>('across');
  const [feedback, setFeedback] = useState<ValidationFeedback | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // Zellen-Metadaten einmalig aus den 12 Wörtern aufbauen
  const cellMap = useMemo(() => {
    const map = new Map<string, CellMeta>();
    for (const word of CROSSWORD_WORDS) {
      for (let i = 0; i < word.answer.length; i++) {
        const r = word.direction === 'down' ? word.row + i : word.row;
        const c = word.direction === 'across' ? word.col + i : word.col;
        const key = cellKey(r, c);
        const existing = map.get(key) ?? {
          row: r,
          col: c,
          expected: word.answer[i],
        };
        if (i === 0) {
          existing.clueNumber = word.number;
        }
        if (word.direction === 'across') {
          existing.acrossWord = word;
        } else {
          existing.downWord = word;
        }
        map.set(key, existing);
      }
    }
    return map;
  }, []);

  const acrossWords = useMemo(
    () =>
      CROSSWORD_WORDS.filter((w) => w.direction === 'across').sort(
        (a, b) => a.number - b.number
      ),
    []
  );
  const downWords = useMemo(
    () =>
      CROSSWORD_WORDS.filter((w) => w.direction === 'down').sort(
        (a, b) => a.number - b.number
      ),
    []
  );

  const selectedMeta = cellMap.get(cellKey(selectedCell.row, selectedCell.col));
  const activeWord: CrosswordWord | undefined =
    direction === 'across'
      ? selectedMeta?.acrossWord ?? selectedMeta?.downWord
      : selectedMeta?.downWord ?? selectedMeta?.acrossWord;

  const activeDirection: CrosswordDirection =
    activeWord?.direction ?? direction;

  const activeWordCellKeys = useMemo(() => {
    const set = new Set<string>();
    if (!activeWord) return set;
    for (let i = 0; i < activeWord.answer.length; i++) {
      const r =
        activeWord.direction === 'down' ? activeWord.row + i : activeWord.row;
      const c =
        activeWord.direction === 'across' ? activeWord.col + i : activeWord.col;
      set.add(cellKey(r, c));
    }
    return set;
  }, [activeWord]);

  const focusCell = (row: number, col: number) => {
    setSelectedCell({ row, col });
    const el = inputRefs.current[cellKey(row, col)];
    if (el) {
      el.focus();
      el.select();
    }
  };

  const handleCellClick = (meta: CellMeta) => {
    const isSameCell =
      selectedCell.row === meta.row && selectedCell.col === meta.col;
    if (isSameCell && meta.acrossWord && meta.downWord) {
      setDirection((prev) => (prev === 'across' ? 'down' : 'across'));
    } else {
      if (direction === 'across' && !meta.acrossWord && meta.downWord) {
        setDirection('down');
      } else if (direction === 'down' && !meta.downWord && meta.acrossWord) {
        setDirection('across');
      }
    }
    focusCell(meta.row, meta.col);
  };

  const handleClueClick = (word: CrosswordWord) => {
    setDirection(word.direction);
    // Fokus auf erstes noch leeres Feld des Wortes (oder Startfeld)
    let targetRow = word.row;
    let targetCol = word.col;
    for (let i = 0; i < word.answer.length; i++) {
      const r = word.direction === 'down' ? word.row + i : word.row;
      const c = word.direction === 'across' ? word.col + i : word.col;
      if (!draft[cellKey(r, c)]) {
        targetRow = r;
        targetCol = c;
        break;
      }
    }
    focusCell(targetRow, targetCol);
  };

  const moveStep = (row: number, col: number, deltaRow: number, deltaCol: number) => {
    const nextRow = row + deltaRow;
    const nextCol = col + deltaCol;
    if (cellMap.has(cellKey(nextRow, nextCol))) {
      focusCell(nextRow, nextCol);
    }
  };

  const setCellValue = (row: number, col: number, rawValue: string) => {
    if (solved) return;
    const cleaned = rawValue
      .toUpperCase()
      .replace(/[^A-Z]/g, '')
      .slice(-1);

    const nextGrid = { ...draft };
    const key = cellKey(row, col);
    if (cleaned) {
      nextGrid[key] = cleaned;
    } else {
      delete nextGrid[key];
    }
    onChangeDraft(nextGrid);
    setFeedback(null);

    if (cleaned) {
      if (activeDirection === 'across') {
        moveStep(row, col, 0, 1);
      } else {
        moveStep(row, col, 1, 0);
      }
    }
  };

  const handleKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
    meta: CellMeta
  ) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (meta.acrossWord) setDirection('across');
      moveStep(meta.row, meta.col, 0, 1);
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (meta.acrossWord) setDirection('across');
      moveStep(meta.row, meta.col, 0, -1);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (meta.downWord) setDirection('down');
      moveStep(meta.row, meta.col, 1, 0);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (meta.downWord) setDirection('down');
      moveStep(meta.row, meta.col, -1, 0);
      return;
    }
    if (e.key === ' ' && meta.acrossWord && meta.downWord) {
      e.preventDefault();
      setDirection((prev) => (prev === 'across' ? 'down' : 'across'));
      return;
    }
    if (e.key === 'Backspace' && !solved) {
      const key = cellKey(meta.row, meta.col);
      if (draft[key]) {
        e.preventDefault();
        const nextGrid = { ...draft };
        delete nextGrid[key];
        onChangeDraft(nextGrid);
        setFeedback(null);
      } else {
        e.preventDefault();
        const prevRow = activeDirection === 'down' ? meta.row - 1 : meta.row;
        const prevCol = activeDirection === 'across' ? meta.col - 1 : meta.col;
        const prevKey = cellKey(prevRow, prevCol);
        if (cellMap.has(prevKey)) {
          const nextGrid = { ...draft };
          delete nextGrid[prevKey];
          onChangeDraft(nextGrid);
          focusCell(prevRow, prevCol);
          setFeedback(null);
        }
      }
    }
  };

  const filledCellsCount = useMemo(() => {
    let count = 0;
    for (const key of cellMap.keys()) {
      if (draft[key]) count++;
    }
    return count;
  }, [cellMap, draft]);

  const totalCellsCount = cellMap.size;

  const handleValidate = () => {
    if (solved || attemptStatus.isLocked) return;

    if (filledCellsCount === 0) {
      setFeedback({
        type: 'error',
        message:
          'Bitte trage zuerst Buchstaben in das Kreuzworträtsel ein. Dieser leere Klick wurde nicht als Fehlversuch gezählt.',
      });
      return;
    }

    let allCorrect = true;
    let emptyCount = 0;
    for (const [key, meta] of cellMap.entries()) {
      const entered = (draft[key] ?? '').toUpperCase();
      if (!entered) {
        emptyCount++;
        allCorrect = false;
      } else if (entered !== meta.expected) {
        allCorrect = false;
      }
    }

    if (allCorrect) {
      onSubmitAttempt(true);
      setFeedback(null);
      return;
    }

    // Zähle vollständig korrekte Wörter ohne Spoiler
    let correctWordsCount = 0;
    for (const word of CROSSWORD_WORDS) {
      let wordOk = true;
      for (let i = 0; i < word.answer.length; i++) {
        const r = word.direction === 'down' ? word.row + i : word.row;
        const c = word.direction === 'across' ? word.col + i : word.col;
        if ((draft[cellKey(r, c)] ?? '').toUpperCase() !== word.answer[i]) {
          wordOk = false;
          break;
        }
      }
      if (wordOk) correctWordsCount++;
    }

    onSubmitAttempt(false);
    setFeedback({
      type: 'error',
      message:
        emptyCount > 0
          ? `${correctWordsCount} von ${CROSSWORD_WORDS.length} Begriffen sind bereits korrekt, ${emptyCount} ${
              emptyCount === 1 ? 'Feld ist' : 'Felder sind'
            } noch leer.`
          : `${correctWordsCount} von ${CROSSWORD_WORDS.length} Begriffen sind korrekt. Prüfe die übrigen Einträge und versuche es erneut.`,
    });
  };

  return (
    <div>
      {/* Aktiver Hinweis-Streifen direkt über dem Rätsel */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E5EA] bg-[#F7F7F4] px-4 py-3">
        <div className="min-w-0 flex-1 text-sm text-[#14181F]">
          {activeWord ? (
            <>
              <span className="font-semibold text-[#1D4ED8]">
                {activeWord.number}{' '}
                {activeWord.direction === 'across' ? 'Waagerecht' : 'Senkrecht'}
              </span>
              <span className="mx-2 text-[#B6BDC9]" aria-hidden="true">
                ·
              </span>
              <span>{activeWord.clue}</span>
              <span className="ml-2 text-xs text-[#525B6B] tabular-nums">
                ({activeWord.answer.length} Buchstaben)
              </span>
            </>
          ) : (
            <span className="text-[#525B6B]">
              Wähle ein Feld oder eine Frage aus, um mit dem Ausfüllen zu starten.
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-medium text-[#525B6B] tabular-nums">
            {filledCellsCount} / {totalCellsCount} Felder
          </span>
          {!solved && filledCellsCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onChangeDraft({});
                setFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-[#525B6B] transition-colors hover:bg-[#E2E5EA]/60 hover:text-[#14181F] whitespace-nowrap"
            >
              <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
              Leeren
            </button>
          )}
        </div>
      </div>

      {/* Zwei-Spalten-Layout: Gitter links, Fragen rechts */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Kreuzworträtsel-Gitter */}
        <div className="lg:col-span-7">
          <div className="overflow-x-auto pb-2">
            <div
              className="mx-auto grid w-fit gap-1 rounded-xl border border-[#E2E5EA] bg-[#F1F2EE] p-2.5 sm:p-3.5"
              style={{
                gridTemplateColumns: `repeat(${CROSSWORD_COLS}, minmax(28px, 42px))`,
              }}
              role="grid"
              aria-label="Kreuzworträtsel Fachinformatiker Systemintegration"
            >
              {Array.from({ length: CROSSWORD_ROWS }).map((_, row) =>
                Array.from({ length: CROSSWORD_COLS }).map((__, col) => {
                  const key = cellKey(row, col);
                  const meta = cellMap.get(key);

                  if (!meta) {
                    return (
                      <div
                        key={key}
                        aria-hidden="true"
                        className="aspect-square rounded-[4px] bg-transparent"
                      />
                    );
                  }

                  const isSelected =
                    selectedCell.row === row && selectedCell.col === col;
                  const isInActiveWord = activeWordCellKeys.has(key);
                  const value = solved ? meta.expected : draft[key] ?? '';

                  return (
                    <div
                      key={key}
                      onClick={() => handleCellClick(meta)}
                      className={`relative aspect-square cursor-text rounded-[5px] border transition-colors ${
                        solved
                          ? 'border-[#047857]/40 bg-[#047857]/8'
                          : isSelected
                            ? 'z-10 border-[#1D4ED8] bg-[#1D4ED8]/10 ring-2 ring-[#1D4ED8]/25'
                            : isInActiveWord
                              ? 'border-[#1D4ED8]/45 bg-[#EFF6FF]'
                              : 'border-[#CBD1DA] bg-white hover:border-[#9CA3AF]'
                      }`}
                    >
                      {meta.clueNumber !== undefined && (
                        <span className="pointer-events-none absolute top-0.5 left-1 select-none font-mono text-[9px] leading-none font-medium text-[#525B6B] sm:text-[10px]">
                          {meta.clueNumber}
                        </span>
                      )}
                      <input
                        ref={(el) => {
                          inputRefs.current[key] = el;
                        }}
                        type="text"
                        inputMode="text"
                        autoComplete="off"
                        spellCheck={false}
                        maxLength={2}
                        readOnly={solved}
                        value={value}
                        aria-label={`Zeile ${row + 1}, Spalte ${col + 1}${
                          meta.clueNumber ? `, Beginn Frage ${meta.clueNumber}` : ''
                        }`}
                        onFocus={() => {
                          setSelectedCell({ row, col });
                          if (
                            direction === 'across' &&
                            !meta.acrossWord &&
                            meta.downWord
                          ) {
                            setDirection('down');
                          } else if (
                            direction === 'down' &&
                            !meta.downWord &&
                            meta.acrossWord
                          ) {
                            setDirection('across');
                          }
                        }}
                        onChange={(e) => setCellValue(row, col, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, meta)}
                        className="h-full w-full bg-transparent pt-2 text-center font-mono text-sm font-semibold uppercase text-[#14181F] outline-none sm:text-base"
                      />
                    </div>
                  );
                })
              )}
            </div>
          </div>
          <p className="mt-2 text-xs text-[#525B6B]">
            Tipp: Pfeiltasten zum Navigieren, nochmaliger Klick auf ein Kreuzungsfeld wechselt zwischen Waagerecht und Senkrecht.
          </p>
        </div>

        {/* Fragen-Listen Waagerecht & Senkrecht */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <h3 className="mb-2.5 text-sm font-semibold text-[#14181F]">
              Waagerecht
            </h3>
            <ul className="divide-y divide-[#E2E5EA] rounded-xl border border-[#E2E5EA] bg-white">
              {acrossWords.map((word) => {
                const isCurrent = activeWord?.id === word.id;
                return (
                  <li key={word.id}>
                    <button
                      type="button"
                      onClick={() => handleClueClick(word)}
                      className={`flex w-full items-start gap-3 px-3.5 py-2.5 text-left text-sm transition-colors ${
                        isCurrent
                          ? 'bg-[#EFF6FF] text-[#14181F]'
                          : 'text-[#14181F] hover:bg-[#F7F7F4]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-6 shrink-0 font-mono text-xs font-semibold tabular-nums ${
                          isCurrent ? 'text-[#1D4ED8]' : 'text-[#525B6B]'
                        }`}
                      >
                        {String(word.number).padStart(2, '0')}
                      </span>
                      <span className="flex-1 leading-relaxed">
                        {word.clue}{' '}
                        <span className="text-xs text-[#8B93A1] tabular-nums">
                          ({word.answer.length})
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="mb-2.5 text-sm font-semibold text-[#14181F]">
              Senkrecht
            </h3>
            <ul className="divide-y divide-[#E2E5EA] rounded-xl border border-[#E2E5EA] bg-white">
              {downWords.map((word) => {
                const isCurrent = activeWord?.id === word.id;
                return (
                  <li key={word.id}>
                    <button
                      type="button"
                      onClick={() => handleClueClick(word)}
                      className={`flex w-full items-start gap-3 px-3.5 py-2.5 text-left text-sm transition-colors ${
                        isCurrent
                          ? 'bg-[#EFF6FF] text-[#14181F]'
                          : 'text-[#14181F] hover:bg-[#F7F7F4]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-6 shrink-0 font-mono text-xs font-semibold tabular-nums ${
                          isCurrent ? 'text-[#1D4ED8]' : 'text-[#525B6B]'
                        }`}
                      >
                        {String(word.number).padStart(2, '0')}
                      </span>
                      <span className="flex-1 leading-relaxed">
                        {word.clue}{' '}
                        <span className="text-xs text-[#8B93A1] tabular-nums">
                          ({word.answer.length})
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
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
