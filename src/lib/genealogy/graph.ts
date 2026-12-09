/**
 * Pure, deterministic queries and tree layout over the genealogy data.
 * No DOM, no randomness: safe to run during SSR and in tests.
 */
import { PEOPLE } from "./people"
import { PARENT_CHILD_LINKS, UNIONS } from "./relationships"
import {
  GENERATION_META,
  RESEARCH_QUESTS,
  SAME_NAME_WARNINGS,
} from "./research"
import {
  DOCUMENT_SOURCES,
  ONLINE_SOURCES,
  SNAPSHOTS,
  TRANSCRIPTIONS,
} from "./sources"
import type {
  BranchId,
  ConfidenceStatus,
  DocumentSource,
  FamilyTreeLayout,
  FamilyTreeLayoutOptions,
  GenerationBand,
  LayoutMetrics,
  LayoutNode,
  LayoutPoint,
  ParentChildConnector,
  ParentChildLink,
  Person,
  ResearchQuest,
  SameNameWarning,
  SnapshotAsset,
  SourceEntry,
  StrokeStyle,
  TranscriptionEntry,
  TreeStats,
  Union,
  UnionConnector,
} from "./types"

export const FOCAL_PERSON_ID = "jared-brian-dean"

/* ------------------------------------------------------------------ */
/* Indexes                                                             */
/* ------------------------------------------------------------------ */

const PERSON_BY_ID = new Map(PEOPLE.map((p) => [p.id, p]))
const UNION_BY_ID = new Map(UNIONS.map((u) => [u.id, u]))

function groupBy<T>(items: Array<T>, key: (item: T) => string) {
  const map = new Map<string, Array<T>>()
  for (const item of items) {
    const k = key(item)
    const list = map.get(k)
    if (list) list.push(item)
    else map.set(k, [item])
  }
  return map
}

const LINKS_BY_CHILD = groupBy(PARENT_CHILD_LINKS, (l) => l.childId)
const LINKS_BY_PARENT = groupBy(PARENT_CHILD_LINKS, (l) => l.parentId)
const UNIONS_BY_PERSON = new Map<string, Array<Union>>()
for (const union of UNIONS) {
  for (const id of union.partnerIds) {
    const list = UNIONS_BY_PERSON.get(id)
    if (list) list.push(union)
    else UNIONS_BY_PERSON.set(id, [union])
  }
}

const CONFIDENCE_RANK: Record<ConfidenceStatus, number> = {
  proven: 2,
  likely: 1,
  unknown: 0,
}

function weakest(values: Array<ConfidenceStatus>): ConfidenceStatus {
  return values.reduce<ConfidenceStatus>(
    (acc, v) => (CONFIDENCE_RANK[v] < CONFIDENCE_RANK[acc] ? v : acc),
    "proven"
  )
}

function compact<T>(values: Array<T | undefined>): Array<T> {
  return values.filter((v): v is T => v !== undefined)
}

/* ------------------------------------------------------------------ */
/* Lookups & traversal                                                 */
/* ------------------------------------------------------------------ */

export function getPersonById(id: string): Person | undefined {
  return PERSON_BY_ID.get(id)
}

export function getUnionById(id: string): Union | undefined {
  return UNION_BY_ID.get(id)
}

export function getFocalPerson(): Person {
  const focal = PERSON_BY_ID.get(FOCAL_PERSON_ID)
  if (!focal) throw new Error("Focal person missing")
  return focal
}

/** Parent links of a person, ordered `[father/left, mother/right]`. */
export function getParentLinksOf(id: string): Array<ParentChildLink> {
  const links = LINKS_BY_CHILD.get(id) ?? []
  return [...links].sort((a, b) => parentSlot(a) - parentSlot(b))
}

function parentSlot(link: ParentChildLink) {
  if (link.unionId) {
    const union = UNION_BY_ID.get(link.unionId)
    if (union) return union.partnerIds.indexOf(link.parentId)
  }
  return PERSON_BY_ID.get(link.parentId)?.sex === "female" ? 1 : 0
}

export function getParentsOf(id: string): Array<Person> {
  return compact(getParentLinksOf(id).map((l) => PERSON_BY_ID.get(l.parentId)))
}

/** Children in recorded (birth) order. */
export function getChildrenOf(id: string): Array<Person> {
  return compact(
    (LINKS_BY_PARENT.get(id) ?? []).map((l) => PERSON_BY_ID.get(l.childId))
  )
}

export function getChildLinksOf(id: string): Array<ParentChildLink> {
  return LINKS_BY_PARENT.get(id) ?? []
}

export function getUnionsForPerson(id: string): Array<Union> {
  return UNIONS_BY_PERSON.get(id) ?? []
}

export function getPartnersOf(id: string): Array<Person> {
  return compact(
    getUnionsForPerson(id).map((u) =>
      PERSON_BY_ID.get(
        u.partnerIds[0] === id ? u.partnerIds[1] : u.partnerIds[0]
      )
    )
  )
}

