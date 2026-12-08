import type {
  BranchId,
  BranchMeta,
  CatholicDiocesePolicy,
  EditorialCallout,
  GenerationRowMeta,
  IrishParishCoverage,
  ResearchLogEntry,
  ResearchQuest,
  SameNameWarning,
} from "./types"

/* ------------------------------------------------------------------ */
/* Branches & generations                                              */
/* ------------------------------------------------------------------ */

export const BRANCH_META: Record<BranchId, BranchMeta> = {
  dean: {
    id: "dean",
    label: "Dean & Davis",
    shortLabel: "Dean",
    description:
      "Jared's father's father's side: David P. Dean of Hornell, his parents George Dean and Irene (Davis) Dean, and grandmother Kathryn Davis.",
    accent: "dean",
    origin: "Hornell, Steuben County, NY",
  },
  "green-kieff": {
    id: "green-kieff",
    label: "Green, Kieff & O'Keeffe",
    shortLabel: "Green · Kieff",
    description:
      "Grandmother Linda's side: Lester Green(e), the Kieffs of Irish Hill and Canisteo, and the O'Keeffe, McAuliffe, McGill and Hamilton families back to Counties Cork and Antrim.",
    accent: "green-kieff",
    origin: "West Union & Canisteo, NY · County Cork, Ireland",
  },
  "murdough-kemp": {
    id: "murdough-kemp",
    label: "Murdough & Kemp",
    shortLabel: "Murdough",
    description:
      "Jared's mother's father's side: Charles K. Murdough, his parents Robert C. Murdough and Lois M. Kemp, and Roy B. and Ruth Murdough of Abbott Road, Buffalo.",
    accent: "murdough-kemp",
    origin: "Buffalo & Orchard Park, NY",
  },
  "maulucci-pelosi": {
    id: "maulucci-pelosi",
    label: "Maulucci & Pelosi",
    shortLabel: "Maulucci",
    description:
      "Jared's mother's mother's side: Daniel Rocco Maulucci, Paul Maulucci and Bridget Pelosi, back to Accadia (Puglia) and Ruvo del Monte (Basilicata).",
    accent: "maulucci-pelosi",
    origin: "Buffalo, NY · Accadia & Ruvo del Monte, Italy",
  },
  cislo: {
    id: "cislo",
    label: "Cislo & Zacharyasz",
    shortLabel: "Cislo",
    description:
      "Jean Cislo's Polish-American family of Buffalo's East Side: John Cislo and Stella Zacharyasz.",
    accent: "cislo",
    origin: "Buffalo & Lackawanna, NY",
  },
  "married-in": {
    id: "married-in",
    label: "Family by marriage",
    shortLabel: "By marriage",
    description:
      "Spouses and partners who joined the family by marriage, including step-grandmother Kim.",
    accent: "married-in",
    origin: "",
  },
  unknown: {
    id: "unknown",
    label: "Shared & unassigned",
    shortLabel: "Shared",
    description: "Sources and records that span several lines.",
    accent: "unknown",
    origin: "",
  },
}

export const GENERATION_META: Array<GenerationRowMeta> = [
  {
    generation: 0,
    label: "Generation 0",
    relationship: "You, siblings & cousins",
    era: "1990s–2000s",
  },
  {
    generation: 1,
    label: "Generation 1",
    relationship: "Parents, aunts & uncles",
    era: "1960s–70s",
  },
  {
    generation: 2,
    label: "Generation 2",
    relationship: "Grandparents",
    era: "born 1937–63",
  },
  {
    generation: 3,
    label: "Generation 3",
    relationship: "Great-grandparents",
    era: "born 1909–29",
  },
  {
    generation: 4,
    label: "Generation 4",
    relationship: "2× great-grandparents",
    era: "born 1884–94",
  },
  {
    generation: 5,
    label: "Generation 5",
    relationship: "3× great-grandparents",
    era: "born 1843–65",
  },
  {
    generation: 6,
    label: "Generation 6",
    relationship: "4× great-grandparents",
    era: "born 1806–29",
  },
  {
    generation: 7,
    label: "Generation 7",
    relationship: "5× great-grandparents",
    era: "born c. 1786",
  },
]

/* ------------------------------------------------------------------ */
/* Research quests (priority 1 = do first)                             */
/* ------------------------------------------------------------------ */

