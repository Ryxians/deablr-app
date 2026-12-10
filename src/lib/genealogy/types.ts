/**
 * Genealogy domain types.
 *
 * Everything under `src/lib/genealogy/` is pure, deterministic, SSR-safe data
 * and logic: no DOM globals, no randomness, no I/O.
 *
 * ## Generation convention
 *
 * `generation` counts **upward from the focal person**:
 *
 * | gen | who                                                         | era        |
 * | --- | ----------------------------------------------------------- | ---------- |
 * | 0   | Jared, his siblings and cousins                             | 1990s–2000s |
 * | 1   | parents, aunts and uncles                                   | 1960s–70s  |
 * | 2   | grandparents (+ step-grandmother Kim)                       | 1939–45    |
 * | 3   | great-grandparents                                          | 1909–24    |
 * | 4   | 2× great-grandparents                                       | 1860–1910  |
 * | 5   | 3× great-grandparents                                       | 1842–65    |
 * | 6   | 4× great-grandparents (Patrick Dean, b. Ireland c. 1810)    | c. 1805–29 |
 * | 7   | 5× great-grandparents (A. O'Keeffe, b. c. 1786)             | c. 1786    |
 *
 * A child is always exactly one generation below each of its parents, and
 * union partners always share a generation. The tree layout draws the oldest
 * generation (7) at the top and generation 0 at the bottom.
 *
 * ## Living people
 *
 * `isLiving` is conservative: anyone born after 1925 with no known death is
 * treated as living. Living people never carry street addresses, phone
 * numbers, emails or exact birth dates in any display string.
 */

export type BranchId =
  | "dean"
  | "green-kieff"
  | "murdough-kemp"
  | "maulucci-pelosi"
  | "cislo"
  | "married-in"
  | "unknown"

export type ConfidenceStatus = "proven" | "likely" | "unknown"

export type Sex = "male" | "female" | "unknown"

export interface Person {
  /** Stable URL slug, e.g. `"david-phillip-dean"`. */
  id: string
  /** Full display name, e.g. `"Kathryn Irene (Davis) Dean"`. */
  name: string
  /** Crisp tree-card label; never longer than `CARD_LABEL_MAX_CHARS`. */
  shortName?: string
  maidenName?: string
  aliases?: Array<string>
  sex: Sex
  branch: BranchId
  /** How firmly this person's tie to the family is established. */
  status: ConfidenceStatus
  /** 0 = focal generation, counting upward (see module docs). */
  generation: number
  /**
   * True for direct ancestors, the focal person, step-grandmother Kim and
   * unknown ancestor slots. False for collateral relatives.
   */
  isAncestralCore: boolean
  isFocal?: boolean
  isLiving: boolean
  isByMarriage?: boolean
  /** True for a placeholder slot such as "Father of Lois". */
  isPlaceholder?: boolean
  relationToFocal: string
  /** Full public date string. Living people: `"Living"` or `"b. 1945 · Living"`. */
  datesDisplay: string
  birthYear?: number
  /** True when `birthYear` is an estimate ("c. 1911"). */
  birthYearApprox?: boolean
  deathYear?: number
  placesDisplay: string
  occupation?: string
  /** Why this person is in the tree and how they are proven. */
  summary: string
  bioNotes?: Array<string>
  sameNameWarnings?: Array<string>
  snapshotIds?: Array<string>
  /** Face shown on the tree card, cropped from a family photo. */
  portrait?: PersonPortrait
  sourceIds?: Array<string>
  relatedQuestIds?: Array<string>
}

export type UnionType =
  | "marriage"
  | "divorced"
  | "separated"
  | "step"
  | "engaged"

export interface Union {
  id: string
  /** `[left, right]` in the tree: conventionally `[husband, wife]`. */
  partnerIds: [string, string]
  type: UnionType
  /** Short bar label such as `"m. 1964"`, `"sep. by 1950"`, `"div."`. */
  label?: string
  dateDisplay?: string
  place?: string
  confidence: ConfidenceStatus
  note?: string
}

