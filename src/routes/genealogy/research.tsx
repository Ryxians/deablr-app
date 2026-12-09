import { createFileRoute } from "@tanstack/react-router"
import { ExternalLink } from "lucide-react"
import { useState } from "react"
import type {
  BranchId,
  EditorialCallout,
  QuestPriority,
  ResearchLogEntry,
  ResearchQuest,
  SameNameWarning,
} from "@/lib/genealogy"
import {
  CATHOLIC_DIOCESE_POLICIES,
  EDITORIAL_CALLOUTS,
  IRISH_PARISH_COVERAGE,
  IRISH_PARISH_COVERAGE_NOTE,
  ONLINE_SOURCES,
  RESEARCH_LOG,
  RESEARCH_QUESTS,
  SAME_NAME_WARNINGS,
} from "@/lib/genealogy"
import {
  BranchDot,
  BranchTag,
  PeopleLinks,
} from "@/components/genealogy/badges"
import { branchLabel } from "@/components/genealogy/branch-styles"
import { GenealogyNav } from "@/components/genealogy/genealogy-nav"
import { PageHeader } from "@/components/page-header"
import { SectionHeading } from "@/components/section-heading"
import { togglePill } from "@/components/video-editor/toggle-pill"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/genealogy/research")({
  head: () => ({
    meta: [
      { title: "Research · Genealogy" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ResearchPage,
})

const TONE: Record<
  EditorialCallout["tone"],
  { label: string; className: string }
> = {
  breakthrough: { label: "breakthrough", className: "text-accent" },
  correction: { label: "correction", className: "text-secondary" },
  caution: { label: "caution", className: "text-sun" },
  privacy: { label: "privacy", className: "text-primary" },
  note: { label: "note", className: "text-muted-foreground" },
}

const pill = cn(togglePill, "shrink-0 whitespace-nowrap")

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

const filterLabel = (b: BranchId) =>
  b === "unknown" ? "Shared" : branchLabel(b)

const PRIORITIES: Array<QuestPriority> = [1, 2, 3, 4, 5]

const VERDICT: Record<
  SameNameWarning["verdict"],
  { label: string; className: string }
> = {
  "ruled-out": { label: "ruled out", className: "text-destructive" },
  "different-person": {
    label: "different person",
    className: "text-destructive",
  },
  "unproven-lead": { label: "unproven lead", className: "text-sun" },
  caution: { label: "caution", className: "text-sun" },
}

const LOG_KIND: Record<
  ResearchLogEntry["kind"],
  { label: string; className: string }
> = {
  found: { label: "found", className: "text-accent" },
  "not-found": { label: "not found", className: "text-destructive" },
  supplied: { label: "from family", className: "text-secondary" },
  lead: { label: "lead", className: "text-sun" },
  corrected: { label: "corrected", className: "text-primary" },
}

const COVERAGE: Record<
  NonNullable<(typeof IRISH_PARISH_COVERAGE)[number]["targetCoverage"]> | "na",
  { label: string; className: string }
> = {
  all: { label: "yes", className: "text-accent" },
  partial: { label: "partly", className: "text-sun" },
  none: { label: "too late", className: "text-muted-foreground" },
  na: { label: "n/a", className: "text-muted-foreground" },
}

const JUMP_LINKS = [
  ["quests", "Quests"],
  ["stories", "Stories"],
  ["church-records", "Church records"],
  ["warnings", "Warnings"],
  ["log", "Log"],
] as const

const SOURCE_BY_ID = new Map(ONLINE_SOURCES.map((s) => [s.id, s]))

interface OutLink {
  label: string
  url: string
  site: string
}

const siteOf = (url: string) => new URL(url).hostname.replace(/^www\./, "")

function sourceLinks(ids: Array<string> | undefined): Array<OutLink> {
  return (ids ?? []).flatMap((id) => {
    const s = SOURCE_BY_ID.get(id)
    return s ? [{ label: s.title, url: s.url, site: s.domain }] : []
  })
}

function questLinks(q: ResearchQuest): Array<OutLink> {
  return (q.links ?? []).map((l) => ({ ...l, site: siteOf(l.url) }))
}

const QUEST_BRANCHES = branchesIn(RESEARCH_QUESTS)
const WARNING_BRANCHES = branchesIn(SAME_NAME_WARNINGS)
const openQuests = RESEARCH_QUESTS.filter((q) => q.status !== "done").sort(
  (a, b) => a.priority - b.priority || a.title.localeCompare(b.title)
)

const logByDate = (() => {
  const map = new Map<string, Array<ResearchLogEntry>>()
  for (const entry of RESEARCH_LOG) {
    const list = map.get(entry.date)
    if (list) list.push(entry)
    else map.set(entry.date, [entry])
  }
  return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]))
})()

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ]
  return d && m ? `${d} ${months[m - 1]} ${y}` : iso
}