export const RESEARCH_QUESTS: Array<ResearchQuest> = [
  {
    id: "q-linda-birth-certificate",
    title: "Order Linda's 1945 New York birth certificate",
    priority: 1,
    branch: "green-kieff",
    status: "open",
    goal: "Confirm her father's full name, age, birthplace and occupation, and so prove (or disprove) that he is Lester L. Greene of Andover and the 10th Mountain Division.",
    steps: [
      "Linda (or Brian, as her child, with proof of relationship) requests a certified long-form copy from the NYS Department of Health, Vital Records.",
      "Compare the father's age and birthplace with Lester L. Greene of Andover, Allegany County.",
      "Ask for her baptismal certificate from the Canisteo/Rexville Catholic parish too: it names both parents.",
    ],
    access:
      "Restricted to the person named or close family; NYS DOH fee applies.",
    personIds: ["linda-a-green", "lester-green", "margaret-teresa-kieff"],
    sourceIds: ["src-andover-purple-heart", "src-denver-10th-mountain-index"],
  },
  {
    id: "q-lester-10th-mountain",
    title: "Request Lester L. Greene's 10th Mountain soldier file",
    priority: 1,
    branch: "green-kieff",
    status: "open",
    goal: "Get his service number, enlistment record, Purple Heart citation and next of kin, then trace him to Vermont.",
    steps: [
      "Ask the Denver Public Library's 10th Mountain Division Resource Center for any file on LESTER L GREENE, Co. C, 85th Mountain Infantry.",
      "Search NARA's WWII Army enlistment records (AAD) for Lester L. Greene, born New York.",
      "Request his Individual Deceased Personnel or separation file from the National Personnel Records Center (SF-180, as next of kin).",
      "Search Vermont death certificates before 2008 (FamilySearch, Vermont State Archives) and Vermont newspapers for a homicide.",
    ],
    access:
      "Next-of-kin requests through NPRC; the Denver library answers research queries by email.",
    personIds: ["lester-green"],
    sourceIds: [
      "src-denver-10th-mountain-index",
      "src-andover-purple-heart",
      "src-andover-wwii-veterans",
      "src-vsp-earl-greene",
    ],
  },
  {
    id: "q-george-dean-identity",
    title: "Identify George Dean, David's father",
    priority: 1,
    branch: "dean",
    status: "open",
    goal: "Decide between George Donald Dean (1909–1992, Andover) and George R. Dean (c. 1900–1952, Bath VA), or find a third George.",
    steps: [
      "Order Irene Dean's 1992 obituary from the Steuben County Historian ($2): it may name her late or former husband.",
      "Read the 1940 census for Hornell for George, Irene, Kathryn and David Dean together.",
      "Order George R. Dean's 1952 death certificate (NY cert. 45767): a Bath death suggests the VA home; check his age, birthplace and spouse.",
      "Check George Donald Dean's 1992 obituary and any VA burial record against an Irene Davis marriage about 1936.",
      "Search the 1936–37 NY Marriage Index for George Dean marrying a Davis.",
    ],
    access:
      "Death certificates over 50 years old are open to genealogists through NYS DOH.",
    personIds: ["george-dean", "kathryn-irene-davis", "david-phillip-dean"],
    sourceIds: [
      "src-gate-of-heaven-andover",
      "src-ny-death-index",
      "src-steuben-obit-index-d",
      "src-1950-census-hornell",
    ],
  },
  {
    id: "q-david-military-file",
    title: "Request David P. Dean's military service file",
    priority: 2,
    branch: "dean",
    status: "open",
    goal: "Enlistment papers usually give birthplace and parents' names, which would confirm which George Dean was his father.",
    steps: [
      "Brian, as next of kin, files Standard Form 180 with the National Personnel Records Center.",
      "Ask Hayhurst Funeral Home or the Muskogee VA for the DD-214 used for his memorial.",
    ],
    access: "Next of kin; no fee for most veterans' records.",
    personIds: ["david-phillip-dean", "george-dean", "brian-david-dean"],
    sourceIds: ["src-hayhurst-david-dean", "src-va-gravesite-locator"],
  },
  {
    id: "q-marriage-certificate-8922",
    title: "Order the full 1964 marriage certificate (no. 8922)",
    priority: 2,
    branch: "dean",
    status: "open",
    goal: "The certificate names both sets of parents and birthplaces for David P. Dean and Linda A. Greene.",
    steps: [
      "Request from the Town of Canisteo clerk or the NYS Department of Health, citing 7 Mar 1964, cert. 8922.",
    ],
    access:
      "Restricted to the couple, their children, or with a court order; genealogical copies after 50 years.",
    personIds: [
      "david-phillip-dean",
      "linda-a-green",
      "lester-green",
      "george-dean",
    ],
    sourceIds: [
      "src-ny-marriage-index-1964-p670",
      "src-ny-marriage-index-1964-p1026",
    ],
  },
  {
    id: "q-kemp-parents",
    title: "Find Lois M. Kemp's parents",
    priority: 2,
    branch: "murdough-kemp",
    status: "open",
    goal: "Test whether Charles W. Kemp of Orchard Park (d. 29 May 1937) was her father.",
    steps: [
      "Open the Brockport Republic-Democrat of 30 Nov 1939, p. 1 (wedding) and 2 Jun 1938 (Kemp notice) on NYS Historic Newspapers.",
      "Order Charles W. Kemp's 1937 death certificate (NY cert. 30511) for his wife's name and his age.",
      "Find the 1930 and 1940 censuses for Orchard Park for a Kemp household with Lois, born about 1909–10.",
      "Order Lois Murdough's 1990 Buffalo News obituary (Buffalo & Erie County Public Library).",
    ],
    personIds: ["lois-m-kemp", "father-of-lois-kemp", "mother-of-lois-kemp"],
    sourceIds: [
      "src-brd-deaths-index",
      "src-brd-marriages-index",
      "src-ny-death-index",
    ],
  },
  {
    id: "q-italian-registers",
    title: "Search the Italian birth registers for Paul and Bridget",
    priority: 2,
    branch: "maulucci-pelosi",
    status: "open",
    goal: 'Prove Donato "Tony" Maulucci as Paul\'s father and Rose as his mother, and take both Italian lines into the early 1800s.',
    steps: [
      "Antenati: Accadia (Foggia) births, November 1888, for Paolo Maulucci, son of Donato.",
      "Antenati: Ruvo del Monte (Potenza) births, January 1894, for Brigida Pelosi, daughter of Donato and Margherita Carnevale.",
      "Follow each birth act to the parents' marriage act (processetti) for grandparents' names.",
    ],
    access: "Free online.",
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "donato-tony-maulucci",
      "rose-maulucci",
      "donato-daniel-pelosi",
      "margherita-carnevale",
    ],
    sourceIds: ["src-antenati", "src-wikipedia-accadia"],
  },
  {
    id: "q-margaret-cleveland-obituary",
    title: "Order Margaret T. and Vic I. Cleveland's obituaries",
    priority: 2,
    branch: "green-kieff",
    status: "open",
    goal: "Should name Linda, Dan and Valerie (with Valerie's married surname), may name Lester Greene, and would settle whether Dan and Valerie are Vic's children.",
    steps: [
      "Order from the Steuben County Historian ($2), citing Margaret T. Cleveland, 73, d. 1 Oct 1994, Canisteo.",
      "Order Vic I. Cleveland's Aug 1991 obituary at the same time (d. 4 Aug 1991, Canisteo).",
      "Confirm Valerie's full and married name and her parentage: if Vic's obituary names her as his daughter, she is Margaret and Vic's child (born after their 12 Dec 1953 marriage); if neither obituary names her, test the alternative that she is Linda's half-sister through Lester Greene.",
      "Note Dan Cleveland's full name and residence as printed, to rule out the Buffalo Daniel Cleveland (son of Walter and Santa).",
    ],
    access: "$2 per obituary.",
    personIds: [
      "margaret-teresa-kieff",
      "vic-i-cleveland",
      "dan-cleveland",
      "valerie",
      "linda-a-green",
    ],
    sourceIds: [
      "src-steuben-obit-index-c",
      "src-steuben-obit-ordering",
      "src-ny-marriage-index-1953-grooms",
      "src-1950-census-canisteo-cleveland",
    ],
  },
  {
    id: "q-irene-dean-obituary",
    title: "Order Irene Dean's 1992 obituary",
    priority: 2,
    branch: "dean",
    status: "open",
    goal: "Her obituary may give her parents' names (the Davis line) and her husband George's.",
    steps: [
      "Order from the Steuben County Historian ($2): Irene Dean, 82, d. 24 Aug 1992, Hornell.",
    ],
    access: "$2 per obituary.",
    personIds: ["kathryn-irene-davis", "kathryn-davis", "george-dean"],
    sourceIds: ["src-steuben-obit-index-d", "src-steuben-obit-ordering"],
  },
  {
    id: "q-davis-line",
    title: "Trace Kathryn Davis and her husband",
    priority: 3,
    branch: "dean",
    status: "open",
    goal: "Find Kathryn Davis's maiden name, her husband, and Irene's 1910 birthplace.",
    steps: [
      "1910–1940 censuses for Hornell and Steuben County: a Davis household with Kathryn (b. about 1885) and daughter Irene (b. 1910).",
      "1910 NY State Birth Index for a Davis daughter (Kathryn or Irene).",
      "Kathryn Davis's death record after 1950 (NY Death Index) and burial (perhaps St. Mary's, Fremont).",
    ],
    personIds: [
      "kathryn-davis",
      "father-of-irene-davis",
      "kathryn-irene-davis",
    ],
    sourceIds: ["src-1950-census-hornell", "src-ny-death-index"],
  },
  {
    id: "q-murdough-kemp-obituaries",
    title: "Find Robert's and Lois's obituaries",
    priority: 3,
    branch: "murdough-kemp",
    status: "open",
    goal: "Buffalo News notices from June 1982 and July 1990 should name parents and siblings.",
    steps: [
      "Request from the Buffalo & Erie County Public Library obituary service, citing 13 Jun 1982 (Orchard Park) and 24 Jul 1990 (Buffalo).",
    ],
    personIds: ["robert-c-murdough", "lois-m-kemp"],
    sourceIds: ["src-ny-death-index"],
  },
  {
    id: "q-murdough-origins",
    title: "Trace Roy B. and Ruth Murdough",
    priority: 3,
    branch: "murdough-kemp",
    status: "open",
    goal: "Dates, Ruth's maiden name, and whether the family came from the colonial Murdoughs of Hillsborough County, New Hampshire.",
    steps: [
      "1920–1940 censuses for Buffalo at or near 1273 Abbott Rd.",
      "Roy B. Murdough Sr.'s death record and obituary (Buffalo News).",
      "Roy and Ruth's marriage, about 1909–10.",
    ],
    personIds: ["roy-b-murdough-sr", "ruth-murdough"],
    sourceIds: ["src-buffalo-directory-1934"],
  },
  {
    id: "q-donald-paul-maulucci",
    title: "Confirm PFC Donald Paul Maulucci's parents",
    priority: 3,
    branch: "maulucci-pelosi",
    status: "open",
    goal: "Decide whether the Buffalo soldier killed in Sicily in July 1943 was Daniel's brother.",
    steps: [
      "WWII Honor List of Dead and Missing (Erie County) and his Army enlistment record.",
      "Buffalo newspapers, August–September 1943, for a casualty notice naming his parents.",
      "1930 and 1940 censuses for Paul and Bridget's household.",
    ],
    personIds: ["donald-paul-maulucci", "paul-maulucci", "bridget-pelosi"],
  },
  {
    id: "q-maulucci-immigration",
    title: "Find the Maulucci and Pelosi immigration records",
    priority: 3,
    branch: "maulucci-pelosi",
    status: "open",
    goal: "Passenger lists and naturalizations give exact hometowns and relatives.",
    steps: [
      "Ellis Island passenger search for Paolo Maulucci (b. 1888) and Brigida Pelosi (b. 1894).",
      "Erie County naturalization indexes for Paul Maulucci and Donato Pelosi.",
    ],
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "donato-tony-maulucci",
      "donato-daniel-pelosi",
    ],
  },
  {
    id: "q-kieff-siblings-dates",
    title: "Fill in Mary Rita Brown's and Kathryn Rose O'Brien's dates",
    priority: 4,
    branch: "green-kieff",
    status: "open",
    goal: "Complete the Kieff sibling group from Betty Lewis's obituary with dates and spouses.",
    steps: ["Steuben County obituary indexes B and O; NY Death Index."],
    personIds: ["mary-rita-brown", "kathryn-rose-obrien"],
    sourceIds: ["src-betty-lewis-obituary-2021"],
  },
  {
    id: "q-cislo-roster",
    title: "Complete the Cislo sibling roster",
    priority: 4,
    branch: "cislo",
    status: "open",
    goal: "Model all twelve children of John and Stella Cislo with dates (the roster is now corroborated by two obituaries; only Jean and Florence are in the tree so far).",
    steps: [
      "Roster corroborated by John E. Cislo's 1999 obituary and Florence Radominski's 2012 notice; add each sibling's birth year from census and SSDI.",
      "1920–1940 censuses for the Cislo household near 100 Fillmore Ave., Buffalo.",
    ],
    personIds: [
      "john-cislo",
      "stella-zacharyasz",
      "florence-radominski",
      "jean-cislo",
    ],
    sourceIds: [
      "src-radominski-notice-2012",
      "src-john-e-cislo-obituary-1999",
      "src-ssaci-cislo",
    ],
  },
  {
    id: "q-jeremy-maulucci-sources",
    title: "Ask cousin Jeremy Maulucci for his tree's sources",
    priority: 4,
    branch: "maulucci-pelosi",
    status: "open",
    goal: "His 2007 compiled tree may rest on records (obituaries, Italian documents) not online.",
    steps: [
      "Contact through family; ask for source notes and any Italian documents.",
    ],
    personIds: ["jeremy-maulucci", "paul-maulucci", "bridget-pelosi"],
    sourceIds: ["src-jmaulucci-tree"],
  },
  {
    id: "q-catholic-sacraments",
    title: "Request Catholic sacramental records",
    priority: 4,
    branch: "green-kieff",
    status: "open",
    goal: "Baptism and marriage registers name parents and sponsors for every Catholic line.",
    steps: [
      "Diocese of Rochester: St. Ann's, Hornell (Dean/Davis, Wall), St. Mary's, Rexville (Kieff/McGill) and St. Joachim's, Canisteo, all held by Our Lady of the Valley Parish, Hornell.",
      "Diocese of Buffalo bans genealogy requests: use the Zimmerman microfilms on FamilySearch, the Grosvenor Room and the Holy Cross Cemetery (Lackawanna) index for the Maulucci, Pelosi and Cislo families.",
      "Diocese of Erie: St. Mary's, Sartwell, PA (McAuliffe), via St. Raphael Parish, Eldred.",
      "Diocese of Ogdensburg: St. Mary's Cathedral (O'Keeffe baptisms 1840–47; registers begin 1839, microfilmed 1839–1915 on FamilySearch).",
    ],
    access:
      "See the diocese policy table: written requests, usually limited to the person or next of kin for recent records.",
    personIds: [
      "kathryn-irene-davis",
      "legouri-michael-kieff",
      "mary-c-mcauliffe",
      "dennis-okeeffe",
      "paul-maulucci",
    ],
  },
  {
    id: "q-irish-parish-registers",
    title: "Search the County Cork parish registers for Dennis O'Keeffe",
    priority: 5,
    branch: "green-kieff",
    status: "open",
    goal: "Find Dennis's 1806 baptism, his father A. O'Keeffe's first name and his mother.",
    steps: [
      "Start with Cloyne (baptisms from 1791, covering 1806–1821), then Kilbrin & Ballyclogh (Aug 1807) and Killeagh (1782, with gaps); see the parish coverage table.",
      "Use the 1890 Timothy Keefe estate's sibling list (John, Dennis, Timothy, others) to test candidate families.",
    ],
    access: "Free at registers.nli.ie.",
    personIds: ["dennis-okeeffe", "a-okeeffe", "mother-of-dennis-okeeffe"],
    sourceIds: ["src-nli-registers", "src-perry-streeter"],
  },
  {
    id: "q-read-1964-bride",
    title: "Read the bride's name on the 1964 Canisteo marriage",
    priority: 5,
    branch: "dean",
    status: "done",
    goal: "Confirm that David P. Dean's 1964 bride was Linda A. Greene.",
    steps: [
      "Done: the page scan of the 1964 index, p. 670, shows spouse code GREE, cert. 8922.",
      'Done: the bride page, p. 1026 (archive.org leaf 1048), reads "650 GREENE LINDA A, CANISTE, DEAN, 3 7, 8922": her legal maiden name is Greene.',
    ],
    personIds: ["david-phillip-dean", "linda-a-green"],
    sourceIds: [
      "src-ny-marriage-index-1964-p670",
      "src-ny-marriage-index-1964-p1026",
    ],
  },
  {
    id: "q-david-birthplace",
    title: "Find David P. Dean's birthplace",
    priority: 5,
    branch: "dean",
    status: "done",
    goal: "Birthplace was the gate to his parents.",
    steps: [
      "Done: the 1939 NY State Birth Index (p. 310) shows Dean, David P., 28 Jan, Hornell, cert. 5576; the 1950 Hornell census and Kay Wall's obituary followed.",
    ],
    personIds: ["david-phillip-dean"],
    sourceIds: ["src-ny-birth-index-1939", "src-1950-census-hornell"],
  },
  {
    id: "q-robert-murdough-parents",
    title: "Identify Robert C. Murdough's parents",
    priority: 5,
    branch: "murdough-kemp",
    status: "done",
    goal: "Name the next Murdough generation.",
    steps: [
      'Done: the 1934 Buffalo City Directory (1273 Abbott Rd.) and Roy B. "Ben" Murdough Jr.\'s 2001 obituary prove Roy B. and Ruth Murdough.',
    ],
    personIds: ["robert-c-murdough", "roy-b-murdough-sr", "ruth-murdough"],
    sourceIds: ["src-buffalo-directory-1934", "src-roy-murdough-jr-obituary"],
  },
]

