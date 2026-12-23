import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ATTEMPT_WINDOW_MS,
  MAX_WRONG_ATTEMPTS,
  PUZZLE_PAGES,
} from '../config/puzzles';

const STORAGE_KEY = 'schluesselpfad_progress_v1';

export interface PageDrafts {
  crossword: Record<string, string>; // key: "row,col" -> single uppercase letter
  mcq: Record<string, string>; // questionId -> optionId
  driving: Record<string, string[]>; // questionId -> selected optionIds
}

export interface PageProgress {
  solved: boolean;
  solvedAt: number | null;
  wrongAttemptTimestamps: number[];
}

export interface StoredProgressState {
  version: 1;
  activePageId: number;
  pages: Record<number, PageProgress>;
  drafts: PageDrafts;
}

function createInitialState(): StoredProgressState {
  const pages: Record<number, PageProgress> = {};
  for (const page of PUZZLE_PAGES) {
    pages[page.id] = {
      solved: false,
      solvedAt: null,
      wrongAttemptTimestamps: [],
    };
  }
  return {
    version: 1,
    activePageId: 1,
    pages,
    drafts: {
      crossword: {},
      mcq: {},
      driving: {},
    },
  };
}

function loadStoredState(): StoredProgressState {
  const fallback = createInitialState();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredProgressState>;
    if (parsed.version !== 1 || !parsed.pages) return fallback;

    const mergedPages: Record<number, PageProgress> = { ...fallback.pages };
    for (const page of PUZZLE_PAGES) {
      const saved = parsed.pages[page.id];
      if (saved) {
        mergedPages[page.id] = {
          solved: Boolean(saved.solved),
          solvedAt: typeof saved.solvedAt === 'number' ? saved.solvedAt : null,
          wrongAttemptTimestamps: Array.isArray(saved.wrongAttemptTimestamps)
            ? saved.wrongAttemptTimestamps.filter((ts) => typeof ts === 'number')
            : [],
        };
      }
    }

    const activePageId =
      typeof parsed.activePageId === 'number' &&
      parsed.activePageId >= 1 &&
      parsed.activePageId <= 10
        ? parsed.activePageId
        : 1;

    return {
      version: 1,
      activePageId,
      pages: mergedPages,
      drafts: {
        crossword: parsed.drafts?.crossword ?? {},
        mcq: parsed.drafts?.mcq ?? {},
        driving: parsed.drafts?.driving ?? {},
      },
    };
  } catch {
    return fallback;
  }
}

export interface PageAttemptStatus {
  activeWrongAttempts: number;
  remainingAttempts: number;
  isLocked: boolean;
  /** Verbleibende Millisekunden bis der älteste Fehlversuch aus dem 30-Min-Fenster fällt */
  windowResetMs: number;
}

