import { existsSync, statSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  BRANCH_META,
  CARD_LABEL_MAX_CHARS,
  CATHOLIC_DIOCESE_POLICIES,
  DOCUMENT_SOURCES,
  EDITORIAL_CALLOUTS,
  FOCAL_PERSON_ID,
  GENERATION_META,
  IRISH_PARISH_COVERAGE,
  LAYOUT_METRICS,
  ONLINE_SOURCES,
  PARENT_CHILD_LINKS,
  PEOPLE,
  RESEARCH_LOG,
  RESEARCH_QUESTS,
  SAME_NAME_WARNINGS,
  SNAPSHOTS,
  STREETER_COPYRIGHT_NOTICE,
  TRANSCRIPTIONS,
  UNIONS,
  ancestorRelation,
  buildFamilyTreeLayout,
  computeFamilyTreeLayout,
  computeTreeStats,
  estimateCardWidth,
  getAncestorsOf,
  getCardLabel,
  getChildrenOf,
  getParentsOf,
  getPartnersOf,
  getPedigreeSide,
  getPersonById,
  getQuestsForPerson,
  getSiblingsOf,
  getSnapshotsForPerson,
  getSourcesForPerson,
  isDirectAncestor,
  isHalfSibling,
  lifespanLabel,
  searchPeople,
} from "./index"
import type { FamilyTreeLayout, LayoutNode, Person } from "./index"

const PUBLIC_DIR = join(import.meta.dirname, "../../../public")

const personIds = new Set(PEOPLE.map((p) => p.id))
const sourceIds = new Set(ONLINE_SOURCES.map((s) => s.id))
const snapshotIds = new Set(SNAPSHOTS.map((s) => s.id))
const questIds = new Set(RESEARCH_QUESTS.map((q) => q.id))
const warningIds = new Set(SAME_NAME_WARNINGS.map((w) => w.id))
const unionIds = new Set(UNIONS.map((u) => u.id))

const ids = (people: Array<Person>) => people.map((p) => p.id)

function expectAllKnown(
  refs: Array<string> | undefined,
  known: Set<string>,
  where: string
) {
  for (const ref of refs ?? []) {
    expect(known.has(ref), `${where} → ${ref}`).toBe(true)
  }
}