/* ------------------------------------------------------------------ */
/* Catholic dioceses & Irish parishes                                  */
/* ------------------------------------------------------------------ */

export const CATHOLIC_DIOCESE_POLICIES: Array<CatholicDiocesePolicy> = [
  {
    id: "diocese-rochester",
    diocese: "Diocese of Rochester",
    region: "Steuben County, NY (Hornell, Canisteo, Rexville, Fremont)",
    families: [
      "Dean",
      "Davis",
      "Wall",
      "Kieff",
      "McGill",
      "Hamilton",
      "O'Keeffe",
    ],
    parishes: [
      "St. Mary's, Rexville (Town of West Union)",
      "St. Ann's, Hornell",
      "St. Joachim's, Canisteo",
      "All three now held by Our Lady of the Valley Parish, 27 Erie Ave., Hornell, NY 14843",
    ],
    policy:
      "Sacramental registers are kept at the parishes, and searches are at the parish's discretion: send targeted requests for named people and dates, not open-ended research. All three Steuben target parishes (St. Mary's Rexville, St. Ann's Hornell and St. Joachim's Canisteo) are consolidated at Our Lady of the Valley Parish, Hornell.",
    howToRequest:
      "Write to Our Lady of the Valley Parish, 27 Erie Ave., Hornell, NY 14843 (olv14843.org) with each person's full name, the sacrament, an approximate date and your relationship; enclose a donation.",
    url: "https://olv14843.org/",
  },
  {
    id: "diocese-buffalo",
    diocese: "Diocese of Buffalo",
    region: "Erie County, NY (Buffalo, Lackawanna, Orchard Park)",
    families: ["Maulucci", "Pelosi", "Cislo", "Zacharyasz", "Murdough"],
    parishes: [
      "St. Anthony of Padua, Buffalo (Italian; Zimmerman film 1891–1910)",
      "St. Lucy, Buffalo (Italian; Zimmerman film 1906–1924) → St. Stanislaus, Buffalo",
      "SS. Columba-Brigid, Buffalo (St. Columba film 1888–1926) → St. Stanislaus, Buffalo",
      "Lackawanna Polish parishes (St. Barbara, St. Hyacinth, St. Michael, Queen of Angels) → Our Lady of the Sacred Heart, Orchard Park",
    ],
    policy:
      "Strictly prohibits genealogy requests at both the Diocesan Archives and the parishes. After the 2024–25 Road to Renewal mergers, the Lackawanna Polish parishes' registers passed to Our Lady of the Sacred Heart, Orchard Park, and St. Lucy's and SS. Columba-Brigid's to St. Stanislaus, Buffalo; those custodians are bound by the same ban.",
    howToRequest:
      "Work around the ban: the Grosvenor Room (Buffalo & Erie County Public Library); the FamilySearch Catalog's 1986 Zimmerman microfilms (St. Anthony of Padua 1891–1910, St. Lucy 1906–1924, St. Columba 1888–1926); and FamilySearch's free index of Holy Cross Cemetery, Lackawanna (1855–1965).",
    url: "https://www.familysearch.org/search/catalog",
  },
  {
    id: "diocese-ogdensburg",
    diocese: "Diocese of Ogdensburg",
    region: "St. Lawrence County, NY",
    families: ["O'Keeffe", "Dunne"],
    parishes: ["St. Mary's Cathedral, Ogdensburg (Town of Oswegatchie)"],
    policy:
      "The cathedral's surviving registers begin in 1839, so Dennis and Mary (Dunne) O'Keeffe's c. 1837 marriage won't be there, but the 1840–1847 O'Keeffe baptisms (including Michael, b. 1843) fall inside them. The registers are microfilmed for 1839–1915 on FamilySearch, and ACGS has published a marriage repertoire (NY050-3).",
    howToRequest:
      "Search the 1839–1915 FamilySearch microfilm and the ACGS repertoire NY050-3 first; write to the cathedral parish only for a certified extract.",
    url: "https://www.familysearch.org/search/catalog",
  },
  {
    id: "diocese-erie",
    diocese: "Diocese of Erie",
    region: "McKean County, PA (Sartwell, Annin Township)",
    families: ["McAuliffe", "Regan", "Doyle"],
    parishes: [
      "St. Mary's, Sartwell (administered by St. Raphael Parish, Eldred)",
    ],
    policy:
      "Registers are kept at the parishes. St. Mary's, Sartwell, which records Mary McAuliffe's 1849 baptism and her 1870 marriage to Michael O'Kieff per Streeter, is administered by St. Raphael Parish, Eldred.",
    howToRequest:
      "Write to St. Raphael Parish, P.O. Box 252, Eldred, PA 16731 (straphaeleldred.org) with names, sacraments and approximate dates.",
    url: "https://straphaeleldred.org/",
  },
  {
    id: "italy-accadia",
    diocese: "Arcidiocesi di Foggia-Bovino (historically Diocese of Bovino)",
    region: "Accadia, Puglia, Italy",
    families: ["Maulucci"],
    parishes: [
      "Parrocchia Santi Apostoli Pietro e Paolo, Accadia",
      "Comune di Accadia civil registry",
    ],
    policy:
      "FamilySearch already hosts the digitized parish books as “Italy, Arcidiocesi di Foggia-Bovino, Church Records, 1573–1910”. Civilly, Accadia moved from Foggia to Avellino in 1861 and back to Foggia in 1927, so check both the Avellino and Foggia state archives for the Nov 1888 civil birth.",
    howToRequest:
      "Browse the FamilySearch Foggia-Bovino collection for Accadia; search the Archivio di Stato di Avellino (1861–1927) and di Foggia civil registers on Antenati for the 1888 birth act.",
    url: "https://www.familysearch.org/search/catalog",
  },
  {
    id: "italy-ruvo-del-monte",
    diocese: "Diocese of Melfi-Rapolla-Venosa",
    region: "Ruvo del Monte, Basilicata, Italy",
    families: ["Pelosi", "Carnevale", "Vodola"],
    parishes: [
      "Parrocchia Santa Maria Assunta, Ruvo del Monte",
      "Archivio Storico Diocesano di Melfi-Rapolla-Venosa",
    ],
    policy:
      "Civil registers for 1809–1860 are free on Portale Antenati (Donato Pelosi's 1860 act is directly viewable); 1861–1929 are on FamilySearch's Potenza Civil Registration (Tribunale) collection, which covers Brigida Pelosi's Jan 1894 birth. Older parish books stay with the parish and the diocesan historical archive.",
    howToRequest:
      "Search Antenati (1809–1860) and FamilySearch Potenza Tribunale (1861–1929) first; write in Italian to the Archivio Storico Diocesano di Melfi-Rapolla-Venosa for pre-1809 baptisms.",
    url: "https://antenati.cultura.gov.it/",
  },
]