/** Children of one union, in recorded order. */
export function getChildrenOfUnion(unionId: string): Array<Person> {
  const seen = new Set<string>()
  const out: Array<Person> = []
  for (const link of PARENT_CHILD_LINKS) {
    if (link.unionId !== unionId || seen.has(link.childId)) continue
    seen.add(link.childId)
    const child = PERSON_BY_ID.get(link.childId)
    if (child) out.push(child)
  }
  return out
}

/**
 * People sharing at least one parent. Half-siblings (sharing exactly one
 * recorded parent while either has a different other parent) are included
 * unless `includeHalf` is false.
 */
export function getSiblingsOf(
  id: string,
  options: { includeHalf?: boolean } = {}
): Array<Person> {
  const includeHalf = options.includeHalf ?? true
  const parentIds = new Set(getParentLinksOf(id).map((l) => l.parentId))
  const out: Array<Person> = []
  const seen = new Set<string>([id])
  for (const parentId of parentIds) {
    for (const child of getChildrenOf(parentId)) {
      if (seen.has(child.id)) continue
      seen.add(child.id)
      if (!includeHalf && isHalfSibling(id, child.id)) continue
      out.push(child)
    }
  }
  return out
}

export function isHalfSibling(a: string, b: string): boolean {
  const pa = new Set(getParentLinksOf(a).map((l) => l.parentId))
  const pb = new Set(getParentLinksOf(b).map((l) => l.parentId))
  const shared = [...pa].filter((p) => pb.has(p)).length
  return shared > 0 && (shared < pa.size || shared < pb.size)
}

/** All recorded ancestors, nearest generation first. */
export function getAncestorsOf(id: string): Array<Person> {
  const out: Array<Person> = []
  const seen = new Set<string>()
  let frontier = [id]
  while (frontier.length) {
    const next: Array<string> = []
    for (const childId of frontier) {
      for (const parent of getParentsOf(childId)) {
        if (seen.has(parent.id)) continue
        seen.add(parent.id)
        out.push(parent)
        next.push(parent.id)
      }
    }
    frontier = next
  }
  return out
}

export function getDescendantsOf(id: string): Array<Person> {
  const out: Array<Person> = []
  const seen = new Set<string>()
  let frontier = [id]
  while (frontier.length) {
    const next: Array<string> = []
    for (const parentId of frontier) {
      for (const child of getChildrenOf(parentId)) {
        if (seen.has(child.id)) continue
        seen.add(child.id)
        out.push(child)
        next.push(child.id)
      }
    }
    frontier = next
  }
  return out
}

/** Which side of the focal person's pedigree a direct ancestor sits on. */
export function getPedigreeSide(id: string): "paternal" | "maternal" | null {
  const slot = computePedigree().get(id)
  if (!slot || id === FOCAL_PERSON_ID) return null
  return slot.hi <= 0.5 ? "paternal" : "maternal"
}

export function isDirectAncestor(id: string): boolean {
  return id !== FOCAL_PERSON_ID && computePedigree().has(id)
}

/* ------------------------------------------------------------------ */
/* Evidence lookups                                                    */
/* ------------------------------------------------------------------ */

function byIdsOrMention<T extends { id: string; personIds: Array<string> }>(
  items: Array<T>,
  personId: string,
  explicitIds: Array<string> | undefined
): Array<T> {
  const explicit = new Set(explicitIds ?? [])
  return items.filter(
    (item) => explicit.has(item.id) || item.personIds.includes(personId)
  )
}

export function getSourcesForPerson(id: string): Array<SourceEntry> {
  return byIdsOrMention(ONLINE_SOURCES, id, PERSON_BY_ID.get(id)?.sourceIds)
}

export function getSnapshotsForPerson(id: string): Array<SnapshotAsset> {
  return byIdsOrMention(SNAPSHOTS, id, PERSON_BY_ID.get(id)?.snapshotIds)
}

export function getDocumentsForPerson(id: string): Array<DocumentSource> {
  return DOCUMENT_SOURCES.filter((d) => d.personIds.includes(id))
}

export function getTranscriptionsForPerson(
  id: string
): Array<TranscriptionEntry> {
  return TRANSCRIPTIONS.filter((t) => t.personIds.includes(id))
}

export function getQuestsForPerson(id: string): Array<ResearchQuest> {
  return byIdsOrMention(
    RESEARCH_QUESTS,
    id,
    PERSON_BY_ID.get(id)?.relatedQuestIds
  ).sort((a, b) => a.priority - b.priority || a.id.localeCompare(b.id))
}

export function getSameNameWarningsForPerson(
  id: string
): Array<SameNameWarning> {
  const explicit = new Set(PERSON_BY_ID.get(id)?.sameNameWarnings ?? [])
  return SAME_NAME_WARNINGS.filter(
    (w) => explicit.has(w.id) || (w.personIds ?? []).includes(id)
  )
}

/* ------------------------------------------------------------------ */
/* Stats & search                                                      */
/* ------------------------------------------------------------------ */

