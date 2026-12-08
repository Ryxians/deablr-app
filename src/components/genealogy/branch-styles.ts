import type { BranchId, ConfidenceStatus } from "@/lib/genealogy"
import { BRANCH_META } from "@/lib/genealogy"

/**
 * Dark-navy-native visual tokens per family line. Every class string is a
 * literal so Tailwind's scanner picks it up. Colors are bright enough to
 * clear WCAG AA on `--well` and `--card`.
 */
export interface BranchStyle {
  /** Small round swatch. */
  dot: string
  /** Text in the branch color. */
  text: string
  /** Raw CSS color for SVG strokes and inline styles. */
  color: string
}

export const BRANCH_STYLES: Record<BranchId, BranchStyle> = {
  dean: {
    dot: "bg-sun",
    text: "text-sun",
    color: "var(--sun)",
  },
  "green-kieff": {
    dot: "bg-accent",
    text: "text-accent",
    color: "var(--accent)",
  },
  "murdough-kemp": {
    dot: "bg-[oklch(0.8_0.11_245)]",
    text: "text-[oklch(0.84_0.1_245)]",
    color: "oklch(0.8 0.11 245)",
  },
  "maulucci-pelosi": {
    dot: "bg-primary",
    text: "text-primary",
    color: "var(--primary)",
  },
  cislo: {
    dot: "bg-[oklch(0.78_0.13_300)]",
    text: "text-[oklch(0.84_0.11_300)]",
    color: "oklch(0.78 0.13 300)",
  },
  "married-in": {
    dot: "bg-muted-foreground",
    text: "text-muted-foreground",
    color: "var(--muted-foreground)",
  },
  unknown: {
    dot: "bg-input",
    text: "text-muted-foreground",
    color: "var(--input)",
  },
}

/** Base classes for status chips (same shape as `<Chip>`). */
export const chipBase =
  "inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 font-mono text-xs font-semibold whitespace-nowrap ring-1 ring-inset"

/** The five blood lines offered as filters (married-in spouses excluded). */
export const FILTER_BRANCHES: Array<{ id: BranchId; label: string }> = [
  { id: "dean", label: "Dean" },
  { id: "green-kieff", label: "Green & Kieff" },
  { id: "murdough-kemp", label: "Murdough & Kemp" },
  { id: "maulucci-pelosi", label: "Maulucci & Pelosi" },
  { id: "cislo", label: "Cislo" },
]

export function branchLabel(branch: BranchId): string {
  return (
    FILTER_BRANCHES.find((b) => b.id === branch)?.label ??
    BRANCH_META[branch].shortLabel
  )
}

export const STATUS_META: Record<
  ConfidenceStatus,
  { label: string; chip: string; description: string }
> = {
  proven: {
    label: "Proven",
    chip: "bg-accent/12 text-accent ring-accent/40",
    description: "Tied to the family by primary records.",
  },
  likely: {
    label: "Likely",
    chip: "bg-sun/12 text-sun ring-sun/40",
    description: "Strong evidence, but not yet proven by a primary record.",
  },
  unknown: {
    label: "Unknown",
    chip: "bg-well text-muted-foreground ring-border",
    description: "A placeholder for an ancestor not yet identified.",
  },
}

export const STATUSES: Array<ConfidenceStatus> = ["proven", "likely", "unknown"]

/** Diagonal hatch used on "likely" cards and legend swatches. */
export const likelyHatch =
  "bg-[repeating-linear-gradient(-45deg,oklch(0.9_0.15_95/0.13)_0_5px,transparent_5px_11px)]"
