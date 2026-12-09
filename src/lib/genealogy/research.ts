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
      "Jared's father's father's side: David P. Dean of Hornell, his parents George and Irene (Davis) Dean, and grandmother Kathryn Davis; and, through George Donald Dean of Andover, the Deans of Andover, Allegany County, back to Patrick Dean of Ireland.",
    accent: "dean",
    origin: "Hornell & Andover, NY · Ireland",
  },
  "green-kieff": {
    id: "green-kieff",
    label: "Green, Kieff & O'Keeffe",
    shortLabel: "Green · Kieff",
    description:
      "Grandmother Linda's side: her father Lester L. Greene of Andover and his parents, the Kieffs of Irish Hill and Canisteo, and the O'Keeffe, McAuliffe, McGill and Hamilton families back to Counties Cork and Antrim.",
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
    era: "born 1881–99",
  },
  {
    generation: 5,
    label: "Generation 5",
    relationship: "3× great-grandparents",
    era: "born 1842–65",
  },
  {
    generation: 6,
    label: "Generation 6",
    relationship: "4× great-grandparents",
    era: "born c. 1805–29",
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
    goal: "Confirm her father's full name, age, birthplace and occupation, and so prove (or disprove) that he is Lester Lavern Greene of Hallsport and Andover, 10th Mountain Division.",
    steps: [
      "Linda (or Brian, as her child, with proof of relationship) requests a certified long-form copy from the NYS Department of Health, Vital Records.",
      "Compare the father's details with Lester Lavern Greene: born 28 May 1918 at Hallsport, Town of Independence, Allegany Co.; in the Army from May 1942 (ASN 32282417).",
      "Ask for her baptismal certificate from the Canisteo/Rexville Catholic parish too: it names both parents.",
    ],
    access:
      "Restricted to the person named or close family; NYS DOH fee applies.",
    links: [
      {
        label: "NYS Department of Health: vital records",
        url: "https://www.health.ny.gov/vital_records/",
      },
    ],
    personIds: ["linda-a-green", "lester-green", "margaret-teresa-kieff"],
    sourceIds: [
      "src-ny-birth-index-1918",
      "src-ssa-application-lester",
      "src-wwii-enlistment-lester",
    ],
  },
  {
    id: "q-lester-vt-death-certificate",
    title: "Order Lester L. Greene's 1998 Vermont death certificate",
    priority: 1,
    branch: "green-kieff",
    status: "open",
    goal: "Read the official cause and manner of death, and fix the date and place. The coverage says he died at Morrisville on 22 Aug 1998 and was found in the Winooski River at Bolton on 23 Aug, so the certificate may be filed in either town. It also names the informant, the funeral home and his marital status (Thelma died in 1983).",
    steps: [
      "Ask the Bolton town clerk (Chittenden Co.), where the body was found, for the 1998 death certificate of Lester L. Greene, born 28 May 1918.",
      "Ask the Morristown town clerk (Morrisville is a village in the Town of Morristown, Lamoille Co.), where police said he died.",
      "If neither town has it, request it from Vermont Department of Health Vital Records or the Vermont State Archives and Records Administration (VSARA).",
      "Note the cause and manner of death, the date and place of death, the informant and the funeral home.",
    ],
    access:
      "Bolton and Morristown town clerks; Vermont Department of Health Vital Records; VSARA.",
    links: [
      {
        label: "Vermont Department of Health: vital records",
        url: "https://www.healthvermont.gov/stats/vital-records",
      },
      {
        label: "Vermont State Archives and Records Administration",
        url: "https://sos.vermont.gov/vsara/",
      },
    ],
    personIds: ["lester-green"],
    sourceIds: [
      "src-ssa-death-lester",
      "src-va-gravesite-lester",
      "src-findagrave-lester",
      "src-bfp-1998-09-03-p1",
    ],
  },
  {
    id: "q-lester-medical-examiner",
    title: "Request the 1998 medical examiner's report on Lester L. Greene",
    priority: 2,
    branch: "green-kieff",
    status: "open",
    goal: "Learn the cause of death and how he was identified: by fingerprints, medical records or his artificial knees. The Vermont Office of the Chief Medical Examiner examined the unidentified man recovered from the Winooski River at Bolton about 23 Aug 1998, later identified as Lester L. Greene.",
    steps: [
      "Write to the Vermont Office of the Chief Medical Examiner (Burlington) for the 1998 report on Lester L. Greene, born 28 May 1918, recovered from the Winooski River at Bolton about 23 Aug 1998.",
      "Ask how he was identified, and whether the knee implants' serial numbers were used.",
    ],
    access:
      "Medical examiner reports are generally released to next of kin; Linda, as his daughter, is the natural requester. Expect to send a death certificate and proof of relationship.",
    links: [
      {
        label: "Vermont Office of the Chief Medical Examiner",
        url: "https://www.healthvermont.gov/systems/medical-examiner",
      },
    ],
    personIds: ["lester-green", "linda-a-green"],
    sourceIds: ["src-bfp-1998-08-25-p1", "src-vt-papers-1998-08-29-appeal"],
  },
  {
    id: "q-lester-court-files",
    title:
      "Find the 1998–99 court files: State v. Elizabeth Fadden and State v. Thomas Carver",
    priority: 2,
    branch: "green-kieff",
    status: "open",
    goal: "The criminal files hold the probable-cause affidavits, which would state the alleged cause of death, how the body was wrapped (tarp or rug), how he was identified, and how Elizabeth Fadden was his stepdaughter. Her case ended when she died before trial in June 1999; the outcome of Thomas Carver's accessory charge is not established.",
    steps: [
      "Ask the Lamoille criminal court clerk at Hyde Park (in 1998, Lamoille District Court; now the Lamoille Unit of the Vermont Superior Court) for both files. It is the likely venue because police said he died at Morrisville.",
      "If they are not there, ask the Chittenden criminal court in Burlington, the county where the body was found.",
      "Closed files from 1998–99 may have moved to VSARA; ask the clerk where they are kept.",
      "Ask for the probable-cause affidavits and the docket entries, including how each case ended.",
    ],
    access:
      "Vermont Superior Court, Criminal Division (Lamoille or Chittenden Unit), or VSARA for archived files.",
    links: [
      {
        label: "Vermont Judiciary",
        url: "https://www.vtcourts.gov/",
      },
      {
        label: "Vermont State Archives and Records Administration",
        url: "https://sos.vermont.gov/vsara/",
      },
    ],
    personIds: ["lester-green"],
    sourceIds: [
      "src-bfp-1998-09-03-p1",
      "src-news-and-citizen-1998-09-10-p1",
      "src-rutland-herald-1999-06-16-p14",
      "src-cap-vermont-reports",
    ],
  },
  {
    id: "q-lester-newspaper-microfilm",
    title: "Read the full 1998–99 newspaper coverage",
    priority: 2,
    branch: "green-kieff",
    status: "open",
    goal: "Only headlines and search-index hits have been read. The full articles would confirm the details found so far (tarp or rug, the knees, the charges, the two dates), how Elizabeth Fadden was his stepdaughter, and how Thomas Carver's case ended.",
    steps: [
      'Burlington Free Press: 25 Aug 1998, p. 1; 29 Aug, p. 13; 3 Sep, pp. 1 and 10; 4 Sep, pp. 1 and 11; 6 Sep, p. 18; 15 Sep, pp. 11 and 13; 1 Oct, p. 1; 6 Jan 1999, pp. 1 and 5; 8 Jan 1999, p. 13 (the only page with "rug"); 16 Jun 1999, p. 15.',
      "Rutland Herald: 31 Aug 1998, p. 10; 3 Sep, pp. 6 and 16; 16 Sep, pp. 6 and 14; 16 Jun 1999, p. 14.",
      "News and Citizen (Morrisville): 10, 17 and 24 Sep 1998; 7 Jan, 15 Apr, 29 Apr, 20 May and 17 Jun 1999.",
      "Valley News: 30 Aug 1998, p. 13; 5 Sep, pp. 1 and 3; 18 Jun 1999, p. 7. Also the Bennington Banner, 3 Sep 1998, p. 3, and the Boston Globe, 4 Sep 1998, p. 72.",
    ],
    access:
      "A newspapers.com subscription, or microfilm at the Vermont State Library or the University of Vermont's Bailey/Howe Library.",
    personIds: ["lester-green"],
    sourceIds: [
      "src-bfp-1998-08-25-p1",
      "src-vt-papers-1998-08-29-appeal",
      "src-bfp-1998-09-03-p1",
      "src-bfp-1998-09-03-p10",
      "src-bfp-1998-09-04-p1",
      "src-valley-news-1998-09-05-p1",
      "src-news-and-citizen-1998-09-10-p1",
      "src-rutland-herald-1999-06-16-p14",
    ],
  },
  {
    id: "q-lester-10th-mountain",
    title: "Request Lester L. Greene's 10th Mountain soldier file",
    priority: 2,
    branch: "green-kieff",
    status: "in-progress",
    goal: "His serial number and enlistment are known (ASN 32282417, inducted 1 May 1942). Still wanted: his personnel file and hospital admission cards, for the date and place of his wound in Italy, his next of kin and his postwar address.",
    steps: [
      "Done: NARA's WWII Army enlistment records (AAD) give ASN 32282417, inducted at Buffalo on 1 May 1942, Allegany Co., married.",
      "Request his personnel file from the National Personnel Records Center with SF-180, citing ASN 32282417. The 1973 fire destroyed most WWII Army files, so also ask for what survives elsewhere: his hospital admission cards, the Co. C, 85th Infantry morning reports, and his VA claim (BIRLS) and headstone application.",
      "Search the WWII hospital admission cards (Fold3) for ASN 32282417: his wound should fall between Feb and May 1945.",
      "Ask the Denver Public Library's 10th Mountain Division Resource Center for any file on LESTER L GREENE (32282417), the Co. C, 85th Infantry rosters and Blizzard newsletter mentions, which may give his postwar Vermont address.",
    ],
    access:
      "Next-of-kin requests through NPRC; the Denver library answers research queries by email.",
    links: [
      {
        label: "National Archives: request military service records",
        url: "https://www.archives.gov/veterans/military-service-records",
      },
      {
        label: "Standard Form 180",
        url: "https://www.archives.gov/veterans/military-service-records/standard-form-180",
      },
    ],
    personIds: ["lester-green"],
    sourceIds: [
      "src-wwii-enlistment-lester",
      "src-denver-10th-mountain-index",
      "src-andover-purple-heart",
      "src-andover-wwii-veterans",
    ],
  },
  {
    id: "q-lester-pa-marriage",
    title: "Find Lester and Margaret's marriage in Pennsylvania",
    priority: 2,
    branch: "green-kieff",
    status: "open",
    goal: "Prove that Lester L. Greene married Margaret T. Kieff. He was already married when inducted on 1 May 1942, yet no New York index for 1938–1945 shows the wedding. The likeliest place (an inference, not a record) is Potter or Tioga County, PA, just over the state line from Andover, between 1939 and April 1942.",
    steps: [
      "Ask the Potter County Register & Recorder / Clerk of Orphans' Court (Coudersport) for a marriage license for Lester L. Greene and Margaret T. Kieff, 1939 – Apr 1942.",
      "Ask the Tioga County Register & Recorder (Wellsboro) for the same years.",
      "If neither has it, search both counties for 1942–1944, then New York City.",
    ],
    access:
      "Pennsylvania marriage licenses are kept by each county's Register & Recorder / Clerk of Orphans' Court.",
    personIds: ["lester-green", "margaret-teresa-kieff", "linda-a-green"],
    sourceIds: [
      "src-wwii-enlistment-lester",
      "src-ny-marriage-index-1938-1943",
      "src-ny-marriage-index",
      "src-nyc-marriage-index",
    ],
  },
  {
    id: "q-george-dean-identity",
    title: "Order George and Irene's 1937 marriage certificate (no. 15490)",
    priority: 3,
    branch: "dean",
    status: "in-progress",
    goal: "Documentation, not proof: George's identity is already Proven by family knowledge and his Social Security record. The certificate would put it in a single record, giving the groom's age, birthplace, residence and parents (George D. Dean, about 27, born Andover, son of Frank B. Dean and Margaret Shine), and the bride's parents, which would name Irene's still-unknown father.",
    steps: [
      'Done: the 1937 NY Marriage Index pairs "Dean, George" (p. 493) and "Davis, Kathryn I." (p. 486): both 17 Apr 1937, Hornell, certificate 15490.',
      "Request a genealogical copy from NYS Department of Health Vital Records (marriages over 50 years old), citing George Dean and Kathryn I. Davis, Hornell, 17 Apr 1937, certificate 15490, or ask the Hornell City Clerk for the local register copy.",
      "Note Irene's parents' names: her father, Kathryn Davis's husband, is not yet identified.",
      "If the parish married them, St. Ann's 1937 marriage register (now held by Our Lady of the Valley Parish, Hornell) names both sets of parents too.",
    ],
    access:
      "NYS DOH genealogical copies of marriages over 50 years old (fee applies), or the Hornell City Clerk.",
    links: [
      {
        label: "NYS Department of Health: genealogy records",
        url: "https://www.health.ny.gov/vital_records/genealogy.htm",
      },
    ],
    personIds: [
      "george-dean",
      "kathryn-irene-davis",
      "father-of-irene-davis",
      "frank-b-dean",
      "margaret-shine",
    ],
    sourceIds: [
      "src-ny-marriage-index-1937-grooms",
      "src-ny-marriage-index-1937-brides",
      "src-ny-birth-index-1909",
    ],
  },
  {
    id: "q-george-texas-death-certificate",
    title: "Order George D. Dean's 1992 Texas death certificate",
    priority: 2,
    branch: "dean",
    status: "open",
    goal: "Documents his death and family in one record. A Texas death certificate names the deceased's parents, his marital status, any widow or ex-spouse, the place of death and the informant. The family remembers that George was living with David when he died, so the informant was probably David.",
    steps: [
      "Request the death certificate of George D. Dean, born 17 Nov 1909 in New York, died 17 Aug 1992, last residence Richardson, TX (ZIP 75080), from Texas DSHS Vital Statistics. Richardson lies in both Dallas and Collin counties, so try both county clerks too.",
      "Check the parents (Frank B. Dean and Margaret Shine would also test her Likely maiden name), the informant and the funeral home.",
      "Look for his obituary in the Dallas Morning News, the Wellsville Daily Reporter and the Hornell Evening Tribune, late August 1992.",
    ],
    access:
      "Texas DSHS releases death records more than 25 years old; county clerks in Dallas and Collin counties also issue copies.",
    links: [
      {
        label: "Texas DSHS: death records",
        url: "https://www.dshs.texas.gov/vital-statistics/death-records",
      },
    ],
    personIds: ["george-dean", "david-phillip-dean"],
    sourceIds: ["src-ssa-death-george-d-dean", "src-andover-wwii-veterans"],
  },
  {
    id: "q-dean-1940-census",
    title: "Find George and Irene's family in the 1940 census",
    priority: 2,
    branch: "dean",
    status: "open",
    goal: "The April 1940 census should show the young family together in or near Hornell, with George's age, birthplace and occupation, and where he lived in 1935. George D. Dean would be 30 and born in New York.",
    steps: [
      "Anyone in the family can do this in an evening: make a free FamilySearch account at familysearch.org, then search the 1940 United States Census for Irene (or Kathryn) Dean, born about 1910, living in Hornell, Steuben, New York.",
      "Open the page image and note George's age, birthplace, occupation and 1935 residence; Kathryn should be 2 and David 1.",
      "If George is not with them, search for him alone, starting with his parents Frank B. and Margaret Dean in Andover Township, Allegany Co.",
    ],
    access: "Free with a FamilySearch login.",
    links: [
      {
        label: "FamilySearch: United States Census, 1940",
        url: "https://www.familysearch.org/search/collection/2000219",
      },
    ],
    personIds: [
      "george-dean",
      "kathryn-irene-davis",
      "kathryn-kay-wall",
      "david-phillip-dean",
    ],
    sourceIds: ["src-1950-census-hornell", "src-1930-census-andover"],
  },
  {
    id: "q-george-richardson-family",
    title:
      "Ask the family: did anyone live near Richardson, Texas, around 1992?",
    priority: 5,
    branch: "dean",
    status: "done",
    goal: "Tie George D. Dean's last residence, Richardson, Texas (ZIP 75080), to the family. Answered by the family: David moved his father George to Texas when George was old and sick, and George lived with him there.",
    steps: [
      "Done (9 Dec 2026): Brian, David's son, confirmed from memory that his grandfather was George Donald Dean, that he died in Texas, and that David had moved him there to live with him.",
    ],
    personIds: ["george-dean", "david-phillip-dean", "brian-david-dean"],
    sourceIds: ["src-ssa-death-george-d-dean"],
  },
  {
    id: "q-irene-birth-certificate",
    title: "Order Irene's 1910 birth certificate (no. 38271)",
    priority: 2,
    branch: "dean",
    status: "open",
    goal: "Proves her birth (16 Jul 1910, Hornell, now Likely from the index) and names both parents: Kathryn Davis's husband and Kathryn's maiden name.",
    steps: [
      "Request a genealogical copy from NYS DOH Vital Records: Katherine I. Davis, born 16 Jul 1910, Hornell, certificate 38271.",
    ],
    access:
      "NYS DOH genealogical copies of births over 75 years old; fee applies.",
    links: [
      {
        label: "NYS Department of Health: genealogy records",
        url: "https://www.health.ny.gov/vital_records/genealogy.htm",
      },
    ],
    personIds: [
      "kathryn-irene-davis",
      "kathryn-davis",
      "father-of-irene-davis",
    ],
    sourceIds: ["src-ny-birth-index-1910"],
  },
  {
    id: "q-george-ss5-service-file",
    title: "Request George D. Dean's SS-5 and WWII service file",
    priority: 2,
    branch: "dean",
    status: "open",
    goal: "His Social Security application (about 1936–37) names his parents and gives his address just before the 1937 marriage; his WWII service file names his wife and dependents.",
    steps: [
      "File a Freedom of Information request with the Social Security Administration for the SS-5 of George D. Dean, born 17 Nov 1909, died 17 Aug 1992, citing the number on his NARA AAD death record.",
      "File Standard Form 180 with the National Personnel Records Center, St. Louis. He is not in the Army enlistment database, so ask NPRC to search Navy, Marine Corps and Coast Guard records too.",
    ],
    access:
      "SSA Freedom of Information request (fee applies); NPRC for WWII service records.",
    links: [
      {
        label: "National Archives: request military service records",
        url: "https://www.archives.gov/veterans/military-service-records",
      },
      {
        label: "Standard Form 180",
        url: "https://www.archives.gov/veterans/military-service-records/standard-form-180",
      },
    ],
    personIds: ["george-dean"],
    sourceIds: [
      "src-ssa-death-george-d-dean",
      "src-ssa-claim-george-d-dean",
      "src-andover-wwii-veterans",
    ],
  },
  {
    id: "q-david-military-file",
    title: "Request David P. Dean's military service file",
    priority: 2,
    branch: "dean",
    status: "open",
    goal: "Enlistment papers usually give birthplace and parents' names, which would document his father, George D. Dean of Andover, in a record.",
    steps: [
      "Brian, as next of kin, files Standard Form 180 with the National Personnel Records Center.",
      "Ask Hayhurst Funeral Home or the Muskogee VA for the DD-214 used for his memorial.",
    ],
    access: "Next of kin; no fee for most veterans' records.",
    links: [
      {
        label: "National Archives: request military service records",
        url: "https://www.archives.gov/veterans/military-service-records",
      },
      {
        label: "Standard Form 180",
        url: "https://www.archives.gov/veterans/military-service-records/standard-form-180",
      },
    ],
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
    links: [
      {
        label: "NYS Department of Health: genealogy records",
        url: "https://www.health.ny.gov/vital_records/genealogy.htm",
      },
    ],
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
    links: [
      {
        label: "Brockport Republic and Brockport Democrat, Nov 1939",
        url: "https://nyshistoricnewspapers.org/?a=cl&cl=CL2.1939.11&sp=bra",
      },
      {
        label: "Brockport Republic and Brockport Democrat, Jun 1938",
        url: "https://nyshistoricnewspapers.org/?a=cl&cl=CL2.1938.06&sp=bra",
      },
      {
        label: "NYS Department of Health: genealogy records",
        url: "https://www.health.ny.gov/vital_records/genealogy.htm",
      },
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
      "George D. Dean died on 17 Aug 1992, a week before her; see whether the obituary mentions George at all, and how.",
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
    goal: "Find Kathryn Davis's maiden name and her husband.",
    steps: [
      'Done (likely): the 1910 NY State Birth Index has "Davis, Katherine I", 16 Jul 1910, Hornell, cert. 38271. Her birth certificate names both parents (see that quest).',
      "1910–1930 censuses for Hornell, through the free FamilySearch index: a Davis household with Kathryn (b. about 1885) and daughter Irene (b. 1910).",
      "Kathryn Davis's death record after 1950 (NY Death Index) and burial. The Steuben County Historian index has no match at Hornell or Fremont; the Davises buried at St. Mary's, Fremont, Irene's cemetery, are possible kin.",
    ],
    personIds: [
      "kathryn-davis",
      "father-of-irene-davis",
      "kathryn-irene-davis",
    ],
    sourceIds: [
      "src-1950-census-hornell",
      "src-ny-birth-index-1910",
      "src-steuben-obit-index-d",
      "src-ny-death-index",
    ],
  },
  {
    id: "q-dean-death-certificates",
    title: "Order Frank's, Margaret's and Michael's death certificates",
    priority: 3,
    branch: "dean",
    status: "open",
    goal: "Death certificates name the deceased's parents, so these would test the Likely maiden names: Frank's (1968) names Michael and Teresa (McCormick?), Margaret's (1971) her Shine parents, and Michael's (1913) Patrick and Bridget (O'Malley?) and his birthplace. Michael's would also be a second, independent proof of Patrick and Bridget.",
    steps: [
      "Frank B. Dean, died 24 Aug 1968, Andover, and Margaret Dean, died 22 Mar 1971: request genealogical copies from NYS DOH Vital Records.",
      "Michael Dean, died 24 or 25 Jul 1913, Andover: find his certificate number in the 1913 NY Death Index on archive.org, then request the certificate.",
      "Teresa McAndrew's December 2003 obituary may also name her mother's maiden name.",
      "For Margaret's maiden name, read the 1907 and 1908 NY Marriage Index brides volumes for a Shine marrying a Dean; the archive.org 1908 grooms film jumps from C to F at a reel break, so it has no Dean page.",
    ],
    access:
      "NYS DOH genealogical copies of deaths over 50 years old; fee applies.",
    links: [
      {
        label: "NYS Department of Health: genealogy records",
        url: "https://www.health.ny.gov/vital_records/genealogy.htm",
      },
    ],
    personIds: [
      "frank-b-dean",
      "margaret-shine",
      "michael-dean",
      "teresa-m-mccormick",
      "patrick-dean",
      "bridget-omalley",
    ],
    sourceIds: [
      "src-achs-gate-of-heaven",
      "src-achs-st-johns-andover",
      "src-ny-death-index",
    ],
  },
  {
    id: "q-andover-news-obituaries",
    title:
      "Read Teresa's 1900 and Bridget's 1897 obituaries in the Andover News",
    priority: 3,
    branch: "dean",
    status: "open",
    goal: "Obituaries of this period often give maiden names, birthplaces and, for Irish-born people, the home county. They would test McCormick and O'Malley and might name Patrick and Bridget's Irish home.",
    steps: [
      "On NYS Historic Newspapers, browse the Andover News for late September and early October 1900 (Teresa Dean, died 27 Sep 1900) and late August and early September 1897 (Bridget Dean, died 23 Aug 1897). It was a weekly, so a death late in the week may only appear the following week.",
      "While there, browse February 1890 for Patrick Dean (died 9 Feb 1890).",
    ],
    access:
      "NYS Historic Newspapers is free to browse by hand; it blocks automated searching.",
    links: [
      {
        label: "Andover News, Sep 1900",
        url: "https://nyshistoricnewspapers.org/?a=cl&cl=CL2.1900.09&sp=andn",
      },
      {
        label: "Andover News, Oct 1900",
        url: "https://nyshistoricnewspapers.org/?a=cl&cl=CL2.1900.10&sp=andn",
      },
      {
        label: "Andover News, Aug 1897",
        url: "https://nyshistoricnewspapers.org/?a=cl&cl=CL2.1897.08&sp=andn",
      },
      {
        label: "Andover News, Sep 1897",
        url: "https://nyshistoricnewspapers.org/?a=cl&cl=CL2.1897.09&sp=andn",
      },
      {
        label: "Andover News, Feb 1890",
        url: "https://nyshistoricnewspapers.org/?a=cl&cl=CL2.1890.02&sp=andn",
      },
    ],
    personIds: [
      "teresa-m-mccormick",
      "bridget-omalley",
      "patrick-dean",
      "michael-dean",
    ],
    sourceIds: ["src-achs-st-johns-andover", "src-michael-dean-obituary-1913"],
  },
  {
    id: "q-patrick-dean-origin",
    title: "Trace Patrick Dean to his Irish county",
    priority: 3,
    branch: "dean",
    status: "open",
    goal: "No record yet names Patrick and Bridget's county or parish in Ireland, or Patrick's parents. A county or parish is needed before Irish registers can be searched.",
    steps: [
      "Ask the Allegany County Clerk (Belmont) for Patrick Dean's naturalization papers; he was a naturalized voter by 1865. Papers before 1906 seldom give a county, but may give his arrival.",
      'Visit or photograph the Dean stones at St. John\'s (Lever Hill), Andover, for "native of Co. ___" wording.',
      "Read the Andover Catholic baptisms of about 1839–1857 for the Dean children: sponsors often came from the same Irish parish.",
      "Only once a county or parish is known, search irishgenealogy.ie and registers.nli.ie for Patrick Dean and Bridget O'Malley.",
    ],
    access:
      "Allegany County Clerk, Belmont, NY; St. John's cemetery is on Lever Hill, Andover.",
    personIds: ["patrick-dean", "bridget-omalley"],
    sourceIds: [
      "src-1865-ny-census-andover",
      "src-achs-st-johns-andover",
      "src-nli-registers",
    ],
  },
  {
    id: "q-dean-1850-census",
    title: "Check the 1850 census image for Patrick Dean's household",
    priority: 3,
    branch: "dean",
    status: "open",
    goal: 'The free ACHS transcription seems to split the Dean family across a page break, listing Michael, Mary A. and Anthony under "Burt". The image would show who was really in Patrick\'s household in 1850.',
    steps: [
      "Find NARA microfilm M432, Allegany Co., Andover, pages 23–24, dwelling 170, family 176, on FamilySearch (free login) or at a library.",
      'Compare it with the transcription: Patrick, 40; Briget, 35; Briget, 11; and the "Burt" children Emeline 7, Michael 5, Mary A 6 and Anthony 3.',
    ],
    access: "Free with a FamilySearch login.",
    links: [
      {
        label: "FamilySearch: United States Census, 1850",
        url: "https://www.familysearch.org/search/collection/1401638",
      },
    ],
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "bridget-dean",
      "michael-dean",
    ],
    sourceIds: ["src-achs-1850-andover"],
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
    links: [
      {
        label: "National Archives: WWII Army enlistment records",
        url: "https://aad.archives.gov/aad/series-description.jsp?s=3360",
      },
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
    links: [
      {
        label: "Ellis Island arrival search",
        url: "https://www.statueofliberty.org/arrival-search/",
      },
    ],
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "donato-tony-maulucci",
      "donato-daniel-pelosi",
    ],
  },
  {
    id: "q-lester-vsp-case-file",
    title: "Request the 1998 police case file on Lester's death",
    priority: 3,
    branch: "green-kieff",
    status: "open",
    goal: "The investigation file would show how he was identified and what evidence lay behind the charges.",
    steps: [
      "File a Vermont Public Records Act request with the Vermont State Police for the 1998 death investigation of Lester L. Greene, 80, recovered from the Winooski River at Bolton about 23 Aug 1998.",
      "If the Morrisville Police Department led the investigation, send it the same request.",
      "Expect redactions: parts of a closed case file can still be withheld.",
    ],
    access:
      "Vermont Public Records Act requests to the Vermont State Police (Department of Public Safety) or the Morrisville Police Department.",
    links: [
      {
        label: "Vermont State Police: record requests",
        url: "https://vsp.vermont.gov/public/recordrequests",
      },
    ],
    personIds: ["lester-green"],
    sourceIds: ["src-bfp-1998-09-04-p1", "src-vsp-earl-greene"],
  },
  {
    id: "q-lester-va-knee-records",
    title: "Request Lester's VA records on his knee surgery",
    priority: 3,
    branch: "green-kieff",
    status: "open",
    goal: 'Test the family\'s detail that his artificial knees came "from the military". VA medical records would show whether the VA Medical Center at White River Junction, Vermont, performed his knee replacements, and when.',
    steps: [
      "As next of kin, request his VA medical records from the White River Junction VA Medical Center's release-of-information office, with his death certificate and proof of relationship.",
      "Ask for his surgical history: knee replacement (arthroplasty), date and place.",
    ],
    access:
      "Next of kin of a deceased veteran, through the VA Medical Center's release-of-information office.",
    links: [
      {
        label: "VA White River Junction: medical records office",
        url: "https://www.va.gov/white-river-junction-health-care/medical-records-office/",
      },
    ],
    personIds: ["lester-green", "linda-a-green"],
    sourceIds: ["src-va-gravesite-lester", "src-vt-papers-1998-08-29-appeal"],
  },
  {
    id: "q-lester-obituary-1998",
    title: "Find Lester's 1998 obituary",
    priority: 3,
    branch: "green-kieff",
    status: "open",
    goal: "An obituary would list his survivors, perhaps naming Linda, and his marriages, which could tie him to Margaret or Linda in print.",
    steps: [
      "Hometown papers: the Wellsville Daily Reporter and the Hornell Evening Tribune, late August through September 1998.",
      "Vermont papers: the Times Argus (Barre–Montpelier) and the Journal Opinion (Bradford), late August through mid-September 1998. Neither is indexed online for these dates.",
    ],
    access:
      "Library microfilm (Wellsville, Hornell, the Vermont State Library) or newspapers.com where the paper is covered.",
    personIds: ["lester-green", "linda-a-green"],
    sourceIds: ["src-ssa-death-lester"],
  },
  {
    id: "q-edythe-greene-obituary",
    title: "Find Edythe C. Greene's July 1997 obituary",
    priority: 3,
    branch: "green-kieff",
    status: "open",
    goal: "Her obituary should list her surviving sons, Lester in Vermont and Montrose in Pennsylvania, and other relatives, which could tie Lester to Margaret or Linda.",
    steps: [
      "Search the Wellsville Daily Reporter, 15–20 Jul 1997, for Edythe C. Greene, 97, of Wellsville, died 14 Jul 1997.",
    ],
    personIds: [
      "edythe-cora-wheaton",
      "lester-green",
      "montrose-clinton-greene",
    ],
    sourceIds: ["src-ssa-death-edythe", "src-ssa-application-edythe"],
  },
  {
    id: "q-montrose-greene-obituary",
    title: "Find Montrose C. Greene's December 2006 obituary",
    priority: 3,
    branch: "green-kieff",
    status: "open",
    goal: "His obituary may name his parents, his late brother Lester and Lester's family.",
    steps: [
      "Search the Delaware County Daily Times (Pennsylvania), 8–12 Dec 2006, for Montrose C. Greene of Media, died 7 Dec 2006, age 84.",
    ],
    personIds: ["montrose-clinton-greene", "lester-green"],
    sourceIds: ["src-ssa-death-montrose"],
  },
  {
    id: "q-east-orange-cemetery",
    title: "Ask East Orange Cemetery about Lester's plot",
    priority: 3,
    branch: "green-kieff",
    status: "open",
    goal: "The headstone wording is now known from a Find a Grave photo. Still wanted: who owns the plot, and whether he lies beside his second wife, Thelma, who is buried in the same cemetery.",
    steps: [
      "Contact the East Orange Cemetery Association about the grave of Lester L. Greene, 1918–1998, US Army, WWII.",
      'Ask for the plot owner and whether Thelma A. "Dolly" Greene (1909–1983) is in the same plot.',
    ],
    access:
      "East Orange Cemetery, 4261 East Orange Rd, West Topsham, VT 05086; (802) 439-5897, as listed by the VA.",
    personIds: ["lester-green", "thelma-temple-greene"],
    sourceIds: [
      "src-va-gravesite-lester",
      "src-findagrave-lester-headstone",
      "src-findagrave-thelma",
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
    links: [
      {
        label: "Our Lady of the Valley Parish, Hornell",
        url: "https://www.olv14843.org/",
      },
      {
        label: "St. Raphael Parish, Eldred",
        url: "https://straphaeleldred.org/",
      },
      {
        label: "FamilySearch catalog (Zimmerman and Ogdensburg microfilms)",
        url: "https://www.familysearch.org/search/catalog",
      },
    ],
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
    verdict: "caution",
    detail:
      "Irene's husband and the George shown in the tree, Proven by family knowledge and his Social Security record: born 17 Nov 1909 at Andover, son of Frank B. and Margaret Dean; died 17 Aug 1992, last of Richardson, TX (Social Security and the ACHS WWII veterans list); buried at Gate of Heaven, Andover; WWII veteran. Take care with his death date: Painted Hills prints 8/7/1992 and the ACHS cemetery list 8/17/1991; both are typos.",
    personIds: ["george-dean"],
  },
  {
    id: "warn-george-r-dean",
    branch: "dean",
    name: "George R. Dean (c. 1900–1952), Bath",
    verdict: "ruled-out",
    detail:
      "Ruled out: the family confirms that Irene's husband was George Donald Dean, who died in Texas in 1992. George R. Dean died 27 Jul 1952 at Bath, Steuben Co., age 52 or 53 (NY cert. 45767; the index's cause code, 540, is ulcer of the stomach). He was about ten years older than Irene, is not in the Steuben County Historian index, and nothing tied him to Hornell.",
    personIds: ["george-dean"],
  },
  {
    id: "warn-george-f-dean",
    branch: "dean",
    name: "George F. Dean (1909–1992), Centerville and Harpursville",
    verdict: "ruled-out",
    detail:
      "Ruled out: the family confirms that Irene's husband died in Texas, and this George died in New York. Born 20 Jul 1909 at Centerville, Allegany Co. (1909 NY Birth Index, cert. 63369, the entry right after George D. Dean); died 12 Nov 1992, last residence Harpursville, Broome Co. (Social Security; claim filed at Binghamton in 1974).",
    personIds: ["george-dean"],
  },
  {
    id: "warn-steuben-deans",
    branch: "dean",
    name: "Deans of Steuben County",
    verdict: "caution",
    detail:
      'The county obituary index has about 100 Deans, several born 1905–11 at Hornellsville. Its only George is "GEORGE … 1904 PRATTSBURGH", not him. Francis E. (1906–1979) and Charles D. (1911–1995) of Hornellsville are George D. Dean\'s first cousins, sons of Mack J. Dean. Other 1909-born George Deans in the Social Security death files (Ohio, Illinois and Pennsylvania numbers, one born in Manchester, England, and George Fay Dean of Kansas City) have no New York tie.',
    personIds: ["george-dean"],
  },
  {
    id: "warn-anthony-p-dean-family",
    branch: "dean",
    name: "Anthony P. Dean's family, Andover",
    verdict: "caution",
    detail:
      "A second Irish-born Dean family farmed beside Patrick's: Anthony P. Dean (b. 1822, Ireland; d. 29 Jan 1901; wife Margaret Walsh), with sons Patrick A. (b. 1845, Ireland; d. 1924; m. Catherine Eagan), William (b. 1848/49, Broome Co.; d. 1924; m. Margaret O'Leary), John (b. 1859/60; d. 1951; m. Elizabeth Joyce) and Bartholomew (1858–1917), and another Mike Dean, born about 1853. Their William, Patrick A. and John households sit next to Michael's in 1900, but the 1865 census makes them Anthony's sons, not Michael's brothers. The immigration year 1846 in the 1910 census belongs to Patrick A., not to Michael's father. Anthony may have been Patrick's brother or cousin, but no record shows any kinship between the two families.",
    personIds: ["patrick-dean", "michael-dean"],
  },
  /* Green & Kieff */
  {
    id: "warn-lester-p-green-bath",
    branch: "green-kieff",
    name: "Lester P. Green, married at Bath, 1944",
    verdict: "ruled-out",
    detail:
      "Married 2 Jul 1944 at Bath to a bride whose surname starts SLAT (cert. 17839). A different man: Lester L. Greene's middle initial is L., he was already married by May 1942, and the 1938–1945 indexes show no Lester Green(e)–Kieff marriage.",
    personIds: ["lester-green"],
  },
  {
    id: "warn-lester-green-common",
    branch: "green-kieff",
    name: "Lester Green / Lester L. Greene",
    verdict: "caution",
    detail:
      'Lester Lavern Greene of Hallsport and Andover (b. 28 May 1918; 10th Mountain, Co. C, 85th Infantry; Purple Heart; d. Vermont 1998) is a near-certain match but stays Likely until a record names Margaret or Linda. Not him: Lester Greene of Rochester (b. 14 Jan 1918), the GREENE LESTER who married at Rochester on 30 May 1941 and enlisted from Monroe Co. (ASN 32032152); Lester H. Green (b. 24 Jun 1923, Stony Point); the older Lester Green (c. 1906 – 30 Jul 1978, d. Wellsville), who is not his father; Lester Genei Greene of Palm Springs, California (1918–1999); and the "Lester L. Greene" on an 18 Aug 1998 page of the Binghamton Press & Sun-Bulletin, which belongs to an unrelated obituary.',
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
const LESTER_REPORT = "2026-12-09"
const DEAN_REPORT = "2026-12-09"

export const RESEARCH_LOG: Array<ResearchLogEntry> = [
  /* Lester L. Greene follow-up */
  {
    id: "log-lester-identified",
    branch: "green-kieff",
    kind: "found",
    date: LESTER_REPORT,
    text: 'Lester identified: the 1918 NY Birth Index has "Green, Lester L.", 28 May, Independence, cert. 37260, and his March 1939 Social Security application gives Lester Lavern Greene, born Hallsport, NY, son of Elmer R. Greene and Edythe C. Wheaton.',
    personIds: ["lester-green", "elmer-r-greene", "edythe-cora-wheaton"],
    sourceIds: ["src-ny-birth-index-1918", "src-ssa-application-lester"],
  },
  {
    id: "log-lester-army-death",
    branch: "green-kieff",
    kind: "found",
    date: LESTER_REPORT,
    text: "WWII enlistment: Pvt. Lester L. Greene, ASN 32282417, inducted at Buffalo on 1 May 1942, already married. Died 22 Aug 1998 (VA) or 23 Aug 1998 (Social Security), last of West Topsham, VT; buried East Orange Cemetery.",
    personIds: ["lester-green"],
    sourceIds: [
      "src-wwii-enlistment-lester",
      "src-ssa-death-lester",
      "src-va-gravesite-lester",
    ],
  },
  {
    id: "log-lester-family",
    branch: "green-kieff",
    kind: "found",
    date: LESTER_REPORT,
    text: "Lester's family: Elmer R. and Edythe C. Greene on Rochambeau Ave., Andover Village, in the 1950 census; Edythe Cora Wheaton (1899–1997, b. West Bingham, PA) and brother Montrose Clinton Greene (1922–2006) from their own Social Security records. Elmer's death (26 May 1960, cert. 37467) is likely.",
    personIds: [
      "elmer-r-greene",
      "edythe-cora-wheaton",
      "montrose-clinton-greene",
    ],
    sourceIds: [
      "src-1950-census-andover-greene",
      "src-ssa-application-edythe",
      "src-ssa-application-montrose",
      "src-ny-birth-index-1922",
      "src-ny-death-index-open-data",
    ],
  },
  {
    id: "log-lester-marriage-1938-1943",
    branch: "green-kieff",
    kind: "not-found",
    date: LESTER_REPORT,
    text: "NY Marriage Indexes 1938–1943 read page by page: no Lester Green(e)–Kieff marriage. The one 1941 GREENE LESTER (Rochester) is a different man. With 1944–45, New York is clear for 1938–1945, which points to a Pennsylvania marriage before May 1942.",
    personIds: ["lester-green", "margaret-teresa-kieff"],
    sourceIds: [
      "src-ny-marriage-index-1938-1943",
      "src-ny-marriage-index-1941-rochester",
    ],
  },
  {
    id: "log-lester-homicide-search",
    branch: "green-kieff",
    kind: "corrected",
    date: LESTER_REPORT,
    text: "Corrected: the first search found no homicide record because it looked in Orange County, where he had lived and is buried. He died at Morrisville (Lamoille Co.) and was found at Bolton (Chittenden Co.), and the coverage is there.",
    personIds: ["lester-green"],
    sourceIds: ["src-vsp-earl-greene", "src-ssa-death-lester"],
  },
  {
    id: "log-lester-1950-census",
    branch: "green-kieff",
    kind: "not-found",
    date: LESTER_REPORT,
    text: "1950 census: Lester is not in any Vermont county (273 Green and Greene schedules read) or in western New York, so he probably moved to Vermont after April 1950.",
    personIds: ["lester-green"],
  },
  {
    id: "log-lester-family-story",
    branch: "green-kieff",
    kind: "supplied",
    date: LESTER_REPORT,
    text: 'The family\'s account of his death: "he had a nurse who killed him, wrapped him in a rug, and threw him in the river. They were able to identify him off of his artificial knees that he got in the military."',
    personIds: ["lester-green"],
  },
  {
    id: "log-lester-river",
    branch: "green-kieff",
    kind: "found",
    date: LESTER_REPORT,
    text: 'His body was recovered from the Winooski River at Bolton, VT, about 23 Aug 1998 and identified in early September: Burlington Free Press, 3 Sep 1998, p. 1, "Police identify body from river". Police said he had died the day before at Morrisville, where he lived with his stepdaughter, which explains the VA (22 Aug) and Social Security (23 Aug) dates.',
    personIds: ["lester-green"],
    sourceIds: [
      "src-bfp-1998-08-25-p1",
      "src-vt-papers-1998-08-29-appeal",
      "src-bfp-1998-09-03-p1",
      "src-bfp-1998-09-04-p1",
    ],
  },
  {
    id: "log-lester-case",
    branch: "green-kieff",
    kind: "found",
    date: LESTER_REPORT,
    text: 'The case, from headlines and the newspapers\' search index: Elizabeth Fadden, described as his stepdaughter, was accused in his killing ("Elderly stepdaughter accused in killing", 3 Sep 1998), the charge reported as manslaughter from mid-September. She died before trial ("Suspect Dies Before Trial", Rutland Herald, 16 Jun 1999) and was never tried or convicted. Thomas Carver of Waterbury was charged as an accessory; the outcome is not established.',
    personIds: ["lester-green"],
    sourceIds: [
      "src-bfp-1998-09-03-p1",
      "src-bfp-1998-09-03-p10",
      "src-news-and-citizen-1998-09-10-p1",
      "src-rutland-herald-1999-06-16-p14",
    ],
  },
  {
    id: "log-lester-findagrave",
    branch: "green-kieff",
    kind: "found",
    date: LESTER_REPORT,
    text: 'Find a Grave: Lester\'s memorial gives death place Bolton and birthplace Willing, Allegany Co., and his headstone photo reads "LESTER L GREENE / US ARMY / WORLD WAR II / MAY 28 1918 AUG 22 1998". It links him to a second wife, Thelma A. "Dolly" (Temple) Greene (1909 – 15 Jun 1983), also buried at East Orange.',
    personIds: ["lester-green", "thelma-temple-greene"],
    sourceIds: [
      "src-findagrave-lester",
      "src-findagrave-lester-headstone",
      "src-findagrave-thelma",
    ],
  },
  {
    id: "log-lester-court-search",
    branch: "green-kieff",
    kind: "not-found",
    date: LESTER_REPORT,
    text: "No Vermont or New Hampshire Supreme Court opinion concerns the case (Harvard Caselaw Access Project, 1997–2018), as expected for a case that ended before trial. The full newspaper articles, the trial-court files and his obituary are not online.",
    personIds: ["lester-green"],
    sourceIds: ["src-cap-vermont-reports"],
  },
  /* George Dean follow-up */
  {
    id: "log-dean-george-family-confirmed",
    branch: "dean",
    kind: "supplied",
    date: "2026-12-09",
    text: "From the family: Brian, David's son, confirms from memory that his grandfather was George Donald Dean, that he died in Texas, and that David moved him there when he was old and sick, to live with him. George D. Dean's Social Security death record independently gives his last residence as Richardson, Texas (ZIP 75080). George, and the Dean line above him to Patrick Dean of Ireland, move from Likely to Proven; Michael's sister Bridget, known only from the 1850 transcription, stays Likely.",
    personIds: [
      "george-dean",
      "david-phillip-dean",
      "brian-david-dean",
      "frank-b-dean",
      "patrick-dean",
    ],
    sourceIds: ["src-ssa-death-george-d-dean"],
  },
  {
    id: "log-dean-1937-marriage",
    branch: "dean",
    kind: "found",
    date: DEAN_REPORT,
    text: 'George and Irene\'s marriage: the 1937 NY Marriage Index has "Dean | George | 17 Apr | Hornell | 15490" (p. 493, leaf n501) and "Davis | Kathryn I. | 17 Apr | Hornell | 15490" (p. 486, leaf n494). The matching certificate number makes them one marriage; the groom has no middle initial.',
    personIds: ["george-dean", "kathryn-irene-davis"],
    sourceIds: [
      "src-ny-marriage-index-1937-grooms",
      "src-ny-marriage-index-1937-brides",
    ],
  },
  {
    id: "log-dean-george-d-identified",
    branch: "dean",
    kind: "found",
    date: DEAN_REPORT,
    text: "George identified as George Donald Dean of Andover: born 17 Nov 1909 (1909 NY Birth Index, cert. 53958), son of Frank B. and Margaret Dean in the 1910–30 censuses, died 17 Aug 1992, last of Richardson, TX (Social Security), WWII veteran, buried at Gate of Heaven, Andover. No record found online names his wife or children; the family's confirmation (below) settles the identity.",
    personIds: ["george-dean", "frank-b-dean", "margaret-shine"],
    sourceIds: [
      "src-ny-birth-index-1909",
      "src-1910-census-andover-frank",
      "src-ssa-death-george-d-dean",
      "src-ssa-claim-george-d-dean",
      "src-achs-gate-of-heaven",
      "src-andover-wwii-veterans",
    ],
  },
  {
    id: "log-dean-pedigree",
    branch: "dean",
    kind: "found",
    date: DEAN_REPORT,
    text: "Four generations at Andover, each link a census naming the son in his father's house: George D. under Frank B. Dean (1910, 1920, 1930); Frank under Michael Dean (1900, and Michael's 1913 obituary); and \"Mike Dean, 21, Son\" under Patrick and Bridget Dean, both born in Ireland (1865 NY State census, page 34).",
    personIds: [
      "george-dean",
      "frank-b-dean",
      "michael-dean",
      "teresa-m-mccormick",
      "patrick-dean",
      "bridget-omalley",
    ],
    sourceIds: [
      "src-1910-census-andover-frank",
      "src-1920-census-andover",
      "src-1930-census-andover",
      "src-1900-census-andover",
      "src-michael-dean-obituary-1913",
      "src-1865-ny-census-andover",
      "src-1880-census-andover",
    ],
  },
  {
    id: "log-dean-irish-origin",
    branch: "dean",
    kind: "not-found",
    date: DEAN_REPORT,
    text: "Patrick Dean's Irish county, parish and parents: not found. No census, obituary or cemetery list checked names them, so the Irish registers were not searched.",
    personIds: ["patrick-dean", "bridget-omalley"],
    sourceIds: ["src-1865-ny-census-andover", "src-achs-st-johns-andover"],
  },
  {
    id: "log-dean-irene-birth",
    branch: "dean",
    kind: "lead",
    date: DEAN_REPORT,
    text: "Irene's likely birth: \"Davis | Katherine I | 16 Jul | Hornell | 38271\" (1910 NY Birth Index, leaf n269). Her birth certificate would prove it and name Kathryn Davis's husband.",
    personIds: [
      "kathryn-irene-davis",
      "kathryn-davis",
      "father-of-irene-davis",
    ],
    sourceIds: ["src-ny-birth-index-1910"],
  },
  {
    id: "log-dean-george-death-corrected",
    branch: "dean",
    kind: "corrected",
    date: DEAN_REPORT,
    text: "George Donald Dean died on 17 Aug 1992 (Social Security; ACHS WWII veterans list), not 7 Aug as Painted Hills has it; ACHS's Gate of Heaven list prints 1991, also a typo.",
    personIds: ["george-dean"],
    sourceIds: [
      "src-ssa-death-george-d-dean",
      "src-andover-wwii-veterans",
      "src-gate-of-heaven-andover",
    ],
  },
  {
    id: "log-dean-other-georges",
    branch: "dean",
    kind: "not-found",
    date: DEAN_REPORT,
    text: "No better George: George R. Dean (d. 1952, Bath) and George F. Dean (1909–1992, Centerville and Harpursville) were weak candidates, now ruled out by the family's confirmation, and no other New York-born George Dean of 1908–10 turned up in the Social Security, Army enlistment, VA or Steuben County indexes.",
    personIds: ["george-dean"],
    sourceIds: ["src-ny-death-index-1952", "src-ny-birth-index-1909"],
  },
  {
    id: "log-dean-1940-census",
    branch: "dean",
    kind: "not-found",
    date: DEAN_REPORT,
    text: "The 1940 census, which should show George, Irene, Kathryn and David together, could not be searched without a FamilySearch login, so it is still unread.",
    personIds: ["george-dean", "kathryn-irene-davis"],
  },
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
    id: "callout-george-proven",
    tone: "breakthrough",
    title: "George Donald Dean, confirmed by the family",
    body: "George Dean married Kathryn I. Davis at Hornell on 17 Apr 1937 (certificate 15490). The records pointed to George Donald Dean of Andover: born 17 Nov 1909, a farmer's son twelve miles from Hornell, a WWII veteran, gone from his parents' home by 1950, died 17 Aug 1992 with his last residence at Richardson, Texas, and buried at Andover. In December 2026 the family confirmed it. Brian remembers his grandfather as George Donald Dean, who died in Texas after David moved him there, old and sick, to live with him. The family's memory and the Texas record agree, so George and the Dean line above him are now Proven.",
    branch: "dean",
    personIds: [
      "george-dean",
      "kathryn-irene-davis",
      "david-phillip-dean",
      "frank-b-dean",
    ],
  },
  {
    id: "callout-dean-patrick-ireland",
    tone: "breakthrough",
    title: "Back to Patrick Dean of Ireland",
    body: "With George Donald Dean confirmed, the Dean line is proven four generations back at Andover, Allegany County, each step a census that names the son in his father's house: George under Frank B. Dean, Frank under Michael Dean, and in 1865 \"Mike Dean, 21, Son\" under Patrick and Bridget Dean, both born in Ireland. Patrick was in New York by about 1839, was a naturalized voter and landowner at Andover by 1865, and died there in 1890, about 85; he and Bridget lie in St. John's Catholic cemetery on Lever Hill. The wives' maiden names, Shine, McCormick and O'Malley, come from compiled cemetery lists and stay Likely. Which Irish county they came from is not yet found: no census, obituary or cemetery list names it, and Patrick's parents, born in the 1700s, are unknown.",
    branch: "dean",
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "michael-dean",
      "frank-b-dean",
      "george-dean",
    ],
  },
  {
    id: "callout-lester-likely",
    tone: "caution",
    title:
      "Lester Lavern Greene: his life is proven, his link to Linda is likely",
    body: "Birth, Social Security, Army and VA records now establish Lester L. Greene of Andover: born 28 May 1918 at Hallsport, son of Elmer R. Greene and Edythe Cora Wheaton, inducted in May 1942 already married, Co. C, 85th Mountain Infantry, Purple Heart, died in Vermont in August 1998 and buried at East Orange. Every detail fits the family's story, but no record yet names Margaret or Linda, so he stays Likely as Linda's father until her birth certificate or a marriage record does.",
    branch: "green-kieff",
    personIds: [
      "lester-green",
      "linda-a-green",
      "elmer-r-greene",
      "edythe-cora-wheaton",
    ],
  },
  {
    id: "callout-lester-murder-story",
    tone: "note",
    title: "Was Lester murdered in Vermont?",
    body: "The family remembers that a nurse killed him, wrapped him in a rug and put him in the river, and that he was identified by artificial knees he got in the military. The 1998–99 Vermont newspapers confirm the core of it. His body was recovered from the Winooski River at Bolton about 23 Aug 1998 and identified in early September, after police had described the man's artificial knees in a public appeal. Police said he had died the day before at Morrisville, where he lived with his stepdaughter. She, Elizabeth Fadden, was charged in his death, from mid-September with manslaughter, and Thomas Carver of Waterbury was charged as an accessory. She died in June 1999, before trial, so she was never tried or convicted and no court ruled on how he died; the outcome of Carver's case is not established. The papers describe a stepdaughter rather than a hired nurse, and a tarp rather than a rug. That his knees came from the military is unproven.",
    branch: "green-kieff",
    personIds: ["lester-green"],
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