/** One parent → child edge. A child normally has two (one per parent). */
export interface ParentChildLink {
  parentId: string
  childId: string
  /** The union the child was born to, when both parents are recorded. */
  unionId?: string
  confidence: ConfidenceStatus
  /** e.g. `"Probable / unproven"`, `"Mother not Maria"`. */
  note?: string
}

export type SnapshotKind =
  | "census"
  | "marriage-index"
  | "memorial"
  | "birth-index"
  | "death-index"
  | "directory"
  | "record"
  | "newspaper"
  | "photo"

export interface SnapshotAsset {
  id: string
  /** Public URL path, e.g. `/genealogy/snapshots/....jpg`. */
  src: string
  fileName: string
  title: string
  caption: string
  kind: SnapshotKind
  year?: number
  branch: BranchId
  personIds: Array<string>
  /** Online original (NARA / archive.org / funeral home). */
  originalUrl?: string
  /** `ONLINE_SOURCES` ids this image documents. */
  sourceIds?: Array<string>
  /** Who shared a family photo; shown with it wherever it appears. */
  credit?: string
  alt: string
}

/** A square face crop for tree cards, cut from a family photo. */
export interface PersonPortrait {
  /** Public URL path under `/genealogy/portraits/`. */
  src: string
  /** The `SNAPSHOTS` family photo it was cropped from. */
  snapshotId: string
}

export interface DocumentSource {
  id: string
  title: string
  author: string
  year: string
  /** Public URL path, e.g. `/genealogy/sources/....pdf`. */
  href: string
  fileName: string
  description: string
  /** Exact, verbatim copyright notice that must travel with the file. */
  copyrightNotice?: string
  originalUrl?: string
  personIds: Array<string>
}

export type SourceRecordType =
  | "census"
  | "vital-index"
  | "marriage-index"
  | "obituary"
  | "cemetery"
  | "directory"
  | "military"
  | "church"
  | "compiled-tree"
  | "newspaper"
  | "reference"
  | "finding-aid"

export interface SourceEntry {
  id: string
  title: string
  domain: string
  url: string
  /** Line of the family this source supports. */
  branch: BranchId
  recordType: SourceRecordType
  /** What the source supports, in a sentence. */
  usedFor: string
  /** Key facts read from the source. */
  detail?: string
  personIds: Array<string>
  /** True for sources verified in the 2026 follow-up research. */
  isNew?: boolean
}

export interface TranscriptionEntry {
  id: string
  title: string
  publication: string
  year: number
  /** Verbatim text, or key facts, as supplied by the family. */
  kind: "verbatim" | "key-facts"
  paragraphs: Array<string>
  personIds: Array<string>
  sourceIds?: Array<string>
}

export type QuestPriority = 1 | 2 | 3 | 4 | 5

/** A direct link to the record, index or office a quest's steps point to. */
export interface QuestLink {
  label: string
  url: string
}

export interface ResearchQuest {
  id: string
  title: string
  priority: QuestPriority
  branch: BranchId
  status: "open" | "in-progress" | "done"
  /** What we want to learn. */
  goal: string
  /** Concrete steps. */
  steps: Array<string>
  /** Who may order the record, cost, where. */
  access?: string
  /** Where to go: the newspaper, index or office the steps send you to. */
  links?: Array<QuestLink>
  personIds: Array<string>
  /** Records already found that the quest builds on. */
  sourceIds?: Array<string>
}

export interface CatholicDiocesePolicy {
  id: string
  diocese: string
  region: string
  families: Array<string>
  parishes: Array<string>
  policy: string
  howToRequest: string
  url?: string
}

export interface IrishParishCoverage {
  id: string
  parish: string
  diocese: string
  baptismsFrom: string
  marriagesFrom: string
  /** Whether surviving baptisms span the 1806–1821 Co. Cork target births. */
  targetCoverage?: "all" | "partial" | "none"
  relevance: string
  url: string
}

export interface SameNameWarning {
  id: string
  branch: BranchId
  /** Who might be confused for whom. */
  name: string
  verdict: "ruled-out" | "unproven-lead" | "different-person" | "caution"
  detail: string
  personIds?: Array<string>
}