describe("referential integrity", () => {
  it("has no duplicate ids in any collection", () => {
    const collections: Array<[string, Array<{ id: string }>]> = [
      ["people", PEOPLE],
      ["unions", UNIONS],
      ["snapshots", SNAPSHOTS],
      ["sources", ONLINE_SOURCES],
      ["documents", DOCUMENT_SOURCES],
      ["transcriptions", TRANSCRIPTIONS],
      ["quests", RESEARCH_QUESTS],
      ["warnings", SAME_NAME_WARNINGS],
      ["log", RESEARCH_LOG],
      ["callouts", EDITORIAL_CALLOUTS],
      ["dioceses", CATHOLIC_DIOCESE_POLICIES],
      ["parishes", IRISH_PARISH_COVERAGE],
    ]
    for (const [name, list] of collections) {
      const seen = new Set<string>()
      for (const item of list) {
        expect(seen.has(item.id), `${name}: duplicate ${item.id}`).toBe(false)
        seen.add(item.id)
      }
    }
  })

  it("uses clean URL slugs for people", () => {
    for (const p of PEOPLE) expect(p.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it("resolves every person reference", () => {
    for (const p of PEOPLE) {
      expectAllKnown(p.sourceIds, sourceIds, `${p.id}.sourceIds`)
      expectAllKnown(p.snapshotIds, snapshotIds, `${p.id}.snapshotIds`)
      expectAllKnown(p.relatedQuestIds, questIds, `${p.id}.relatedQuestIds`)
      expectAllKnown(p.sameNameWarnings, warningIds, `${p.id}.sameNameWarnings`)
      expect(BRANCH_META[p.branch]).toBeDefined()
    }
  })

  it("resolves unions and parent-child links", () => {
    for (const u of UNIONS) {
      expectAllKnown(u.partnerIds, personIds, u.id)
      expect(u.partnerIds[0]).not.toBe(u.partnerIds[1])
    }
    for (const l of PARENT_CHILD_LINKS) {
      expectAllKnown([l.parentId, l.childId], personIds, "link")
      if (l.unionId) {
        expect(unionIds.has(l.unionId)).toBe(true)
        const union = UNIONS.find((u) => u.id === l.unionId)
        expect(union?.partnerIds).toContain(l.parentId)
      }
    }
  })

  it("has no duplicate parent-child links and at most two parents each", () => {
    const seen = new Set<string>()
    for (const l of PARENT_CHILD_LINKS) {
      const key = `${l.parentId}>${l.childId}`
      expect(seen.has(key), key).toBe(false)
      seen.add(key)
    }
    for (const p of PEOPLE) {
      const links = PARENT_CHILD_LINKS.filter((l) => l.childId === p.id)
      expect(links.length, p.id).toBeLessThanOrEqual(2)
      expect(
        new Set(links.map((l) => l.unionId)).size,
        p.id
      ).toBeLessThanOrEqual(1)
    }
  })

  it("resolves evidence, research and editorial references", () => {
    for (const s of SNAPSHOTS) {
      expectAllKnown(s.personIds, personIds, s.id)
      expectAllKnown(s.sourceIds, sourceIds, s.id)
    }
    for (const s of ONLINE_SOURCES) {
      expectAllKnown(s.personIds, personIds, s.id)
      expect(s.url).toMatch(/^https?:\/\//)
    }
    for (const d of DOCUMENT_SOURCES)
      expectAllKnown(d.personIds, personIds, d.id)
    for (const t of TRANSCRIPTIONS) {
      expectAllKnown(t.personIds, personIds, t.id)
      expectAllKnown(t.sourceIds, sourceIds, t.id)
    }
    for (const q of RESEARCH_QUESTS) {
      expectAllKnown(q.personIds, personIds, q.id)
      expectAllKnown(q.sourceIds, sourceIds, q.id)
    }
    for (const w of SAME_NAME_WARNINGS)
      expectAllKnown(w.personIds, personIds, w.id)
    for (const e of RESEARCH_LOG) {
      expectAllKnown(e.personIds, personIds, e.id)
      expectAllKnown(e.sourceIds, sourceIds, e.id)
    }
    for (const c of EDITORIAL_CALLOUTS)
      expectAllKnown(c.personIds, personIds, c.id)
  })

  it("ships every snapshot and the Streeter PDF in public/", () => {
    for (const asset of SNAPSHOTS) {
      const file = join(PUBLIC_DIR, asset.src)
      expect(existsSync(file), asset.src).toBe(true)
      expect(statSync(file).size).toBeGreaterThan(10_000)
    }
    for (const doc of DOCUMENT_SOURCES) {
      expect(existsSync(join(PUBLIC_DIR, doc.href)), doc.href).toBe(true)
    }
  })

  it("keeps Perry Streeter's copyright notice verbatim", () => {
    expect(DOCUMENT_SOURCES[0].copyrightNotice).toBe(STREETER_COPYRIGHT_NOTICE)
    expect(STREETER_COPYRIGHT_NOTICE).toContain(
      "This document is Copyright 1999 by Perry Streeter. It may be freely redistributed in its entirety provided that this copyright notice is not removed. It may not be sold for profit or incorporated in commercial documents without the written permission of the copyright holder."
    )
  })
})

describe("generations and structure", () => {
  it("keeps generations within 0–7 with metadata for each", () => {
    for (const p of PEOPLE) {
      expect(Number.isInteger(p.generation)).toBe(true)
      expect(p.generation).toBeGreaterThanOrEqual(0)
      expect(p.generation).toBeLessThanOrEqual(7)
    }
    expect(GENERATION_META.map((g) => g.generation)).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7,
    ])
  })

  it("places every child one generation below its parents and partners together", () => {
    for (const l of PARENT_CHILD_LINKS) {
      const parent = getPersonById(l.parentId)
      const child = getPersonById(l.childId)
      expect(parent?.generation, `${l.parentId}>${l.childId}`).toBe(
        (child?.generation ?? 0) + 1
      )
    }
    for (const u of UNIONS) {
      const [a, b] = u.partnerIds.map(getPersonById)
      expect(a?.generation, u.id).toBe(b?.generation)
    }
  })

  it("connects every person to the family", () => {
    for (const p of PEOPLE) {
      if (p.isFocal) continue
      const connected =
        PARENT_CHILD_LINKS.some(
          (l) => l.childId === p.id || l.parentId === p.id
        ) || UNIONS.some((u) => u.partnerIds.includes(p.id))
      expect(connected, p.id).toBe(true)
    }
  })

  it("has exactly one focal person, Jared", () => {
    const focal = PEOPLE.filter((p) => p.isFocal)
    expect(ids(focal)).toEqual([FOCAL_PERSON_ID])
    expect(focal[0].generation).toBe(0)
  })

  it("marks exactly the direct ancestors (plus Kim) as ancestral core", () => {
    const ancestors = new Set(ids(getAncestorsOf(FOCAL_PERSON_ID)))
    for (const p of PEOPLE) {
      const expected =
        p.isFocal || ancestors.has(p.id) || p.id === "kim-murdough"
      expect(p.isAncestralCore, p.id).toBe(expected)
    }
  })

  it("labels each direct ancestor with its computed relationship", () => {
    for (const ancestor of getAncestorsOf(FOCAL_PERSON_ID)) {
      const side = getPedigreeSide(ancestor.id)
      expect(side, ancestor.id).not.toBeNull()
      expect(ancestor.relationToFocal, ancestor.id).toBe(
        ancestorRelation(side ?? "paternal", ancestor.generation, ancestor.sex)
      )
    }
    expect(getPersonById("kathryn-davis")?.relationToFocal).toBe(
      "Paternal 2× Great-Grandmother"
    )
    expect(getPersonById("a-okeeffe")?.relationToFocal).toBe(
      "Paternal 5× Great-Grandfather"
    )
  })
})

describe("privacy", () => {
  const living = PEOPLE.filter((p) => p.isLiving)
  const textOf = (p: Person) =>
    [
      p.name,
      p.shortName,
      p.datesDisplay,
      p.placesDisplay,
      p.occupation,
      p.summary,
      ...(p.bioNotes ?? []),
      ...(p.aliases ?? []),
    ]
      .filter(Boolean)
      .join("\n")

  it("exposes no email, phone or street address for living people", () => {
    for (const p of living) {
      const text = textOf(p)
      expect(text, p.id).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/)
      expect(text, p.id).not.toMatch(/\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/)
      expect(text, p.id).not.toMatch(
        /\b\d{1,5}\s+(?:[A-Z][a-z]+\.?\s+){1,3}(?:St|Street|Ave|Avenue|Rd|Road|Dr|Drive|Ln|Lane|Blvd|Ct|Court|Pl|Place|Way)\b/
      )
    }
  })

  it("never shows a living person's exact birth date", () => {
    for (const p of living) {
      expect(p.datesDisplay, p.id).toMatch(
        /^(Living|b\. (c\. )?\d{4} · Living|b\. May 2000)$/
      )
      expect(textOf(p), p.id).not.toMatch(
        /\b\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (19[4-9]\d|20\d\d)\b/
      )
      expect(p.deathYear, p.id).toBeUndefined()
    }
  })

  it("only gives living birth years already public in the 1950 census (or Jared's)", () => {
    const allowed = new Set([
      "jared-brian-dean",
      "linda-a-green",
      "barbara-ann-maulucci",
      "beatrice-quinn",
    ])
    for (const p of living) {
      if (p.birthYear !== undefined) expect(allowed.has(p.id), p.id).toBe(true)
    }
  })
})

describe("graph traversal", () => {
  it("finds Jared's parents", () => {
    expect(ids(getParentsOf(FOCAL_PERSON_ID))).toEqual([
      "brian-david-dean",
      "michelle-marie-murdough",
    ])
  })

  it("finds David's parents and grandmother", () => {
    expect(ids(getParentsOf("david-phillip-dean"))).toEqual([
      "george-dean",
      "kathryn-irene-davis",
    ])
    expect(ids(getParentsOf("kathryn-irene-davis"))).toEqual([
      "father-of-irene-davis",
      "kathryn-davis",
    ])
    expect(ids(getSiblingsOf("david-phillip-dean"))).toEqual([
      "kathryn-kay-wall",
    ])
  })

  it("finds Robert C. Murdough's parents and brothers", () => {
    expect(ids(getParentsOf("robert-c-murdough"))).toEqual([
      "roy-b-murdough-sr",
      "ruth-murdough",
    ])
    expect(ids(getSiblingsOf("robert-c-murdough")).sort()).toEqual([
      "kenneth-r-murdough",
      "roy-b-murdough-jr",
    ])
  })

  it("links Paul Maulucci and Bridget Pelosi to Daniel Rocco Maulucci", () => {
    expect(ids(getChildrenOf("paul-maulucci"))).toContain(
      "daniel-rocco-maulucci"
    )
    expect(ids(getChildrenOf("bridget-pelosi"))).toContain(
      "daniel-rocco-maulucci"
    )
    expect(ids(getParentsOf("paul-maulucci"))).toEqual([
      "donato-tony-maulucci",
      "rose-maulucci",
    ])
  })

  it("treats Dan Cleveland and Valerie as Linda's half-siblings with an unproven father", () => {
    expect(ids(getSiblingsOf("linda-a-green"))).toEqual([
      "dan-cleveland",
      "valerie",
    ])
    expect(getSiblingsOf("linda-a-green", { includeHalf: false })).toEqual([])
    expect(isHalfSibling("linda-a-green", "dan-cleveland")).toBe(true)
    expect(isHalfSibling("linda-a-green", "valerie")).toBe(true)
    expect(ids(getSiblingsOf("dan-cleveland", { includeHalf: false }))).toEqual(
      ["valerie"]
    )
    for (const childId of ["dan-cleveland", "valerie"]) {
      const vicLink = PARENT_CHILD_LINKS.find(
        (l) => l.parentId === "vic-i-cleveland" && l.childId === childId
      )
      expect(vicLink?.confidence, childId).toBe("likely")
      expect(vicLink?.note, childId).toBe("Probable / unproven")
    }
    const valerie = getPersonById("valerie")
    expect(valerie?.status).toBe("proven")
    expect(valerie?.isLiving).toBe(true)
    expect(valerie?.generation).toBe(2)
    expect(valerie?.birthYear).toBeUndefined()
  })

  it("records Linda's legal maiden name as Greene without breaking her URL", () => {
    const linda = getPersonById("linda-a-green")
    expect(linda?.name).toBe("Linda A. Greene")
    expect(linda?.maidenName).toBe("Greene")
    expect(linda?.aliases).toContain("Linda A. Green")
    expect(linda?.sourceIds).toContain("src-ny-marriage-index-1964-p1026")
    expect(ids(searchPeople("Linda Greene"))[0]).toBe("linda-a-green")
    expect(ids(searchPeople("Linda Green"))[0]).toBe("linda-a-green")
  })

  it("dates both Kieff marriages and keeps the Murdough–Kemp date", () => {
    const vicMargaret = UNIONS.find((u) => u.id === "u-vic-margaret")
    expect(vicMargaret?.dateDisplay).toBe("12 Dec 1953")
    expect(vicMargaret?.place).toBe("Canisteo, NY")
    expect(vicMargaret?.label).toBe("2nd m. · 1953")
    expect(UNIONS.find((u) => u.id === "u-robert-lois")?.dateDisplay).toBe(
      "24 Nov 1939"
    )
  })

  it("models every child of Rev. David and Susan Maulucci with a spouse", () => {
    const children = getChildrenOf("david-daniel-maulucci")
    expect(children).toHaveLength(8)
    for (const child of children) {
      expect(getPartnersOf(child.id), child.id).toHaveLength(1)
      expect(child.relationToFocal).toBe("First Cousin Once Removed")
    }
  })

  it("models Michelle's and Brian's newly proven first cousins", () => {
    expect(ids(getChildrenOf("diana-gabioud"))).toEqual([
      "daniel-kazmierczak",
      "scott-kazmierczak",
    ])
    expect(ids(getPartnersOf("scott-kazmierczak"))).toEqual([
      "karen-kazmierczak",
    ])
    expect(ids(getChildrenOf("beatrice-quinn"))).toEqual(["jessica-manns"])
    expect(ids(getParentsOf("jessica-manns"))).toEqual([
      "john-quinn",
      "beatrice-quinn",
    ])
    expect(ids(getPartnersOf("jessica-manns"))).toEqual(["dan-manns"])
    for (const [cousin, spouse] of [
      ["peter-wall", "lisa-wall"],
      ["mary-lindeman", "david-lindeman"],
      ["monica-ogorzalek", "shane-ogorzalek"],
      ["andrew-wall", "kate-wall"],
    ]) {
      expect(ids(getPartnersOf(cousin))).toEqual([spouse])
    }
  })

  it("proves all nine children of Ben and Helen Murdough", () => {
    const children = getChildrenOf("roy-b-murdough-jr")
    expect(children).toHaveLength(9)
    expect(ids(children)).toContain("deborah-jane-murdough")
    for (const child of children) {
      expect(child.status, child.id).toBe("proven")
      expect(child.generation).toBe(2)
      expect(child.relationToFocal).toBe("First Cousin Twice Removed")
    }
    expect(
      PARENT_CHILD_LINKS.filter(
        (l) => l.parentId === "roy-b-murdough-jr"
      ).every((l) => l.confidence === "proven")
    ).toBe(true)
  })

  it("notes that cousin Charles is not Maria's son", () => {
    expect(ids(getParentsOf("charles-murdough-cousin"))).toEqual([
      "charles-r-murdough",
    ])
    expect(
      PARENT_CHILD_LINKS.find((l) => l.childId === "charles-murdough-cousin")
        ?.note
    ).toBe("Mother not Maria")
  })

  it("traces Jared to the earliest ancestor in County Cork", () => {
    const ancestors = getAncestorsOf(FOCAL_PERSON_ID)
    expect(ids(ancestors)).toContain("a-okeeffe")
    expect(isDirectAncestor("a-okeeffe")).toBe(true)
    expect(isDirectAncestor("kim-murdough")).toBe(false)
    expect(getPedigreeSide("lois-m-kemp")).toBe("maternal")
    expect(getPedigreeSide("lester-green")).toBe("paternal")
  })

  it("returns partners, evidence and quests for a person", () => {
    expect(ids(getPartnersOf("charles-k-murdough")).sort()).toEqual([
      "barbara-ann-maulucci",
      "kim-murdough",
    ])
    expect(ids(getPartnersOf("margaret-teresa-kieff")).sort()).toEqual([
      "lester-green",
      "vic-i-cleveland",
    ])
    expect(
      getSnapshotsForPerson("david-phillip-dean").map((s) => s.id)
    ).toContain("snap-1950-hornell-dean")
    expect(getSourcesForPerson("roy-b-murdough-sr").map((s) => s.id)).toContain(
      "src-buffalo-directory-1934"
    )
    const quests = getQuestsForPerson("lester-green")
    expect(quests[0].priority).toBe(1)
    expect(quests.map((q) => q.priority)).toEqual(
      [...quests.map((q) => q.priority)].sort((a, b) => a - b)
    )
  })

  it("searches case-, accent- and punctuation-insensitively", () => {
    expect(ids(searchPeople("okeeffe"))[0]).toBe("dennis-okeeffe")
    expect(ids(searchPeople("Lester L. Greene"))[0]).toBe("lester-green")
    expect(ids(searchPeople("david dean"))[0]).toBe("david-phillip-dean")
    expect(ids(searchPeople("kieff")).length).toBeGreaterThan(8)
    expect(searchPeople("   ")).toEqual([])
    expect(searchPeople("zzz-nobody")).toEqual([])
  })

  it("computes consistent stats", () => {
    const stats = computeTreeStats()
    expect(stats.total).toBe(PEOPLE.length)
    expect(stats.proven + stats.likely + stats.unknown).toBe(stats.total)
    expect(stats.core + stats.extended).toBe(stats.total)
    expect(Object.values(stats.coreByStatus).reduce((a, b) => a + b, 0)).toBe(
      stats.core
    )
    expect(Object.values(stats.byBranch).reduce((a, b) => a + b, 0)).toBe(
      stats.total
    )
    expect(stats.generations).toBe(8)
    expect(stats.earliestBirthYear).toBe(1786)
    expect(stats.snapshots).toBe(SNAPSHOTS.length)
  })
})

describe("card text", () => {
  it("never needs to clip a label", () => {
    for (const p of PEOPLE) {
      const label = getCardLabel(p)
      const sub = lifespanLabel(p)
      expect(label.length, p.id).toBeLessThanOrEqual(CARD_LABEL_MAX_CHARS)
      const width = estimateCardWidth(label, sub)
      expect(width).toBeLessThan(LAYOUT_METRICS.cardMaxWidth)
      const pad = 2 * LAYOUT_METRICS.cardPaddingX
      expect(
        label.length * LAYOUT_METRICS.labelCharWidth + pad
      ).toBeLessThanOrEqual(width)
      expect(
        sub.length * LAYOUT_METRICS.subLabelCharWidth + pad
      ).toBeLessThanOrEqual(width)
    }
  })

  it("sizes cards so the relation line never truncates", () => {
    const m = LAYOUT_METRICS
    for (const includeExtended of [false, true]) {
      for (const n of computeFamilyTreeLayout({ includeExtended }).nodes) {
        const relation = n.person.relationToFocal
        expect(
          relation.length * m.relationCharWidth +
            m.relationIndent +
            2 * m.cardPaddingX,
          n.id
        ).toBeLessThanOrEqual(n.width)
        expect(n.width, n.id).toBeLessThan(m.cardMaxWidth)
      }
    }
  })

  it("uses compact lifespans", () => {
    expect(
      lifespanLabel(getPersonById("legouri-michael-kieff") as Person)
    ).toBe("1884–1961")
    expect(lifespanLabel(getPersonById("robert-c-murdough") as Person)).toBe(
      "c. 1911–1982"
    )
    expect(lifespanLabel(getPersonById("father-of-lois-kemp") as Person)).toBe(
      "Not yet identified"
    )
    expect(lifespanLabel(getPersonById("linda-a-green") as Person)).toBe(
      "b. 1945 · Living"
    )
    expect(lifespanLabel(getPersonById("diana-gabioud") as Person)).toBe(
      "c. 1940–2019"
    )
    expect(lifespanLabel(getPersonById("john-quinn") as Person)).toBe(
      "d. c. 2004–05"
    )
  })
})

const overlaps = (a: LayoutNode, b: LayoutNode) =>
  a.x < b.x + b.width &&
  b.x < a.x + a.width &&
  a.y < b.y + b.height &&
  b.y < a.y + a.height

function checkLayout(layout: FamilyTreeLayout, expected: Array<Person>) {
  const { nodes, canvasWidth, canvasHeight } = layout
  expect(ids(nodes.map((n) => n.person)).sort()).toEqual(ids(expected).sort())

  for (const n of nodes) {
    for (const v of [n.x, n.y, n.width, n.height, n.centerX, n.centerY]) {
      expect(Number.isFinite(v), n.id).toBe(true)
    }
    expect(n.x, n.id).toBeGreaterThanOrEqual(0)
    expect(n.y, n.id).toBeGreaterThanOrEqual(0)
    expect(n.x + n.width, n.id).toBeLessThanOrEqual(canvasWidth)
    expect(n.y + n.height, n.id).toBeLessThanOrEqual(canvasHeight)
    expect(n.width).toBeGreaterThanOrEqual(210)
    expect(n.height).toBeGreaterThanOrEqual(76)
  }

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      expect(
        overlaps(nodes[i], nodes[j]),
        `${nodes[i].id} × ${nodes[j].id}`
      ).toBe(false)
    }
  }

  // Horizontal gaps inside each row respect the minimum spacing.
  const rows = new Map<number, Array<LayoutNode>>()
  for (const n of nodes) rows.set(n.row, [...(rows.get(n.row) ?? []), n])
  for (const row of rows.values()) {
    const sorted = [...row].sort((a, b) => a.x - b.x)
    expect(sorted.map((n) => n.order)).toEqual(sorted.map((_, i) => i))
    for (let i = 1; i < sorted.length; i++) {
      const gap = sorted[i].x - (sorted[i - 1].x + sorted[i - 1].width)
      expect(gap).toBeGreaterThanOrEqual(LAYOUT_METRICS.coupleGap - 0.05)
    }
  }

  expect(layout.metrics.rowHeight).toBeGreaterThanOrEqual(140)
  const byId = new Map(nodes.map((n) => [n.id, n]))

  // Oldest generation on top.
  for (const n of nodes) {
    expect(n.row).toBe(
      layout.generationBands.findIndex((b) => b.generation === n.generation)
    )
  }

  for (const u of layout.unionConnectors) {
    const left = byId.get(u.leftId) as LayoutNode
    const right = byId.get(u.rightId) as LayoutNode
    expect(left.row, u.unionId).toBe(right.row)
    expect(right.order - left.order, `${u.unionId} partners adjacent`).toBe(1)
    expect(u.to.x - u.from.x).toBeGreaterThanOrEqual(
      LAYOUT_METRICS.coupleGap - 0.05
    )
    expect(u.from.x).toBeCloseTo(left.x + left.width, 1)
    expect(u.to.x).toBeCloseTo(right.x, 1)
    expect(u.path).toMatch(/^M [\d.]+ [\d.]+ H [\d.]+$/)
  }

  for (const c of layout.parentChildConnectors) {
    const child = byId.get(c.childId) as LayoutNode
    const parent = byId.get(c.parentIds[0]) as LayoutNode
    expect(parent.row + 1, c.id).toBe(child.row)
    expect(c.busY).toBeGreaterThan(parent.y + parent.height)
    expect(c.busY).toBeLessThan(child.y)
    expect(c.target).toEqual({ x: child.centerX, y: child.y })
    for (const p of c.points) {
      expect(Number.isFinite(p.x) && Number.isFinite(p.y)).toBe(true)
      expect(p.x).toBeGreaterThanOrEqual(0)
      expect(p.x).toBeLessThanOrEqual(canvasWidth)
      expect(p.y).toBeLessThanOrEqual(canvasHeight)
    }
    // Orthogonal: each segment is horizontal or vertical.
    for (let i = 1; i < c.points.length; i++) {
      const a = c.points[i - 1]
      const b = c.points[i]
      expect(a.x === b.x || a.y === b.y).toBe(true)
    }
    expect(c.stroke).toBe(
      c.confidence === "proven"
        ? "solid"
        : c.confidence === "likely"
          ? "dashed"
          : "dotted"
    )
  }

  // Every included parent-child link is drawn.
  const included = new Set(nodes.map((n) => n.id))
  const drawn = new Set(
    layout.parentChildConnectors.flatMap((c) =>
      c.parentIds.map((p) => `${p}>${c.childId}`)
    )
  )
  for (const l of PARENT_CHILD_LINKS) {
    if (included.has(l.parentId) && included.has(l.childId)) {
      expect(
        drawn.has(`${l.parentId}>${l.childId}`),
        `${l.parentId}>${l.childId}`
      ).toBe(true)
    }
  }

  // Bands tile the canvas in order.
  layout.generationBands.forEach((band, i) => {
    expect(band.row).toBe(i)
    if (i > 0) {
      const prev = layout.generationBands[i - 1]
      expect(band.y).toBe(prev.y + prev.height)
      expect(band.generation).toBeLessThan(prev.generation)
    }
  })
}

