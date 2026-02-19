"use client";

import { useDialKit } from "dialkit";
import { useEffect, useRef } from "react";
import { GridConfig } from "@/hooks/use-grid-config";

interface GridTunerProps {
  config: GridConfig;
  onUpdate: (partial: Partial<GridConfig>) => void;
  onSave: () => void;
  onReset: () => void;
}

export function GridTuner({ config, onUpdate, onSave, onReset }: GridTunerProps) {
  const isInitRef = useRef(false);

  const params = useDialKit("Grid Layout", {
    // Grid columns
    columns: {
      mobile: [config.columns, 1, 6],
      sm: [config.columnsSm, 1, 8],
      md: [config.columnsMd, 1, 8],
      lg: [config.columnsLg, 1, 10],
      xl: [config.columnsXl, 1, 12],
    },
    // Spacing
    spacing: {
      gap: [config.gap, 0, 48],
      cardMargin: [config.marginBottom, 0, 48],
      maxWidth: [config.maxWidth, 800, 2400],
    },
    // Card style
    card: {
      borderRadius: [config.borderRadius, 0, 32],
      hoverScale: [config.hoverScale, 1.0, 1.15],
      overlayOpacity: [config.overlayOpacity, 0, 1],
    },
    // Actions
    save: { type: "action" as const, label: "💾 Save to localStorage" },
    reset: { type: "action" as const, label: "↩️ Reset to defaults" },
  }, {
    onAction: (action: string) => {
      if (action === "save") onSave();
      if (action === "reset") onReset();
    },
  });

  // Sync DialKit params → grid config (skip first render)
  useEffect(() => {
    if (!isInitRef.current) {
      isInitRef.current = true;
      return;
    }

    onUpdate({
      columns: Math.round(params.columns.mobile),
      columnsSm: Math.round(params.columns.sm),
      columnsMd: Math.round(params.columns.md),
      columnsLg: Math.round(params.columns.lg),
      columnsXl: Math.round(params.columns.xl),
      gap: Math.round(params.spacing.gap),
      marginBottom: Math.round(params.spacing.cardMargin),
      maxWidth: Math.round(params.spacing.maxWidth),
      borderRadius: Math.round(params.card.borderRadius),
      hoverScale: Number(params.card.hoverScale.toFixed(2)),
      overlayOpacity: Number(params.card.overlayOpacity.toFixed(2)),
    });
  }, [
    params.columns.mobile, params.columns.sm, params.columns.md,
    params.columns.lg, params.columns.xl,
    params.spacing.gap, params.spacing.cardMargin, params.spacing.maxWidth,
    params.card.borderRadius, params.card.hoverScale, params.card.overlayOpacity,
    onUpdate,
  ]);

  return null; // DialKit renders its own panel via DialRoot
}