export function computeAttemptStatus(
  timestamps: number[],
  now: number,
  solved: boolean
): PageAttemptStatus {
  const active = timestamps
    .filter((ts) => now - ts < ATTEMPT_WINDOW_MS)
    .sort((a, b) => a - b);

  const activeWrongAttempts = active.length;
  const remainingAttempts = Math.max(0, MAX_WRONG_ATTEMPTS - activeWrongAttempts);
  const isLocked = !solved && activeWrongAttempts >= MAX_WRONG_ATTEMPTS;
  const windowResetMs =
    active.length > 0 ? Math.max(0, active[0] + ATTEMPT_WINDOW_MS - now) : 0;

  return {
    activeWrongAttempts,
    remainingAttempts,
    isLocked,
    windowResetMs,
  };
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.ceil(Math.max(0, ms) / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function usePuzzleProgress() {
  const [state, setState] = useState<StoredProgressState>(() => loadStoredState());
  const [now, setNow] = useState<number>(() => Date.now());
  const [recentlyUnlockedPageId, setRecentlyUnlockedPageId] = useState<number | null>(null);

  // Persist every state change locally in browser localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota or privacy mode errors gracefully
    }
  }, [state]);

  // 1-second clock tick for live countdown timers and automatic unlock after 30 min
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Automatically prune expired timestamps (> 30 min) from stored state periodically
  useEffect(() => {
    setState((prev) => {
      let changed = false;
      const nextPages: Record<number, PageProgress> = { ...prev.pages };
      for (const page of PUZZLE_PAGES) {
        const entry = prev.pages[page.id];
        if (!entry || entry.wrongAttemptTimestamps.length === 0) continue;
        const filtered = entry.wrongAttemptTimestamps.filter(
          (ts) => now - ts < ATTEMPT_WINDOW_MS
        );
        if (filtered.length !== entry.wrongAttemptTimestamps.length) {
          changed = true;
          nextPages[page.id] = { ...entry, wrongAttemptTimestamps: filtered };
        }
      }
      return changed ? { ...prev, pages: nextPages } : prev;
    });
  }, [now]);

  const setActivePageId = useCallback((pageId: number) => {
    if (pageId < 1 || pageId > 10) return;
    setState((prev) => ({ ...prev, activePageId: pageId }));
  }, []);

  const updateCrosswordDraft = useCallback((nextGrid: Record<string, string>) => {
    setState((prev) => ({
      ...prev,
      drafts: { ...prev.drafts, crossword: nextGrid },
    }));
  }, []);

  const updateMcqDraft = useCallback((questionId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      drafts: {
        ...prev.drafts,
        mcq: { ...prev.drafts.mcq, [questionId]: optionId },
      },
    }));
  }, []);

  const toggleDrivingOption = useCallback(
    (questionId: string, optionId: string, singleChoice = false) => {
      setState((prev) => {
        if (singleChoice) {
          return {
            ...prev,
            drafts: {
              ...prev.drafts,
              driving: { ...prev.drafts.driving, [questionId]: [optionId] },
            },
          };
        }
        const current = prev.drafts.driving[questionId] ?? [];
        const exists = current.includes(optionId);
        const next = exists
          ? current.filter((id) => id !== optionId)
          : [...current, optionId].sort();
        return {
          ...prev,
          drafts: {
            ...prev.drafts,
            driving: { ...prev.drafts.driving, [questionId]: next },
          },
        };
      });
    },
    []
  );

  const recordAttempt = useCallback(
    (pageId: number, isCorrect: boolean): { accepted: boolean; status: PageAttemptStatus } => {
      const timestamp = Date.now();
      const pageEntry = state.pages[pageId];
      const currentStatus = computeAttemptStatus(
        pageEntry?.wrongAttemptTimestamps ?? [],
        timestamp,
        Boolean(pageEntry?.solved)
      );

      if (pageEntry?.solved || currentStatus.isLocked) {
        return { accepted: false, status: currentStatus };
      }

      if (isCorrect) {
        setState((prev) => ({
          ...prev,
          pages: {
            ...prev.pages,
            [pageId]: {
              ...prev.pages[pageId],
              solved: true,
              solvedAt: timestamp,
            },
          },
        }));
        setRecentlyUnlockedPageId(pageId);
        return {
          accepted: true,
          status: computeAttemptStatus(
            pageEntry?.wrongAttemptTimestamps ?? [],
            timestamp,
            true
          ),
        };
      }

      const pruned = (pageEntry?.wrongAttemptTimestamps ?? []).filter(
        (ts) => timestamp - ts < ATTEMPT_WINDOW_MS
      );
      const updatedTimestamps = [...pruned, timestamp];
      setState((prev) => ({
        ...prev,
        pages: {
          ...prev.pages,
          [pageId]: {
            ...prev.pages[pageId],
            wrongAttemptTimestamps: updatedTimestamps,
          },
        },
      }));
      setNow(timestamp);

      return {
        accepted: true,
        status: computeAttemptStatus(updatedTimestamps, timestamp, false),
      };
    },
    [state.pages]
  );

  const resetAllProgress = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    setRecentlyUnlockedPageId(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const solvedCount = useMemo(
    () => PUZZLE_PAGES.filter((p) => state.pages[p.id]?.solved).length,
    [state.pages]
  );

  const unlockedChars = useMemo(
    () =>
      PUZZLE_PAGES.map((p) => ({
        pageId: p.id,
        char: state.pages[p.id]?.solved ? p.keyChar : null,
      })),
    [state.pages]
  );

  const getAttemptStatus = useCallback(
    (pageId: number) => {
      const entry = state.pages[pageId];
      return computeAttemptStatus(
        entry?.wrongAttemptTimestamps ?? [],
        now,
        Boolean(entry?.solved)
      );
    },
    [state.pages, now]
  );

  return {
    state,
    now,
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
  };
}