export const IRISH_PARISH_COVERAGE_NOTE =
  "Co. Cork start years are verified against the National Library of Ireland's registers (registers.nli.ie). The target births are 1806–1821 (Dennis 1806, Mary 1809, Catherine 1816, Timothy 1821), so only the Cloyne parishes that open early enough can hold them. The Antrim start year is an unverified guide."

export const IRISH_PARISH_COVERAGE: Array<IrishParishCoverage> = [
  {
    id: "nli-imogeela",
    parish: "Imogeela (Mogeely / Castlemartyr)",
    diocese: "Cloyne",
    baptismsFrom: "1835",
    marriagesFrom: "1833/34",
    targetCoverage: "none",
    relevance: "NLI Film #4991. Too late for the 1806–1821 target births.",
    url: "https://registers.nli.ie/",
  },
  {
    id: "nli-conna-knockmourne",
    parish: "Conna / Knockmourne",
    diocese: "Cloyne",
    baptismsFrom: "Sept 1834",
    marriagesFrom: "—",
    targetCoverage: "none",
    relevance: "Too late for the 1806–1821 target births.",
    url: "https://registers.nli.ie/",
  },
  {
    id: "nli-killeagh",
    parish: "Killeagh (Killeagh & Inch)",
    diocese: "Cloyne",
    baptismsFrom: "1782 (gaps 1804–06, 1817–20)",
    marriagesFrom: "1823",
    targetCoverage: "partial",
    relevance:
      "Covers the 1809 (Mary) and 1816 (Catherine) births; the gaps swallow 1806 and 1821.",
    url: "https://registers.nli.ie/",
  },
  {
    id: "nli-cloyne",
    parish: "Cloyne",
    diocese: "Cloyne",
    baptismsFrom: "1791",
    marriagesFrom: "—",
    targetCoverage: "all",
    relevance: "Covers all four target births (1806–1821).",
    url: "https://registers.nli.ie/",
  },
  {
    id: "nli-midleton",
    parish: "Midleton",
    diocese: "Cloyne",
    baptismsFrom: "1819",
    marriagesFrom: "—",
    targetCoverage: "partial",
    relevance: "Covers the 1821 Timothy birth only.",
    url: "https://registers.nli.ie/",
  },
  {
    id: "nli-kilbrin-ballyclogh",
    parish: "Kilbrin & Ballyclogh (Duhallow)",
    diocese: "Cloyne",
    baptismsFrom: "Aug 1807",
    marriagesFrom: "—",
    targetCoverage: "partial",
    relevance:
      "Covers 1809, 1816 and 1821, but opens just after Dennis's 1806 birth. Streeter places Michael Doyle (husband of Dennis's daughter Ellen) in Ballyclough parish.",
    url: "https://registers.nli.ie/",
  },
  {
    id: "nli-newmarket",
    parish: "Newmarket (Duhallow)",
    diocese: "Cloyne",
    baptismsFrom: "1821",
    marriagesFrom: "1822",
    targetCoverage: "partial",
    relevance:
      "NLI Films #5010–5011. Covers the 1821 Timothy birth; heart of the O'Keeffe (O'Kief) territory, useful for the 1820s before Dennis emigrated in 1832.",
    url: "https://registers.nli.ie/",
  },
  {
    id: "nli-kanturk",
    parish: "Kanturk (Duhallow)",
    diocese: "Cloyne",
    baptismsFrom: "1822",
    marriagesFrom: "—",
    targetCoverage: "none",
    relevance: "Just misses the 1821 Timothy birth.",
    url: "https://registers.nli.ie/",
  },
  {
    id: "nli-boherbue-kilmeen",
    parish: "Boherbue / Kilmeen (Duhallow)",
    diocese: "Kerry",
    baptismsFrom: "1833",
    marriagesFrom: "—",
    targetCoverage: "none",
    relevance:
      "Too late for the target births; indexed free on IrishGenealogy.ie.",
    url: "https://www.irishgenealogy.ie/",
  },
  {
    id: "nli-millstreet",
    parish: "Millstreet (Duhallow)",
    diocese: "Kerry",
    baptismsFrom: "1751 (fragmentary; main books Dec 1853)",
    marriagesFrom: "—",
    targetCoverage: "none",
    relevance:
      "Western Duhallow O'Keeffe stronghold, but the early books are fragmentary; indexed free on IrishGenealogy.ie.",
    url: "https://www.irishgenealogy.ie/",
  },
  {
    id: "nli-culfeightrin",
    parish: "Culfeightrin (Cushendun area), Co. Antrim",
    diocese: "Down and Connor",
    baptismsFrom: "c. 1825",
    marriagesFrom: "c. 1825",
    relevance:
      "James McKendry of Cushendun, father of Margaret (McKendry) Hamilton, b. about 1827.",
    url: "https://registers.nli.ie/",
  },
]