function ResearchPage() {
  const [questBranch, setQuestBranch] = useState<BranchId | "all">("all")
  const [questPriority, setQuestPriority] = useState<QuestPriority | "all">(
    "all"
  )
  const [warnBranch, setWarnBranch] = useState<BranchId | "all">("all")

  const quests = openQuests.filter(
    (q) =>
      (questBranch === "all" || q.branch === questBranch) &&
      (questPriority === "all" || q.priority === questPriority)
  )
  const warnings = SAME_NAME_WARNINGS.filter(
    (w) => warnBranch === "all" || w.branch === warnBranch
  )

  return (
    <div>
      <PageHeader
        path="genealogy/research"
        title="Research"
        description="What's still unknown, where the records are, and what's turned up so far."
        className="sm:mb-4 sm:border-b-0 sm:pb-0"
      />
      <GenealogyNav />
      <nav
        aria-label="On this page"
        className="-mt-2 mb-8 flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-xs sm:-mt-4 sm:gap-x-4"
      >
        {JUMP_LINKS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="-my-1 rounded-sm py-1 text-secondary underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {label}
          </a>
        ))}
      </nav>

      <section id="quests" className="scroll-mt-6">
        <SectionHeading
          action={
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {quests.length} of {openQuests.length} open
            </span>
          }
        >
          Open quests
        </SectionHeading>
        <div className="mb-4 space-y-2">
          <PillRow label="Filter quests by family line">
            <button
              type="button"
              aria-pressed={questBranch === "all"}
              onClick={() => setQuestBranch("all")}
              className={pill}
            >
              All lines
            </button>
            {QUEST_BRANCHES.map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={questBranch === b}
                onClick={() => setQuestBranch(questBranch === b ? "all" : b)}
                className={cn(pill, "inline-flex items-center gap-1.5")}
              >
                <BranchDot branch={b} className="size-2" />
                {filterLabel(b)}
              </button>
            ))}
          </PillRow>
          <PillRow label="Filter quests by priority">
            <button
              type="button"
              aria-pressed={questPriority === "all"}
              onClick={() => setQuestPriority("all")}
              className={pill}
            >
              Any priority
            </button>
            {PRIORITIES.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={questPriority === p}
                onClick={() =>
                  setQuestPriority(questPriority === p ? "all" : p)
                }
                className={pill}
              >
                P{p}
              </button>
            ))}
          </PillRow>
        </div>

        {quests.length === 0 ? (
          <Empty>No open quests match.</Empty>
        ) : (
          <ol>
            {quests.map((q) => (
              <li
                key={q.id}
                id={q.id}
                className="group grid scroll-mt-6 grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2 border-b border-dashed border-border/80 py-5 first:pt-2 sm:grid-cols-[2rem_minmax(0,1fr)] sm:gap-x-3"
              >
                <span
                  className={cn(
                    "pt-0.5 font-mono text-sm font-bold tabular-nums",
                    q.priority === 1 ? "text-primary" : "text-secondary"
                  )}
                  title={`Priority ${q.priority} (1 = do first)`}
                >
                  P{q.priority}
                </span>
                <div className="max-w-3xl min-w-0">
                  <h3 className="text-base leading-snug font-bold decoration-secondary decoration-[3px] underline-offset-[6px] group-target:underline">
                    {q.title}
                    {q.status === "in-progress" && (
                      <span className="ml-2 font-mono text-xs font-semibold text-sun">
                        in progress
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-foreground/90">
                    {q.goal}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground/85 marker:text-secondary">
                    {q.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                  {q.access && (
                    <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                      <span className="font-mono text-xs font-semibold text-foreground/80">
                        Access:
                      </span>{" "}
                      {q.access}
                    </p>
                  )}
                  <OutLinks label="Go to" links={questLinks(q)} />
                  <OutLinks label="Sources" links={sourceLinks(q.sourceIds)} />
                  <p className="mt-2.5 font-mono text-xs text-muted-foreground">
                    <BranchTag
                      branch={q.branch}
                      label={filterLabel(q.branch)}
                    />
                    {q.personIds.length > 0 && (
                      <>
                        {" · "}
                        <PeopleLinks ids={q.personIds} />
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section id="stories" className="mt-12 scroll-mt-6 md:mt-14">
        <SectionHeading>Stories</SectionHeading>
        <ul className="grid gap-x-10 md:grid-cols-2">
          {EDITORIAL_CALLOUTS.map((c) => (
            <li
              key={c.id}
              className="border-b border-dashed border-border/80 py-5 first:pt-1 md:[&:nth-child(2)]:pt-1"
            >
              <p
                className={cn(
                  "flex items-center gap-1.5 font-mono text-xs font-semibold",
                  TONE[c.tone].className
                )}
              >
                {c.branch && <BranchDot branch={c.branch} className="size-2" />}
                {TONE[c.tone].label}
              </p>
              <h3 className="mt-1 text-base leading-snug font-bold">
                {c.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-foreground/90">
                {c.body}
              </p>
              {c.personIds && c.personIds.length > 0 && (
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  <PeopleLinks ids={c.personIds} />
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section id="church-records" className="mt-12 scroll-mt-6 md:mt-14">
        <SectionHeading>Church records</SectionHeading>
        <p className="-mt-1 mb-2 max-w-prose text-[15px] leading-relaxed text-muted-foreground">
          Where each family&apos;s baptism and marriage registers are held, who
          will search them, and how to get at them when the diocese won&apos;t.
        </p>
        <ul>
          {CATHOLIC_DIOCESE_POLICIES.map((d) => (
            <li
              key={d.id}
              className="grid gap-x-8 gap-y-2 border-b border-dashed border-border/80 py-5 md:grid-cols-[15rem_minmax(0,1fr)]"
            >
              <div className="min-w-0">
                <h3 className="text-base leading-snug font-bold">
                  {d.diocese}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {d.region}
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {d.families.join(" · ")}
                </p>
                {d.id === "diocese-buffalo" && (
                  <p className="mt-1.5 font-mono text-xs font-semibold text-destructive">
                    No genealogy requests
                  </p>
                )}
                {d.url && (
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-secondary underline-offset-4 hover:underline"
                  >
                    {new URL(d.url).hostname.replace(/^www\./, "")}
                    <ExternalLink aria-hidden className="size-3.5" />
                  </a>
                )}
              </div>
              <div className="max-w-3xl min-w-0 space-y-2 text-sm leading-relaxed text-foreground/90">
                <p>{d.policy}</p>
                <p>
                  <span className="font-mono text-xs font-semibold text-accent">
                    How:
                  </span>{" "}
                  {d.howToRequest}
                </p>
                <p className="text-[13px] leading-snug text-muted-foreground">
                  {d.parishes.join(" · ")}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <h3
          id="irish-parishes"
          className="mt-10 scroll-mt-6 text-base font-bold md:text-lg"
        >
          Irish parishes (Co. Cork &amp; Antrim)
        </h3>
        <p className="mt-1 mb-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
          {IRISH_PARISH_COVERAGE_NOTE}
        </p>
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead className="border-b border-border/70 font-mono text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  Parish
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  Diocese
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  Baptisms
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  Marriages
                </th>
                <th
                  scope="col"
                  className="py-2 font-semibold whitespace-nowrap"
                >
                  Covers 1806–21?
                </th>
              </tr>
            </thead>
            <tbody>
              {IRISH_PARISH_COVERAGE.map((p) => {
                const cover = COVERAGE[p.targetCoverage ?? "na"]
                return (
                  <tr
                    key={p.id}
                    className="border-b border-dashed border-border/80 align-top"
                  >
                    <th scope="row" className="py-3 pr-4 font-semibold">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline-offset-4 hover:text-secondary hover:underline"
                      >
                        {p.parish}
                      </a>
                      <p className="mt-0.5 text-[13px] leading-snug font-normal text-muted-foreground">
                        {p.relevance}
                      </p>
                    </th>
                    <td className="py-3 pr-4">{p.diocese}</td>
                    <td className="py-3 pr-4 font-mono text-[13px] tabular-nums">
                      {p.baptismsFrom}
                    </td>
                    <td className="py-3 pr-4 font-mono text-[13px] tabular-nums">
                      {p.marriagesFrom}
                    </td>
                    <td
                      className={cn(
                        "py-3 font-mono text-[13px] font-semibold whitespace-nowrap",
                        cover.className
                      )}
                    >
                      {cover.label}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section id="warnings" className="mt-12 scroll-mt-6 md:mt-14">
        <SectionHeading
          action={
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {warnings.length} of {SAME_NAME_WARNINGS.length}
            </span>
          }
        >
          Same-name warnings
        </SectionHeading>
        <div className="mb-4">
          <PillRow label="Filter warnings by family line">
            <button
              type="button"
              aria-pressed={warnBranch === "all"}
              onClick={() => setWarnBranch("all")}
              className={pill}
            >
              All lines
            </button>
            {WARNING_BRANCHES.map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={warnBranch === b}
                onClick={() => setWarnBranch(warnBranch === b ? "all" : b)}
                className={cn(pill, "inline-flex items-center gap-1.5")}
              >
                <BranchDot branch={b} className="size-2" />
                {filterLabel(b)}
              </button>
            ))}
          </PillRow>
        </div>
        {warnings.length === 0 ? (
          <Empty>No warnings for this line.</Empty>
        ) : (
          <ul className="md:grid md:grid-cols-2 md:gap-x-10">
            {warnings.map((w) => (
              <li
                key={w.id}
                className="border-b border-dashed border-border/80 py-4"
              >
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[15px] leading-snug font-bold">
                    {w.name}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold",
                      VERDICT[w.verdict].className
                    )}
                  >
                    {VERDICT[w.verdict].label}
                  </span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/85">
                  {w.detail}
                </p>
                {w.personIds && w.personIds.length > 0 && (
                  <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                    <PeopleLinks ids={w.personIds} />
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="log" className="mt-12 scroll-mt-6 md:mt-14">
        <SectionHeading>Log</SectionHeading>
        <div className="space-y-8">
          {logByDate.map(([date, entries]) => (
            <section key={date}>
              <h3 className="border-b border-border/70 pb-2 font-mono text-sm font-bold tabular-nums">
                <time dateTime={date}>{formatDate(date)}</time>
                <span className="ml-2 text-xs font-medium text-muted-foreground">
                  {entries.length} {entries.length === 1 ? "entry" : "entries"}
                </span>
              </h3>
              <ol>
                {entries.map((e) => (
                  <li
                    key={e.id}
                    className="grid gap-x-4 gap-y-0.5 border-b border-dashed border-border/80 py-3 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                  >
                    <p className="flex flex-wrap items-baseline gap-x-2 font-mono text-xs sm:flex-col sm:gap-y-0.5">
                      <span
                        className={cn(
                          "font-semibold",
                          LOG_KIND[e.kind].className
                        )}
                      >
                        {LOG_KIND[e.kind].label}
                      </span>
                      <BranchTag
                        branch={e.branch}
                        label={filterLabel(e.branch)}
                        className="text-muted-foreground"
                      />
                    </p>
                    <div className="max-w-3xl min-w-0">
                      <p className="text-[15px] leading-relaxed text-foreground/90">
                        {e.text}
                      </p>
                      <OutLinks
                        label="Sources"
                        links={sourceLinks(e.sourceIds)}
                        className="mt-1.5"
                      />
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}

/** External links under a quest or log entry, one per line with the site. */
function OutLinks({
  label,
  links,
  className,
}: {
  label: string
  links: Array<OutLink>
  className?: string
}) {
  if (links.length === 0) return null
  // One site for the whole list: name it once in the heading.
  const sharedSite =
    links.length > 1 && links.every((l) => l.site === links[0].site)
      ? links[0].site
      : null
  return (
    <div className={cn("mt-2.5", className)}>
      <p className="font-mono text-xs font-semibold text-foreground/80">
        {label}
        {sharedSite && (
          <span className="font-normal text-muted-foreground">
            {" "}
            · {sharedSite}
          </span>
        )}
      </p>
      <ul className="mt-1 space-y-1">
        {links.map((l) => (
          <li key={l.url} className="text-sm leading-snug">
            <a
              href={l.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm font-semibold text-secondary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <NoOrphanIcon text={l.label} />
            </a>
            {!sharedSite && (
              <>
                {" "}
                <span className="font-mono text-xs whitespace-nowrap text-muted-foreground sm:ml-1">
                  {l.site}
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Link text with the external-link icon glued to its last word. */
function NoOrphanIcon({ text }: { text: string }) {
  const cut = text.lastIndexOf(" ") + 1
  return (
    <>
      {text.slice(0, cut)}
      <span className="whitespace-nowrap">
        {text.slice(cut)}
        <ExternalLink
          aria-hidden
          className="ml-1 inline size-3.5 align-[-1px]"
        />
      </span>
    </>
  )
}

function PillRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] sm:flex-wrap"
    >
      {children}
    </div>
  )
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-border py-16 text-center font-mono text-sm text-muted-foreground">
      {children}
    </p>
  )
}