describe.each([
  ["core", false],
  ["extended", true],
] as const)("family tree layout (%s)", (_name, includeExtended) => {
  const layout = computeFamilyTreeLayout({ includeExtended })
  const expected = PEOPLE.filter((p) => includeExtended || p.isAncestralCore)

  it("places every card inside the canvas with zero overlaps", () => {
    checkLayout(layout, expected)
  })

  it("settles: more relaxation never keeps widening the canvas", () => {
    const again = buildFamilyTreeLayout({ includeExtended })
    expect(again.canvasWidth).toBe(layout.canvasWidth)
    expect(layout.canvasWidth).toBeLessThan(includeExtended ? 14000 : 4000)
  })

  it("is deterministic", () => {
    expect(buildFamilyTreeLayout({ includeExtended })).toEqual(layout)
    expect(computeFamilyTreeLayout({ includeExtended })).toBe(layout)
  })

  it("puts Jared in the bottom row and the earliest ancestors on top", () => {
    const jared = layout.nodes.find((n) => n.id === FOCAL_PERSON_ID)
    expect(jared?.row).toBe(layout.generationBands.length - 1)
    expect(layout.nodes.find((n) => n.id === "a-okeeffe")?.row).toBe(0)
  })

  it("keeps the paternal line left of the maternal line", () => {
    const x = (id: string) =>
      layout.nodes.find((n) => n.id === id)?.centerX ?? NaN
    expect(x("brian-david-dean")).toBeLessThan(x("michelle-marie-murdough"))
    expect(x("david-phillip-dean")).toBeLessThan(x("linda-a-green"))
    expect(x("linda-a-green")).toBeLessThan(x("charles-k-murdough"))
    expect(x("charles-k-murdough")).toBeLessThan(x("barbara-ann-maulucci"))
    expect(x("kim-murdough")).toBeLessThan(x("charles-k-murdough"))
  })

  it("styles marriages, divorces, separations and step lines", () => {
    const byUnion = new Map(layout.unionConnectors.map((u) => [u.unionId, u]))
    expect(byUnion.get("u-charles-barbara")?.marker?.kind).toBe("divorce")
    expect(byUnion.get("u-charles-kim")?.stroke).toBe("dotted")
    expect(byUnion.get("u-george-irene")?.marker?.kind).toBe("separation")
    expect(byUnion.get("u-david-linda")?.stroke).toBe("solid")
    expect(byUnion.get("u-kemp-parents")?.stroke).toBe("dotted")
  })
})

