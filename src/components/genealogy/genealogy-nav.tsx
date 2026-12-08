import { Link } from "@tanstack/react-router"
import {
  ONLINE_SOURCES,
  PEOPLE,
  RESEARCH_QUESTS,
  SNAPSHOTS,
} from "@/lib/genealogy"

const tabs = [
  { to: "/genealogy", label: "Tree", count: PEOPLE.length, unit: "people" },
  {
    to: "/genealogy/sources",
    label: "Sources",
    count: SNAPSHOTS.length + ONLINE_SOURCES.length,
    unit: "records",
  },
  {
    to: "/genealogy/research",
    label: "Research",
    count: RESEARCH_QUESTS.filter((q) => q.status !== "done").length,
    unit: "open quests",
  },
] as const

/** Sub-section links shared by the three Genealogy pages. */
export function GenealogyNav() {
  return (
    <nav
      aria-label="Genealogy sections"
      className="mb-6 flex gap-6 border-b border-dashed border-border/80 sm:mb-8"
    >
      {tabs.map(({ to, label, count, unit }) => (
        <Link
          key={to}
          to={to}
          activeOptions={{ exact: true }}
          className="-mb-px inline-flex min-h-11 items-center gap-2 border-b-[3px] border-transparent font-mono text-sm font-semibold text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[status=active]:border-primary data-[status=active]:text-foreground"
        >
          {label}
          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            {count}
            <span className="sr-only"> {unit}</span>
          </span>
        </Link>
      ))}
    </nav>
  )
}
