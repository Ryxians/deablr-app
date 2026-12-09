import { Link } from "@tanstack/react-router"
import { ArrowRight, X } from "lucide-react"
import { BranchDot, BranchTag, StatusChip } from "./badges"
import { getImmediateFamily } from "./relatives"
import type { RelativeEntry } from "./relatives"
import type { Person, SnapshotAsset } from "@/lib/genealogy"
import {
  getSameNameWarningsForPerson,
  getSnapshotsForPerson,
  getSourcesForPerson,
} from "@/lib/genealogy"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/**
 * Detail panel for the person selected on the tree. Relatives are buttons
 * that select (and center) that person on the canvas.
 */
export function PersonInspector({
  person,
  onSelect,
  onClose,
  onOpenSnapshot,
  className,
}: {
  person: Person
  onSelect: (id: string) => void
  onClose: () => void
  onOpenSnapshot: (items: Array<SnapshotAsset>, index: number) => void
  className?: string
}) {
  const family = getImmediateFamily(person.id)
  const snapshots = getSnapshotsForPerson(person.id)
  const photos = snapshots.filter((s) => s.kind === "photo")
  const records = snapshots.filter((s) => s.kind !== "photo")
  const sourceCount = getSourcesForPerson(person.id).length
  const warningCount = getSameNameWarningsForPerson(person.id).length
  const notes = person.bioNotes?.slice(0, 2) ?? []

  return (
    <section
      aria-labelledby="inspector-title"
      className={cn(
        "flex flex-col rounded-xl border border-border/70 bg-card shadow-frame-sm",
        className
      )}
    >
      <header className="flex items-start gap-3 border-b border-border/60 p-4 pb-3">
        {person.portrait && (
          <img
            src={person.portrait.src}
            alt={`${person.name}, from a family photo`}
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-lg bg-well object-cover ring-1 ring-border/80"
          />
        )}
        <div className="min-w-0 flex-1">
          <h2 id="inspector-title" className="text-lg leading-tight font-bold">
            {person.name}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {person.relationToFocal}
          </p>
          {person.aliases && person.aliases.length > 0 && (
            <p className="mt-1 text-[13px] text-muted-foreground">
              aka {person.aliases.join(", ")}
            </p>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close person details"
        >
          <X />
        </Button>
      </header>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-muted-foreground">
          <StatusChip status={person.status} />
          <BranchTag branch={person.branch} />
          {person.isLiving && <span>living</span>}
        </div>

        <dl className="space-y-1.5 text-sm">
          <Fact label="Dates" value={person.datesDisplay} mono />
          <Fact label="Places" value={person.placesDisplay} />
          {person.occupation && <Fact label="Work" value={person.occupation} />}
        </dl>

        <p className="text-[15px] leading-relaxed text-foreground/95">
          {person.summary}
        </p>
        {notes.length > 0 && (
          <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        )}

        <div className="space-y-3">
          <RelativeGroup
            title="Parents"
            entries={family.parents}
            onSelect={onSelect}
          />
          <RelativeGroup
            title="Spouses & partners"
            entries={family.partners}
            onSelect={onSelect}
          />
          <RelativeGroup
            title="Siblings"
            entries={family.siblings}
            onSelect={onSelect}
          />
          <RelativeGroup
            title="Children"
            entries={family.children}
            onSelect={onSelect}
          />
        </div>

        <ThumbGrid title="Photos" items={photos} onOpen={onOpenSnapshot} />
        <ThumbGrid title="Records" items={records} onOpen={onOpenSnapshot} />

        <p className="font-mono text-xs text-muted-foreground tabular-nums">
          {sourceCount} {sourceCount === 1 ? "source" : "sources"}
          {warningCount > 0 && (
            <>
              {" · "}
              <span className="text-destructive">
                {warningCount} same-name{" "}
                {warningCount === 1 ? "warning" : "warnings"}
              </span>
            </>
          )}
        </p>
      </div>

      <footer className="border-t border-border/60 p-3">
        <Button asChild className="w-full">
          <Link
            to="/genealogy/people/$personId"
            params={{ personId: person.id }}
          >
            Full profile
            <ArrowRight />
          </Link>
        </Button>
      </footer>
    </section>
  )
}

function Fact({
  label,
  value,
  mono,
}: {
  label: string
  value: string
  mono?: boolean
}) {
  return (
    <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-2">
      <dt className="font-mono text-xs leading-5 text-muted-foreground">
        {label}
      </dt>
      <dd
        className={cn(
          "leading-5",
          mono && "font-mono text-[13px] tabular-nums"
        )}
      >
        {value}
      </dd>
    </div>
  )
}

function RelativeGroup({
  title,
  entries,
  onSelect,
}: {
  title: string
  entries: Array<RelativeEntry>
  onSelect: (id: string) => void
}) {
  if (entries.length === 0) return null
  return (
    <div>
      <h3 className="mb-1.5 font-mono text-xs text-muted-foreground">
        {title}
      </h3>
      <ul className="flex flex-wrap gap-1.5">
        {entries.map(({ person, note }) => (
          <li key={person.id}>
            <button
              type="button"
              onClick={() => onSelect(person.id)}
              className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-well px-2 py-1 text-left text-[13px] font-semibold outline-none hover:border-secondary/70 focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <BranchDot branch={person.branch} className="size-2" />
              {person.shortName ?? person.name}
              {note && (
                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                  {note}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ThumbGrid({
  title,
  items,
  onOpen,
}: {
  title: string
  items: Array<SnapshotAsset>
  onOpen: (items: Array<SnapshotAsset>, index: number) => void
}) {
  if (items.length === 0) return null
  return (
    <div>
      <h3 className="mb-2 font-mono text-xs text-muted-foreground">{title}</h3>
      <ul className="grid grid-cols-3 gap-2">
        {items.map((snap, i) => (
          <li key={snap.id}>
            <button
              type="button"
              onClick={() => onOpen(items, i)}
              className="block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-md bg-well ring-1 ring-border outline-none hover:ring-secondary/70 focus-visible:ring-[3px] focus-visible:ring-ring/60"
              aria-label={`Open ${snap.title}`}
            >
              <img
                src={snap.src}
                alt=""
                loading="lazy"
                className="size-full object-cover object-top"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