/* ------------------------------------------------------------------ */
/* Same-name warnings                                                  */
/* ------------------------------------------------------------------ */

export const SAME_NAME_WARNINGS: Array<SameNameWarning> = [
  /* Dean */
  {
    id: "warn-david-dean-common",
    branch: "dean",
    name: "David Dean",
    verdict: "caution",
    detail:
      "A very common name (Legacy.com alone lists 285 David Dean obituaries). A match needs the initial P., the 28 Jan 1939 Hornell birth, or a link to Linda, Kay or Brian.",
    personIds: ["david-phillip-dean"],
  },
  {
    id: "warn-david-dean-ruled-out",
    branch: "dean",
    name: "Other David Deans",
    verdict: "ruled-out",
    detail:
      "Not him: David (Linda) Dean of Grafton, Wisconsin (born about 1934, wrong father); Dr. David Campbell Dean of Buffalo (1931–2018); David M. Dean of Buffalo (1949–2015). Robert Earl Dean of East Hampton, NY had sons David and Brian, but they are brothers, the wrong generation.",
    personIds: ["david-phillip-dean"],
  },
  {
    id: "warn-george-donald-dean",
    branch: "dean",
    name: "George Donald Dean (1909–1992), Andover",
    verdict: "unproven-lead",
    detail:
      "Buried at Gate of Heaven Catholic Cemetery, Andover, NY; absent from the 1950 NY census and the 1992 NY Death Index. Age and Catholic burial near Hornell fit, but nothing yet links him to Irene.",
    personIds: ["george-dean"],
  },
  {
    id: "warn-george-r-dean",
    branch: "dean",
    name: "George R. Dean (c. 1900–1952), Bath",
    verdict: "unproven-lead",
    detail:
      "Died 27 Jul 1952, age 52, at Bath, Steuben Co., home of the Bath VA Medical Center (NY cert. 45767). A veteran's death near Hornell fits the family memory, but nothing yet links him to Irene.",
    personIds: ["george-dean"],
  },
  {
    id: "warn-steuben-deans",
    branch: "dean",
    name: "Deans of Steuben County",
    verdict: "caution",
    detail:
      "The county obituary index has about 100 Deans, several born 1905–11 at Hornellsville. Now that the father is known to be George, only Georges need checking.",
    personIds: ["george-dean"],
  },
  /* Green & Kieff */
  {
    id: "warn-lester-p-green-bath",
    branch: "green-kieff",
    name: "Lester P. Green, married at Bath, 1944",
    verdict: "ruled-out",
    detail:
      "Married 2 Jul 1944 at Bath to a bride whose surname starts SLAT (cert. 17839). The 1944 and 1945 indexes show no Lester Green(e)–Kieff marriage, so this is a different marriage, and probably a different Lester.",
    personIds: ["lester-green"],
  },
  {
    id: "warn-lester-green-common",
    branch: "green-kieff",
    name: "Lester Green / Lester L. Greene",
    verdict: "caution",
    detail:
      "Lester L. Greene of Andover (10th Mountain, Co. C, 85th Infantry; Purple Heart) is a strong, likely match but stays unproven until Linda's birth certificate or his soldier file links him to Margaret.",
    personIds: ["lester-green"],
  },
  {
    id: "warn-earl-greene-vermont",
    branch: "green-kieff",
    name: "Earl J. Greene Jr. (Vermont, 1980)",
    verdict: "different-person",
    detail:
      "Vermont State Police list one unsolved homicide of a man surnamed Greene, Earl J. Greene Jr. (about 56), at Manchester in 1980. The first name does not match Lester.",
    personIds: ["lester-green"],
  },
  {
    id: "warn-kieff-spellings",
    branch: "green-kieff",
    name: "Kieff / O'Keeffe spellings",
    verdict: "caution",
    detail:
      "The name appears as O'Keeffe, O'Keefe, O'Kieff, Keefe, Keef, Kief and Kiff; the 1950 census index misreads it as \"Kielf\". Kieffer and Kiefer are different families.",
    personIds: ["legouri-michael-kieff", "michael-okieff", "dennis-okeeffe"],
  },
  {
    id: "warn-william-l-kieff",
    branch: "green-kieff",
    name: "William L. Kieff (WWII dead or missing)",
    verdict: "caution",
    detail:
      "Earlier notes set him aside as \"not Linda's father\". He is PFC William Liguori Kieff (1917–1942), Margaret's older brother, missing in action at Tebourba, Tunisia, and is now in the tree as Linda's uncle.",
    personIds: ["william-liguori-kieff"],
  },
  {
    id: "warn-mcauliffe-death-certificate",
    branch: "green-kieff",
    name: "Mary McAuliffe's parents",
    verdict: "caution",
    detail:
      "Her 1934 death certificate names her parents as Dennis and Mary (Driscoll) MacAulliffe; her baptism and Streeter's research show Michael and Bridget (Regan) McAuliffe.",
    personIds: ["mary-c-mcauliffe", "michael-mcauliffe", "bridget-regan"],
  },
  {
    id: "warn-linda-dean-others",
    branch: "green-kieff",
    name: "Other Linda Deans",
    verdict: "ruled-out",
    detail:
      "Not her: Linda Nicks Dean (1944–2024, New Orleans); Linda Belle Hall Dean (1942–2026, Pensacola); Linda May Dean (1943–2007, born a Dean in Salt Lake City).",
    personIds: ["linda-a-green"],
  },
  {
    id: "warn-valerie-cleveland-hempstead",
    branch: "green-kieff",
    name: "Valerie Cleveland of Hempstead, NY (d. 1986)",
    verdict: "ruled-out",
    detail:
      "A Valerie Cleveland who died in 1986 at Hempstead, Long Island is not Linda's sister, who is living.",
    personIds: ["valerie"],
  },
  {
    id: "warn-valerie-others",
    branch: "green-kieff",
    name: "Other Steuben-area Valeries",
    verdict: "ruled-out",
    detail:
      "Not her: Valerie Barcomb (née Whipple) and Valerie Monahan. Neither record ties to Margaret Kieff, Vic Cleveland or Lester Greene.",
    personIds: ["valerie"],
  },
  {
    id: "warn-daniel-cleveland-buffalo",
    branch: "green-kieff",
    name: "Daniel Cleveland of Buffalo",
    verdict: "ruled-out",
    detail:
      "A Daniel Cleveland of Buffalo, son of Walter and Santa Cleveland, is a different man from Linda's half-brother Dan Cleveland.",
    personIds: ["dan-cleveland"],
  },
  /* Murdough & Kemp */
  {
    id: "warn-charles-robert-murdough",
    branch: "murdough-kemp",
    name: '"Charles Robert Murdough"',
    verdict: "caution",
    detail:
      "A cousin's Maulucci tree calls Barbara's husband Charles Robert Murdough, but newspapers say Charles K.; his son is Charles R., so the tree probably mixed up father and son.",
    personIds: ["charles-k-murdough", "charles-r-murdough"],
  },
  {
    id: "warn-murdough-others",
    branch: "murdough-kemp",
    name: "Other Murdoughs",
    verdict: "ruled-out",
    detail:
      'Not family: Charles L. "Chick" Murdough (1934–2021) of Pennsylvania; Charles P. Murdough of Wilmette, Illinois; Robert A. Murdough (1937–2024) of Massachusetts.',
    personIds: ["charles-k-murdough", "robert-c-murdough"],
  },
  {
    id: "warn-john-s-kemp-clarendon",
    branch: "murdough-kemp",
    name: "John S. Kemp of Clarendon",
    verdict: "ruled-out",
    detail:
      "The 1936 snippet's Clarendon is in Virginia, not New York, and that Lois Kemp was born about 1924, 14 years too young to be Lois M. Kemp.",
    personIds: ["lois-m-kemp", "father-of-lois-kemp"],
  },
  {
    id: "warn-ben-murdough",
    branch: "murdough-kemp",
    name: "Ben Murdough of Orchard Park",
    verdict: "caution",
    detail:
      "Earlier noted as a possible relative. He is Roy B. \"Ben\" Murdough Jr., Robert's brother; his, Helen's and Deborah's obituaries prove Deborah Jane Murdough (about 1948–2011) and her eight siblings as Charles K.'s first cousins.",
    personIds: ["roy-b-murdough-jr", "deborah-jane-murdough"],
  },
  /* Maulucci & Pelosi */
  {
    id: "warn-antonio-maulucci",
    branch: "maulucci-pelosi",
    name: "Antonio Maulucci of Accadia (c. 1858–1944)",
    verdict: "ruled-out",
    detail:
      "The earlier candidate for Paul's father (father of a Giuseppe Maulucci b. 1890 who lived in Buffalo about 1915). Superseded by Donato \"Tony\" Maulucci (1852–1929), whose death record and widow Rose fit Paul's family.",
    personIds: ["donato-tony-maulucci", "paul-maulucci"],
  },
  {
    id: "warn-other-mauluccis",
    branch: "maulucci-pelosi",
    name: "Other Accadia Mauluccis",
    verdict: "caution",
    detail:
      "Other Maulucci families from Accadia lived in Buffalo and Hartford, Connecticut, e.g. Giuseppe/Joseph Maulucci (1890–1978) and Rocco Maulucci (1886–1965). None is proven close kin.",
    personIds: ["paul-maulucci"],
  },
  {
    id: "warn-victor-maulucci",
    branch: "maulucci-pelosi",
    name: "Victor D. Maulucci of Tonawanda (d. 2017)",
    verdict: "different-person",
    detail:
      "Not a known sibling of Daniel. Daniel's known siblings are Marie (Kennedy) and, as an unproven candidate, PFC Donald Paul Maulucci (KIA 1943). Daniel's grandson Daniel Maulucci (son of Rev. David) is also a different man from Daniel Rocco Maulucci.",
    personIds: ["daniel-rocco-maulucci"],
  },
  {
    id: "warn-pelosi-death-year",
    branch: "maulucci-pelosi",
    name: "Donato Pelosi's death year",
    verdict: "caution",
    detail:
      "Compiled trees give 1940; the NY Death Index shows 13 Aug 1935 at Buffalo (cert. 46762).",
    personIds: ["donato-daniel-pelosi"],
  },
  {
    id: "warn-barbara-murdough-others",
    branch: "maulucci-pelosi",
    name: "Other Barbara Murdoughs",
    verdict: "different-person",
    detail:
      "Barbara Murdough-Bricker (Pennsylvania) and Barbara Phillips-Murdough (Arizona) are different women.",
    personIds: ["barbara-ann-maulucci"],
  },
  /* Cislo */
  {
    id: "warn-jean-cislo-birth-year",
    branch: "cislo",
    name: "Jean Cislo's birth year",
    verdict: "caution",
    detail:
      "The Social Security applications index gives 1916; the death index, her age of 35 in the April 1950 census and the compiled tree all support 27 Mar 1915.",
    personIds: ["jean-cislo"],
  },
]

