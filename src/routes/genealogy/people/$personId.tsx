import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { useState } from "react"
import type { ReactNode } from "react"
import type { Person, SnapshotAsset } from "@/lib/genealogy"
import type { RelativeEntry } from "@/components/genealogy/relatives"
import type { LightboxState } from "@/components/genealogy/snapshot-lightbox"
import {
  GENERATION_META,
  getDocumentsForPerson,
  getPedigreeSide,
  getPersonById,
  getQuestsForPerson,
  getSameNameWarningsForPerson,
  getSnapshotsForPerson,
  getSourcesForPerson,
  getTranscriptionsForPerson,
  isDirectAncestor,
} from "@/lib/genealogy"
import { BranchDot, StatusChip } from "@/components/genealogy/badges"
import { branchLabel } from "@/components/genealogy/branch-styles"
import { getImmediateFamily } from "@/components/genealogy/relatives"
import { SnapshotLightbox } from "@/components/genealogy/snapshot-lightbox"
import { PageHeader, PathCrumb } from "@/components/page-header"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/genealogy/people/$personId")({
  head: ({ params }) => {
    const person = getPersonById(params.personId)
    return {
      meta: [
        {
          title: person
            ? `${person.name} · Genealogy`
            : "Person not found · Genealogy",
        },
        { name: "robots", content: "noindex, nofollow" },
      ],
    }
  },
  component: PersonPage,
})

function PersonPage() {
  const { personId } = Route.useParams()
  const person = getPersonById(personId)
  if (!person) return <PersonNotFound id={personId} />
  // Keyed so per-person UI state (the lightbox) resets between profiles.
  return <PersonProfile key={person.id} person={person} />
}

function PersonNotFound({ id }: { id: string }) {
  return (
    <div>
      <PageHeader path={`genealogy/people/${id}`} title="Person not found" />
      <div className="rounded-xl border border-dashed border-border px-5 py-16 text-center">
        <p className="text-[15px] text-muted-foreground">
          No one in the tree has the id{" "}
          <code className="font-mono text-foreground">{id}</code>.
        </p>
        <Button asChild className="mt-4">
          <Link to="/genealogy">
            <ArrowLeft />
            Back to the tree
          </Link>
        </Button>
      </div>
    </div>
  )
}