export function computeTreeStats(): TreeStats {
  const byBranch = {
    dean: 0,
    "green-kieff": 0,
    "murdough-kemp": 0,
    "maulucci-pelosi": 0,
    cislo: 0,
    "married-in": 0,
    unknown: 0,
  } satisfies Record<BranchId, number>
  const coreByStatus: Record<ConfidenceStatus, number> = {
    proven: 0,
    likely: 0,
    unknown: 0,
  }
  let proven = 0
  let likely = 0
  let unknown = 0
  let living = 0
  let core = 0
  let earliest: number | undefined
  const generations = new Set<number>()
  for (const p of PEOPLE) {
    byBranch[p.branch] += 1
    if (p.status === "proven") proven += 1
    else if (p.status === "likely") likely += 1
    else unknown += 1
    if (p.isLiving) living += 1
    if (p.isAncestralCore) {
      core += 1
      coreByStatus[p.status] += 1
    }
    generations.add(p.generation)
    if (
      p.birthYear !== undefined &&
      (earliest === undefined || p.birthYear < earliest)
    ) {
      earliest = p.birthYear
    }
  }
  return {
    total: PEOPLE.length,
    core,
    extended: PEOPLE.length - core,
    proven,
    likely,
    unknown,
    living,
    generations: generations.size,
    coreByStatus,
    byBranch,
    snapshots: SNAPSHOTS.length,
    onlineSources: ONLINE_SOURCES.length,
    openQuests: RESEARCH_QUESTS.filter((q) => q.status !== "done").length,
    earliestBirthYear: earliest,
  }
}

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[’'"“”().,]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

/**
 * Case-, accent- and punctuation-insensitive search over names, aliases,
 * relationships and places. Every query word must match.
 */
export function searchPeople(query: string, options: { limit?: number } = {}) {
  const q = normalize(query)
  if (!q) return []
  const words = q.split(" ")
  const scored: Array<{ person: Person; score: number }> = []
  for (const person of PEOPLE) {
    const name = normalize(person.name)
    const short = normalize(person.shortName ?? "")
    const aliases = (person.aliases ?? []).map(normalize)
    const other = [
      normalize(person.maidenName ?? ""),
      normalize(person.relationToFocal),
      normalize(person.placesDisplay),
      person.id.replace(/-/g, " "),
    ]
    const haystack = [name, short, ...aliases, ...other].join(" | ")
    if (!words.every((w) => haystack.includes(w))) continue
    const names = [name, short]
    const inName = words.every((w) => names.some((n) => n.includes(w)))
    let score = 5
    if (names.some((n) => n.startsWith(q))) score = 0
    else if (inName && names.some((n) => n.startsWith(words[0]))) score = 1
    else if (names.some((n) => n.includes(q))) score = 2
    else if (aliases.some((a) => a.includes(q))) score = 3
    else if (inName) score = 4
    scored.push({ person, score })
  }
  scored.sort(
    (a, b) =>
      a.score - b.score ||
      Number(b.person.isAncestralCore) - Number(a.person.isAncestralCore) ||
      a.person.generation - b.person.generation ||
      a.person.name.localeCompare(b.person.name)
  )
  const results = scored.map((s) => s.person)
  return options.limit ? results.slice(0, options.limit) : results
}

/* ------------------------------------------------------------------ */
/* Card text                                                           */
/* ------------------------------------------------------------------ */

/** Labels longer than this must provide a `shortName`. */
export const CARD_LABEL_MAX_CHARS = 28

export function getCardLabel(person: Person): string {
  return person.shortName ?? person.name
}

/** Compact lifespan for tree cards. Never exposes living birth dates. */
export function lifespanLabel(person: Person): string {
  if (person.isPlaceholder) return "Not yet identified"
  if (person.isLiving) return person.datesDisplay
  const approx = person.birthYearApprox ? "c. " : ""
  if (person.birthYear !== undefined && person.deathYear !== undefined) {
    return `${approx}${person.birthYear}–${person.deathYear}`
  }
  if (person.datesDisplay.length <= 26) return person.datesDisplay
  if (person.deathYear !== undefined) return `d. ${person.deathYear}`
  if (person.birthYear !== undefined) return `b. ${approx}${person.birthYear}`
  return "Dates unknown"
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

/**
 * Geometry constants. Stage 2 should render card text no larger than the
 * per-character estimates below (≈14px semibold label, ≈11px mono dates).
 */
export const LAYOUT_METRICS = {
  cardMinWidth: 210,
  cardMaxWidth: 320,
  cardHeight: 76,
  cardPaddingX: 16,
  labelCharWidth: 7.8,
  subLabelCharWidth: 6.8,
  /** 10px uppercase mono with `tracking-wide` (0.6em + 0.025em). */
  relationCharWidth: 6.3,
  /** Branch dot + gap ahead of the relation line. */
  relationIndent: 12,
  /** Face crop on cards that have a portrait, and its gap to the text. */
  portraitSize: 48,
  portraitGap: 10,
  coupleGap: 24,
  siblingGap: 28,
  familyGap: 48,
  minRowHeight: 150,
  busMargin: 14,
  laneSpacing: 12,
  /** Union label pill: offset below the card row and its rendered height. */
  unionLabelOffset: 3,
  unionLabelHeight: 18,
  /** Free space between a union label pill and the first sibling bus. */
  unionLabelClearance: 12,
  /** Minimum horizontal gap between two families' connector spans. */
  familySpanGap: 24,
  /** Rounds of "relax, then widen where family spans collide". */
  spanRounds: 40,
  padding: 40,
  /** Upper bound on relaxation sweeps; it stops early once settled. */
  relaxIterations: 2000,
  /** Pull of a partner relative to one parent/child family pull. */
  partnerWeight: 12,
} as const

/** Extra card width taken by a portrait, if the card has one. */
export function portraitAllowance(withPortrait: boolean): number {
  const m = LAYOUT_METRICS
  return withPortrait ? m.portraitSize + m.portraitGap : 0
}

export function estimateCardWidth(
  label: string,
  subLabel: string,
  relation = "",
  withPortrait = false
): number {
  const m = LAYOUT_METRICS
  const extra = portraitAllowance(withPortrait)
  const needed = Math.max(
    label.length * m.labelCharWidth,
    subLabel.length * m.subLabelCharWidth,
    relation ? relation.length * m.relationCharWidth + m.relationIndent : 0
  )
  return Math.min(
    m.cardMaxWidth + extra,
    Math.max(m.cardMinWidth, Math.ceil(needed + 2 * m.cardPaddingX + extra))
  )
}

interface PedigreeSlot {
  lo: number
  hi: number
  dir: number
}

let pedigreeCache: Map<string, PedigreeSlot> | undefined

/**
 * Binary pedigree intervals: the focal person owns [0, 1]; each father
 * takes the left half of his child's interval and each mother the right.
 */
function computePedigree(): Map<string, PedigreeSlot> {
  if (pedigreeCache) return pedigreeCache
  const slots = new Map<string, PedigreeSlot>()
  slots.set(FOCAL_PERSON_ID, { lo: 0, hi: 1, dir: 1 })
  let frontier = [FOCAL_PERSON_ID]
  while (frontier.length) {
    const next: Array<string> = []
    for (const childId of frontier) {
      const slot = slots.get(childId)
      if (!slot) continue
      const mid = (slot.lo + slot.hi) / 2
      for (const link of getParentLinksOf(childId)) {
        if (slots.has(link.parentId)) continue
        const isRight = parentSlot(link) === 1
        slots.set(
          link.parentId,
          isRight
            ? { lo: mid, hi: slot.hi, dir: 1 }
            : { lo: slot.lo, hi: mid, dir: -1 }
        )
        next.push(link.parentId)
      }
    }
    frontier = next
  }
  pedigreeCache = slots
  return slots
}

interface FamilyGroup {
  key: string
  unionId?: string
  parentIds: Array<string>
  childIds: Array<string>
  links: Array<ParentChildLink>
}

/** Parent → children groups restricted to `included` people. */
function buildGroups(included: Set<string>) {
  const groups = new Map<string, FamilyGroup>()
  const groupOfChild = new Map<string, FamilyGroup>()
  for (const link of PARENT_CHILD_LINKS) {
    if (!included.has(link.childId) || !included.has(link.parentId)) continue
    const union = link.unionId ? UNION_BY_ID.get(link.unionId) : undefined
    const unionComplete =
      union && union.partnerIds.every((pid) => included.has(pid))
    const key = unionComplete ? `u:${union.id}` : `p:${link.parentId}`
    let group = groups.get(key)
    if (!group) {
      group = {
        key,
        unionId: unionComplete ? union.id : undefined,
        parentIds: unionComplete ? [...union.partnerIds] : [link.parentId],
        childIds: [],
        links: [],
      }
      groups.set(key, group)
    }
    if (!group.childIds.includes(link.childId))
      group.childIds.push(link.childId)
    group.links.push(link)
    groupOfChild.set(link.childId, group)
  }
  const groupsByParent = new Map<string, Array<FamilyGroup>>()
  for (const group of groups.values()) {
    for (const pid of group.parentIds) {
      const list = groupsByParent.get(pid)
      if (list) list.push(group)
      else groupsByParent.set(pid, [group])
    }
  }
  return { groups, groupOfChild, groupsByParent }
}

function compareKeys(a: Array<number>, b: Array<number>) {
  const n = Math.max(a.length, b.length)
  for (let i = 0; i < n; i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0)
    if (d !== 0) return d
  }
  return 0
}

/**
 * Left-to-right ordering keys. Direct ancestors sort by pedigree position;
 * collateral relatives hang off their nearest placed relative on the
 * "outward" side (left of a father's line, right of a mother's line).
 */
function computeSortKeys(
  included: Set<string>,
  groupOfChild: Map<string, FamilyGroup>,
  groupsByParent: Map<string, Array<FamilyGroup>>
) {
  const pedigree = computePedigree()
  const keys = new Map<string, Array<number>>()
  const dirs = new Map<string, number>()

  const ancestors = [...pedigree.entries()]
    .filter(([id]) => included.has(id))
    .sort(
      (a, b) =>
        (PERSON_BY_ID.get(a[0])?.generation ?? 0) -
          (PERSON_BY_ID.get(b[0])?.generation ?? 0) || a[1].lo - b[1].lo
    )
  for (const [id, slot] of ancestors) {
    keys.set(id, [(slot.lo + slot.hi) / 2])
    dirs.set(id, slot.dir)
  }

  // Full siblings of direct ancestors sit beside them, outward.
  for (const [id] of ancestors) {
    const group = groupOfChild.get(id)
    if (!group) continue
    const base = keys.get(id) ?? [0]
    const dir = dirs.get(id) ?? 1
    let rank = 0
    for (const sib of group.childIds) {
      if (sib === id) continue
      rank += 1
      if (keys.has(sib)) continue
      keys.set(sib, [...base, dir * rank])
      dirs.set(sib, dir)
    }
  }

  // Spread outward: partners first, then children, until stable.
  let changed = true
  while (changed) {
    changed = false
    const placed = [...keys.keys()].sort((a, b) => {
      const ka = keys.get(a) ?? []
      const kb = keys.get(b) ?? []
      return compareKeys(ka, kb) || a.localeCompare(b)
    })
    for (const id of placed) {
      const base = keys.get(id) ?? [0]
      const dir = dirs.get(id) ?? 1
      let spouseIndex = 0
      for (const union of getUnionsForPerson(id)) {
        const partner =
          union.partnerIds[0] === id ? union.partnerIds[1] : union.partnerIds[0]
        if (!included.has(partner) || keys.has(partner)) continue
        const sign = spouseIndex % 2 === 0 ? dir : -dir
        keys.set(partner, [...base, sign * 0.5])
        dirs.set(partner, dir)
        spouseIndex += 1
        changed = true
      }
      for (const group of groupsByParent.get(id) ?? []) {
        const parentKeys = compact(group.parentIds.map((p) => keys.get(p)))
        if (parentKeys.length !== group.parentIds.length) continue
        const groupKey =
          group.parentIds.length === 1
            ? [...parentKeys[0], 0]
            : [...parentKeys].sort(
                (a, b) => b.length - a.length || compareKeys(b, a)
              )[0]
        group.childIds.forEach((childId, index) => {
          if (keys.has(childId)) return
          keys.set(childId, [...groupKey, index + 1])
          dirs.set(childId, dir)
          changed = true
        })
      }
    }
  }

  // Anything unreachable goes to the far right, deterministically.
  for (const id of [...included].sort()) {
    if (!keys.has(id)) keys.set(id, [2])
  }
  return keys
}

/** Weighted pool-adjacent-violators placement: the positions closest to
 *  `desired` (in weighted least squares) that keep
 *  `x[i+1] - x[i] >= seps[i]`. */
function placeRow(
  desired: Array<number>,
  seps: Array<number>,
  weights: Array<number>
): Array<number> {
  const n = desired.length
  const offset = new Array<number>(n).fill(0)
  for (let i = 1; i < n; i++) offset[i] = offset[i - 1] + seps[i - 1]
  // Weightless nodes still need a tiny weight so a lone block has a mean.
  const w = weights.map((v) => Math.max(v, 1e-6))
  const blocks: Array<{ sum: number; weight: number; count: number }> = []
  for (let i = 0; i < n; i++) {
    blocks.push({
      sum: w[i] * (desired[i] - offset[i]),
      weight: w[i],
      count: 1,
    })
    while (blocks.length > 1) {
      const last = blocks[blocks.length - 1]
      const prev = blocks[blocks.length - 2]
      if (prev.sum / prev.weight <= last.sum / last.weight) break
      prev.sum += last.sum
      prev.weight += last.weight
      prev.count += last.count
      blocks.pop()
    }
  }
  const out: Array<number> = []
  for (const block of blocks) {
    const mean = block.sum / block.weight
    for (let k = 0; k < block.count; k++) out.push(mean + offset[out.length])
  }
  return out
}

const round = (v: number) => Math.round(v * 100) / 100

function strokeFor(confidence: ConfidenceStatus): StrokeStyle {
  if (confidence === "proven") return "solid"
  return confidence === "likely" ? "dashed" : "dotted"
}

function unionStroke(union: Union): StrokeStyle {
  if (union.type === "step") return "dotted"
  if (union.confidence !== "proven") return strokeFor(union.confidence)
  // A proven separation stays solid: its slash marker shows the separation,
  // and a dashed bar would read as "likely".
  if (union.type === "engaged") return "dashed"
  return "solid"
}

function pointsToPath(points: Array<LayoutPoint>) {
  return points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${round(p.x)} ${round(p.y)}`)
    .join(" ")
}

/**
 * Uncached layout builder; prefer `computeFamilyTreeLayout`.
 *
 * Cards sit in one row per generation (oldest on top). Each row is ordered
 * by pedigree keys and positioned by alternating top-down / bottom-up
 * relaxation, where every pass re-solves the row with an exact
 * non-overlap constraint, so cards can never collide.
 */
export function buildFamilyTreeLayout(
  options: FamilyTreeLayoutOptions
): FamilyTreeLayout {
  const m = LAYOUT_METRICS
  const people = PEOPLE.filter(
    (p) => options.includeExtended || p.isAncestralCore
  )
  const included = new Set(people.map((p) => p.id))
  const { groups, groupOfChild, groupsByParent } = buildGroups(included)
  const keys = computeSortKeys(included, groupOfChild, groupsByParent)

  const unions = UNIONS.filter((u) =>
    u.partnerIds.every((id) => included.has(id))
  )
  const partnersOf = new Map<string, Array<string>>()
  for (const u of unions) {
    const [a, b] = u.partnerIds
    partnersOf.set(a, [...(partnersOf.get(a) ?? []), b])
    partnersOf.set(b, [...(partnersOf.get(b) ?? []), a])
  }

  const generations = [...new Set(people.map((p) => p.generation))].sort(
    (a, b) => b - a
  )

  interface Work {
    person: Person
    label: string
    subLabel: string
    width: number
    row: number
    order: number
    cx: number
  }
  const work = new Map<string, Work>()
  const rows: Array<Array<Work>> = generations.map((gen, row) =>
    people
      .filter((p) => p.generation === gen)
      .sort(
        (a, b) =>
          compareKeys(keys.get(a.id) ?? [], keys.get(b.id) ?? []) ||
          a.id.localeCompare(b.id)
      )
      .map((person, order) => {
        const label = getCardLabel(person)
        const subLabel = lifespanLabel(person)
        const w: Work = {
          person,
          label,
          subLabel,
          width: estimateCardWidth(
            label,
            subLabel,
            person.relationToFocal,
            person.portrait !== undefined
          ),
          row,
          order,
          cx: 0,
        }
        work.set(person.id, w)
        return w
      })
  )

  const isPartner = (a: string, b: string) =>
    (partnersOf.get(a) ?? []).includes(b)
  const isSibling = (a: string, b: string) => {
    const ga = groupOfChild.get(a)
    return !!ga && ga === groupOfChild.get(b)
  }
  const rowSeps = rows.map((row) =>
    row.slice(1).map((n, i) => {
      const prev = row[i]
      const gap = isPartner(prev.person.id, n.person.id)
        ? m.coupleGap
        : isSibling(prev.person.id, n.person.id)
          ? m.siblingGap
          : m.familyGap
      return prev.width / 2 + n.width / 2 + gap
    })
  )

  // Initial packing, each row centered on 0.
  rows.forEach((row, r) => {
    let x = 0
    row.forEach((n, i) => {
      if (i > 0) x += rowSeps[r][i - 1]
      n.cx = x
    })
    const shift = row.length ? -(row[0].cx + row[row.length - 1].cx) / 2 : 0
    row.forEach((n) => (n.cx += shift))
  })

  const cxOf = (id: string) => work.get(id)?.cx ?? 0
  const mean = (ids: Array<string>) =>
    ids.reduce((s, id) => s + cxOf(id), 0) / ids.length

  /** Couple stem sits between the partners' inner edges, not their centers. */
  const stemOffset = (group: FamilyGroup) => {
    if (group.parentIds.length === 1) return 0
    const [a, b] = group.parentIds.map((id) => work.get(id) as Work)
    const [left, right] = a.order < b.order ? [a, b] : [b, a]
    return (left.width - right.width) / 4
  }

  /*
   * Positions minimize one convex energy, block by block (row by row):
   *   Σ (child − parents' stem)²  +  partnerWeight · Σ (couple gap − ideal)²
   * Each node's target and weight below are that energy's exact minimizer
   * with every other node held fixed, so a row solve can never raise the
   * energy and weakly linked branches cannot drift apart.
   */
  const target = (n: Work): [number, number] => {
    let sum = 0
    let weight = 0
    const id = n.person.id
    const own = groupOfChild.get(id)
    if (own) {
      sum += mean(own.parentIds) + stemOffset(own)
      weight += 1
    }
    for (const group of groupsByParent.get(id) ?? []) {
      const k = group.childIds.length
      if (!k) continue
      const size = group.parentIds.length
      const others = group.parentIds
        .filter((p) => p !== id)
        .reduce((s, p) => s + cxOf(p), 0)
      const w = k / (size * size)
      sum += w * (size * (mean(group.childIds) - stemOffset(group)) - others)
      weight += w
    }
    for (const partner of partnersOf.get(id) ?? []) {
      const p = work.get(partner)
      if (!p || p.row !== n.row) continue
      const sep = n.width / 2 + p.width / 2 + m.coupleGap
      sum += m.partnerWeight * (p.cx + (n.order < p.order ? -sep : sep))
      weight += m.partnerWeight
    }
    return weight ? [sum / weight, weight] : [n.cx, 0]
  }

  const relax = () => {
    for (let iter = 0; iter < m.relaxIterations; iter++) {
      let moved = 0
      const order =
        iter % 2 === 0
          ? rows.map((_, i) => i)
          : rows.map((_, i) => rows.length - 1 - i)
      for (const r of order) {
        const row = rows[r]
        if (!row.length) continue
        const targets = row.map(target)
        const placed = placeRow(
          targets.map((t) => t[0]),
          rowSeps[r],
          targets.map((t) => t[1])
        )
        row.forEach((n, i) => {
          moved = Math.max(moved, Math.abs(placed[i] - n.cx))
          n.cx = placed[i]
        })
      }
      if (moved < 0.005) break
    }
  }

  const groupList = [...groups.values()]
  const unionMidX = (group: FamilyGroup) => {
    if (group.parentIds.length === 1) return cxOf(group.parentIds[0])
    const [a, b] = group.parentIds.map((id) => work.get(id) as Work)
    const left = a.cx < b.cx ? a : b
    const right = left === a ? b : a
    return (left.cx + left.width / 2 + (right.cx - right.width / 2)) / 2
  }
  /** Horizontal extent of a family's drop stem, sibling bus and child drops. */
  const familySpan = (g: FamilyGroup) => {
    const stem = unionMidX(g)
    const xs = [stem, ...g.childIds.map(cxOf)]
    return { g, stem, min: Math.min(...xs), max: Math.max(...xs) }
  }

  /*
   * Families that share a row gap must own disjoint horizontal intervals:
   * then no drop stem can cross another family's sibling bus, whatever lane
   * either bus lands on. When a wide sibling block spills under the next
   * couple, widen the parent row at that boundary and relax again.
   */
  for (let pass = 0; pass <= m.spanRounds; pass++) {
    relax()
    if (pass === m.spanRounds) break
    let widened = false
    for (let r = 0; r < rows.length - 1; r++) {
      const spans = groupList
        .filter((g) => work.get(g.parentIds[0])?.row === r)
        .map(familySpan)
        .sort((a, b) => a.stem - b.stem || a.g.key.localeCompare(b.g.key))
      let reach = -Infinity
      let reachGroup: FamilyGroup | undefined
      for (const span of spans) {
        const need = reach + m.familySpanGap - span.min
        if (reachGroup && need > 0.5) {
          const orders = span.g.parentIds.map((id) => work.get(id)?.order ?? 0)
          const left = Math.min(...orders)
          const shared = reachGroup.parentIds.includes(rows[r][left].person.id)
          // Push this family's couple away from whatever sits to its left;
          // with a shared parent, widen the couple itself (moves the stem
          // by half the extra gap).
          let pair = shared ? left : left - 1
          // Never pry apart another marriage on the left (a second spouse
          // beside the first): widen the gap outside it instead.
          while (
            !shared &&
            pair > 0 &&
            isPartner(rows[r][pair].person.id, rows[r][pair + 1].person.id)
          ) {
            pair -= 1
          }
          if (pair >= 0 && pair < rowSeps[r].length) {
            rowSeps[r][pair] += Math.ceil(shared ? 2 * need : need)
            widened = true
          }
        }
        if (span.max > reach) {
          reach = span.max
          reachGroup = span.g
        }
      }
    }
    if (!widened) break
  }

  // Normalize horizontally.
  let minLeft = Infinity
  let maxRight = -Infinity
  for (const n of work.values()) {
    minLeft = Math.min(minLeft, n.cx - n.width / 2)
    maxRight = Math.max(maxRight, n.cx + n.width / 2)
  }
  const shiftX = m.padding - minLeft
  for (const n of work.values()) n.cx = round(n.cx + shiftX)
  const canvasWidth = Math.ceil(maxRight - minLeft + 2 * m.padding)

  // Sibling-bus lanes per row gap, so different families never share a bus.
  const laneOf = new Map<string, number>()
  const lanesInGap = new Map<number, number>()
  for (let r = 0; r < rows.length - 1; r++) {
    const inGap = groupList
      .filter((g) => work.get(g.parentIds[0])?.row === r)
      .map(familySpan)
      .sort((a, b) => a.min - b.min || a.g.key.localeCompare(b.g.key))
    const laneEnds: Array<number> = []
    for (const item of inGap) {
      let lane = laneEnds.findIndex((end) => end + 16 < item.min)
      if (lane === -1) {
        lane = laneEnds.length
        laneEnds.push(item.max)
      } else laneEnds[lane] = item.max
      laneOf.set(item.g.key, lane)
    }
    lanesInGap.set(r, laneEnds.length)
  }
  const maxLanes = Math.max(0, ...lanesInGap.values())
  // Buses start below the union label pills that hang under each card row.
  const busTopMargin =
    m.unionLabelOffset + m.unionLabelHeight + m.unionLabelClearance
  const rowHeight = Math.max(
    m.minRowHeight,
    m.cardHeight +
      busTopMargin +
      m.busMargin +
      m.laneSpacing * Math.max(0, maxLanes - 1)
  )
  const bandTopInset = Math.round((rowHeight - m.cardHeight) / 2)
  const cardTop = (row: number) => m.padding + row * rowHeight + bandTopInset
  const canvasHeight = Math.ceil(2 * m.padding + rows.length * rowHeight)

  const nodes: Array<LayoutNode> = rows.flatMap((row) =>
    row.map((n) => {
      const x = round(n.cx - n.width / 2)
      const y = cardTop(n.row)
      return {
        id: n.person.id,
        person: n.person,
        x,
        y,
        width: n.width,
        height: m.cardHeight,
        centerX: n.cx,
        centerY: y + m.cardHeight / 2,
        generation: n.person.generation,
        row: n.row,
        order: n.order,
        label: n.label,
        subLabel: n.subLabel,
      }
    })
  )
  const nodeById = new Map(nodes.map((n) => [n.id, n]))

  const unionConnectors: Array<UnionConnector> = unions.map((union) => {
    const [a, b] = union.partnerIds.map((id) => nodeById.get(id) as LayoutNode)
    const left = a.centerX <= b.centerX ? a : b
    const right = left === a ? b : a
    const y = left.centerY
    const from = { x: round(left.x + left.width), y }
    const to = { x: round(right.x), y }
    const mid = { x: round((from.x + to.x) / 2), y }
    const connector: UnionConnector = {
      id: `uc:${union.id}`,
      unionId: union.id,
      type: union.type,
      confidence: union.confidence,
      leftId: left.id,
      rightId: right.id,
      from,
      to,
      mid,
      path: `M ${from.x} ${y} H ${to.x}`,
      stroke: unionStroke(union),
      label: union.label,
    }
    if (union.type === "divorced") {
      connector.marker = {
        kind: "divorce",
        path: `M ${mid.x - 6} ${y + 6} L ${mid.x - 2} ${y - 6} M ${mid.x + 2} ${y + 6} L ${mid.x + 6} ${y - 6}`,
      }
    } else if (union.type === "separated") {
      connector.marker = {
        kind: "separation",
        path: `M ${mid.x - 2} ${y + 6} L ${mid.x + 2} ${y - 6}`,
      }
    }
    return connector
  })

  const parentChildConnectors: Array<ParentChildConnector> = []
  for (const group of groupList) {
    const parentNodes = group.parentIds.map(
      (id) => nodeById.get(id) as LayoutNode
    )
    const row = parentNodes[0].row
    const source: LayoutPoint =
      parentNodes.length === 2
        ? { x: round(unionMidX(group)), y: parentNodes[0].centerY }
        : { x: parentNodes[0].centerX, y: parentNodes[0].y + m.cardHeight }
    const lanes = lanesInGap.get(row) ?? 1
    const gapTop = cardTop(row) + m.cardHeight + busTopMargin
    const gapBottom = cardTop(row + 1) - m.busMargin
    const lane = laneOf.get(group.key) ?? 0
    // One lane sits mid-gap; several spread evenly from the top edge.
    const busY = round(
      lanes <= 1
        ? (gapTop + gapBottom) / 2
        : gapTop + ((gapBottom - gapTop) * lane) / (lanes - 1)
    )
    for (const childId of group.childIds) {
      const child = nodeById.get(childId) as LayoutNode
      const links = group.links.filter((l) => l.childId === childId)
      const confidence = weakest(links.map((l) => l.confidence))
      const notes = [...new Set(compact(links.map((l) => l.note)))]
      const childTop = { x: child.centerX, y: child.y }
      const points = [
        source,
        { x: source.x, y: busY },
        { x: childTop.x, y: busY },
        childTop,
      ]
      parentChildConnectors.push({
        id: `pc:${group.key}:${childId}`,
        childId,
        parentIds: [...group.parentIds],
        unionId: group.unionId,
        confidence,
        note: notes.length ? notes.join(" · ") : undefined,
        source,
        target: childTop,
        busY,
        points,
        path: pointsToPath(points),
        stroke: strokeFor(confidence),
      })
    }
  }

  const generationBands: Array<GenerationBand> = generations.map((gen, row) => {
    const meta = GENERATION_META.find((g) => g.generation === gen)
    return {
      generation: gen,
      row,
      label: meta?.label ?? `Generation ${gen}`,
      relationship: meta?.relationship ?? "",
      era: meta?.era ?? "",
      y: m.padding + row * rowHeight,
      height: rowHeight,
      cardY: cardTop(row),
    }
  })

  const metrics: LayoutMetrics = {
    cardMinWidth: m.cardMinWidth,
    cardMaxWidth: m.cardMaxWidth,
    cardHeight: m.cardHeight,
    rowHeight,
    coupleGap: m.coupleGap,
    siblingGap: m.siblingGap,
    familyGap: m.familyGap,
    padding: m.padding,
    unionLabelOffset: m.unionLabelOffset,
    unionLabelHeight: m.unionLabelHeight,
    busTop: busTopMargin,
  }

  return {
    nodes,
    unionConnectors,
    parentChildConnectors,
    generationBands,
    canvasWidth,
    canvasHeight,
    metrics,
  }
}

const layoutCache = new Map<string, FamilyTreeLayout>()

/**
 * Deterministic, memoized tree layout. Treat the result as read-only.
 */
export function computeFamilyTreeLayout(
  options: FamilyTreeLayoutOptions
): FamilyTreeLayout {
  const key = options.includeExtended ? "extended" : "core"
  const cached = layoutCache.get(key)
  if (cached) return cached
  const layout = buildFamilyTreeLayout(options)
  layoutCache.set(key, layout)
  return layout
}