/* ------------------------------------------------------------------ */
/* Research log                                                        */
/* ------------------------------------------------------------------ */

const BASELINE = "2026-12-08"

export const RESEARCH_LOG: Array<ResearchLogEntry> = [
  /* Dean */
  {
    id: "log-dean-rebecca-notice",
    branch: "dean",
    kind: "found",
    date: BASELINE,
    text: "Rebecca L. Murdough's 2000 Buffalo News death notice names \"Michelle (Brian) Dean\" and Jared: the record that proves Jared's parents.",
    personIds: [
      "jared-brian-dean",
      "brian-david-dean",
      "michelle-marie-murdough",
    ],
    sourceIds: ["src-rebecca-murdough-notice-2000"],
  },
  {
    id: "log-dean-hayhurst",
    branch: "dean",
    kind: "found",
    date: BASELINE,
    text: "Hayhurst Funeral Home memorial page for David Dean, 28 Jan 1939 – 21 Jun 2024, Broken Arrow, OK. No obituary text and no tribute messages.",
    personIds: ["david-phillip-dean"],
    sourceIds: ["src-hayhurst-david-dean"],
  },
  {
    id: "log-dean-birth-index",
    branch: "dean",
    kind: "found",
    date: BASELINE,
    text: "1939 NY State Birth Index, p. 310: Dean, David P., 28 Jan, Hornell, cert. 5576. David was born at Hornell, five miles from Canisteo.",
    personIds: ["david-phillip-dean"],
    sourceIds: ["src-ny-birth-index-1939"],
  },
  {
    id: "log-dean-1950-hornell",
    branch: "dean",
    kind: "found",
    date: BASELINE,
    text: "1950 census, Hornell ED 51-84, sheet 5: Irene Dean (head, 39, separated), Kathryn (12), David (11) and Kathryn Davis (mother, 65, widowed) at 26 Erie Ave., across from St. Ann's Church.",
    personIds: [
      "kathryn-irene-davis",
      "kathryn-kay-wall",
      "david-phillip-dean",
      "kathryn-davis",
    ],
    sourceIds: ["src-1950-census-hornell"],
  },
  {
    id: "log-dean-kay-wall",
    branch: "dean",
    kind: "found",
    date: BASELINE,
    text: 'Kay (Dean) Wall\'s 2023 obituary: "daughter of the late George and Irene (Davis) Dean", predeceased by grandmother Kathryn Davis, survived by "one brother, David Dean".',
    personIds: [
      "kathryn-kay-wall",
      "george-dean",
      "kathryn-irene-davis",
      "kathryn-davis",
    ],
    sourceIds: ["src-kay-wall-obituary-2023"],
  },
  {
    id: "log-dean-irene-death",
    branch: "dean",
    kind: "found",
    date: BASELINE,
    text: "NY State Death Index 1992: Irene Dean, d. 24 Aug 1992, Hornell, age 82 (state file 060145); buried St. Mary's Cemetery, Fremont.",
    personIds: ["kathryn-irene-davis"],
    sourceIds: ["src-ny-death-index", "src-st-marys-fremont"],
  },
  {
    id: "log-dean-parish-bulletins",
    branch: "dean",
    kind: "found",
    date: BASELINE,
    text: 'Our Lady of the Valley (St. Ann\'s, Hornell) bulletins, July 2018 and July 2019: "Dave and Linda Dean" on the parish prayer list.',
    personIds: ["david-phillip-dean", "linda-a-green"],
    sourceIds: ["src-olv-bulletin-2018", "src-olv-bulletin-2019"],
  },
  {
    id: "log-dean-1964-corrected",
    branch: "dean",
    kind: "corrected",
    date: BASELINE,
    text: 'The 1964 marriage bride was earlier called "unreadable" (the OCR text is garbled). The page scan clearly shows spouse code GREE: David P. Dean married Linda A. Greene, 7 Mar 1964, Canisteo, cert. 8922.',
    personIds: ["david-phillip-dean", "linda-a-green"],
    sourceIds: ["src-ny-marriage-index-1964-p670"],
  },
  {
    id: "log-dean-george-candidates",
    branch: "dean",
    kind: "lead",
    date: BASELINE,
    text: "Two unproven candidates for George Dean: George Donald Dean (1909–1992, Gate of Heaven, Andover) and George R. Dean (c. 1900–1952, died Bath).",
    personIds: ["george-dean"],
    sourceIds: ["src-gate-of-heaven-andover", "src-ny-death-index"],
  },
  {
    id: "log-dean-va",
    branch: "dean",
    kind: "not-found",
    date: BASELINE,
    text: "VA Nationwide Gravesite Locator: no VA-furnished marker or Fort Gibson burial for David P. Dean. His service record has not been requested yet.",
    personIds: ["david-phillip-dean"],
    sourceIds: ["src-va-gravesite-locator"],
  },
  /* Green & Kieff */
  {
    id: "log-kieff-1950",
    branch: "green-kieff",
    kind: "found",
    date: BASELINE,
    text: "1950 census, Canisteo (NARA images 0022–0023, stamped sheets 21–22): Legouri and Mary Kieff with son Francis, daughter Margaret T. Green (separated) and granddaughter Linda A., 5.",
    personIds: [
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "margaret-teresa-kieff",
      "linda-a-green",
    ],
    sourceIds: [
      "src-1950-census-canisteo-sheet22",
      "src-1950-census-canisteo-sheet23",
    ],
  },
  {
    id: "log-kieff-woodlawn",
    branch: "green-kieff",
    kind: "found",
    date: BASELINE,
    text: 'Woodlawn Cemetery, Canisteo, Sec. A-18: Margaret Teresa Cleveland (1921–1994), "spouse of Mr. Greene, Vic Cleveland", and Vic I. Cleveland (1924–1991). Margaret Kieff became Margaret Cleveland.',
    personIds: ["margaret-teresa-kieff", "vic-i-cleveland", "lester-green"],
    sourceIds: ["src-woodlawn-canisteo"],
  },
  {
    id: "log-kieff-betty-lewis",
    branch: "green-kieff",
    kind: "found",
    date: BASELINE,
    text: "Betty (Kieff) Lewis's 2021 obituary proves the full Kieff sibling group, including William Liguori Kieff (KIA 1942).",
    personIds: [
      "betty-lewis",
      "william-liguori-kieff",
      "margaret-teresa-kieff",
    ],
    sourceIds: ["src-betty-lewis-obituary-2021"],
  },
  {
    id: "log-green-1964-bride-page",
    branch: "green-kieff",
    kind: "corrected",
    date: BASELINE,
    text: 'The 1964 NY Marriage Index bride page (p. 1026, leaf 1048) reads "GREENE LINDA A, CANISTE, DEAN, 3 7, 8922": Linda\'s legal maiden name is Greene, not Green. Canisteo High School alumni lists show Linda Greene, Class of 1963.',
    personIds: ["linda-a-green"],
    sourceIds: ["src-ny-marriage-index-1964-p1026", "src-canisteo-alumni"],
  },
  {
    id: "log-kieff-cleveland-marriage",
    branch: "green-kieff",
    kind: "found",
    date: BASELINE,
    text: "1953 NY Marriage Indexes (brides p. 1823, grooms p. 2815): Margaret T. Kieff married Vic I. Cleveland at Canisteo on 12 Dec 1953, cert. 54429. The 1950 census (ED 51-27) shows Vic, 25, never married, with his parents Horace and Grace at Canisteo.",
    personIds: ["margaret-teresa-kieff", "vic-i-cleveland"],
    sourceIds: [
      "src-ny-marriage-index-1953-brides",
      "src-ny-marriage-index-1953-grooms",
      "src-1950-census-canisteo-cleveland",
    ],
  },
  {
    id: "log-kieff-valerie",
    branch: "green-kieff",
    kind: "supplied",
    date: BASELINE,
    text: "The family confirms Linda's sister Valerie. She is not in the 1950 Canisteo household or the pre-1965 NY indexes, so she is most likely Margaret and Vic's post-1953 daughter; the 1991 and 1994 Cleveland obituaries should name her.",
    personIds: ["valerie", "linda-a-green", "margaret-teresa-kieff"],
    sourceIds: ["src-1950-census-canisteo-sheet23"],
  },
  {
    id: "log-kieff-william-mia",
    branch: "green-kieff",
    kind: "found",
    date: BASELINE,
    text: "DPAA and HonorStates: PFC William L. Kieff (ASN 32033829), 6th Armored Infantry, 1st Armored Division, missing at Tebourba, Tunisia on 6 Dec 1942; non-recoverable, on the Tablets of the Missing at Carthage.",
    personIds: ["william-liguori-kieff"],
    sourceIds: [
      "src-dpaa-wwii-unaccounted-ny",
      "src-honorstates-william-kieff",
    ],
  },
  {
    id: "log-green-andover",
    branch: "green-kieff",
    kind: "lead",
    date: BASELINE,
    text: "Andover Purple Heart Winners list Greene, Lester L. (WWII, survived); the 10th Mountain index lists LESTER L GREENE, C 85TH INF. A strong, likely match for Linda's father.",
    personIds: ["lester-green"],
    sourceIds: ["src-andover-purple-heart", "src-denver-10th-mountain-index"],
  },
  {
    id: "log-green-marriage-indexes",
    branch: "green-kieff",
    kind: "not-found",
    date: BASELINE,
    text: "1944 and 1945 NY Marriage Indexes read page by page: no Lester Green(e)–Margaret Kieff marriage in NY outside NYC. The 1944 Bath marriage of Lester P. Green (SLAT) is a different marriage.",
    personIds: ["lester-green", "margaret-teresa-kieff"],
    sourceIds: ["src-ny-marriage-index", "src-ny-marriage-index-1944-p294"],
  },
  {
    id: "log-green-death-indexes",
    branch: "green-kieff",
    kind: "not-found",
    date: BASELINE,
    text: "No Lester L. Greene death in the NY Death Index (1946–2017) and no Lester Green(e) in the Vermont Death Index (Jul 2008–2020). Same-name Vermont case ruled out: Earl J. Greene Jr. (Manchester, 1980).",
    personIds: ["lester-green"],
    sourceIds: ["src-ny-death-index", "src-vsp-earl-greene"],
  },
  {
    id: "log-green-supplied",
    branch: "green-kieff",
    kind: "supplied",
    date: BASELINE,
    text: "From the family: Perry Streeter's O'Keeffe genealogy; Linda's maiden name Green; Lester Green, a Purple Heart veteran who later lived in Vermont and was murdered; half-brother Dan Cleveland.",
    personIds: ["linda-a-green", "lester-green", "dan-cleveland"],
    sourceIds: ["src-perry-streeter"],
  },
  {
    id: "log-okieff-death-records",
    branch: "green-kieff",
    kind: "found",
    date: BASELINE,
    text: "NY Death Index and St. Mary's Old Catholic Cemetery, Rexville confirm Michael O'Kieff (d. 1924, #59968) and Mary (McAuliffe) O'Kieff (d. 1934, #27062), promoting both to proven.",
    personIds: ["michael-okieff", "mary-c-mcauliffe"],
    sourceIds: ["src-ny-death-index", "src-perry-streeter"],
  },
  /* Murdough & Kemp */
  {
    id: "log-murdough-directory",
    branch: "murdough-kemp",
    kind: "found",
    date: BASELINE,
    text: "1934 Buffalo City Directory, 1273 Abbott Rd.: Roy B. (Ruth) Murdough, asst. millwright, with sons Robt C. and Kenneth R., both clerks.",
    personIds: [
      "roy-b-murdough-sr",
      "ruth-murdough",
      "robert-c-murdough",
      "kenneth-r-murdough",
    ],
    sourceIds: ["src-buffalo-directory-1934"],
  },
  {
    id: "log-murdough-ben",
    branch: "murdough-kemp",
    kind: "found",
    date: BASELINE,
    text: 'Roy B. "Ben" Murdough Jr.\'s 2001 obituary: "brother of the late Ken and Robert Murdough".',
    personIds: ["roy-b-murdough-jr", "robert-c-murdough"],
    sourceIds: ["src-roy-murdough-jr-obituary"],
  },
  {
    id: "log-murdough-vitals",
    branch: "murdough-kemp",
    kind: "found",
    date: BASELINE,
    text: "1939 NY Marriage Index cert. 39796 gives Lois's middle initial M.; NY Death Index: Robert C. Murdough d. 13 Jun 1982 (Orchard Park), Lois M. Murdough d. 24 Jul 1990 (Buffalo).",
    personIds: ["robert-c-murdough", "lois-m-kemp"],
    sourceIds: ["src-ny-marriage-index", "src-ny-death-index"],
  },
  {
    id: "log-murdough-cousins",
    branch: "murdough-kemp",
    kind: "found",
    date: BASELINE,
    text: "Ben, Helen and Deborah Murdough's Buffalo News obituaries prove all nine children of Roy B. Murdough Jr. and Helen M. Boardman, Charles K.'s first cousins; Deborah is promoted from likely to proven.",
    personIds: [
      "roy-b-murdough-jr",
      "helen-boardman",
      "deborah-jane-murdough",
      "pam-mikulec",
      "michael-john-murdough",
    ],
    sourceIds: [
      "src-roy-murdough-jr-obituary",
      "src-helen-murdough-obituary-2009",
      "src-deborah-murdough-obituary-2011",
    ],
  },
  {
    id: "log-kemp-clarendon",
    branch: "murdough-kemp",
    kind: "corrected",
    date: BASELINE,
    text: "Ruled out John S. Kemp of Clarendon: the 1936 snippet is Clarendon, Virginia, and that Lois was born about 1924. Best remaining lead: Charles W. Kemp of Orchard Park (d. 1937).",
    personIds: ["lois-m-kemp", "father-of-lois-kemp"],
    sourceIds: ["src-geneanet-kemp-1936", "src-brd-deaths-index"],
  },
  /* Maulucci, Pelosi & Cislo */
  {
    id: "log-maulucci-promoted",
    branch: "maulucci-pelosi",
    kind: "found",
    date: BASELINE,
    text: "NY Death Index and the 1934 Buffalo City Directory (221 Virginia St.) promote Paul Maulucci, Bridget Pelosi, Donato Pelosi and Margherita Carnevale from likely to proven.",
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "donato-daniel-pelosi",
      "margherita-carnevale",
    ],
    sourceIds: ["src-ny-death-index", "src-buffalo-directory-1934"],
  },
  {
    id: "log-pelosi-corrected",
    branch: "maulucci-pelosi",
    kind: "corrected",
    date: BASELINE,
    text: "Donato Pelosi died 13 Aug 1935 (NY cert. 46762), not 1940 as the compiled trees say.",
    personIds: ["donato-daniel-pelosi"],
    sourceIds: ["src-ny-death-index", "src-ancestry-pelosi"],
  },
  {
    id: "log-maulucci-donato",
    branch: "maulucci-pelosi",
    kind: "lead",
    date: BASELINE,
    text: 'Donato "Tony" Maulucci (b. 1852 Accadia, d. 25 Aug 1929 Buffalo) and widow Rose (1470 E. Delavan Ave., 1934) are likely Paul\'s parents, replacing the Antonio Maulucci candidate.',
    personIds: ["donato-tony-maulucci", "rose-maulucci", "paul-maulucci"],
    sourceIds: ["src-ny-death-index", "src-buffalo-directory-1934"],
  },
  {
    id: "log-maulucci-cousins",
    branch: "maulucci-pelosi",
    kind: "found",
    date: BASELINE,
    text: "Michelle's Maulucci first cousins: Susan Maulucci's 2026 obituary names all eight of Rev. David's children with spouses; Diane Gabioud's 2019 obituary names Daniel and Scott Kazmierczak; D'Youville and Resurrection Life Church pages name Jessica (Quinn) Manns. Clayton W. Kennedy Jr.'s 2009 obituary names Barbara's Kennedy first cousins.",
    personIds: [
      "david-daniel-maulucci",
      "diana-gabioud",
      "beatrice-quinn",
      "jessica-manns",
      "marie-maulucci-kennedy",
    ],
    sourceIds: [
      "src-susan-maulucci-obituary-2026",
      "src-diane-gabioud-obituary-2019",
      "src-paul-gabioud-obituary-2015",
      "src-reslife-jessica-manns",
      "src-clayton-kennedy-obituary-2009",
    ],
  },
  {
    id: "log-maulucci-seneca-street",
    branch: "maulucci-pelosi",
    kind: "found",
    date: BASELINE,
    text: "A 2007 NYS DEC brownfield site assessment shows Daniel and Jean Maulucci owned 1121 Seneca Street, Buffalo, the historic address of Seneca Plating Co.",
    personIds: ["daniel-rocco-maulucci", "jean-cislo"],
    sourceIds: ["src-nysdec-seneca-street-esa"],
  },
  {
    id: "log-cislo-directory",
    branch: "cislo",
    kind: "found",
    date: BASELINE,
    text: "1934 Buffalo City Directory: John Cislo, molder, 100 Fillmore Ave., with Stella and Jennie. NY Death Index: Stella d. 24 Sep 1970; John likely d. 13 Nov 1951.",
    personIds: ["john-cislo", "stella-zacharyasz", "jean-cislo"],
    sourceIds: ["src-buffalo-directory-1934", "src-ny-death-index"],
  },
  {
    id: "log-cislo-roster-blocked",
    branch: "cislo",
    kind: "not-found",
    date: BASELINE,
    text: "The Florence Radominski notice and the sortedbyname Cislo index refuse automated access, so only Jean and Florence are modeled among the Cislo children.",
    personIds: ["florence-radominski"],
    sourceIds: ["src-radominski-notice-2012", "src-ssaci-cislo"],
  },
  {
    id: "log-dean-wall-cousins",
    branch: "dean",
    kind: "found",
    date: BASELINE,
    text: "Kay Wall's 2023 obituary names the spouses of four of her children (Peter, Mary, Monica and Andrew). SVD, Divine Word College and parish pages document Rev. Augustine \"Gus\" Wall's career, now Provincial Superior of the SVD Southern Province.",
    personIds: ["kathryn-kay-wall", "gus-wall"],
    sourceIds: [
      "src-kay-wall-obituary-2023",
      "src-svd-southern-province-staff",
    ],
  },
  {
    id: "log-living-privacy",
    branch: "unknown",
    kind: "supplied",
    date: BASELINE,
    text: "Living relatives (Athena, Yvette and their families; Jared's siblings) come from the family. People-search sites were deliberately not used.",
    personIds: ["athena-kaye", "yvette-cordell"],
  },
]

