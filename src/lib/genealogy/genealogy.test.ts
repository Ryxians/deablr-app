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
  portraitAllowance,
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

  it("gives every open quest somewhere to click through to", () => {
    for (const q of RESEARCH_QUESTS.filter((x) => x.status !== "done")) {
      const clickable = (q.links?.length ?? 0) + (q.sourceIds?.length ?? 0)
      expect(clickable, q.id).toBeGreaterThan(0)
      const urls = (q.links ?? []).map((l) => l.url)
      expect(new Set(urls).size, `${q.id} duplicate links`).toBe(urls.length)
      for (const l of q.links ?? []) {
        expect(l.label.trim(), q.id).not.toBe("")
        expect(l.url, `${q.id}: ${l.label}`).toMatch(/^https:\/\/[^/\s]+\//)
      }
    }
  })

  it("records the Andover News obituaries and the county they lost", () => {
    const quest = (id: string) => RESEARCH_QUESTS.find((q) => q.id === id)
    const url = (id: string) => ONLINE_SOURCES.find((s) => s.id === id)?.url
    expect(url("src-andover-news-1890-patrick-dean")).toBe(
      "https://nyshistoricnewspapers.org/?a=d&d=andn18900212-01.1.3"
    )
    expect(url("src-andover-news-1897-bridget-dean")).toBe(
      "https://nyshistoricnewspapers.org/?a=d&d=andn18970825-01.1.1"
    )
    expect(quest("q-andover-news-obituaries")?.status).toBe("done")
    // The county is unreadable on the film, so it stays an open lead.
    const county = quest("q-bridget-obituary-county")
    expect(county?.status).toBe("open")
    expect(county?.goal).toContain('"She was born in County"')
    // Found on Old Fulton NY Post Cards in the Dec 2026 deep dive.
    expect(quest("q-teresa-dean-obituary")?.status).toBe("done")
    const bridget = getPersonById("bridget-omalley")
    expect(bridget?.datesDisplay).toBe("c. 1815 – 21 Aug 1897")
    expect(bridget?.bioNotes?.join(" ")).toContain("county name falls")
    expect(getPersonById("patrick-dean")?.summary).toContain(
      "Mrs. Rourke of Hornellsville"
    )
  })

  it("crops every tree portrait from a family photo of that person", () => {
    const withPortrait = PEOPLE.filter((p) => p.portrait)
    expect(withPortrait.length).toBeGreaterThan(0)
    for (const p of withPortrait) {
      const src = p.portrait?.src ?? ""
      expect(src, p.id).toBe(`/genealogy/portraits/${p.id}.jpg`)
      expect(existsSync(join(PUBLIC_DIR, src)), src).toBe(true)
      const photo = SNAPSHOTS.find((s) => s.id === p.portrait?.snapshotId)
      expect(photo?.kind, p.id).toBe("photo")
      expect(photo?.personIds, p.id).toContain(p.id)
    }
    for (const photo of SNAPSHOTS.filter((s) => s.kind === "photo")) {
      // Every family photo says where it came from.
      expect(photo.credit, photo.id).toBeTruthy()
      if (photo.sourceIds?.includes("src-maulucci-made-blog")) {
        expect(photo.credit, photo.id).toContain("Nicholas Maulucci")
        expect(photo.originalUrl, photo.id).toBe(
          "https://rhapsodyinbluejeans.com/2016/04/30/maulucci-made/"
        )
      }
    }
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

  it("never shows a Social Security number anywhere", () => {
    const everything = JSON.stringify([
      PEOPLE,
      UNIONS,
      PARENT_CHILD_LINKS,
      SNAPSHOTS,
      ONLINE_SOURCES,
      DOCUMENT_SOURCES,
      TRANSCRIPTIONS,
      RESEARCH_QUESTS,
      SAME_NAME_WARNINGS,
      RESEARCH_LOG,
      EDITORIAL_CALLOUTS,
    ])
    // Find a Grave memorial and photo ids, newspapers.com page ids and
    // National Archives catalog ids are
    // nine digits long but are not SSNs. Only these exact ids, and only
    // inside those sites' URLs, are exempt: any other nine-digit number,
    // in a URL or in display text, still fails.
    const RECORD_IDS = new Set([
      "136919000", // Find a Grave memorial and headstone photo: Lester
      "136919007", // Find a Grave memorial: Thelma
      "202637532", // Burlington Free Press, 25 Aug 1998, p. 1
      "202656721", // Burlington Free Press, 29 Aug 1998, p. 13
      "202562806", // Burlington Free Press, 3 Sep 1998, p. 1
      "202563134", // Burlington Free Press, 3 Sep 1998, p. 10
      "546736808", // Bennington Banner, 3 Sep 1998, p. 3
      "202565709", // Burlington Free Press, 4 Sep 1998, p. 1
      "834147243", // Valley News, 5 Sep 1998, p. 1
      "845825980", // News and Citizen, 10 Sep 1998, p. 1
      "535409370", // Rutland Herald, 16 Jun 1999, p. 14
      "218609171", // Find a Grave memorial: Elizabeth (Cleary) Clarke
      "260476290", // National Archives catalog: John Cislo's 1942 draft card
      "260305120", // National Archives catalog: Stanley Zacharyasz's draft card
      "133545646", // National Archives catalog: 1940 census, ED 64-130
    ])
    const RECORD_URL =
      /https:\/\/(?:www\.findagrave\.com\/memorial\/|images\.findagrave\.com\/photos\/\d{4}\/\d{3}\/|www\.newspapers\.com\/image\/|catalog\.archives\.gov\/id\/)(\d{9})(?!\d)/g
    const exempted = [...everything.matchAll(RECORD_URL)].map((m) => m[1])
    for (const id of exempted) expect(RECORD_IDS.has(id), id).toBe(true)
    expect(new Set(exempted)).toEqual(RECORD_IDS)
    const rest = everything.replace(RECORD_URL, "")
    expect(rest).not.toMatch(/\b\d{3}-\d{2}-\d{4}\b/)
    expect(rest).not.toMatch(/(?<!\d)\d{9}(?!\d)/)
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
    // Paul's 1888 Accadia birth act names his mother; Rose was his stepmother.
    expect(ids(getParentsOf("paul-maulucci"))).toEqual([
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
    ])
    expect(getPersonById("rose-maulucci")?.isAncestralCore).toBe(false)
    expect(getPersonById("donato-tony-maulucci")?.status).toBe("proven")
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

  it("identifies Lester Lavern Greene without breaking his URL", () => {
    const lester = getPersonById("lester-green")
    expect(lester?.name).toBe("Lester Lavern Greene")
    expect(lester?.shortName).toBe("Lester L. Greene")
    expect(lester?.birthYear).toBe(1918)
    expect(lester?.deathYear).toBe(1998)
    // Both recorded death dates are shown, and the coverage explains them:
    // he died on 22 Aug and was found on 23 Aug.
    expect(lester?.datesDisplay).toBe(
      "28 May 1918 – 22 Aug 1998 (found 23 Aug)"
    )
    expect(lester?.summary).toContain("ASN 32282417")
    expect(lester?.aliases).toEqual(
      expect.arrayContaining(["Lester L. Greene", "Mr. Greene"])
    )
    expect(ids(searchPeople("Lester Lavern"))[0]).toBe("lester-green")
    expect(ids(searchPeople("Lester Green"))[0]).toBe("lester-green")
  })

  it("gives Lester proven parents, a brother and a proven link to Linda", () => {
    expect(ids(getParentsOf("lester-green"))).toEqual([
      "elmer-r-greene",
      "edythe-cora-wheaton",
    ])
    expect(ids(getSiblingsOf("lester-green"))).toEqual([
      "montrose-clinton-greene",
    ])
    expect(isHalfSibling("lester-green", "montrose-clinton-greene")).toBe(false)
    expect(ids(getChildrenOf("elmer-r-greene"))).toEqual([
      "lester-green",
      "montrose-clinton-greene",
    ])
    const greeneParentLinks = PARENT_CHILD_LINKS.filter((link) =>
      ["elmer-r-greene", "edythe-cora-wheaton"].includes(link.parentId)
    )
    expect(greeneParentLinks).toHaveLength(4)
    for (const l of greeneParentLinks) {
      expect(l.confidence, `${l.parentId}>${l.childId}`).toBe("proven")
      expect(l.unionId).toBe("u-elmer-edythe")
    }
    expect(UNIONS.find((u) => u.id === "u-elmer-edythe")?.confidence).toBe(
      "proven"
    )

    const lindaLinks = PARENT_CHILD_LINKS.filter(
      (l) => l.childId === "linda-a-green"
    )
    // The 1941 wedding report and the 1945–46 "daughter Linda" items prove it.
    expect(
      lindaLinks.find((l) => l.parentId === "lester-green")?.confidence
    ).toBe("proven")
    expect(
      lindaLinks.find((l) => l.parentId === "margaret-teresa-kieff")?.confidence
    ).toBe("proven")
    const first = UNIONS.find((u) => u.id === "u-lester-margaret")
    expect(first?.confidence).toBe("proven")
    expect(first?.type).toBe("separated")
    expect(first?.dateDisplay).toBe("17 May 1941")
    expect(first?.place).toContain("Wellsville")

    for (const id of [
      "lester-green",
      "elmer-r-greene",
      "edythe-cora-wheaton",
      "montrose-clinton-greene",
    ]) {
      expect(getPersonById(id)?.status, id).toBe("proven")
      expect(getPersonById(id)?.isLiving, id).toBe(false)
    }
    expect(
      RESEARCH_QUESTS.find((q) => q.id === "q-lester-pa-marriage")?.status
    ).toBe("done")
  })

  it("places Lester's parents as Jared's paternal 2× great-grandparents", () => {
    const ancestors = ids(getAncestorsOf(FOCAL_PERSON_ID))
    expect(ancestors).toEqual(
      expect.arrayContaining(["elmer-r-greene", "edythe-cora-wheaton"])
    )
    expect(ancestors).not.toContain("montrose-clinton-greene")
    expect(getPersonById("elmer-r-greene")?.relationToFocal).toBe(
      "Paternal 2× Great-Grandfather"
    )
    expect(getPersonById("edythe-cora-wheaton")?.relationToFocal).toBe(
      "Paternal 2× Great-Grandmother"
    )
    expect(getPedigreeSide("elmer-r-greene")).toBe("paternal")
    expect(getPersonById("montrose-clinton-greene")?.isAncestralCore).toBe(
      false
    )
    expect(getPersonById("montrose-clinton-greene")?.relationToFocal).toBe(
      "Great-Great-Uncle"
    )
    // Lester's grandparents are now on the tree (Dec 2026 deep dive).
    expect(ids(getParentsOf("edythe-cora-wheaton"))).toEqual([
      "clinton-a-wheaton",
      "susan-e-hawley",
    ])
    expect(ids(getParentsOf("elmer-r-greene"))).toEqual([
      "oliver-montrose-green",
      "eunice-f-dickinson",
    ])
    expect(getPersonById("clinton-a-wheaton")?.relationToFocal).toBe(
      "Paternal 3× Great-Grandfather"
    )
    expect(getPersonById("edythe-cora-wheaton")?.summary).toContain(
      "Clinton A. Wheaton and Susan E. Hawley"
    )
  })

  it("links the new Greene evidence and quests to the right people", () => {
    const lesterSources = getSourcesForPerson("lester-green").map((s) => s.id)
    expect(lesterSources).toEqual(
      expect.arrayContaining([
        "src-ny-birth-index-1918",
        "src-ssa-application-lester",
        "src-ssa-death-lester",
        "src-wwii-enlistment-lester",
        "src-va-gravesite-lester",
        "src-ny-marriage-index-1938-1943",
      ])
    )
    expect(getSnapshotsForPerson("lester-green").map((s) => s.id)).toContain(
      "snap-1918-birth-index-lester-l-green"
    )
    expect(
      getSnapshotsForPerson("montrose-clinton-greene").map((s) => s.id)
    ).toContain("snap-1922-birth-index-montrose-c-green")
    expect(getSourcesForPerson("elmer-r-greene").map((s) => s.id)).toContain(
      "src-1950-census-andover-greene"
    )

    const questIdsFor = (id: string) => getQuestsForPerson(id).map((q) => q.id)
    expect(questIdsFor("lester-green")).toEqual(
      expect.arrayContaining([
        "q-lester-vt-death-certificate",
        "q-lester-pa-marriage",
        "q-east-orange-cemetery",
        "q-lester-10th-mountain",
      ])
    )
    expect(questIdsFor("edythe-cora-wheaton")).toContain(
      "q-edythe-greene-obituary"
    )
    expect(questIdsFor("montrose-clinton-greene")).toContain(
      "q-montrose-greene-obituary"
    )
    const tenth = RESEARCH_QUESTS.find((q) => q.id === "q-lester-10th-mountain")
    expect(tenth?.status).toBe("in-progress")
    expect(tenth?.goal).toContain("32282417")

    const common = SAME_NAME_WARNINGS.find(
      (w) => w.id === "warn-lester-green-common"
    )
    expect(common?.detail).toContain("Rochester")
    expect(
      RESEARCH_LOG.filter((e) => e.date === "2026-12-09").length
    ).toBeGreaterThan(0)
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

describe("the Dean line", () => {
  const DEAN_LINE = [
    "frank-b-dean",
    "margaret-shine",
    "michael-dean",
    "teresa-m-mccormick",
    "patrick-dean",
    "bridget-omalley",
  ]
  const DEAN_COLLATERALS = {
    "george-dean": ["teresa-ann-dean", "rita-l-dean"],
    "frank-b-dean": [
      "mary-e-dean",
      "harriet-t-dean",
      "james-p-dean",
      "anna-dean",
      "mack-j-dean",
    ],
    "michael-dean": [
      "bridget-dean",
      "mary-dean",
      "anthony-c-dean",
      "edward-dean",
      "ellen-dean",
      "bartley-dean",
    ],
  } as const
  const link = (parentId: string, childId: string) =>
    PARENT_CHILD_LINKS.find(
      (l) => l.parentId === parentId && l.childId === childId
    )

  it("identifies George as George Donald Dean without breaking his URL", () => {
    const george = getPersonById("george-dean")
    expect(george?.name).toBe("George Donald Dean")
    expect(george?.shortName).toBe("George D. Dean")
    expect(george?.status).toBe("proven")
    expect(george?.birthYear).toBe(1909)
    expect(george?.deathYear).toBe(1992)
    expect(george?.datesDisplay).toBe("17 Nov 1909 – 17 Aug 1992")
    expect(george?.summary).toContain("15490")
    expect(george?.summary).toContain("same marriage")
    expect(george?.summary).toContain("Richardson, Texas (ZIP 75080)")
    expect(george?.summary).toContain("family knowledge")
    // The old hedges are gone.
    const georgeText = JSON.stringify(george)
    expect(georgeText).not.toContain("almost certainly")
    expect(georgeText).not.toContain("stays Likely")
    expect(george?.bioNotes?.[0]).toMatch(
      /^From the family \(Dec 2026\): Brian, David's son, confirms/
    )
    expect(george?.bioNotes?.[0]).toContain("died in Texas")
    expect(george?.aliases).toContain("George Dean (1937 marriage index)")
    expect(ids(searchPeople("George Donald"))[0]).toBe("george-dean")
    expect(ids(searchPeople("George D. Dean"))[0]).toBe("george-dean")
    expect(getPersonById("george-dean")?.relationToFocal).toBe(
      "Paternal Great-Grandfather"
    )
  })

  it("records his death as 17 Aug 1992, never 7 Aug", () => {
    const warning = SAME_NAME_WARNINGS.find(
      (w) => w.id === "warn-george-donald-dean"
    )
    expect(warning?.detail).toContain("17 Aug 1992")
    expect(warning?.detail).toContain("Proven")
    expect(warning?.verdict).toBe("caution")
    const painted = ONLINE_SOURCES.find(
      (s) => s.id === "src-gate-of-heaven-andover"
    )
    expect(painted?.detail).toContain("17 Aug 1992")
    expect(painted?.url).toContain("web.archive.org/web/20250830185959")
    // No display text states 7 Aug 1992 as his death date.
    const display = JSON.stringify([
      PEOPLE,
      UNIONS,
      SAME_NAME_WARNINGS,
      RESEARCH_QUESTS,
      EDITORIAL_CALLOUTS,
    ])
    expect(display).not.toMatch(/(?<![\d/])7 Aug 1992/)
  })

  it("keeps the earlier run's wrong leads out of the data", () => {
    const everything = JSON.stringify([
      PEOPLE,
      UNIONS,
      PARENT_CHILD_LINKS,
      SNAPSHOTS,
      ONLINE_SOURCES,
      RESEARCH_QUESTS,
      SAME_NAME_WARNINGS,
      RESEARCH_LOG,
      EDITORIAL_CALLOUTS,
    ])
    expect(everything).not.toMatch(/\bDora\b/)
    expect(everything).not.toMatch(/5 months/)
    expect(everything).not.toMatch(/\bpage 31\b|\bp\. 31\b/)
  })

  it("draws George's links to Irene and their children as proven", () => {
    for (const child of ["david-phillip-dean", "kathryn-kay-wall"]) {
      expect(link("george-dean", child)?.confidence, child).toBe("proven")
      expect(link("george-dean", child)?.note, child).toBeUndefined()
      expect(link("kathryn-irene-davis", child)?.confidence, child).toBe(
        "proven"
      )
    }
    const union = UNIONS.find((u) => u.id === "u-george-irene")
    expect(union?.confidence).toBe("proven")
    expect(union?.note).toContain("George Donald Dean")
    expect(union?.note).toContain("Richardson, Texas")
    expect(union?.type).toBe("separated")
    expect(union?.dateDisplay).toBe("17 Apr 1937")
    expect(union?.note).toContain("15490")
  })

  it("proves each parent link above George by census or obituary", () => {
    expect(ids(getParentsOf("george-dean"))).toEqual([
      "frank-b-dean",
      "margaret-shine",
    ])
    expect(ids(getParentsOf("frank-b-dean"))).toEqual([
      "michael-dean",
      "teresa-m-mccormick",
    ])
    expect(ids(getParentsOf("michael-dean"))).toEqual([
      "patrick-dean",
      "bridget-omalley",
    ])
    // No parents above Patrick and Bridget; his brother Anthony's 1901
    // obituary makes County Mayo their likely home.
    expect(getParentsOf("patrick-dean")).toEqual([])
    expect(getParentsOf("bridget-omalley")).toEqual([])
    expect(getPersonById("patrick-dean")?.bioNotes?.[0]).toContain(
      "County Mayo (Likely)"
    )
    for (const [parent, child] of [
      ["frank-b-dean", "george-dean"],
      ["margaret-shine", "george-dean"],
      ["michael-dean", "frank-b-dean"],
      ["teresa-m-mccormick", "frank-b-dean"],
      ["patrick-dean", "michael-dean"],
      ["bridget-omalley", "michael-dean"],
    ]) {
      expect(link(parent, child)?.confidence, `${parent}>${child}`).toBe(
        "proven"
      )
    }
    for (const id of [
      "u-frank-margaret",
      "u-michael-teresa",
      "u-patrick-bridget",
    ]) {
      expect(UNIONS.find((u) => u.id === id)?.confidence, id).toBe("proven")
    }
  })

  it("grades the Dean line by its weakest link, now that George is proven", () => {
    const allDeans = [
      "george-dean",
      ...DEAN_LINE,
      ...Object.values(DEAN_COLLATERALS).flat(),
    ]
    for (const id of allDeans) {
      const p = getPersonById(id)
      expect(p, id).toBeDefined()
      // Patrick's 1890 death notice proves Bridget, Mrs. Rourke, too.
      expect(p?.status, id).toBe("proven")
      expect(p?.branch, id).toBe("dean")
      expect(p?.isLiving, id).toBe(false)
      // No profile still says its place depends on a Likely George.
      expect(p?.summary, id).not.toContain("Irene's husband, which is Likely")
    }
    // Each person's status is the weakest link in their chain to David.
    const lineChild: Record<string, string> = {
      "george-dean": "david-phillip-dean",
      "frank-b-dean": "george-dean",
      "margaret-shine": "george-dean",
      "michael-dean": "frank-b-dean",
      "teresa-m-mccormick": "frank-b-dean",
      "patrick-dean": "michael-dean",
      "bridget-omalley": "michael-dean",
    }
    const chainStatus = (id: string): string => {
      const next = lineChild[id]
      if (!next) return "proven"
      const own = link(id, next)?.confidence
      const rest = chainStatus(next)
      return own === "proven" && rest === "proven" ? "proven" : "likely"
    }
    for (const id of ["george-dean", ...DEAN_LINE]) {
      expect(getPersonById(id)?.status, id).toBe(chainStatus(id))
    }
    for (const [anchor, siblings] of Object.entries(DEAN_COLLATERALS)) {
      for (const id of siblings) {
        const parents = PARENT_CHILD_LINKS.filter((l) => l.childId === id)
        const own = parents.every((l) => l.confidence === "proven")
        const anchorParent = Object.keys(lineChild).find(
          (k) => lineChild[k] === anchor
        )
        const expected =
          own && anchorParent && chainStatus(anchorParent) === "proven"
            ? "proven"
            : "likely"
        expect(getPersonById(id)?.status, id).toBe(expected)
      }
    }
    // Identifications that are only Likely stay flagged in the text.
    expect(getPersonById("rita-l-dean")?.summary).toContain(
      "that identification is Likely"
    )
    expect(getPersonById("ellen-dean")?.summary).toContain(
      "She is Ellen Dean Horan, wife of Henry Horan"
    )
    expect(getPersonById("bartley-dean")?.summary).toContain(
      'Likely the "Bartholomew Dean, d. 10/29/1879'
    )
    expect(getPersonById("mary-dean")?.summary).toContain(
      "that identification is Likely"
    )
    for (const id of DEAN_LINE) {
      expect(getPersonById(id)?.isAncestralCore, id).toBe(true)
      expect(getPedigreeSide(id), id).toBe("paternal")
    }
    expect(getPersonById("frank-b-dean")?.relationToFocal).toBe(
      "Paternal 2× Great-Grandfather"
    )
    expect(getPersonById("teresa-m-mccormick")?.relationToFocal).toBe(
      "Paternal 3× Great-Grandmother"
    )
    expect(getPersonById("patrick-dean")?.relationToFocal).toBe(
      "Paternal 4× Great-Grandfather"
    )
    // Maiden names say how firmly they are known: Shine and McCormick are
    // proven by obituaries; O'Malley rests on a compiled cemetery list.
    for (const [id, maiden, grade] of [
      ["margaret-shine", "Shine", "proven"],
      ["teresa-m-mccormick", "McCormick", "proven"],
      ["bridget-omalley", "O'Malley", "Likely"],
    ]) {
      const p = getPersonById(id)
      expect(p?.maidenName, id).toBe(maiden)
      expect(p?.summary, id).toContain(`maiden name, ${maiden}, is ${grade}`)
    }
  })

  it("adds the collateral Deans as siblings, outside the direct line", () => {
    for (const [anchor, siblings] of Object.entries(DEAN_COLLATERALS)) {
      expect(ids(getSiblingsOf(anchor)).sort(), anchor).toEqual(
        [...siblings].sort()
      )
      for (const id of siblings) {
        expect(getPersonById(id)?.isAncestralCore, id).toBe(false)
        expect(isHalfSibling(anchor, id), id).toBe(false)
      }
    }
    expect(getPersonById("teresa-ann-dean")?.relationToFocal).toBe(
      "Great-Great-Aunt"
    )
    expect(getPersonById("mack-j-dean")?.relationToFocal).toBe("3× Great-Uncle")
    expect(getPersonById("anthony-c-dean")?.relationToFocal).toBe(
      "4× Great-Uncle"
    )
    // Bridget, the eldest, is "Mrs. Rourke" in Patrick's 1890 death notice.
    expect(link("patrick-dean", "bridget-dean")?.confidence).toBe("proven")
    expect(link("patrick-dean", "anthony-c-dean")?.confidence).toBe("proven")
    // George's first cousins are profile text on Mack, not tree nodes.
    const mack = getPersonById("mack-j-dean")?.bioNotes?.join(" ") ?? ""
    expect(mack).toContain("Francis E. Dean (1906–1979)")
    expect(mack).toContain("Charles D. Dean (1911–1995)")
    expect(searchPeople("Francis E. Dean")).toEqual([])
    // Anthony P. Dean was Patrick's brother (his 1901 obituary); his family
    // stays a same-name caution because the cousins reuse the same names.
    const anthony = SAME_NAME_WARNINGS.find(
      (w) => w.id === "warn-anthony-p-dean-family"
    )
    expect(anthony?.detail).toContain("Anthony was Patrick's younger brother")
    expect(anthony?.personIds).toContain("patrick-dean")
  })

  it("rules out the other George Deans", () => {
    const georgeWarnings = getPersonById("george-dean")?.sameNameWarnings
    expect(georgeWarnings).toEqual(
      expect.arrayContaining(["warn-george-r-dean", "warn-george-f-dean"])
    )
    for (const id of ["warn-george-r-dean", "warn-george-f-dean"]) {
      const w = SAME_NAME_WARNINGS.find((x) => x.id === id)
      expect(w?.verdict, id).toBe("ruled-out")
      expect(w?.detail, id).toMatch(/^Ruled out/)
    }
  })

  it("adds Irene's likely 1910 birth and the 1937 marriage to her profile", () => {
    const irene = getPersonById("kathryn-irene-davis")
    expect(irene?.status).toBe("proven")
    expect(irene?.datesDisplay).toBe("16 Jul 1910 (likely) – 24 Aug 1992")
    expect(irene?.bioNotes?.[0]).toContain("38271")
    expect(irene?.summary).toContain("15490")
    expect(getSourcesForPerson("kathryn-irene-davis").map((s) => s.id)).toEqual(
      expect.arrayContaining([
        "src-ny-birth-index-1910",
        "src-ny-marriage-index-1937-brides",
      ])
    )
  })

  it("wires the new snapshots to the right people and sources", () => {
    const snapsFor = (id: string) => getSnapshotsForPerson(id).map((s) => s.id)
    expect(snapsFor("george-dean")).toEqual(
      expect.arrayContaining([
        "snap-1937-marriage-index-dean-davis",
        "snap-1909-birth-index-george-dean",
        "snap-1910-census-frank-b-dean",
      ])
    )
    expect(snapsFor("kathryn-irene-davis")).toContain(
      "snap-1937-marriage-index-dean-davis"
    )
    expect(snapsFor("frank-b-dean")).toContain("snap-1910-census-frank-b-dean")
    expect(snapsFor("michael-dean")).toEqual(
      expect.arrayContaining([
        "snap-1900-census-michael-dean",
        "snap-1880-census-patrick-michael-dean",
        "snap-1865-ny-census-patrick-dean",
      ])
    )
    expect(snapsFor("patrick-dean")).toEqual(
      expect.arrayContaining([
        "snap-1865-ny-census-patrick-dean",
        "snap-1880-census-patrick-michael-dean",
      ])
    )
    const newSnaps = SNAPSHOTS.filter((s) =>
      [
        "snap-1865-ny-census-patrick-dean",
        "snap-1880-census-patrick-michael-dean",
        "snap-1900-census-michael-dean",
        "snap-1909-birth-index-george-dean",
        "snap-1910-census-frank-b-dean",
        "snap-1937-marriage-index-dean-davis",
      ].includes(s.id)
    )
    expect(newSnaps).toHaveLength(6)
    for (const s of newSnaps) {
      expect(s.branch, s.id).toBe("dean")
      expect(s.sourceIds?.length, s.id).toBeGreaterThan(0)
      expect(s.originalUrl, s.id).toMatch(/^https:\/\//)
      expect(s.src, s.id).toBe(`/genealogy/snapshots/${s.fileName}`)
    }
  })

  it("cites the report's exact archive and AAD URLs, never an SSN", () => {
    const url = (id: string) => ONLINE_SOURCES.find((s) => s.id === id)?.url
    expect(url("src-ny-marriage-index-1937-brides")).toBe(
      "https://archive.org/details/New_York_State_Marriage_Index_1937/page/n494/mode/1up"
    )
    expect(url("src-ny-marriage-index-1937-grooms")).toBe(
      "https://archive.org/details/New_York_State_Marriage_Index_1937/page/n501/mode/1up"
    )
    expect(url("src-ny-birth-index-1909")).toContain("/page/n257/")
    expect(url("src-1865-ny-census-andover")).toContain("Andover0378.jpg")
    expect(url("src-ssa-death-george-d-dean")).toContain("dt=3401")
    expect(url("src-ssa-claim-george-d-dean")).toContain("dt=3441")
    const georgeSources = getSourcesForPerson("george-dean").map((s) => s.id)
    expect(georgeSources).toEqual(
      expect.arrayContaining([
        "src-ssa-death-george-d-dean",
        "src-ssa-claim-george-d-dean",
        "src-achs-gate-of-heaven",
        "src-achs-andover-all-veterans",
        "src-andover-wwii-veterans",
        "src-ny-death-index-1952",
      ])
    )
    for (const s of ONLINE_SOURCES) {
      expect(`${s.usedFor} ${s.detail ?? ""}`, s.id).not.toMatch(
        /\b\d{3}-?\d{2}-?\d{4}\b/
      )
    }
  })

  it("sets the George Dean quests in priority order", () => {
    const quest = (id: string) => RESEARCH_QUESTS.find((q) => q.id === id)
    // Marriage certificate 15490 is now documentation, not proof.
    expect(quest("q-george-dean-identity")?.priority).toBe(3)
    expect(quest("q-george-dean-identity")?.goal).toMatch(
      /^Documentation, not proof/
    )
    const texas = quest("q-george-texas-death-certificate")
    expect(texas?.priority).toBe(2)
    expect(texas?.status).toBe("open")
    expect(texas?.goal).toContain("parents")
    expect(texas?.goal).toContain("informant was probably David")
    // The family answered the Richardson question.
    const richardson = quest("q-george-richardson-family")
    expect(richardson?.status).toBe("done")
    expect(richardson?.goal).toContain("Answered by the family")
    expect(richardson?.steps.join(" ")).toContain("Done (9 Dec 2026)")
    for (const id of [
      "q-dean-1940-census",
      "q-irene-birth-certificate",
      "q-george-ss5-service-file",
    ]) {
      expect(quest(id)?.priority, id).toBe(2)
    }
    expect(quest("q-teresa-dean-obituary")?.status).toBe("done")
    for (const id of ["q-dean-death-certificates", "q-dean-1850-census"]) {
      expect(quest(id)?.priority, id).toBe(3)
      expect(quest(id)?.status, id).toBe("open")
    }
    // Teresa's brother (1893) and the 1850 household start the McCormick quest.
    expect(quest("q-mccormick-parents")?.status).toBe("in-progress")
    // County Mayo, from Anthony's obituary, moves the origin quest up.
    expect(quest("q-patrick-dean-origin")?.priority).toBe(2)
    expect(quest("q-patrick-dean-origin")?.status).toBe("in-progress")
    expect(quest("q-dean-1940-census")?.steps.join(" ")).toContain(
      "FamilySearch"
    )
    expect(quest("q-irene-birth-certificate")?.steps.join(" ")).toContain(
      "38271"
    )
    const forGeorge = getQuestsForPerson("george-dean").filter(
      (q) => q.status !== "done"
    )
    expect(forGeorge.every((q) => q.priority >= 2)).toBe(true)
    expect(forGeorge.map((q) => q.priority)).toEqual(
      [...forGeorge.map((q) => q.priority)].sort((a, b) => a - b)
    )
    expect(getQuestsForPerson("patrick-dean").map((q) => q.id)).toContain(
      "q-patrick-dean-origin"
    )
  })

  it("logs the findings and tells the story", () => {
    const deanLog = RESEARCH_LOG.filter(
      (e) => e.branch === "dean" && e.date === "2026-12-09"
    )
    expect(deanLog.length).toBeGreaterThanOrEqual(5)
    expect(deanLog.some((e) => e.kind === "corrected")).toBe(true)
    expect(deanLog.some((e) => e.id === "log-dean-irish-origin")).toBe(true)
    const confirmed = deanLog.find(
      (e) => e.id === "log-dean-george-family-confirmed"
    )
    expect(confirmed?.kind).toBe("supplied")
    expect(confirmed?.text).toContain("died in Texas")
    expect(confirmed?.text).toContain("Richardson, Texas")
    const story = EDITORIAL_CALLOUTS.find(
      (c) => c.id === "callout-dean-patrick-ireland"
    )
    expect(story?.tone).toBe("breakthrough")
    expect(story?.body).toContain("not yet found")
    expect(story?.body).toContain("With George Donald Dean confirmed")
    expect(
      EDITORIAL_CALLOUTS.some((c) => c.id === "callout-george-likely")
    ).toBe(false)
    const george = EDITORIAL_CALLOUTS.find(
      (c) => c.id === "callout-george-proven"
    )
    expect(george?.tone).toBe("breakthrough")
    expect(george?.body).toContain("now Proven")
  })
})

describe("Lester's death and his second wife", () => {
  const lester = getPersonById("lester-green") as Person
  const notes = lester.bioNotes ?? []
  const note = (start: string) => notes.find((n) => n.startsWith(start)) ?? ""

  /** Every display string in the data set, one entry per field. */
  const allStrings = (() => {
    const out: Array<string> = []
    const walk = (v: unknown) => {
      if (typeof v === "string") out.push(v)
      else if (Array.isArray(v)) v.forEach(walk)
      else if (v && typeof v === "object") Object.values(v).forEach(walk)
    }
    walk([
      PEOPLE,
      UNIONS,
      PARENT_CHILD_LINKS,
      SNAPSHOTS,
      ONLINE_SOURCES,
      DOCUMENT_SOURCES,
      TRANSCRIPTIONS,
      RESEARCH_QUESTS,
      SAME_NAME_WARNINGS,
      RESEARCH_LOG,
      EDITORIAL_CALLOUTS,
    ])
    return out
  })()

  it("records where he died, where he was found and where he is buried", () => {
    expect(lester.placesDisplay).toBe(
      "b. Hallsport, Allegany Co., NY · d. Morrisville, VT (found in the Winooski River at Bolton) · bur. East Orange, VT"
    )
    expect(lester.placesDisplay).not.toContain("Orange Co., VT")
    expect(lester.deathYear).toBe(1998)
    expect(lester.status).toBe("proven")
    expect(lester.summary).toContain("Winooski River at Bolton")
    expect(lester.summary).toContain("East Orange Cemetery")
    expect(note("Death date:")).toContain("died at Morrisville on 22 Aug")
    expect(note("Death date:")).toContain(
      "found in the river at Bolton on 23 Aug"
    )
    expect(note("Where he lived:")).toContain("Morrisville, Lamoille Co.")
    expect(note("Where he lived:")).toContain("older benefits address")
    expect(note("Headstone")).toContain(
      "LESTER L GREENE / US ARMY / WORLD WAR II / MAY 28 1918 AUG 22 1998"
    )
    expect(note("Birthplace:")).toContain("Willing")
  })

  it("sets the family story against the records, part by part", () => {
    expect(notes[0]).toContain(
      '"he had a nurse who killed him, wrapped him in a rug, and threw him in the river. They were able to identify him off of his artificial knees that he got in the military."'
    )
    expect(notes[0]).toMatch(/^Family tradition/)
    expect(note("The river (Proven)")).toContain(
      '"Police identify body from river"'
    )
    expect(
      note(
        "That he was killed (the accusation is Proven; the killing itself is Likely)"
      )
    ).toContain("never came to trial")
    expect(note("The nurse (Unproven)")).toContain("stepdaughter")
    expect(note("The rug (a tarp is Likely)")).toContain("only one page")
    const knees = note("The artificial knees (Likely")
    expect(knees).toContain("fingerprints and medical records")
    expect(knees).toContain("came from the military")
    expect(knees).toContain("is unproven")
  })

  it("names the accused exactly as reported, and no further", () => {
    const fadden = note("The accused:")
    expect(fadden).toContain(
      "Elizabeth Fadden, described in the coverage as his stepdaughter"
    )
    expect(fadden).toContain('"Elderly stepdaughter accused in killing"')
    expect(fadden).toContain("manslaughter")
    expect(fadden).toContain("pleaded innocent")
    expect(fadden).toContain('"Suspect Dies Before Trial"')
    expect(fadden).toContain("She was never tried or convicted.")
    const carver = note("Thomas Carver of Waterbury")
    expect(carver).toContain("charged as an accessory")
    expect(carver).toContain("not established")
    expect(note("How Elizabeth Fadden was his stepdaughter")).toContain(
      "unresolved"
    )

    for (const text of allStrings) {
      if (/Fadden|stepdaughter/.test(text)) {
        // "never tried or convicted" is the only way conviction comes up.
        const rest = text.replace(/never tried or convicted/g, "")
        expect(rest, text).not.toMatch(/convict|guilty/i)
      }
      if (text.includes("Carver")) {
        // Fadden's "never tried or convicted" may share a sentence run.
        const rest = text.replace(/never tried or convicted/g, "")
        expect(rest, text).not.toMatch(/pleaded guilty|guilty plea|convict/i)
      }
      // Only the name the newspapers' index confirms.
      expect(text).not.toContain("Elizabeth Ann Fadden")
      // No one's health details.
      expect(text).not.toMatch(/leukemia|heart problems/i)
    }
  })

  it("adds Thelma as Lester's second wife without her Johnson children", () => {
    const thelma = getPersonById("thelma-temple-greene")
    expect(thelma?.name).toBe('Thelma A. "Dolly" (Temple) Greene')
    expect(thelma?.status).toBe("likely")
    expect(thelma?.generation).toBe(3)
    expect(thelma?.isAncestralCore).toBe(false)
    expect(thelma?.isByMarriage).toBe(true)
    expect(thelma?.isLiving).toBe(false)
    expect(thelma?.deathYear).toBe(1983)
    expect(thelma?.datesDisplay).toContain("15 Jun 1983")
    expect(thelma?.summary).toContain("John D. Johnson Sr.")
    expect(ids(getPartnersOf("lester-green")).sort()).toEqual([
      "margaret-teresa-kieff",
      "thelma-temple-greene",
    ])
    const second = UNIONS.find((u) => u.id === "u-lester-thelma")
    expect(second?.partnerIds).toEqual(["lester-green", "thelma-temple-greene"])
    expect(second?.confidence).toBe("likely")
    expect(second?.type).toBe("marriage")
    expect(second?.label).toBe("2nd m.")
    expect(getChildrenOf("thelma-temple-greene")).toEqual([])
    expect(ids(searchPeople("Johnson"))).toEqual(["thelma-temple-greene"])
    expect(note("Second wife:")).toContain("Thelma")
  })

  it("cites Find a Grave, the newspaper headlines and the caselaw search", () => {
    const lesterSources = getSourcesForPerson("lester-green")
    const byId = new Map(lesterSources.map((s) => [s.id, s]))
    const findagrave = byId.get("src-findagrave-lester")
    expect(findagrave?.url).toBe(
      "https://www.findagrave.com/memorial/136919000/lester-lavern-greene"
    )
    expect(findagrave?.usedFor).toContain("Bolton")
    expect(byId.get("src-findagrave-lester-headstone")?.url).toMatch(
      /^https:\/\/images\.findagrave\.com\/photos\/.+\.jpg$/
    )
    expect(
      getSourcesForPerson("thelma-temple-greene").map((s) => s.id)
    ).toContain("src-findagrave-thelma")
    expect(byId.get("src-findagrave-thelma")?.url).toBe(
      "https://www.findagrave.com/memorial/136919007/thelma_a-greene"
    )

    const headlines: Record<string, string> = {
      "src-bfp-1998-09-03-p1": "Elderly stepdaughter accused in killing",
      "src-bfp-1998-09-03-p10":
        "BODY: Elderly stepdaughter to be charged in killing",
      "src-bfp-1998-09-04-p1": "Police piece together Morrisville death",
      "src-bennington-banner-1998-09-03-p3": "Police ID murder victim",
      "src-valley-news-1998-09-05-p1":
        "Dead Man, Accused Killer Had Lived In Area",
      "src-news-and-citizen-1998-09-10-p1": "Suspect Free Pending Arraignment",
      "src-rutland-herald-1999-06-16-p14": "Suspect Dies Before Trial",
    }
    const papers = [
      ...Object.keys(headlines),
      "src-bfp-1998-08-25-p1",
      "src-vt-papers-1998-08-29-appeal",
    ]
    for (const id of papers) {
      const s = byId.get(id)
      expect(s, id).toBeDefined()
      expect(s?.recordType, id).toBe("newspaper")
      expect(s?.url, id).toMatch(
        /^https:\/\/www\.newspapers\.com\/image\/\d+\/$/
      )
      expect(s?.detail, id).toContain("subscription or library microfilm")
      if (headlines[id]) expect(s?.title, id).toContain(`"${headlines[id]}"`)
    }
    const cap = byId.get("src-cap-vermont-reports")
    expect(cap?.usedFor).toMatch(/^A negative search/)
    expect(cap?.usedFor).toContain("No opinion concerns the case")

    // Copyrighted images are linked, never copied in as snapshots.
    for (const snap of SNAPSHOTS) {
      expect(snap.originalUrl ?? "", snap.id).not.toMatch(
        /findagrave\.com|newspapers\.com/
      )
    }
    // His images are public records, never the 1998 newspaper pages.
    const lesterSnaps = getSnapshotsForPerson("lester-green")
    expect(lesterSnaps.map((s) => s.id)).toEqual(
      expect.arrayContaining([
        "snap-1918-birth-index-lester-l-green",
        "snap-1944-marriage-index-lester-p-green",
        "snap-1941-andover-news-greene-kieff-wedding",
      ])
    )
    for (const snap of lesterSnaps) {
      expect(snap.year ?? 0, snap.id).toBeLessThan(1950)
    }
  })

  it("adds the quests that would settle the rest", () => {
    const quest = (id: string) => RESEARCH_QUESTS.find((q) => q.id === id)
    const cert = quest("q-lester-vt-death-certificate")
    expect(cert?.priority).toBe(1)
    const certSteps = cert?.steps.join(" ") ?? ""
    for (const place of ["Bolton", "Morristown", "Vital Records", "VSARA"]) {
      expect(certSteps, place).toContain(place)
    }
    const expected: Record<string, [number, Array<string>]> = {
      "q-lester-medical-examiner": [
        2,
        ["Chief Medical Examiner", "identified"],
      ],
      "q-lester-court-files": [
        2,
        [
          "State v. Elizabeth Fadden",
          "State v. Thomas Carver",
          "Hyde Park",
          "probable-cause affidavits",
        ],
      ],
      "q-lester-newspaper-microfilm": [
        2,
        ["8 Jan 1999, p. 13", "16 Jun 1999, p. 14", "News and Citizen"],
      ],
      "q-lester-vsp-case-file": [
        3,
        ["Vermont State Police", "Public Records Act"],
      ],
      "q-lester-va-knee-records": [
        3,
        ["White River Junction", "from the military"],
      ],
      "q-lester-obituary-1998": [
        3,
        [
          "Wellsville Daily Reporter",
          "Hornell Evening Tribune",
          "Times Argus",
          "Journal Opinion",
        ],
      ],
    }
    const forLester = getQuestsForPerson("lester-green").map((q) => q.id)
    for (const [id, [priority, phrases]] of Object.entries(expected)) {
      const q = quest(id)
      expect(q, id).toBeDefined()
      expect(q?.priority, id).toBe(priority)
      expect(q?.status, id).toBe("open")
      expect(forLester, id).toContain(id)
      const text = `${q?.title} ${q?.goal} ${q?.steps.join(" ")} ${q?.access ?? ""}`
      for (const phrase of phrases)
        expect(text, `${id}: ${phrase}`).toContain(phrase)
    }
  })

  it("excludes the other Lester Greenes and logs the findings", () => {
    const common = SAME_NAME_WARNINGS.find(
      (w) => w.id === "warn-lester-green-common"
    )
    expect(common?.detail).toContain("Lester Genei Greene of Palm Springs")
    expect(common?.detail).toContain("Binghamton Press & Sun-Bulletin")

    const log = RESEARCH_LOG.filter(
      (e) => e.date === "2026-12-09" && e.personIds?.includes("lester-green")
    )
    const logIds = log.map((e) => e.id)
    for (const id of [
      "log-lester-family-story",
      "log-lester-river",
      "log-lester-case",
      "log-lester-findagrave",
      "log-lester-court-search",
    ]) {
      expect(logIds, id).toContain(id)
    }
    expect(log.find((e) => e.id === "log-lester-homicide-search")?.kind).toBe(
      "corrected"
    )

    const story = EDITORIAL_CALLOUTS.find(
      (c) => c.id === "callout-lester-murder-story"
    )
    expect(story?.body).toContain("Winooski River at Bolton")
    expect(story?.body).toContain("never tried or convicted")
    expect(story?.body).toContain("tarp rather than a rug")
    expect(story?.body).not.toContain("stays family tradition")
  })
})

describe("card text", () => {
  it("never needs to clip a label", () => {
    for (const p of PEOPLE) {
      const label = getCardLabel(p)
      const sub = lifespanLabel(p)
      expect(label.length, p.id).toBeLessThanOrEqual(CARD_LABEL_MAX_CHARS)
      const extra = portraitAllowance(p.portrait !== undefined)
      const width = estimateCardWidth(label, sub, "", p.portrait !== undefined)
      expect(width).toBeLessThan(LAYOUT_METRICS.cardMaxWidth + extra)
      const pad = 2 * LAYOUT_METRICS.cardPaddingX + extra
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
        const extra = portraitAllowance(n.person.portrait !== undefined)
        expect(
          relation.length * m.relationCharWidth +
            m.relationIndent +
            2 * m.cardPaddingX +
            extra,
          n.id
        ).toBeLessThanOrEqual(n.width)
        expect(n.width, n.id).toBeLessThan(m.cardMaxWidth + extra)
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
    expect(
      lifespanLabel(getPersonById("mother-of-dennis-okeeffe") as Person)
    ).toBe("Not yet identified")
    expect(lifespanLabel(getPersonById("father-of-lois-kemp") as Person)).toBe(
      "c. 1872–1937"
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
    // Bounds raised when the Dean line grew by three generations (Frank,
    // Michael and Patrick, with their siblings in the extended view), and
    // again for the Dec 2026 deep dive (the Shines, Greens, Wheatons,
    // Hawleys, Murdoughs of Tioga Co., Marinaccio and Zacharyasz), and for
    // round two (Moses Davis, the Marinaccio and Maulucci grandparents,
    // Samuel and Ruth Green, the Wesleys and the Hambletons), and for round
    // three (Patrick and Harriet McCormick).
    expect(layout.canvasWidth).toBeLessThan(includeExtended ? 15000 : 9000)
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
    expect(byUnion.get("u-kemp-parents")?.stroke).toBe("solid")
    expect(byUnion.get("u-pember-hambleton")?.stroke).toBe("solid")
    expect(byUnion.get("u-patrick-harriet-mccormick")?.stroke).toBe("dashed")
    expect(byUnion.get("u-lester-margaret")?.stroke).toBe("solid")
    expect(byUnion.get("u-lester-margaret")?.marker?.kind).toBe("separation")
    expect(byUnion.get("u-elmer-edythe")?.stroke).toBe("solid")
  })

  it("draws Lester's parents above him and his proven link to Linda solid", () => {
    const node = (id: string) => {
      const n = layout.nodes.find((x) => x.id === id)
      expect(n, id).toBeDefined()
      return n as LayoutNode
    }
    const elmer = node("elmer-r-greene")
    const edythe = node("edythe-cora-wheaton")
    const lester = node("lester-green")
    expect(elmer.row).toBe(edythe.row)
    expect(elmer.row + 1).toBe(lester.row)
    expect(edythe.order - elmer.order).toBe(1)
    // Pedigree order across the paternal 2× great-grandparents' row.
    expect(node("kathryn-davis").centerX).toBeLessThan(elmer.centerX)
    expect(edythe.centerX).toBeLessThan(node("legouri-michael-kieff").centerX)

    const toLester = layout.parentChildConnectors.find(
      (c) => c.childId === "lester-green"
    )
    expect(toLester?.parentIds).toEqual([
      "elmer-r-greene",
      "edythe-cora-wheaton",
    ])
    expect(toLester?.stroke).toBe("solid")
    // The bracket drops from between Lester's parents to Lester himself.
    expect(toLester?.source.x).toBeGreaterThan(elmer.x + elmer.width)
    expect(toLester?.source.x).toBeLessThan(edythe.x)

    const toLinda = layout.parentChildConnectors.find(
      (c) => c.childId === "linda-a-green"
    )
    expect(toLinda?.unionId).toBe("u-lester-margaret")
    expect(toLinda?.confidence).toBe("proven")
    expect(toLinda?.stroke).toBe("solid")

    if (includeExtended) {
      // His second wife sits directly beside him, outward, with a dashed bar.
      const thelma = node("thelma-temple-greene")
      expect(thelma.row).toBe(lester.row)
      expect(lester.order - thelma.order).toBe(1)
      const secondBar = layout.unionConnectors.find(
        (u) => u.unionId === "u-lester-thelma"
      )
      expect(secondBar?.leftId).toBe("thelma-temple-greene")
      expect(secondBar?.rightId).toBe("lester-green")
      expect(secondBar?.stroke).toBe("dashed")
      expect(secondBar?.label).toBe("2nd m.")
      expect(
        layout.parentChildConnectors.some((c) =>
          c.parentIds.includes("thelma-temple-greene")
        )
      ).toBe(false)
      const montrose = node("montrose-clinton-greene")
      expect(montrose.row).toBe(lester.row)
      // Collateral siblings of a father's line sit outward (to the left).
      expect(montrose.centerX).toBeLessThan(lester.centerX)
      expect(
        layout.parentChildConnectors.find(
          (c) => c.childId === "montrose-clinton-greene"
        )?.unionId
      ).toBe("u-elmer-edythe")
    } else {
      expect(layout.nodes.some((n) => n.id === "montrose-clinton-greene")).toBe(
        false
      )
      expect(layout.nodes.some((n) => n.id === "thelma-temple-greene")).toBe(
        false
      )
    }
  })

  it("stacks the Dean line above George and draws his links to Irene's children solid", () => {
    const node = (id: string) => {
      const n = layout.nodes.find((x) => x.id === id)
      expect(n, id).toBeDefined()
      return n as LayoutNode
    }
    const chain = [
      ["patrick-dean", "bridget-omalley"],
      ["michael-dean", "teresa-m-mccormick"],
      ["frank-b-dean", "margaret-shine"],
    ]
    let childRow = node("george-dean").row
    for (const [father, mother] of [...chain].reverse()) {
      const f = node(father)
      const m = node(mother)
      expect(f.row, father).toBe(childRow - 1)
      expect(m.order - f.order, `${father} beside ${mother}`).toBe(1)
      childRow = f.row
    }
    // Patrick and Bridget share the top band with the O'Keeffes' row.
    expect(node("patrick-dean").generation).toBe(6)
    // Pedigree order: the Dean couple sits left of Irene's Davis parents.
    expect(node("margaret-shine").centerX).toBeLessThan(
      node("father-of-irene-davis").centerX
    )

    const connector = (childId: string) =>
      layout.parentChildConnectors.find((c) => c.childId === childId)
    for (const [child, parents] of [
      ["george-dean", ["frank-b-dean", "margaret-shine"]],
      ["frank-b-dean", ["michael-dean", "teresa-m-mccormick"]],
      ["michael-dean", ["patrick-dean", "bridget-omalley"]],
    ] as const) {
      expect(connector(child)?.parentIds, child).toEqual(parents)
      expect(connector(child)?.stroke, child).toBe("solid")
    }
    const toDavid = connector("david-phillip-dean")
    expect(toDavid?.unionId).toBe("u-george-irene")
    expect(toDavid?.confidence).toBe("proven")
    expect(toDavid?.stroke).toBe("solid")
    expect(toDavid?.note).toBeUndefined()
    const bar = layout.unionConnectors.find(
      (u) => u.unionId === "u-george-irene"
    )
    expect(bar?.stroke).toBe("solid")
    expect(bar?.marker?.kind).toBe("separation")
    expect(bar?.label).toBe("m. 1937 · sep. by 1950")

    const collaterals = {
      "george-dean": ["teresa-ann-dean", "rita-l-dean"],
      "frank-b-dean": ["mary-e-dean", "harriet-t-dean", "mack-j-dean"],
      "michael-dean": ["bridget-dean", "anthony-c-dean", "bartley-dean"],
    }
    for (const [anchor, siblings] of Object.entries(collaterals)) {
      for (const id of siblings) {
        if (!includeExtended) {
          expect(
            layout.nodes.some((n) => n.id === id),
            id
          ).toBe(false)
          continue
        }
        // A father's line spreads outward, to the left.
        expect(node(id).row, id).toBe(node(anchor).row)
        expect(node(id).centerX, id).toBeLessThan(node(anchor).centerX)
      }
    }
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

describe("the Dec 2026 deep dive", () => {
  const parentsOf = (id: string) => ids(getParentsOf(id))
  const linkTo = (parentId: string, childId: string) =>
    PARENT_CHILD_LINKS.find(
      (l) => l.parentId === parentId && l.childId === childId
    )

  it("adds the next generation back on every line", () => {
    expect(parentsOf("margaret-shine")).toEqual([
      "dennis-shine",
      "honora-okeefe",
    ])
    expect(parentsOf("elmer-r-greene")).toEqual([
      "oliver-montrose-green",
      "eunice-f-dickinson",
    ])
    expect(parentsOf("edythe-cora-wheaton")).toEqual([
      "clinton-a-wheaton",
      "susan-e-hawley",
    ])
    expect(parentsOf("paul-maulucci")).toEqual([
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
    ])
    expect(parentsOf("stella-zacharyasz")).toEqual(["michael-zacharyasz"])
    expect(parentsOf("roy-b-murdough-sr")).toEqual([
      "chester-p-murdough",
      "adelaide-l-holden",
    ])
    for (const id of [
      "dennis-shine",
      "honora-okeefe",
      "oliver-montrose-green",
      "clinton-a-wheaton",
      "maria-teresa-marinaccio",
      "michael-zacharyasz",
      "chester-p-murdough",
    ]) {
      const p = getPersonById(id)
      expect(p?.isAncestralCore, id).toBe(true)
      expect(isDirectAncestor(id), id).toBe(true)
      expect(p?.generation, id).toBe(5)
    }
  })

  it("grades each new link by the strength of its record", () => {
    // Obituaries, wedding reports, wills and birth acts prove these.
    for (const [parent, child] of [
      ["dennis-shine", "margaret-shine"],
      ["honora-okeefe", "margaret-shine"],
      ["oliver-montrose-green", "elmer-r-greene"],
      ["clinton-a-wheaton", "edythe-cora-wheaton"],
      ["maria-teresa-marinaccio", "paul-maulucci"],
      ["donato-tony-maulucci", "paul-maulucci"],
      ["michael-zacharyasz", "stella-zacharyasz"],
      // Roy's 1945 death notice names his orphan-school brother and sister.
      ["chester-p-murdough", "roy-b-murdough-sr"],
      // The original 1917 page has Ambrose's and Susie's obituaries together.
      ["ambrose-h-wheaton", "clinton-a-wheaton"],
    ]) {
      expect(linkTo(parent, child)?.confidence, `${parent}>${child}`).toBe(
        "proven"
      )
    }
    // Compiled cemetery lists, transcriptions and inferences stay Likely.
    for (const [parent, child] of [
      ["patrick-shine", "dennis-shine"],
      ["jeremiah-okeefe", "honora-okeefe"],
      ["susan-c-merrick", "clinton-a-wheaton"],
      ["james-c-hawley", "susan-e-hawley"],
      ["rufus-wheaton", "ambrose-h-wheaton"],
      ["adelaide-l-holden", "roy-b-murdough-sr"],
    ]) {
      expect(linkTo(parent, child)?.confidence, `${parent}>${child}`).toBe(
        "likely"
      )
    }
  })

  it("makes Rose Paul's stepmother and drops the wrong Maulucci soldier", () => {
    const rose = getPersonById("rose-maulucci")
    expect(rose?.isAncestralCore).toBe(false)
    expect(rose?.branch).toBe("married-in")
    expect(rose?.relationToFocal).toBe("Step-3× Great-Grandmother")
    expect(linkTo("rose-maulucci", "paul-maulucci")).toBeUndefined()
    expect(getPersonById("donald-paul-maulucci")).toBeUndefined()
    expect(
      RESEARCH_QUESTS.find((q) => q.id === "q-donald-paul-maulucci")?.status
    ).toBe("done")
    expect(
      SAME_NAME_WARNINGS.find((w) => w.id === "warn-donald-p-maulucci")?.verdict
    ).toBe("ruled-out")
  })

  it("corrects dates the records overturned", () => {
    expect(getPersonById("teresa-m-mccormick")?.datesDisplay).toBe(
      "23 Apr 1845 – 24 Sep 1900"
    )
    expect(getPersonById("michael-dean")?.datesDisplay).toBe(
      "18 Jul 1842 – 24 Jul 1913"
    )
    // Round three found his birth act: 3 Mar 1851, not about 1845.
    expect(getPersonById("donato-tony-maulucci")?.birthYear).toBe(1851)
    expect(getPersonById("george-dean")?.occupation).toContain(
      "U.S. Marine Corps"
    )
    // Round two names Irene's father as Harry Davis (Likely), keeping the URL.
    expect(getPersonById("father-of-irene-davis")?.name).toBe("Harry Davis")
    // Round three proves him: the 1903 wedding and the 1923 separation.
    expect(getPersonById("father-of-irene-davis")?.status).toBe("proven")
  })

  it("ships every new record image with a source and an original", () => {
    const dive = SNAPSHOTS.filter((s) =>
      [
        "snap-1897-bolivar-breeze-bridget-dean",
        "snap-1907-andover-news-dean-shine-wedding",
        "snap-1937-andover-news-davis-dean-wedding",
        "snap-1941-andover-news-greene-kieff-wedding",
        "snap-1888-accadia-paolo-maulucci-birth",
        "snap-1933-evening-news-zacharyasz-estate",
        "snap-1895-pa-orphan-schools-murdough",
      ].includes(s.id)
    )
    expect(dive).toHaveLength(7)
    // Newspaper and record images (not family-shared clippings) link to
    // their original page.
    const recordKinds = ["newspaper", "death-index", "directory", "record"]
    for (const s of SNAPSHOTS.filter(
      (x) => recordKinds.includes(x.kind) && !x.credit
    )) {
      expect(s.originalUrl, s.id).toMatch(/^https:\/\//)
      expect(s.sourceIds?.length, s.id).toBeGreaterThan(0)
    }
  })

  it("keeps living people's birth notices and home addresses out of the images", () => {
    // A 1938 birth notice and a 1965 engagement give a living person's exact
    // birth date or family home; neither is published.
    for (const s of SNAPSHOTS) {
      expect(s.id).not.toMatch(/1938.*birth|engagement/)
    }
    for (const s of SNAPSHOTS) {
      for (const id of s.personIds) {
        expect(getPersonById(id), `${s.id} → ${id}`).toBeDefined()
      }
    }
  })
})

describe("round two of the deep dive (Dec 2026)", () => {
  const parentsOf = (id: string) => ids(getParentsOf(id))
  const linkTo = (parentId: string, childId: string) =>
    PARENT_CHILD_LINKS.find(
      (l) => l.parentId === parentId && l.childId === childId
    )
  const union = (id: string) => UNIONS.find((u) => u.id === id)

  it("adds the grandparents the new records name", () => {
    expect(parentsOf("maria-teresa-marinaccio")).toEqual([
      "giuseppe-marinaccio",
      "concetta-paoletta",
    ])
    expect(parentsOf("donato-tony-maulucci")).toEqual([
      "michele-maulucci",
      "maria-danza",
    ])
    expect(parentsOf("oliver-montrose-green")).toEqual([
      "samuel-green",
      "ruth-eudy",
    ])
    expect(parentsOf("ruth-murdough")).toEqual([
      "libern-wesley",
      "belle-wesley-peffer",
    ])
    expect(parentsOf("mother-of-lois-kemp")).toEqual([
      "pember-hambleton",
      "mrs-pember-hambleton",
    ])
    for (const id of [
      "giuseppe-marinaccio",
      "michele-maulucci",
      "samuel-green",
      "libern-wesley",
      "pember-hambleton",
    ]) {
      expect(isDirectAncestor(id), id).toBe(true)
      expect(getPersonById(id)?.isAncestralCore, id).toBe(true)
    }
  })

  it("grades each round-two link by its record", () => {
    // A death act and a death notice name these parents outright.
    for (const [parent, child] of [
      ["giuseppe-marinaccio", "maria-teresa-marinaccio"],
      ["concetta-paoletta", "maria-teresa-marinaccio"],
      ["libern-wesley", "ruth-murdough"],
      ["belle-wesley-peffer", "ruth-murdough"],
      ["father-of-lois-kemp", "lois-m-kemp"],
      // Round three: the 1925 dinner and the Hambleton death notices.
      ["mother-of-lois-kemp", "lois-m-kemp"],
      ["pember-hambleton", "mother-of-lois-kemp"],
      // Round three: the 1865 state census calls Oliver M. Samuel's son.
      ["samuel-green", "oliver-montrose-green"],
      // Round three: Donato's 1851 birth act names Michele and Maria Danza.
      ["michele-maulucci", "donato-tony-maulucci"],
      ["maria-danza", "donato-tony-maulucci"],
    ]) {
      expect(linkTo(parent, child)?.confidence, `${parent}>${child}`).toBe(
        "proven"
      )
    }
    // A shared headstone, a neighbouring household and a census with no
    // relationship column still make these Likely.
    for (const [parent, child] of [
      ["michael-clarke", "kathryn-davis"],
      ["isaac-dickinson", "eunice-f-dickinson"],
      ["patrick-mccormick", "teresa-m-mccormick"],
    ]) {
      expect(linkTo(parent, child)?.confidence, `${parent}>${child}`).toBe(
        "likely"
      )
    }
  })

  it("names Lois's father and dates the Buffalo weddings", () => {
    const charles = getPersonById("father-of-lois-kemp")
    expect(charles?.name).toBe("Charles W. Kemp")
    expect(charles?.isPlaceholder).toBeFalsy()
    expect(getPersonById("mother-of-lois-kemp")?.name).toBe(
      "Alice M. (Hambleton) Kemp"
    )
    expect(getPersonById("ruth-murdough")?.maidenName).toBe("Wesley")
    expect(union("u-john-stella")?.dateDisplay).toBe("6 Oct 1909")
    expect(union("u-daniel-jean")?.dateDisplay).toBe("4 Sep 1937")
    expect(union("u-donato-rose-maulucci")?.dateDisplay).toBe("6 Jan 1896")
  })

  it("corrects the dates the originals overturned", () => {
    expect(getPersonById("susan-e-hawley")?.datesDisplay).toBe(
      "Apr 1871 – 15 Feb 1917"
    )
    expect(getPersonById("maria-teresa-marinaccio")?.deathYear).toBe(1893)
    expect(
      getPersonById("donato-tony-maulucci")?.bioNotes?.join(" ")
    ).not.toContain("A lead: the 1845")
    expect(getPersonById("ambrose-h-wheaton")?.status).toBe("proven")
    expect(getPersonById("chester-p-murdough")?.status).toBe("proven")
  })

  it("leaves the possibly living Cislo daughter's 1931 birth notice out", () => {
    for (const s of SNAPSHOTS) {
      expect(s.id).not.toMatch(/1931.*cislo/)
    }
  })
})

describe("round three of the deep dive (Dec 2026)", () => {
  const linkTo = (parentId: string, childId: string) =>
    PARENT_CHILD_LINKS.find(
      (l) => l.parentId === parentId && l.childId === childId
    )

  it("adds Teresa McCormick's Likely parents from the 1850 census", () => {
    expect(ids(getParentsOf("teresa-m-mccormick"))).toEqual([
      "patrick-mccormick",
      "harriet-mccormick",
    ])
    expect(linkTo("patrick-mccormick", "teresa-m-mccormick")?.confidence).toBe(
      "likely"
    )
    expect(getPersonById("patrick-mccormick")?.generation).toBe(6)
    expect(getPersonById("teresa-m-mccormick")?.bioNotes?.join(" ")).toContain(
      "a brother of Mrs. Michael Dean"
    )
  })

  it("proves Lois's mother and names Minerva Atterbury", () => {
    expect(getPersonById("mother-of-lois-kemp")?.status).toBe("proven")
    expect(getPersonById("mrs-pember-hambleton")?.name).toBe(
      "Minerva (Atterbury) Hambleton"
    )
    expect(getPersonById("pember-hambleton")?.status).toBe("proven")
    expect(UNIONS.find((u) => u.id === "u-roy-ruth")?.dateDisplay).toBe(
      "6 Dec 1909"
    )
  })

  it("proves Oliver Green's parents and adds Eunice's Likely parents", () => {
    expect(getPersonById("samuel-green")?.status).toBe("proven")
    expect(ids(getParentsOf("eunice-f-dickinson"))).toEqual([
      "isaac-dickinson",
      "harriet-m-dickinson",
    ])
    expect(linkTo("isaac-dickinson", "eunice-f-dickinson")?.confidence).toBe(
      "likely"
    )
    expect(getPersonById("eunice-f-dickinson")?.deathYear).toBe(1955)
  })

  it("proves Harry Davis and names Kathryn's Clarke parents", () => {
    const harry = linkTo("father-of-irene-davis", "kathryn-irene-davis")
    expect(harry?.confidence).toBe("proven")
    expect(getPersonById("kathryn-davis")?.maidenName).toBe("Clarke")
    expect(ids(getParentsOf("kathryn-davis"))).toEqual([
      "michael-clarke",
      "elizabeth-cleary",
    ])
    expect(linkTo("elizabeth-cleary", "kathryn-davis")?.confidence).toBe(
      "proven"
    )
    expect(linkTo("michael-clarke", "kathryn-davis")?.confidence).toBe("likely")
    expect(UNIONS.find((u) => u.id === "u-davis-kathryn")?.dateDisplay).toBe(
      "22 Apr 1903"
    )
  })

  it("keeps the Mayo parish and the Wisconsin brother as leads", () => {
    const notes = getPersonById("patrick-dean")?.bioNotes?.join(" ") ?? ""
    expect(notes).toContain("Kilcommon")
    expect(notes).toContain("(a lead)")
    expect(getParentsOf("patrick-dean")).toEqual([])
  })
})
