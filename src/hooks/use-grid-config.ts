"use client";

import { useState, useEffect, useCallback } from "react";

// Default grid values — these are the current hardcoded values
const DEFAULTS = {
  // Grid
  columns: 2,        // base columns (mobile)
  columnsSm: 3,      // sm breakpoint
  columnsMd: 4,      // md breakpoint
  columnsLg: 5,      // lg breakpoint
  columnsXl: 6,      // xl breakpoint
  gap: 16,           // px gap between cards
  maxWidth: 1800,    // px max container width

  // Card
  borderRadius: 16,  // px card border radius
  hoverScale: 1.02,  // hover image zoom
  marginBottom: 16,  // px space below each card

  // Image
  overlayOpacity: 0.7, // hover overlay darkness (from-black/70)
};

export type GridConfig = typeof DEFAULTS;

const STORAGE_KEY = "wantry-grid-config";

function loadSaved(): Partial<GridConfig> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function useGridConfig() {
  const [config, setConfig] = useState<GridConfig>(() => ({
    ...DEFAULTS,
    ...loadSaved(),
  }));

  // Sync from localStorage on mount
  useEffect(() => {
    const saved = loadSaved();
    if (Object.keys(saved).length > 0) {
      setConfig((prev) => ({ ...prev, ...saved }));
    }
  }, []);

  const save = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }, [config]);

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setConfig(DEFAULTS);
  }, []);

  const update = useCallback((partial: Partial<GridConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  return { config, update, save, reset, defaults: DEFAULTS };
}