/* ------------------------------------------------------------------ */
/* Editorial callouts                                                  */
/* ------------------------------------------------------------------ */

export const EDITORIAL_CALLOUTS: Array<EditorialCallout> = [
  {
    id: "callout-dean-breakthrough",
    tone: "breakthrough",
    title: "The Dean line opens up",
    body: "David was born at Hornell in 1939. The 1950 census finds him there with his mother Irene, sister Kathryn and grandmother Kathryn Davis, and Kay's 2023 obituary names their parents, George and Irene (Davis) Dean.",
    branch: "dean",
    personIds: [
      "david-phillip-dean",
      "george-dean",
      "kathryn-irene-davis",
      "kathryn-davis",
      "kathryn-kay-wall",
    ],
  },
  {
    id: "callout-lester-likely",
    tone: "caution",
    title: "Lester Green(e): likely, not yet proven",
    body: "Lester L. Greene of Andover — 10th Mountain Division, Co. C, 85th Infantry, Purple Heart, survived the war — fits the family story in place, time and service. Until Linda's 1945 birth certificate or his soldier file names Margaret or Linda, the match stays Likely.",
    branch: "green-kieff",
    personIds: ["lester-green", "linda-a-green"],
  },
  {
    id: "callout-margaret-cleveland",
    tone: "breakthrough",
    title: "Margaret Kieff became Margaret Cleveland",
    body: 'Woodlawn Cemetery\'s record of Margaret Teresa Cleveland reads "spouse of Mr. Greene, Vic Cleveland … d/o Legouri and Mary McGill Kieff", settling both of her marriages.',
    branch: "green-kieff",
    personIds: ["margaret-teresa-kieff", "vic-i-cleveland"],
  },
  {
    id: "callout-linda-greene",
    tone: "correction",
    title: "Linda's maiden name is Greene",
    body: 'The bride page of the 1964 NY Marriage Index reads "GREENE LINDA A", matching Woodlawn Cemetery\'s "Mr. Greene". Earlier notes, following the 1950 census, wrote Green.',
    branch: "green-kieff",
    personIds: ["linda-a-green", "lester-green"],
  },
  {
    id: "callout-valerie",
    tone: "note",
    title: "Linda's sister Valerie",
    body: "The family confirms a sister, Valerie. Margaret married Vic Cleveland in December 1953 and Valerie is not in the 1950 household, so she is probably their daughter; the Cleveland obituaries should give her married name.",
    branch: "green-kieff",
    personIds: ["valerie", "linda-a-green"],
  },
  {
    id: "callout-william-kieff",
    tone: "correction",
    title: "William L. Kieff rejoins the family",
    body: "Once set aside as \"not Linda's father\", PFC William Liguori Kieff (1917–1942) is Margaret's older brother, missing in action at Tebourba, Tunisia, and remembered on the Tablets of the Missing at Carthage.",
    branch: "green-kieff",
    personIds: ["william-liguori-kieff"],
  },
  {
    id: "callout-murdough-parents",
    tone: "breakthrough",
    title: "Roy and Ruth Murdough of Abbott Road",
    body: "The 1934 Buffalo City Directory puts Robert C. Murdough at 1273 Abbott Rd. with his parents Roy B. and Ruth and his brother Kenneth; his brother Ben's 2001 obituary confirms the family.",
    branch: "murdough-kemp",
    personIds: ["roy-b-murdough-sr", "ruth-murdough", "robert-c-murdough"],
  },
  {
    id: "callout-maulucci-proven",
    tone: "breakthrough",
    title: "Four Italian-born ancestors proven",
    body: "Death records and the 1934 directory (221 Virginia St.) prove Paul Maulucci, Bridget Pelosi and her parents Donato and Margherita Pelosi, and correct Donato's death to 1935.",
    branch: "maulucci-pelosi",
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "donato-daniel-pelosi",
      "margherita-carnevale",
    ],
  },
  {
    id: "callout-streeter",
    tone: "note",
    title: "Perry Streeter's O'Keeffe genealogy",
    body: "The Kieff line from Legouri back to County Cork rests on Perry Streeter's sourced 1999/2003 genealogy, reproduced here in full with its copyright notice.",
    branch: "green-kieff",
    personIds: ["dennis-okeeffe", "michael-okieff", "legouri-michael-kieff"],
  },
  {
    id: "callout-privacy",
    tone: "privacy",
    title: "Living relatives",
    body: "Living family are shown by name and relationship only: no addresses, phone numbers, emails or exact birth dates. Birth years appear only where a public 1950 census already shows them.",
  },
]