interface FamilyWires {
  key: string
  row: number
  busY: number
  /** Horizontal extent of the sibling bus (stem and child drops). */
  min: number
  max: number
  verticals: Array<{ x: number; y0: number; y1: number; what: string }>
}

/** Groups connectors into families: one stem, one bus, n child drops. */
function familyWires(layout: FamilyTreeLayout): Array<FamilyWires> {
  const rowOf = new Map(layout.nodes.map((n) => [n.id, n.row]))
  const families = new Map<string, FamilyWires>()
  for (const c of layout.parentChildConnectors) {
    const key = c.unionId ?? c.parentIds[0]
    let fam = families.get(key)
    if (!fam) {
      fam = {
        key,
        row: rowOf.get(c.parentIds[0]) ?? -1,
        busY: c.busY,
        min: c.source.x,
        max: c.source.x,
        verticals: [
          { x: c.source.x, y0: c.source.y, y1: c.busY, what: "stem" },
        ],
      }
      families.set(key, fam)
    }
    fam.min = Math.min(fam.min, c.target.x)
    fam.max = Math.max(fam.max, c.target.x)
    fam.verticals.push({
      x: c.target.x,
      y0: c.busY,
      y1: c.target.y,
      what: c.childId,
    })
  }
  return [...families.values()]
}