export interface ResearchLogEntry {
  id: string
  branch: BranchId
  kind: "found" | "not-found" | "supplied" | "lead" | "corrected"
  text: string
  /** ISO date of the research session. */
  date: string
  personIds?: Array<string>
  sourceIds?: Array<string>
}

export interface EditorialCallout {
  id: string
  tone: "breakthrough" | "correction" | "caution" | "privacy" | "note"
  title: string
  body: string
  branch?: BranchId
  personIds?: Array<string>
}

export interface BranchMeta {
  id: BranchId
  label: string
  shortLabel: string
  description: string
  /** Semantic accent token for the UI (mapped to CSS vars in Stage 2). */
  accent: string
  origin: string
}

export interface GenerationRowMeta {
  generation: number
  label: string
  /** Relationship label for this row of direct ancestors. */
  relationship: string
  era: string
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export interface FamilyTreeLayoutOptions {
  /** Include collateral relatives (siblings, aunts, cousins, spouses). */
  includeExtended: boolean
}

export interface LayoutPoint {
  x: number
  y: number
}

export interface LayoutNode {
  id: string
  person: Person
  /** Top-left corner. */
  x: number
  y: number
  width: number
  height: number
  centerX: number
  centerY: number
  generation: number
  /** 0 = top row (oldest generation). */
  row: number
  /** Left-to-right index within the row. */
  order: number
  /** Primary card text (shortName ?? name). */
  label: string
  /** Secondary card text: compact lifespan. */
  subLabel: string
}

export type StrokeStyle = "solid" | "dashed" | "dotted"

export interface UnionConnector {
  id: string
  unionId: string
  type: UnionType
  confidence: ConfidenceStatus
  leftId: string
  rightId: string
  /** Bar endpoints on the inner card edges at card mid-height. */
  from: LayoutPoint
  to: LayoutPoint
  mid: LayoutPoint
  /** SVG path for the bar. */
  path: string
  stroke: StrokeStyle
  label?: string
  /** `//` divorce marker, two short slashes centered on `mid`. */
  marker?: { kind: "divorce" | "separation"; path: string }
}

export interface ParentChildConnector {
  id: string
  childId: string
  parentIds: Array<string>
  unionId?: string
  confidence: ConfidenceStatus
  note?: string
  /** Where the bracket leaves the parents (union bar midpoint or card bottom). */
  source: LayoutPoint
  /** Top-center of the child card. */
  target: LayoutPoint
  /** Y of the horizontal sibling bus (staggered per family to avoid overlap). */
  busY: number
  /** Orthogonal polyline: source → bus → child. */
  points: Array<LayoutPoint>
  path: string
  stroke: StrokeStyle
}

export interface GenerationBand {
  generation: number
  row: number
  label: string
  relationship: string
  era: string
  /** Band spans the full canvas width. */
  y: number
  height: number
  /** Y of the card row inside the band. */
  cardY: number
}

export interface FamilyTreeLayout {
  nodes: Array<LayoutNode>
  unionConnectors: Array<UnionConnector>
  parentChildConnectors: Array<ParentChildConnector>
  generationBands: Array<GenerationBand>
  canvasWidth: number
  canvasHeight: number
  metrics: LayoutMetrics
}

export interface LayoutMetrics {
  cardMinWidth: number
  cardMaxWidth: number
  cardHeight: number
  rowHeight: number
  coupleGap: number
  siblingGap: number
  familyGap: number
  padding: number
  /** Union label pills hang this far below a card row's bottom edge. */
  unionLabelOffset: number
  unionLabelHeight: number
  /** Sibling buses never rise above card bottom + `busTop`. */
  busTop: number
}

export interface TreeStats {
  total: number
  core: number
  extended: number
  proven: number
  likely: number
  unknown: number
  living: number
  generations: number
  /** Ancestral-core counts by status. */
  coreByStatus: Record<ConfidenceStatus, number>
  byBranch: Record<BranchId, number>
  snapshots: number
  onlineSources: number
  openQuests: number
  earliestBirthYear?: number
}
