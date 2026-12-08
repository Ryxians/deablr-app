import { createFileRoute } from "@tanstack/react-router"
import { Download, ExternalLink, Search } from "lucide-react"
import { useState } from "react"
import type { BranchId, SourceRecordType } from "@/lib/genealogy"
import type { LightboxState } from "@/components/genealogy/snapshot-lightbox"
import {
  DOCUMENT_SOURCES,
  ONLINE_SOURCES,
  SNAPSHOTS,
  STREETER_COPYRIGHT_NOTICE,
  TRANSCRIPTIONS,
  getPersonById,
} from "@/lib/genealogy"
import {
  BranchDot,
  BranchTag,
  PeopleLinks,
} from "@/components/genealogy/badges"
import { branchLabel } from "@/components/genealogy/branch-styles"
import { GenealogyNav } from "@/components/genealogy/genealogy-nav"
import { SnapshotLightbox } from "@/components/genealogy/snapshot-lightbox"
import { PageHeader } from "@/components/page-header"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { Chip } from "@/components/ui/chip"
import { togglePill } from "@/components/video-editor/toggle-pill"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/genealogy/sources")({
  head: () => ({
    meta: [
      { title: "Sources · Genealogy" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SourcesPage,
})

const pill = cn(togglePill, "shrink-0 whitespace-nowrap")

const RECORD_TYPE_LABEL: Record<SourceRecordType, string> = {
  census: "Census",
  "vital-index": "Vital index",
  "marriage-index": "Marriage index",
  obituary: "Obituary",
  cemetery: "Cemetery",
  directory: "Directory",
  military: "Military",
  church: "Church",
  "compiled-tree": "Compiled tree",
  newspaper: "Newspaper",
  reference: "Reference",
  "finding-aid": "Finding aid",
}

const BRANCH_ORDER: Array<BranchId> = [
  "dean",
  "green-kieff",
  "murdough-kemp",
  "maulucci-pelosi",
  "cislo",
  "married-in",
  "unknown",
]

function branchesIn(items: Array<{ branch: BranchId }>) {
  const present = new Set(items.map((i) => i.branch))
  return BRANCH_ORDER.filter((b) => present.has(b))
}

const SNAPSHOT_BRANCHES = branchesIn(SNAPSHOTS)
const SOURCE_BRANCHES = branchesIn(ONLINE_SOURCES)
const SOURCE_TYPES = (
  Object.keys(RECORD_TYPE_LABEL) as Array<SourceRecordType>
).filter((t) => ONLINE_SOURCES.some((s) => s.recordType === t))

function filterLabel(branch: BranchId) {
  return branch === "unknown" ? "Shared" : branchLabel(branch)
}

function normalize(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
}

function SourcesPage() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const [snapBranch, setSnapBranch] = useState<BranchId | "all">("all")
  const [query, setQuery] = useState("")
  const [srcBranch, setSrcBranch] = useState<BranchId | "all">("all")
  const [srcType, setSrcType] = useState<SourceRecordType | "all">("all")

  const snapshots = SNAPSHOTS.filter(
    (s) => snapBranch === "all" || s.branch === snapBranch
  )

  const words = normalize(query).split(/\s+/).filter(Boolean)
  const sources = ONLINE_SOURCES.filter((s) => {
    if (srcBranch !== "all" && s.branch !== srcBranch) return false
    if (srcType !== "all" && s.recordType !== srcType) return false
    if (words.length === 0) return true
    const people = s.personIds
      .map((id) => getPersonById(id)?.name ?? "")
      .join(" ")
    const hay = normalize(
      [s.title, s.domain, s.usedFor, s.detail ?? "", people].join(" ")
    )
    return words.every((w) => hay.includes(w))
  })

  const streeter = DOCUMENT_SOURCES[0]

  return (
    <div>
      <PageHeader
        path="genealogy/sources"
        title="Sources"
        description="The census pages, obituaries, indexes, and write-ups the tree is built on."
        className="sm:mb-4 sm:border-b-0 sm:pb-0"
      />
      <GenealogyNav />

      <section id="snapshots" className="scroll-mt-6">
        <SectionHeading
          action={
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {snapshots.length} of {SNAPSHOTS.length}
            </span>
          }
        >
          Snapshots
        </SectionHeading>
        <div
          role="group"
          aria-label="Filter snapshots by family line"
          className="-mx-1 mb-4 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap"
        >
          <button
            type="button"
            aria-pressed={snapBranch === "all"}
            onClick={() => setSnapBranch("all")}
            className={pill}
          >
            All {SNAPSHOTS.length}
          </button>
          {SNAPSHOT_BRANCHES.map((b) => (
            <button
              key={b}
              type="button"
              aria-pressed={snapBranch === b}
              onClick={() => setSnapBranch(snapBranch === b ? "all" : b)}
              className={cn(pill, "inline-flex items-center gap-1.5")}
            >
              <BranchDot branch={b} className="size-2" />
              {filterLabel(b)}
              <span className="opacity-75">
                {SNAPSHOTS.filter((s) => s.branch === b).length}
              </span>
            </button>
          ))}
        </div>
        <ul className="grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {snapshots.map((snap, i) => (
            <li key={snap.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => setLightbox({ items: snapshots, index: i })}
                className="group block aspect-[16/10] cursor-zoom-in overflow-hidden rounded-xl bg-well ring-1 ring-border/70 outline-none hover:ring-secondary/70 focus-visible:ring-[3px] focus-visible:ring-ring/60"
                aria-label={`Open ${snap.title}`}
              >
                <img
                  src={snap.src}
                  alt={snap.alt}
                  loading="lazy"
                  className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              <h3 className="mt-2.5 text-sm leading-snug font-bold">
                {snap.title}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-muted-foreground tabular-nums">
                {snap.year && <>{snap.year} · </>}
                <BranchTag
                  branch={snap.branch}
                  label={filterLabel(snap.branch)}
                />
              </p>
              <p className="mt-1.5 line-clamp-3 text-[13px] leading-snug text-foreground/80">
                {snap.caption}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="documents" className="mt-12 scroll-mt-6 md:mt-14">
        <SectionHeading>Documents</SectionHeading>
        <article className="max-w-3xl">
          <h3 className="text-lg leading-snug font-bold">{streeter.title}</h3>
          <p className="mt-0.5 font-mono text-xs text-muted-foreground">
            {streeter.author} · {streeter.year} · PDF, 12 pages
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-foreground/90">
            {streeter.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" asChild>
              <a href={streeter.href} target="_blank" rel="noreferrer">
                Read PDF
              </a>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href={streeter.href} download={streeter.fileName}>
                <Download />
                Download
              </a>
            </Button>
          </div>
          <p className="mt-4 font-mono text-xs leading-relaxed whitespace-pre-line text-muted-foreground">
            {STREETER_COPYRIGHT_NOTICE}
          </p>
        </article>

        <h3
          id="transcriptions"
          className="mt-10 scroll-mt-6 border-b border-border/70 pb-2 text-base font-bold md:text-lg"
        >
          Transcriptions
        </h3>
        <div className="max-w-3xl">
          {TRANSCRIPTIONS.map((t) => (
            <article
              key={t.id}
              className="border-b border-dashed border-border/80 py-6"
            >
              <h4 className="text-base leading-snug font-bold">{t.title}</h4>
              <p className="mt-0.5 font-mono text-xs text-muted-foreground tabular-nums">
                {t.publication} · {t.year} ·{" "}
                {t.kind === "verbatim" ? "transcribed in full" : "key facts"}
              </p>
              {t.kind === "verbatim" ? (
                <blockquote className="mt-3 space-y-2 border-l-2 border-border pl-4 text-[15px] leading-relaxed text-foreground/90">
                  {t.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </blockquote>
              ) : (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-foreground/90 marker:text-secondary">
                  {t.paragraphs.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {t.personIds.length > 0 && (
                <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
                  People: <PeopleLinks ids={t.personIds} />
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="online-sources" className="mt-12 scroll-mt-6 md:mt-14">
        <SectionHeading
          action={
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {sources.length} of {ONLINE_SOURCES.length}
            </span>
          }
        >
          Online records
        </SectionHeading>
        <div className="mb-4 space-y-3 rounded-xl border border-border/50 bg-card p-3 sm:p-4">
          <div className="relative">
            <label htmlFor="source-search" className="sr-only">
              Search sources
            </label>
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-secondary"
            />
            <input
              id="source-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, sites, facts or people…"
              className="h-11 w-full rounded-lg border border-input bg-well/70 pr-3 pl-9 text-[15px] outline-none placeholder:text-muted-foreground/80 focus-visible:border-secondary focus-visible:ring-[3px] focus-visible:ring-ring/40 md:h-10"
            />
          </div>
          <div
            role="group"
            aria-label="Filter by family line"
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] sm:flex-wrap"
          >
            <button
              type="button"
              aria-pressed={srcBranch === "all"}
              onClick={() => setSrcBranch("all")}
              className={pill}
            >
              All lines
            </button>
            {SOURCE_BRANCHES.map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={srcBranch === b}
                onClick={() => setSrcBranch(srcBranch === b ? "all" : b)}
                className={cn(pill, "inline-flex items-center gap-1.5")}
              >
                <BranchDot branch={b} className="size-2" />
                {filterLabel(b)}
              </button>
            ))}
          </div>
          <div
            role="group"
            aria-label="Filter by record type"
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] sm:flex-wrap"
          >
            <button
              type="button"
              aria-pressed={srcType === "all"}
              onClick={() => setSrcType("all")}
              className={pill}
            >
              All types
            </button>
            {SOURCE_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={srcType === t}
                onClick={() => setSrcType(srcType === t ? "all" : t)}
                className={pill}
              >
                {RECORD_TYPE_LABEL[t]}
              </button>
            ))}
          </div>
        </div>

        {sources.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border py-16 text-center font-mono text-sm text-muted-foreground">
            No sources match.
          </p>
        ) : (
          <ul>
            {sources.map((s) => (
              <li
                key={s.id}
                className="border-b border-dashed border-border/80 py-4 first:pt-1"
              >
                <p>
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
                  {s.isNew && (
                    <Chip tone="accent" size="xs" className="ml-2 align-[2px]">
                      New
                    </Chip>
                  )}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground">
                  <span>{s.domain}</span>
                  <span aria-hidden>·</span>
                  <span>{RECORD_TYPE_LABEL[s.recordType]}</span>
                  <span aria-hidden>·</span>
                  <BranchTag branch={s.branch} label={filterLabel(s.branch)} />
                </p>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-foreground/90">
                  {s.usedFor}
                  {s.detail && (
                    <span className="text-muted-foreground"> {s.detail}</span>
                  )}
                </p>
                {s.personIds.length > 0 && (
                  <p className="mt-1.5 max-w-3xl font-mono text-xs leading-relaxed text-muted-foreground">
                    People: <PeopleLinks ids={s.personIds} />
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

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