describe.each([
  ["core", false],
  ["extended", true],
] as const)("connector integrity (%s)", (_name, includeExtended) => {
  const layout = computeFamilyTreeLayout({ includeExtended })
  const families = familyWires(layout)

  it("has zero card-to-card overlaps", () => {
    const { nodes } = layout
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        expect(
          overlaps(nodes[i], nodes[j]),
          `${nodes[i].id} × ${nodes[j].id}`
        ).toBe(false)
      }
    }
  })

  it("never crosses a drop stem or child drop over another family's bus", () => {
    for (const a of families) {
      for (const b of families) {
        if (a === b || a.row !== b.row) continue
        for (const v of a.verticals) {
          const spansBusY = v.y0 < b.busY && b.busY < v.y1
          const withinBus = b.min - 0.5 <= v.x && v.x <= b.max + 0.5
          expect(
            spansBusY && withinBus,
            `${a.key} ${v.what} @${v.x} × ${b.key} bus [${b.min}, ${b.max}]`
          ).toBe(false)
        }
      }
    }
  })

  it("gives every family in a row gap its own horizontal interval", () => {
    const byRow = new Map<number, Array<FamilyWires>>()
    for (const f of families) byRow.set(f.row, [...(byRow.get(f.row) ?? []), f])
    for (const list of byRow.values()) {
      const sorted = [...list].sort((a, b) => a.min - b.min)
      for (let i = 1; i < sorted.length; i++) {
        expect(
          sorted[i].min - sorted[i - 1].max,
          `${sorted[i - 1].key} | ${sorted[i].key}`
        ).toBeGreaterThanOrEqual(LAYOUT_METRICS.familySpanGap - 0.5)
      }
    }
  })

  it("keeps union label pills clear of every bus line and card", () => {
    const m = LAYOUT_METRICS
    const byId = new Map(layout.nodes.map((n) => [n.id, n]))
    const labelled = layout.unionConnectors.filter(
      (u) => u.label && u.label !== "m."
    )
    expect(labelled.length).toBeGreaterThan(0)
    for (const u of labelled) {
      const left = byId.get(u.leftId) as LayoutNode
      const top = left.y + left.height + layout.metrics.unionLabelOffset
      const bottom = top + layout.metrics.unionLabelHeight
      // Generous width estimate for a 10px mono pill with padding.
      const half = ((u.label ?? "").length * 6.2 + 14) / 2
      for (const f of families) {
        if (f.row !== left.row) continue
        expect(
          f.busY - bottom,
          `${u.unionId} vs ${f.key} bus`
        ).toBeGreaterThanOrEqual(m.unionLabelClearance - 0.5)
      }
      for (const n of layout.nodes) {
        const hit =
          u.mid.x - half < n.x + n.width &&
          n.x < u.mid.x + half &&
          top < n.y + n.height &&
          n.y < bottom
        expect(hit, `${u.unionId} pill × ${n.id}`).toBe(false)
      }
    }
  })
})

