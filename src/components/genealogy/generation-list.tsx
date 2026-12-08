import { Link } from "@tanstack/react-router"
import { BranchDot, StatusChip } from "./badges"
import type { BranchFilter, StatusFilter } from "./tree-layer"
import type { FamilyTreeLayout, Person } from "@/lib/genealogy"
import { GENERATION_META } from "@/lib/genealogy"

/** Distinct places named across a generation, for a one-line migration summary. */
function placeSummary(people: Array<Person>): string {
  const seen = new Set<string>()
  for (const p of people) {
    for (const part of p.placesDisplay.split(/\s·\s|\s\/\s|;\s/)) {
      const place = part
        .replace(/^(b\.|d\.|m\.|bur\.|r\.)\s+/i, "")
        .replace(/\s*\(.*?\)\s*/g, "")
        .trim()
      if (place && place.length < 40) seen.add(place)
    }
  }
  const places = [...seen]
  return places.length > 5
    ? `${places.slice(0, 5).join(" · ")} · +${places.length - 5} more`
    : places.join(" · ")
}

/**
 * The tree as a scannable, mobile-friendly timeline: one block per
 * generation, filtered like the canvas.
 */
export function GenerationList({
  layout,
  branch,
  status,
  order,
  onShowInTree,
}: {
  layout: FamilyTreeLayout
  branch: BranchFilter
  status: StatusFilter
  order: "oldest" | "newest"
  onShowInTree: (id: string) => void
}) {
  const nodes = [...layout.nodes].sort((a, b) => a.row - b.row || a.x - b.x)
  const groups = GENERATION_META.map((meta) => ({
    meta,
    people: nodes
      .filter((n) => n.generation === meta.generation)
      .map((n) => n.person)
      .filter(
        (p) =>
          (branch === "all" || p.branch === branch) &&
          (status === "all" || p.status === status)
      ),
  })).filter((g) => g.people.length > 0)
  if (order === "oldest") groups.reverse()

  if (groups.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border bg-well/50 px-4 py-10 text-center font-mono text-sm text-muted-foreground">
        No one matches these filters.
      </p>
    )
  }

  return (
    <div className="space-y-10">
      {groups.map(({ meta, people }) => (
        <section key={meta.generation}>
          <header className="border-b border-border/70 pb-2">
            <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-base font-bold md:text-lg">
              {meta.relationship}
              <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
                gen {meta.generation} · {meta.era} · {people.length}{" "}
                {people.length === 1 ? "person" : "people"}
              </span>
            </h3>
            <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
              {placeSummary(people)}
            </p>
          </header>
          <ul className="md:grid md:grid-cols-2 md:gap-x-10">
            {people.map((p) => (
              <li
                key={p.id}
                className="flex items-start gap-3 border-b border-dashed border-border/80 py-3"
              >
                <BranchDot branch={p.branch} className="mt-1.5" />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Link
                      to="/genealogy/people/$personId"
                      params={{ personId: p.id }}
                      className="rounded-sm text-[15px] leading-snug font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      {p.name}
                    </Link>
                    {p.status !== "proven" && (
                      <StatusChip
                        status={p.status}
                        className="px-1.5 text-[11px]"
                      />
                    )}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground tabular-nums">
                    {p.datesDisplay} · {p.relationToFocal.toLowerCase()}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-foreground/80">
                    {p.placesDisplay}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onShowInTree(p.id)}
                  className="-my-1 inline-flex min-h-9 shrink-0 cursor-pointer items-center rounded-md px-2 font-mono text-xs font-semibold text-secondary outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
                  aria-label={`Show ${p.name} in the tree`}
                >
                  In tree
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
