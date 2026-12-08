import type { ConfidenceStatus, ParentChildLink, Union } from "./types"

/**
 * Unions list partners as `[husband, wife]`, which the pedigree layout reads
 * as `[left, right]` for direct ancestors.
 */
export const UNIONS: Array<Union> = [
  /* ---------------- Direct-line unions ---------------- */
  {
    id: "u-brian-michelle",
    partnerIds: ["brian-david-dean", "michelle-marie-murdough"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
    note: '"Michelle (Brian) Dean" in Rebecca Murdough\'s 2000 notice.',
  },
  {
    id: "u-david-linda",
    partnerIds: ["david-phillip-dean", "linda-a-green"],
    type: "marriage",
    label: "m. 1964",
    dateDisplay: "7 Mar 1964",
    place: "Canisteo, Steuben Co., NY",
    confidence: "proven",
    note: "1964 NY Marriage Index cert. 8922: groom page p. 670 (spouse code GREE) and bride page p. 1026 (GREENE LINDA A), both verified on the page scans.",
  },
  {
    id: "u-charles-barbara",
    partnerIds: ["charles-k-murdough", "barbara-ann-maulucci"],
    type: "divorced",
    label: "div.",
    confidence: "proven",
    note: "Named together as parents in Rebecca's 2000 notice and Heather's wedding notice; later divorced.",
  },
  {
    id: "u-charles-kim",
    partnerIds: ["charles-k-murdough", "kim-murdough"],
    type: "step",
    label: "2nd wife",
    confidence: "proven",
    note: '"Charles K. (Kim) Murdough" in Rebecca\'s 2000 notice.',
  },
  {
    id: "u-george-irene",
    partnerIds: ["george-dean", "kathryn-irene-davis"],
    type: "separated",
    label: "sep. by 1950",
    confidence: "proven",
    note: 'Irene is "Sep." and head of household in the April 1950 Hornell census; Kay Wall\'s 2023 obituary names "George and Irene (Davis) Dean".',
  },
  {
    id: "u-lester-margaret",
    partnerIds: ["lester-green", "margaret-teresa-kieff"],
    type: "separated",
    label: "1st m. · sep. by 1950",
    confidence: "proven",
    note: 'Margaret T. Green is "separated" in the 1950 Canisteo census; the 1944–45 NY marriage indexes show no NY (outside NYC) marriage for the couple.',
  },
  {
    id: "u-davis-kathryn",
    partnerIds: ["father-of-irene-davis", "kathryn-davis"],
    type: "marriage",
    label: "m.",
    confidence: "unknown",
    note: "Kathryn Davis was widowed by 1950; her husband is not yet identified.",
  },
  {
    id: "u-legouri-mary",
    partnerIds: ["legouri-michael-kieff", "mary-magdalene-mcgill"],
    type: "marriage",
    label: "m. 1912",
    dateDisplay: "10 Jan 1912",
    place: "St. Mary's Church, Rexville, NY",
    confidence: "proven",
  },
  {
    id: "u-robert-lois",
    partnerIds: ["robert-c-murdough", "lois-m-kemp"],
    type: "marriage",
    label: "m. 1939",
    dateDisplay: "24 Nov 1939",
    place: "Orchard Park, NY",
    confidence: "proven",
    note: "1939 NY Marriage Index cert. 39796 (pp. 971 and 709).",
  },
  {
    id: "u-roy-ruth",
    partnerIds: ["roy-b-murdough-sr", "ruth-murdough"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
    note: '"Roy B (Ruth)" in the 1934 Buffalo City Directory.',
  },
  {
    id: "u-kemp-parents",
    partnerIds: ["father-of-lois-kemp", "mother-of-lois-kemp"],
    type: "marriage",
    label: "m.",
    confidence: "unknown",
  },
  {
    id: "u-daniel-jean",
    partnerIds: ["daniel-rocco-maulucci", "jean-cislo"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-paul-bridget",
    partnerIds: ["paul-maulucci", "bridget-pelosi"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-john-stella",
    partnerIds: ["john-cislo", "stella-zacharyasz"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-michael-mary-okieff",
    partnerIds: ["michael-okieff", "mary-c-mcauliffe"],
    type: "marriage",
    label: "m. 1870",
    dateDisplay: "28 Sep 1870",
    place: "St. Mary's Church, Annin Twp. (Sartwell), McKean Co., PA",
    confidence: "proven",
  },
  {
    id: "u-james-rose-mcgill",
    partnerIds: ["james-j-mcgill", "rose-anne-hamilton"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-donato-rose-maulucci",
    partnerIds: ["donato-tony-maulucci", "rose-maulucci"],
    type: "marriage",
    label: "m.",
    confidence: "likely",
  },
  {
    id: "u-donato-margherita-pelosi",
    partnerIds: ["donato-daniel-pelosi", "margherita-carnevale"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-dennis-mary-okeeffe",
    partnerIds: ["dennis-okeeffe", "mary-dunne"],
    type: "marriage",
    label: "m.",
    confidence: "likely",
  },
  {
    id: "u-william-mary-mcgill",
    partnerIds: ["william-mcgill", "mary-a-mcgill"],
    type: "marriage",
    label: "m.",
    confidence: "likely",
  },
  {
    id: "u-dennis-margaret-hamilton",
    partnerIds: ["dennis-hamilton", "margaret-mckendry"],
    type: "marriage",
    label: "m.",
    confidence: "likely",
  },
  {
    id: "u-michael-bridget-mcauliffe",
    partnerIds: ["michael-mcauliffe", "bridget-regan"],
    type: "marriage",
    label: "m.",
    confidence: "likely",
  },
  {
    id: "u-a-okeeffe",
    partnerIds: ["a-okeeffe", "mother-of-dennis-okeeffe"],
    type: "marriage",
    label: "m.",
    confidence: "unknown",
  },

  /* ---------------- Collateral unions ---------------- */
  {
    id: "u-vic-margaret",
    partnerIds: ["vic-i-cleveland", "margaret-teresa-kieff"],
    type: "marriage",
    label: "2nd m. · 1953",
    dateDisplay: "12 Dec 1953",
    place: "Canisteo, NY",
    confidence: "proven",
    note: '1953 NY Marriage Index cert. 54429 (brides p. 1823, grooms p. 2815; handwritten Canisteo return). Woodlawn Cemetery, Canisteo: "spouse of Mr. Greene, Vic Cleveland" / "spouse of Margaret Kieff".',
  },
  {
    id: "u-james-kay-wall",
    partnerIds: ["james-r-wall", "kathryn-kay-wall"],
    type: "marriage",
    label: "m. 1959",
    dateDisplay: "22 Aug 1959",
    place: "St. Ann's Church, Hornell, NY",
    confidence: "proven",
  },
  {
    id: "u-steve-athena-kaye",
    partnerIds: ["steve-kaye", "athena-kaye"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-steve-yvette-cordell",
    partnerIds: ["steve-cordell", "yvette-cordell"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-samuel-nerrisa-cordell",
    partnerIds: ["samuel-brian-cordell", "nerrisa-cordell"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-steve-rebecca",
    partnerIds: ["steve-clements", "rebecca-lynn-murdough"],
    type: "engaged",
    label: "engaged 2000",
    confidence: "proven",
  },
  {
    id: "u-charles-r-maria",
    partnerIds: ["charles-r-murdough", "maria-murdough"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-douglas-heather",
    partnerIds: ["douglas-czechowski", "heather-roberts"],
    type: "marriage",
    label: "1st m.",
    confidence: "proven",
  },
  {
    id: "u-dave-heather",
    partnerIds: ["dave-roberts", "heather-roberts"],
    type: "marriage",
    label: "2nd m.",
    confidence: "proven",
  },
  {
    id: "u-richard-diana",
    partnerIds: ["richard-kazmierczak", "diana-gabioud"],
    type: "divorced",
    label: "div.",
    confidence: "proven",
  },
  {
    id: "u-paul-diana-gabioud",
    partnerIds: ["paul-gabioud", "diana-gabioud"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
    note: "Married until Paul's death in 2015 (his and Diane's Buffalo News obituaries).",
  },
  {
    id: "u-david-susan-maulucci",
    partnerIds: ["david-daniel-maulucci", "susan-jean-braungart"],
    type: "marriage",
    label: "m. 1975",
    dateDisplay: "12 Jul 1975",
    confidence: "proven",
  },
  {
    id: "u-john-beatrice-quinn",
    partnerIds: ["john-quinn", "beatrice-quinn"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
    note: "D'Youville D'Mensions (Spring 2005) records John's death; Beatrice and daughter Jessica served together on the scholarship committee.",
  },
  {
    id: "u-clayton-marie-kennedy",
    partnerIds: ["clayton-w-kennedy-jr", "marie-maulucci-kennedy"],
    type: "marriage",
    label: "m. 1950",
    confidence: "proven",
    note: "Kennedy family tree (RootsWeb); Clayton W. Kennedy Jr.'s 2009 obituary names their four children.",
  },
  /* Spouses of Brian's and Michelle's first cousins */
  {
    id: "u-peter-lisa-wall",
    partnerIds: ["peter-wall", "lisa-wall"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-david-mary-lindeman",
    partnerIds: ["david-lindeman", "mary-lindeman"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-shane-monica-ogorzalek",
    partnerIds: ["shane-ogorzalek", "monica-ogorzalek"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-andrew-kate-wall",
    partnerIds: ["andrew-wall", "kate-wall"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-scott-karen-kazmierczak",
    partnerIds: ["scott-kazmierczak", "karen-kazmierczak"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  {
    id: "u-dan-jessica-manns",
    partnerIds: ["dan-manns", "jessica-manns"],
    type: "marriage",
    label: "m.",
    confidence: "proven",
  },
  ...cousinMarriages([
    ["nicholas-maulucci", "katie-maulucci", "m. 1999"],
    ["jeremy-maulucci", "summer-maulucci"],
    ["joshua-maulucci", "lisa-maulucci"],
    ["albert-roe", "sarah-roe"],
    ["justin-rarrick", "elisabeth-rarrick"],
    ["daniel-maulucci", "audrey-maulucci"],
    ["jordan-schwarz", "anna-schwarz"],
    ["david-maulucci", "jessica-maulucci"],
  ]),
  {
    id: "u-roy-jr-helen",
    partnerIds: ["roy-b-murdough-jr", "helen-boardman"],
    type: "divorced",
    label: "formerly m.",
    confidence: "proven",
  },
]

/**
 * Marriages of Rev. David and Susan Maulucci's eight children, all named
 * with their spouses in Susan's 2026 obituary.
 */
function cousinMarriages(
  pairs: Array<[string, string, string?]>
): Array<Union> {
  return pairs.map(([husband, wife, label]) => ({
    id: `u-${husband}-${wife}`,
    partnerIds: [husband, wife],
    type: "marriage",
    label: label ?? "m.",
    confidence: "proven",
    note: "Named as a couple in Susan Maulucci's 2026 obituary.",
  }))
}

const UNION_BY_ID = new Map(UNIONS.map((u) => [u.id, u]))

/** Both parents of a union → child. */
function fromUnion(
  unionId: string,
  childIds: Array<string>,
  confidence: ConfidenceStatus = "proven",
  note?: string
): Array<ParentChildLink> {
  const union = UNION_BY_ID.get(unionId)
  if (!union) throw new Error(`Unknown union ${unionId}`)
  return childIds.flatMap((childId) =>
    union.partnerIds.map((parentId) => ({
      parentId,
      childId,
      unionId,
      confidence,
      ...(note ? { note } : {}),
    }))
  )
}

export const PARENT_CHILD_LINKS: Array<ParentChildLink> = [
  /* ---------------- Direct line ---------------- */
  ...fromUnion("u-brian-michelle", [
    "jared-brian-dean",
    "rebecca-lynn-dean",
    "jacob-daniel-dean",
  ]),
  ...fromUnion("u-david-linda", [
    "brian-david-dean",
    "athena-kaye",
    "yvette-cordell",
  ]),
  ...fromUnion("u-charles-barbara", [
    "rebecca-lynn-murdough",
    "michelle-marie-murdough",
    "charles-r-murdough",
    "heather-roberts",
  ]),
  ...fromUnion("u-george-irene", ["kathryn-kay-wall", "david-phillip-dean"]),
  ...fromUnion("u-lester-margaret", ["linda-a-green"]),
  ...fromUnion("u-robert-lois", ["charles-k-murdough"]),
  ...fromUnion("u-daniel-jean", [
    "beatrice-quinn",
    "diana-gabioud",
    "daniel-sonny-maulucci",
    "barbara-ann-maulucci",
    "david-daniel-maulucci",
  ]),
  ...fromUnion("u-davis-kathryn", ["kathryn-irene-davis"]),
  ...fromUnion("u-legouri-mary", [
    "william-liguori-kieff",
    "francis-leo-kieff",
    "margaret-teresa-kieff",
    "mary-rita-brown",
    "kathryn-rose-obrien",
    "james-richard-kieff",
    "betty-lewis",
    "teresa-agatha-kieff",
  ]),
  ...fromUnion("u-roy-ruth", [
    "robert-c-murdough",
    "kenneth-r-murdough",
    "roy-b-murdough-jr",
  ]),
  ...fromUnion("u-kemp-parents", ["lois-m-kemp"], "unknown"),
  ...fromUnion("u-paul-bridget", ["daniel-rocco-maulucci"]),
  ...fromUnion(
    "u-paul-bridget",
    ["marie-maulucci-kennedy"],
    "likely",
    "Compiled Kennedy family tree"
  ),
  ...fromUnion(
    "u-paul-bridget",
    ["donald-paul-maulucci"],
    "likely",
    "Candidate sibling — unproven"
  ),
  ...fromUnion("u-john-stella", ["jean-cislo", "florence-radominski"]),
  ...fromUnion("u-michael-mary-okieff", ["legouri-michael-kieff"]),
  ...fromUnion("u-james-rose-mcgill", ["mary-magdalene-mcgill"]),
  ...fromUnion("u-donato-rose-maulucci", ["paul-maulucci"], "likely"),
  ...fromUnion("u-donato-margherita-pelosi", ["bridget-pelosi"]),
  ...fromUnion("u-dennis-mary-okeeffe", ["michael-okieff"], "likely"),
  ...fromUnion("u-william-mary-mcgill", ["james-j-mcgill"], "likely"),
  ...fromUnion("u-dennis-margaret-hamilton", ["rose-anne-hamilton"], "likely"),
  ...fromUnion("u-michael-bridget-mcauliffe", ["mary-c-mcauliffe"], "likely"),
  ...fromUnion("u-a-okeeffe", ["dennis-okeeffe"], "likely"),
  {
    parentId: "james-mckendry",
    childId: "margaret-mckendry",
    confidence: "likely",
    note: "Margaret's mother is not recorded.",
  },

  /* ---------------- Collateral ---------------- */
  {
    parentId: "margaret-teresa-kieff",
    childId: "dan-cleveland",
    unionId: "u-vic-margaret",
    confidence: "proven",
    note: "Linda's half-brother (family knowledge).",
  },
  {
    parentId: "vic-i-cleveland",
    childId: "dan-cleveland",
    unionId: "u-vic-margaret",
    confidence: "likely",
    note: "Probable / unproven",
  },
  {
    parentId: "margaret-teresa-kieff",
    childId: "valerie",
    unionId: "u-vic-margaret",
    confidence: "likely",
    note: "Linda's sister (family knowledge); mother presumed Margaret",
  },
  {
    parentId: "vic-i-cleveland",
    childId: "valerie",
    unionId: "u-vic-margaret",
    confidence: "likely",
    note: "Probable / unproven",
  },
  ...fromUnion("u-james-kay-wall", [
    "gus-wall",
    "peter-wall",
    "thomas-wall",
    "mary-lindeman",
    "monica-ogorzalek",
    "andrew-wall",
  ]),
  ...fromUnion("u-steve-athena-kaye", [
    "ross-kaye",
    "harrison-kaye",
    "wesley-kaye",
  ]),
  ...fromUnion("u-steve-yvette-cordell", [
    "sierra-cordell",
    "samuel-brian-cordell",
  ]),
  {
    parentId: "charles-r-murdough",
    childId: "charles-murdough-cousin",
    confidence: "proven",
    note: "Mother not Maria",
  },
  {
    parentId: "heather-roberts",
    childId: "miranda-bisner",
    confidence: "proven",
    note: "Father not recorded here",
  },
  ...fromUnion("u-douglas-heather", ["alex-czechowski", "andrew-czechowski"]),
  ...fromUnion("u-david-susan-maulucci", [
    "nicholas-maulucci",
    "jeremy-maulucci",
    "joshua-maulucci",
    "sarah-roe",
    "elisabeth-rarrick",
    "daniel-maulucci",
    "anna-schwarz",
    "david-maulucci",
  ]),
  ...fromUnion("u-richard-diana", ["daniel-kazmierczak", "scott-kazmierczak"]),
  ...fromUnion("u-john-beatrice-quinn", ["jessica-manns"]),
  ...fromUnion("u-roy-jr-helen", [
    "pam-mikulec",
    "james-howard-murdough",
    "sue-hooley",
    "deborah-jane-murdough",
    "roy-benjamin-murdough",
    "margaret-spiesz",
    "kathleen-murdough-rochell",
    "mary-frances-cliff",
    "michael-john-murdough",
  ]),
]