describe("extended layout specifics", () => {
  const layout = computeFamilyTreeLayout({ includeExtended: true })

  it("draws Dan Cleveland's bracket dashed with the unproven note", () => {
    const c = layout.parentChildConnectors.find(
      (p) => p.childId === "dan-cleveland"
    )
    expect(c?.stroke).toBe("dashed")
    expect(c?.note).toContain("Probable / unproven")
    expect(c?.unionId).toBe("u-vic-margaret")
  })

  it("draws Valerie's bracket dashed from Margaret and Vic's union", () => {
    const c = layout.parentChildConnectors.find((p) => p.childId === "valerie")
    expect(c?.stroke).toBe("dashed")
    expect(c?.unionId).toBe("u-vic-margaret")
    expect(c?.note).toContain("Probable / unproven")
  })

  it("draws cousin Charles from Charles R. alone", () => {
    const c = layout.parentChildConnectors.find(
      (p) => p.childId === "charles-murdough-cousin"
    )
    expect(c?.parentIds).toEqual(["charles-r-murdough"])
    expect(c?.note).toBe("Mother not Maria")
  })

  it("keeps different families on different sibling-bus lanes when their spans overlap", () => {
    const rowOf = new Map(layout.nodes.map((n) => [n.id, n.row]))
    const families = new Map<
      string,
      { row: number; min: number; max: number; y: number }
    >()
    for (const c of layout.parentChildConnectors) {
      const key = c.unionId ?? c.parentIds[0]
      const fam = families.get(key) ?? {
        row: rowOf.get(c.parentIds[0]) ?? -1,
        min: Infinity,
        max: -Infinity,
        y: c.busY,
      }
      fam.min = Math.min(fam.min, c.source.x, c.target.x)
      fam.max = Math.max(fam.max, c.source.x, c.target.x)
      expect(c.busY, key).toBe(fam.y)
      families.set(key, fam)
    }
    const list = [...families.entries()]
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const [ka, a] = list[i]
        const [kb, b] = list[j]
        if (a.row !== b.row || a.y !== b.y) continue
        expect(a.max < b.min || b.max < a.min, `${ka} vs ${kb}`).toBe(true)
      }
    }
  })
})