function PersonProfile({ person }: { person: Person }) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const family = getImmediateFamily(person.id)
  const snapshots = getSnapshotsForPerson(person.id)
  const photos = snapshots.filter((s) => s.kind === "photo")
  const records = snapshots.filter((s) => s.kind !== "photo")
  const sources = getSourcesForPerson(person.id)
  const documents = getDocumentsForPerson(person.id)
  const transcriptions = getTranscriptionsForPerson(person.id)
  const warnings = getSameNameWarningsForPerson(person.id)
  const quests = getQuestsForPerson(person.id).filter(
    (q) => q.status !== "done"
  )
  const generation = GENERATION_META.find(
    (g) => g.generation === person.generation
  )
  const side = getPedigreeSide(person.id)
  const direct = isDirectAncestor(person.id)

  const facts: Array<[string, ReactNode]> = [
    ["Full name", person.name],
    ...(person.maidenName
      ? [["Maiden name", person.maidenName] as [string, ReactNode]]
      : []),
    ...(person.aliases?.length
      ? [["Also recorded as", person.aliases.join(", ")] as [string, ReactNode]]
      : []),
    [
      "Dates",
      <span key="d" className="font-mono text-[15px] tabular-nums">
        {person.datesDisplay}
      </span>,
    ],
    ["Places", person.placesDisplay],
    ...(person.occupation
      ? [["Occupation", person.occupation] as [string, ReactNode]]
      : []),
    [
      "Line",
      person.isFocal
        ? "The focal person of this tree"
        : direct
          ? `Direct ancestor${side ? ` · ${side} side` : ""}`
          : person.isByMarriage
            ? "Related by marriage"
            : "Collateral relative",
    ],
  ]

  const familyCount =
    family.parents.length +
    family.partners.length +
    family.siblings.length +
    family.children.length
  const sourceCount = sources.length + documents.length + transcriptions.length
  const meta = [
    branchLabel(person.branch),
    generation && `gen ${generation.generation} · ${generation.era}`,
    person.isLiving && "living",
  ]
    .filter(Boolean)
    .join(" · ")

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-3">
        <PathCrumb path={`genealogy/people/${person.id}`} />
        <Link
          to="/genealogy"
          className="-my-2 inline-flex shrink-0 items-center gap-1.5 rounded-md py-2 font-mono text-xs font-semibold text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <ArrowLeft className="size-3.5" />
          Family tree
        </Link>
      </div>

      <header className="mb-8 border-b border-border/70 pb-6 md:mb-10">
        {person.portrait && (
          <img
            src={person.portrait.src}
            alt={`${person.name}, from a family photo`}
            width={96}
            height={96}
            className="mb-4 size-20 rounded-xl bg-well object-cover ring-1 ring-border/80 md:size-24"
          />
        )}
        <h1 className="text-[1.75rem] leading-tight font-extrabold tracking-tight sm:text-3xl md:text-4xl">
          {person.name}
        </h1>
        <p className="mt-1.5 text-[15px] text-muted-foreground md:text-base">
          {person.relationToFocal}
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-muted-foreground tabular-nums">
          <StatusChip status={person.status} />
          <span className="inline-flex items-center gap-1.5">
            <BranchDot branch={person.branch} className="size-2" />
            {meta}
          </span>
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-12">
        <div className="min-w-0 space-y-10 md:space-y-12">
          <section>
            <SectionHeading>Facts</SectionHeading>
            <dl>
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-x-6 gap-y-0.5 border-b border-dashed border-border/80 py-3 first:pt-1 sm:grid-cols-[10rem_minmax(0,1fr)]"
                >
                  <dt className="font-mono text-sm font-bold">{label}</dt>
                  <dd className="text-[15px] text-foreground/90">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <SectionHeading>Evidence</SectionHeading>
            <p className="max-w-prose text-[17px] leading-relaxed text-pretty text-foreground/95">
              {person.summary}
            </p>
          </section>

          {person.bioNotes && person.bioNotes.length > 0 && (
            <section>
              <SectionHeading>Notes</SectionHeading>
              <ul className="max-w-prose">
                {person.bioNotes.map((note) => (
                  <li
                    key={note}
                    className="border-b border-dashed border-border/80 py-3 text-[15px] leading-relaxed text-foreground/90 first:pt-1"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <SnapshotGrid
            title="Photos"
            items={photos}
            onOpen={(items, index) => setLightbox({ items, index })}
          />
          <SnapshotGrid
            title="Snapshots"
            items={records}
            onOpen={(items, index) => setLightbox({ items, index })}
          />

          {sourceCount > 0 && (
            <section>
              <SectionHeading
                action={
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {sourceCount}
                  </span>
                }
              >
                Sources
              </SectionHeading>
              <ul>
                {documents.map((d) => (
                  <li
                    key={d.id}
                    className="border-b border-dashed border-border/80 py-3 first:pt-1"
                  >
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[15px] leading-snug font-semibold text-secondary underline-offset-4 hover:underline"
                    >
                      {d.title}
                    </a>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {d.author} · {d.year} · PDF
                    </p>
                  </li>
                ))}
                {transcriptions.map((t) => (
                  <li
                    key={t.id}
                    className="border-b border-dashed border-border/80 py-3 first:pt-1"
                  >
                    <Link
                      to="/genealogy/sources"
                      hash="transcriptions"
                      className="text-[15px] leading-snug font-semibold text-secondary underline-offset-4 hover:underline"
                    >
                      {t.title}
                    </Link>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {t.publication} · {t.year} ·{" "}
                      {t.kind === "verbatim" ? "transcribed" : "key facts"}
                    </p>
                  </li>
                ))}
                {sources.map((s) => (
                  <li
                    key={s.id}
                    className="border-b border-dashed border-border/80 py-3 first:pt-1"
                  >
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[15px] leading-snug font-semibold text-secondary underline-offset-4 hover:underline"
                    >
                      {s.title}
                      <ExternalLink
                        aria-hidden
                        className="ml-1 inline size-3.5 align-[-1px]"
                      />
                    </a>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {s.domain}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                      {s.usedFor}
                      {s.detail && (
                        <span className="text-muted-foreground">
                          {" "}
                          {s.detail}
                        </span>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {warnings.length > 0 && (
            <section>
              <SectionHeading>Same-name warnings</SectionHeading>
              <p className="-mt-1 mb-2 max-w-prose text-sm text-muted-foreground">
                Records that look like this person but aren&apos;t, or
                haven&apos;t been proven to be.
              </p>
              <ul>
                {warnings.map((w) => (
                  <li
                    key={w.id}
                    className="border-b border-dashed border-border/80 py-3"
                  >
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-[15px] font-semibold">
                        {w.name}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold",
                          w.verdict === "ruled-out" ||
                            w.verdict === "different-person"
                            ? "text-destructive"
                            : "text-sun"
                        )}
                      >
                        {w.verdict.replace(/-/g, " ")}
                      </span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/85">
                      {w.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {quests.length > 0 && (
            <section>
              <SectionHeading>Open questions</SectionHeading>
              <ol>
                {quests.map((q) => (
                  <li key={q.id}>
                    <Link
                      to="/genealogy/research"
                      hash={q.id}
                      className="group flex items-baseline gap-3 border-b border-dashed border-border/80 py-3 outline-none first:pt-1 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      <span
                        className="font-mono text-xs font-bold text-secondary tabular-nums"
                        title={`Priority ${q.priority} (1 = do first)`}
                      >
                        P{q.priority}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] leading-snug font-semibold underline-offset-4 group-hover:underline">
                          {q.title}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">
                          {q.goal}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <aside className="md:sticky md:top-6 md:self-start">
          <SectionHeading
            action={
              <Link
                to="/genealogy"
                className="group inline-flex min-h-10 items-center gap-1.5 rounded-md font-mono text-xs font-semibold text-secondary outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                Tree
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            }
          >
            Family
          </SectionHeading>
          {familyCount === 0 ? (
            <p className="text-sm text-muted-foreground">
              No relatives recorded yet.
            </p>
          ) : (
            <div className="space-y-5">
              <FamilyList title="Parents" entries={family.parents} />
              <FamilyList
                title="Spouses & partners"
                entries={family.partners}
              />
              <FamilyList title="Siblings" entries={family.siblings} />
              <FamilyList title="Children" entries={family.children} />
            </div>
          )}
        </aside>
      </div>

      {lightbox && (
        <SnapshotLightbox
          state={lightbox}
          onChange={(index) => setLightbox({ ...lightbox, index })}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  )
}

function FamilyList({
  title,
  entries,
}: {
  title: string
  entries: Array<RelativeEntry>
}) {
  if (entries.length === 0) return null
  return (
    <div>
      <h3 className="font-mono text-xs text-muted-foreground">{title}</h3>
      <ul>
        {entries.map(({ person, note }) => (
          <li key={person.id}>
            <Link
              to="/genealogy/people/$personId"
              params={{ personId: person.id }}
              className="group flex items-start gap-2.5 border-b border-dashed border-border/80 py-2.5 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <BranchDot branch={person.branch} className="mt-1.5 size-2" />
              <span className="min-w-0">
                <span className="block text-[15px] leading-snug font-semibold underline-offset-4 group-hover:underline">
                  {person.shortName ?? person.name}
                </span>
                <span className="block font-mono text-xs text-muted-foreground tabular-nums">
                  {person.datesDisplay}
                  {note ? ` · ${note}` : ""}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SnapshotGrid({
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
    <section>
      <SectionHeading>{title}</SectionHeading>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
        {items.map((snap, i) => (
          <li key={snap.id}>
            <button
              type="button"
              onClick={() => onOpen(items, i)}
              className="group block w-full cursor-zoom-in text-left outline-none"
            >
              <span className="block aspect-[4/3] overflow-hidden rounded-lg bg-well ring-1 ring-border/80 group-hover:ring-secondary/70 group-focus-visible:ring-[3px] group-focus-visible:ring-ring/60">
                <img
                  src={snap.src}
                  alt={snap.alt}
                  loading="lazy"
                  className="size-full object-cover object-top"
                />
              </span>
              <span className="mt-1.5 line-clamp-2 block text-[13px] leading-snug font-semibold">
                {snap.title}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
