import type {
  DocumentSource,
  SnapshotAsset,
  SourceEntry,
  TranscriptionEntry,
} from "./types"

export const GENEALOGY_ASSET_BASE = "/genealogy"

const snap = (fileName: string) =>
  `${GENEALOGY_ASSET_BASE}/snapshots/${fileName}`

const MAULUCCI_MADE_CREDIT =
  'Nicholas Maulucci, "Maulucci Made," Rhapsody in Blue Jeans (2016)'

/** Rev. David and Susan Maulucci's eight children and their spouses. */
const DAVID_MAULUCCI_FAMILY = [
  "nicholas-maulucci",
  "katie-maulucci",
  "jeremy-maulucci",
  "summer-maulucci",
  "joshua-maulucci",
  "lisa-maulucci",
  "sarah-roe",
  "albert-roe",
  "elisabeth-rarrick",
  "justin-rarrick",
  "daniel-maulucci",
  "audrey-maulucci",
  "anna-schwarz",
  "jordan-schwarz",
  "david-maulucci",
  "jessica-maulucci",
]

/** A record image in `/genealogy/snapshots/`, with its path filled in. */
const record = (
  fileName: string,
  asset: Omit<SnapshotAsset, "fileName" | "src">
): SnapshotAsset => ({ ...asset, fileName, src: snap(fileName) })

const FULTON = "Image: Old Fulton NY Post Cards (fultonhistory.com)."

/* ------------------------------------------------------------------ */
/* Andover and Wellsville records, Dec 2026 deep dive                   */
/* ------------------------------------------------------------------ */

const ANDOVER_RECORDS: Array<SnapshotAsset> = [
  record("1890_NYS_Death_Index_Patrick_Dean_indexed_as_Dan.jpg", {
    id: "snap-1890-death-index-patrick-dean",
    title: '1890 NY Death Index: Patrick Dean, indexed as "Dan"',
    caption:
      'New York State Death Index 1890, under the surname "Dan": "Dan | Patrick | 9 Feb Andover | 6833". The typist spelled Dean as Dan (both Soundex D500); it is the only Andover entry of the name that year, on the date of his death notice.',
    kind: "death-index",
    year: 1890,
    branch: "dean",
    personIds: ["patrick-dean"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1890/page/n181/mode/1up",
    sourceIds: ["src-ny-death-index"],
    alt: "Typed index page with the line Dan, Patrick, 9 Feb, Andover, 6833.",
  }),
  record("1897_Bolivar_Breeze_Bridget_Dean_death_notice.jpg", {
    id: "snap-1897-bolivar-breeze-bridget-dean",
    title: "Bolivar Breeze, 2 Sep 1897: Bridget Dean's death",
    caption: `"Andover Antics. From the Andover News. … Mrs. Bridget Dean died at the home of her daughter, Mrs. Michael Shields about two miles southwest of this village, at 2 o'clock p. m., Saturday, August 21, 1897, after an illlness of two weeks, aged 87 years." A clean second printing of the Andover News report: it confirms the daughter as Mrs. Michael Shields, but like the damaged original it does not name her county. ${FULTON}`,
    kind: "newspaper",
    year: 1897,
    branch: "dean",
    personIds: ["bridget-omalley", "mary-dean"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2021/Bolivar%20NY%20Breeze/Bolivar%20NY%20Breeze%201895-1898/Bolivar%20NY%20Breeze%201895-1898%20-%200861.pdf",
    sourceIds: ["src-bolivar-breeze-1897-bridget-dean"],
    alt: "Newspaper column headed Andover Antics with a short paragraph reporting Mrs. Bridget Dean's death at her daughter Mrs. Michael Shields's home.",
  }),
  record("1897_NYS_Death_Index_Bridgett_Dean.jpg", {
    id: "snap-1897-death-index-bridget-dean",
    title: "1897 NY Death Index: Bridgett Dean",
    caption:
      '"Dean | Bridgett | 21 Aug Andover | 34267". The State index confirms 21 Aug 1897, the date in her obituary; the cemetery list\'s 23 Aug was probably her burial.',
    kind: "death-index",
    year: 1897,
    branch: "dean",
    personIds: ["bridget-omalley"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1897/page/n197/mode/1up",
    sourceIds: ["src-ny-death-index"],
    alt: "Typed index line reading Dean, Bridgett, 21 Aug, Andover, 34267.",
  }),
  record("1900_Andover_News_p1_Teresa_McCormick_Dean_obituary.jpg", {
    id: "snap-1900-andover-news-teresa-dean",
    title: 'Andover News, 3 Oct 1900, p. 1: "Mrs. Michael Dean Buried"',
    caption: `"The funeral services of Mrs. Teressa McCormick Dean was held at the Blessed Sacrament Church last Thursday, when solemn Requiem High Mass was sung at 10 o'clock, Father O'Brien of the Immaculate Conception Church of Wellsville celebrant. Mrs. Dean had been in failing health from kidney troubles for a long time, having but recently returned from the Sister's Hospital at Buffalo, where she gained a few week's temporary relief; but about three weeks ago she was taken suddenly worse, and, after severe suffering, death relieved her. She was born in Greenwood, N. Y., April 23, 1845, and had passed her entire life in this vicinity, where she was known as a most estimable lady. The remains were laid at rest in the Catholic cemetery. She is survived by a bereaved husband, Michael Dean, and six children, Mrs. Gallagher and James of Washington, D. C., Misses Harriet and Anna, and Robert and Frank of this place." ${FULTON}`,
    kind: "newspaper",
    year: 1900,
    branch: "dean",
    personIds: ["teresa-m-mccormick", "michael-dean", "frank-b-dean"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201900/Andover%20NY%20News%201900%204562.pdf",
    sourceIds: ["src-andover-news-1900-teresa-dean"],
    alt: "Newspaper obituary headed Mrs. Michael Dean Buried, naming Mrs. Teressa McCormick Dean, born in Greenwood in 1845.",
  }),
  record("1900_NYS_Death_Index_p207_Teressa_Dean.jpg", {
    id: "snap-1900-death-index-teresa-dean",
    title: "1900 NY Death Index, p. 207: Teressa Dean",
    caption:
      '"Dean | Teressa | 24 Sep Andover | 522[29]" (faint typescript, contrast raised). She died on Monday 24 Sep 1900; 27 Sep, the date in the cemetery list, was her funeral.',
    kind: "death-index",
    year: 1900,
    branch: "dean",
    personIds: ["teresa-m-mccormick"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1900/page/n210/mode/1up",
    sourceIds: ["src-ny-death-index"],
    alt: "Faint typed index line reading Dean, Teressa, 24 Sep, Andover.",
  }),
  record("1905_Andover_News_Anthony_C_Dean_obituary.jpg", {
    id: "snap-1905-andover-news-anthony-c-dean",
    title: 'Andover News, Sept. 1905: "Anthony Dean Dies"',
    caption: `"Anthony C. Dean, a life long resident, died at the home of his sister Mrs. Michael Shields, Saturday morning aged 55 years. He is survived by two brothers, Ed. Dean of Hackensac, N. J., and Michael Dean of this village and two sisters, Mrs. Michael Shields and Mrs. Henry Horan. Funeral services were held at the Blessed Sacrament church Monday morning. Interment in St. John's cemetery." ${FULTON}`,
    kind: "newspaper",
    year: 1905,
    branch: "dean",
    personIds: [
      "anthony-c-dean",
      "michael-dean",
      "mary-dean",
      "ellen-dean",
      "edward-dean",
    ],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201905/Andover%20NY%20News%201905%205868.pdf",
    sourceIds: ["src-andover-news-1905-anthony-c-dean"],
    alt: "Short newspaper notice headed Anthony Dean Dies, listing his brothers and sisters.",
  }),
  record("1907_Andover_News_p1_Frank_Dean_Margaret_Shine_wedding.jpg", {
    id: "snap-1907-andover-news-dean-shine-wedding",
    title: 'Andover News, 29 Nov 1907, p. 1: "Shine–Dean"',
    caption: `"Margaret Shine of Wellsville and Frank Dean of Andover Married Sunday. The wedding of Margaret Shine, daughter of Mr. and Mrs. Dennis Shine, of Wellsville, and Frank B. Dean, of this village, took place at the Immaculate Conception church Tuesday morning, Rev. R. O'Brien performing the ceremony. The bride was attended by her sister, Miss Elizabeth Shine, and a like service was performed for the groom by his cousin, Edward Horan, of Andover. A wedding dinner was given at at home of the bride's parents on Dyke street. The bridal couple left on train 26 for Buffalo and Washington and on their return will be at home to their friends at Andover.—Wellsville Reporter." The headline says Sunday, the text Tuesday: most likely Tuesday 26 Nov 1907. ${FULTON}`,
    kind: "newspaper",
    year: 1907,
    branch: "dean",
    personIds: [
      "frank-b-dean",
      "margaret-shine",
      "dennis-shine",
      "honora-okeefe",
    ],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201907/Andover%20NY%20News%201907%206265.pdf",
    sourceIds: ["src-andover-news-1907-dean-shine-wedding"],
    alt: "Newspaper wedding report headed Shine–Dean, about Margaret Shine of Wellsville marrying Frank B. Dean of Andover.",
  }),
  record("1907_Andover_News_p1_Frank_and_Margaret_Dean_wedding_reception.jpg", {
    id: "snap-1907-andover-news-dean-reception",
    title: 'Andover News, 20 Dec 1907, p. 1: "Reception to Mr. and Mrs. Dean"',
    caption: `"The Immaculate Conception Lyceum gave a reception in Lyceum Hall last evening in honor of Mr. and Mrs. Frank B. Dean, of Andover, who recently returned from their wedding trip. Mrs. Dean (nee Margaret Shine) was a popular member o[f] the Lyceum and the society thru its President, Frank Wall, presented this young couple with a set of silver spoons. Music was furnished by Mr. and Mrs. Hamilton and bountiful refreshments were served. All spent a very enjoyable evening.—Wellsville Reporter." ${FULTON}`,
    kind: "newspaper",
    year: 1907,
    branch: "dean",
    personIds: ["frank-b-dean", "margaret-shine"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201907/Andover%20NY%20News%201907%206236.pdf",
    sourceIds: ["src-andover-news-1907-dean-reception"],
    alt: "Newspaper item headed Reception to Mr. and Mrs. Dean, about a Wellsville parish society honoring the newlyweds.",
  }),
  record("1913_Andover_News_p1_Michael_Dean_obituary.jpg", {
    id: "snap-1913-andover-news-michael-dean",
    title: 'Andover News, 1 Aug 1913, p. 1: "Michael Dean"',
    caption: `"Another Old Resident and Prominent Citizen Taken by Death. Friday morning Andover was again called to mourn the loss of one of her prominent citizens, Michael Dean, who was found dead sitting in a chai[r] on his front porch. … When his son, Mack, who lives in the house in the same yard, went to milk in the morning, he saw his father sitting on the porch … Mrs. Dean, seeing that her father-in-law did not go about his usual round of morning work, thought she would go over and awaken him … The Coroner pronounced death caused by dilation of the heart. Michael Dean was born in Andover, seventy-one years ago, the 18th of last July, and has always been a prominent and respected citizen. When a boy he helped plant the trees along the road side of the farm which afterwards he purchased for his home, and has lived upon for twenty five years. The only break in Mr. Dean's residence in Andover was when as a young man he worked at railroad construction for a number of months. Mr. Dean's wife died some thirteen years ago. He leaves six children, Mrs. Mary Gallagher of Washington, D. C., Mrs. George Broderick of Hornell, Mrs. J. E. Cannon of Andover, James P., Frank and Mack Dean of Andover. The funeral services were conducted at Blessed Sacrament church, Monday morning, Rev. J. J. Sheehy officiating and Rev. Charles Maxwell of Attica, a nephew of Mrs. Dean, assisting. The interment was in St. John's Catholic cemetery." ${FULTON}`,
    kind: "newspaper",
    year: 1913,
    branch: "dean",
    personIds: [
      "michael-dean",
      "teresa-m-mccormick",
      "frank-b-dean",
      "mack-j-dean",
      "mary-e-dean",
      "harriet-t-dean",
      "anna-dean",
      "james-p-dean",
    ],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201913/Andover%20NY%20News%201913%207281.pdf",
    sourceIds: [
      "src-andover-news-1913-michael-dean-page",
      "src-michael-dean-obituary-1913",
    ],
    alt: "Front-page newspaper obituary headed Michael Dean, Another Old Resident and Prominent Citizen Taken by Death.",
  }),
  record("1913_NYS_Death_Index_p226_Michael_Dean.jpg", {
    id: "snap-1913-death-index-michael-dean",
    title: "1913 NY Death Index, p. 226: Michael Dean",
    caption:
      '"Dean | Michael | 24 Jul Andover | 31463". The State registered his death on Thursday 24 Jul 1913; he was found on his porch the next morning.',
    kind: "death-index",
    year: 1913,
    branch: "dean",
    personIds: ["michael-dean"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1913/page/n229/mode/1up",
    sourceIds: ["src-ny-death-index"],
    alt: "Typed index line reading Dean, Michael, 24 Jul, Andover, 31463.",
  }),
  record("1913_Greenwood_Times_Ellen_Dean_Horan_obituary.jpg", {
    id: "snap-1913-greenwood-times-ellen-horan",
    title: 'Greenwood Times, 14 Feb 1913: "Mrs. Henry Horan"',
    caption: `"Mrs. Henry Horan departed this life at the family home, early Saturday morning, February 8th, after an illness of more than a year's duration with stomach trouble. Ellen Horan was born Mar. 29, 18[5]3 on the farm now occupied by Frank Dean. At the age of 19 years she was united in marriage to Henry Horan … Surviving are her husband and eight children, E. S. Horan of South Hill, Mrs. John Wall of Elm Valley, Mrs. J. P. Smith of Andover, Mrs. Lou Snyder of East Valley and Frank Leo, Dean and Miss. Nellie Horan, residing at Home, also three grandchildren. She was the youngest living member of her family of which two brothers and two sisters still survive, Michael Dean, Mrs. Rourk and Mrs. Shields of Andover and E. B. Dean of Washington, D. C. Funeral services … were held in the Blessed Sacrament church of Andover Tuesday, with solemn mass of requiem … Burial was in St. Johns Cemetery where by her request her remains were tenderly borne to their last resting place by her four sons." Mr. and Mrs. Geo. Broderick of Hornell were among the mourners. ${FULTON}`,
    kind: "newspaper",
    year: 1913,
    branch: "dean",
    personIds: [
      "ellen-dean",
      "michael-dean",
      "bridget-dean",
      "mary-dean",
      "edward-dean",
      "frank-b-dean",
      "harriet-t-dean",
    ],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Greenwood%20NY%20Times/Greenwood%20NY%20Times%201913-1914/Greenwood%20NY%20Times%201913-1914%20-%200056.pdf",
    sourceIds: ["src-greenwood-times-1913-ellen-horan"],
    alt: "Long newspaper obituary headed Mrs. Henry Horan, naming her Dean brothers and sisters.",
  }),
  record("1918_Greenwood_Times_Bridget_Dean_Rourke_death.jpg", {
    id: "snap-1918-greenwood-times-bridget-rourke",
    title: 'Greenwood Times, 15 Feb 1918: "Mrs. Bridget Rourke Dead"',
    caption: `"Mrs. Bridget Rourke died Wednesday, February 13th, at her residence on Dyke Street, following an illness of months duration. Deceased was about 80 years of age. Funeral services will be held Saturday morning." ${FULTON}`,
    kind: "newspaper",
    year: 1918,
    branch: "dean",
    personIds: ["bridget-dean"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Greenwood%20NY%20Times/Greenwood%20NY%20Times%201918-1919/Greenwood%20NY%20Times%201918-1919%20-%200052.pdf",
    sourceIds: ["src-greenwood-times-1918-bridget-rourke"],
    alt: "Short newspaper notice headed Mrs. Bridget Rourke Dead.",
  }),
  record("1920_Andover_News_p5_Dennis_Shine_death.jpg", {
    id: "snap-1920-andover-news-dennis-shine",
    title: "Andover News, 12 Mar 1920, p. 5: Dennis Shine",
    caption: `"Dennis Shine died at his home on Dyke Street, Wellsville, Thursday morning, March 4th. Mr. Shine was 8[3?] years of age and was born in Ireland, coming to Wellsville from that country 55 years ago. He was the father of Mrs. Frank Dean, of Andover. Funeral and burial were at Wellsville Monday morning." ${FULTON}`,
    kind: "newspaper",
    year: 1920,
    branch: "dean",
    personIds: ["dennis-shine", "margaret-shine"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201920/Andover%20NY%20News%201920%209448.pdf",
    sourceIds: ["src-andover-news-1920-dennis-shine"],
    alt: "One-paragraph newspaper item reporting the death of Dennis Shine, father of Mrs. Frank Dean.",
  }),
  record("1928_Andover_News_p1_Lenora_OKeefe_Shine_obituary.jpg", {
    id: "snap-1928-andover-news-lenora-shine",
    title: 'Andover News, 18 May 1928, p. 1: "Mrs. Lenora Shine"',
    caption: `"Mrs. Lenora O'Keefe Shine died May 11, at her home on Dyke street, Wellsville. Deceased was the widow of the late Dennis Shine of that village, and was born in County Cork, Ireland, 75 years ago. She is survived by the following children: Daniel Shine, Galeton, Pa., John Shine, Elmira; Mrs. Elizabeth Grunes, Olean; Jerry, Dennis, Timothy and Mrs. Mary Anderson, Wellsville and Mrs. Margaret Dean of Andover. Funeral services were held Monday at Immaculate Conception church, Wellsville." ${FULTON}`,
    kind: "newspaper",
    year: 1928,
    branch: "dean",
    personIds: ["honora-okeefe", "dennis-shine", "margaret-shine"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201928/Andover%20NY%20News%201928%202260.pdf",
    sourceIds: ["src-andover-news-1928-lenora-shine"],
    alt: "Newspaper obituary headed Mrs. Lenora Shine, born in County Cork, listing her children including Mrs. Margaret Dean of Andover.",
  }),
  record("1928_Friendship_Register_p6_Honora_Shine_death.jpg", {
    id: "snap-1928-friendship-register-shine",
    title: "Friendship Register, 24 May 1928, p. 6: Mrs. Dennis Shine",
    caption: `Under "Recent Deaths": "Mrs. Dennis Shine, 75, a native of County Cork, Ireland, and a resident of Wellsville since 1870, died at her home May 11. Funeral services were held at the Immaculate Conception Church, May 14. A large number of friends from out of town attended. Six grand-children acted as pall bearers." ${FULTON}`,
    kind: "newspaper",
    year: 1928,
    branch: "dean",
    personIds: ["honora-okeefe"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Friendship%20NY%20Weekly%20Register/Friendship%20NY%20Weekly%20Register%201928-1929/Friendship%20NY%20Weekly%20Register%201928-1929%20-%200167.pdf",
    sourceIds: ["src-friendship-register-1928-shine"],
    alt: "Short newspaper item about Mrs. Dennis Shine, a native of County Cork, dying at Wellsville.",
  }),
  record("1926_Andover_News_Stanislaus_T_McCormick_obituary.jpg", {
    id: "snap-1926-andover-news-st-mccormick",
    title: 'Andover News, 18 Jun 1926: "S. T. McCormick"',
    caption: `"S. T. McCormick, a well-known Andover man, died at St. James Mercy hospital, Hornell, Saturday, after an illness of several weeks duration of cancer. He leaves to mourn his loss his wife, one daughter, Mrs. Mary Dempsey of Troupsburg, two brothers, John of Durango, Colo., Frank of Hornell and three sisters, Mrs. William Shannessey and Elizabeth McCormick of Troupsburg, and Mrs. James F. Sullivan of Hornell." He may have been Teresa's brother; the notice names no parents, so it stays a lead. ${FULTON}`,
    kind: "newspaper",
    year: 1926,
    branch: "dean",
    personIds: ["teresa-m-mccormick"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201926/Andover%20NY%20News%201926%201736.pdf",
    sourceIds: ["src-andover-news-1926-st-mccormick"],
    alt: "Newspaper obituary headed S. T. McCormick, an Andover man, listing his brothers and sisters.",
  }),
  record("1968_Andover_News_p1_Frank_B_Dean_obituary.jpg", {
    id: "snap-1968-andover-news-frank-dean",
    title: 'Andover News, 29 Aug 1968, p. 1: "Frank Dean"',
    caption: `"Frank B. Dean of Andover, RD 1, a retired farmer died in Bethesda Community Hospital, Hornell, Saturday, August 24, 1968. A native and lifelong resident of Andover, he was a son of Michael and Theresa McCormick Dean. He was a member of Blessed Sacrament Church in Andover and of its Holy Name Society. Surviving are his widow, Margaret Shine Dean; two daughters, Mrs. Howard (Theresa) McAndrew of Andover, and Mrs. Kenneth (Rita) Burdick of Scottsdale, Ariz.; and a son, George of Calimesa, Calif. and seven grandchildren. A 9:30 prayer service was held at the family home followed by a [R]equiem Mass at 10 a. m. in Blessed Sacrament Church with the Rev. John R. Shea as celebrant. Burial was in Gate of Heaven Cemetery, Andover." ${FULTON}`,
    kind: "newspaper",
    year: 1968,
    branch: "dean",
    personIds: [
      "frank-b-dean",
      "margaret-shine",
      "michael-dean",
      "teresa-m-mccormick",
      "george-dean",
      "teresa-ann-dean",
      "rita-l-dean",
    ],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201968/Andover%20NY%20News%201968%203022.pdf",
    sourceIds: ["src-andover-news-1968-frank-dean"],
    alt: "Newspaper obituary headed Frank Dean, naming his parents Michael and Theresa McCormick Dean and his son George of Calimesa, California.",
  }),
  record(
    "1968_Andover_News_p8_Frank_Dean_final_illness_George_called_home.jpg",
    {
      id: "snap-1968-andover-news-george-called-home",
      title: "Andover News, 8 Aug 1968, p. 8: George Dean called home",
      caption: `Personals: "George Dean of Calimesa, California, arrived at the home of his parents, Mr. and Mrs. Frank Dean last Thursday, called here due to the illness of his father, who is a patient at the Bethesda Hospital, Hornell." ${FULTON}`,
      kind: "newspaper",
      year: 1968,
      branch: "dean",
      personIds: ["george-dean", "frank-b-dean", "margaret-shine"],
      originalUrl:
        "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201968/Andover%20NY%20News%201968%203381.pdf",
      sourceIds: ["src-andover-news-1968-frank-dean"],
      alt: "Short personals item: George Dean of Calimesa, California, arrives at his parents' home because of his father's illness.",
    }
  ),
  record("1971_Olean_Times_Herald_p8_Margaret_Shine_Dean_obituary.jpg", {
    id: "snap-1971-olean-times-herald-margaret-dean",
    title: 'Olean Times Herald, 24 Mar 1971, p. 8: "Mrs. Frank Dean"',
    caption: `"ANDOVER — Mrs. Margaret Dean of 1527 Andover-Wellsville Road, Andover, died in the Wellsville Nursing Home Monday (March 22, 1971) after a long illness. Mrs. Dean was born in Wellsville, a daughter of Dennis and Honora Keefe Shine. In November 1907, she married Frank Dean, who died Aug. 24, 1968. She had been a resident of Andover most of her life. Surviving are two daughters, Mrs. Howard (Teresa) McAndrew of Andover and Mrs. Kenneth (Rita) Burdick of Scottsdale, Ariz.; a son, George Dean of Calimesa, Calif.; seven grandchildren and eight grandchildren; a sister, Mrs. Leo (Mary) Anderson of Wellsville; and several nieces and nephews. Mrs. Dean was a member of the Blessed Sacrament Church of Andover and its Altar Society. … Requiem Mass at 10 a.m. at the Blessed Sacrament Church. The Rev. John R. Shea, pastor, will be the celebrant. Burial will be in Gate of Heaven Cemetery, Andover." ${FULTON}`,
    kind: "newspaper",
    year: 1971,
    branch: "dean",
    personIds: [
      "margaret-shine",
      "frank-b-dean",
      "dennis-shine",
      "honora-okeefe",
      "george-dean",
      "teresa-ann-dean",
      "rita-l-dean",
    ],
    originalUrl:
      "https://www.fultonhistory.com/Newspaper%2024/Olean%20NY%20Times%20Herald/Olean%20NY%20Times%20Herald%201971/Olean%20NY%20Times%20Herald%201971%2001092.pdf",
    sourceIds: ["src-olean-times-herald-1971-margaret-dean"],
    alt: "Newspaper obituary headed Mrs. Frank Dean, naming her parents Dennis and Honora Keefe Shine.",
  }),
  record("1875_Child_Gazetteer_Allegany_p149_Andover_Dean_entries.jpg", {
    id: "snap-1875-gazetteer-andover-deans",
    title: "Child's Allegany Gazetteer, 1875, p. 149: the Andover Deans",
    caption:
      '"DEAN, ANTHONY, (Andover,) r 35, farmer 180. DEAN, MICHAEL, (Andover,) r 35, farmer 100. Dean, Patrick, (Andover,) r 37, farmer 100. Dean, Patrick, (Andover,) r 45, farmer 100." Michael farmed 100 acres on road 35. One of the two Patrick Deans is ours; the other is Patrick A., son of Anthony P. Dean. Image: archive.org.',
    kind: "directory",
    year: 1875,
    branch: "dean",
    personIds: ["michael-dean", "patrick-dean"],
    originalUrl:
      "https://archive.org/details/gazetteerbusines00chil/page/n162/mode/1up",
    sourceIds: ["src-child-gazetteer-1875-andover"],
    alt: "Printed directory lines listing Anthony, Michael and two Patrick Deans as Andover farmers.",
  }),
]

/* ------------------------------------------------------------------ */
/* George, Irene and the Davis family of Hornell, Dec 2026 deep dive    */
/* ------------------------------------------------------------------ */

const HORNELL_RECORDS: Array<SnapshotAsset> = [
  record("1937_Andover_News_p1_Davis_Dean_wedding.jpg", {
    id: "snap-1937-andover-news-davis-dean-wedding",
    title: 'Andover News, 23 Apr 1937, p. 1: "Davis — Dean"',
    caption: `"A simple but pretty wedding was solemnized Saturday morning, April 17th at 7:30 o'clock at St. Ann's church in Hornell, when Miss Kathryn Davis of Hornell became the bride of George D. Dean, son of Mr. and Mrs. Frank Dean of Andover. The couple were attended by Mr. and Mrs. Leo A. Davis of Hornell, brother and sister-in-law of the bride. The bride was attired in an Oxford grey suit with powder blue accessories and wore a corsage of pink rosebuds. Her attendant wore a navy blue suit with matching accessories and wore a corsage of yellow rosebuds. After a short wedding trip, Mr. and Mrs. Dean will reside at 119 Seneca street, Hornell." ${FULTON}`,
    kind: "newspaper",
    year: 1937,
    branch: "dean",
    personIds: [
      "george-dean",
      "kathryn-irene-davis",
      "leo-a-davis",
      "frank-b-dean",
      "margaret-shine",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201937/Andover%20NY%20News%201937%205372.pdf",
    sourceIds: ["src-andover-news-1937-davis-dean-wedding"],
    alt: "Newspaper wedding report headed Davis — Dean, about Miss Kathryn Davis of Hornell marrying George D. Dean at St. Ann's church.",
  }),
  record(
    "1930_US_Census_Hornell_ED51-45_sh3B_Kathryn_and_Irene_Davis_57_Washington_St.jpg",
    {
      id: "snap-1930-census-hornell-kathryn-irene-davis",
      title: "1930 census, Hornell: Kathryn and Irene Davis, 57 Washington St.",
      caption: `Hornell, Ward 1, Steuben Co., ED 51-45, sheet 3B, lines 84–85 (4 Apr 1930): "Davis, Kathryn", head, owns the house ($8,000), 45, married, first married at 18, born New York, both parents born Ireland, no occupation; "— Irene", daughter, 19, single, born New York, father born New York. Kathryn is married, but no husband lives with her. Image: archive.org.`,
      kind: "census",
      year: 1930,
      branch: "dean",
      personIds: [
        "kathryn-davis",
        "kathryn-irene-davis",
        "father-of-irene-davis",
      ],
      originalUrl:
        "https://archive.org/details/newyorkcensus00reel1649/page/n7/mode/1up",
      sourceIds: ["src-1930-census-hornell-davis"],
      alt: "Handwritten 1930 census rows for Kathryn Davis, 45, and her daughter Irene, 19, on Washington Street, Hornell.",
    }
  ),
  record(
    "1930_US_Census_Hornell_ED51-45_sh2B_Leo_A_Davis_55_Washington_St.jpg",
    {
      id: "snap-1930-census-hornell-leo-davis",
      title: "1930 census, Hornell: Leo A. Davis, 55 Washington St.",
      caption: `Hornell, Ward 1, ED 51-45, sheet 2B, lines 91–93 (3 Apr 1930): "Davis, Leo A", head, rents for $30, 24, married at 21, born New York of New York-born parents, silk weaver at the silk mills; Hellen E., wife, 31; Mary E., daughter, 2. Leo was Irene's brother and lived in the other half of his mother's double house. Image: archive.org.`,
      kind: "census",
      year: 1930,
      branch: "dean",
      personIds: ["leo-a-davis", "father-of-irene-davis"],
      originalUrl:
        "https://archive.org/details/newyorkcensus00reel1649/page/n5/mode/1up",
      sourceIds: ["src-1930-census-hornell-davis"],
      alt: "Handwritten 1930 census rows for Leo A. Davis, a silk weaver, with his wife and daughter on Washington Street, Hornell.",
    }
  ),
  record(
    "1928_Evening_Tribune_Times_p3_Katherine_Davis_buys_57_Washington_St.jpg",
    {
      id: "snap-1928-hornell-tribune-davis-buys-house",
      title:
        'Evening Tribune-Times, 31 Aug 1928, p. 3: "Mrs. Davis Buys House"',
      caption: `"Mrs. Katherine Davis has purchased the two family house at No. 57 Washington street from N. J. Travis, who has moved to No. 101 Seneca street. The deal was closed this week and both families have taken possession." ${FULTON}`,
      kind: "newspaper",
      year: 1928,
      branch: "dean",
      personIds: ["kathryn-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Hornell%20NY%20Evening%20Tribune/Hornell%20NY%20Evening%20Tribune%201928/Hornell%20NY%20Evening%20Tribune%201928%20-%202219.pdf",
      sourceIds: ["src-hornell-tribune-1928-katherine-davis"],
      alt: "Short newspaper item headed Mrs. Davis Buys House.",
    }
  ),
  record(
    "1928_Evening_Tribune_Times_p5_Katherine_Davis_Carlton_rooming_house_sale.jpg",
    {
      id: "snap-1928-hornell-tribune-carlton-rooming-house",
      title:
        "Evening Tribune-Times, 20 Feb 1928, p. 5: the Carlton rooming house",
      caption: `"Two Business Deals Are Being Negotiated. Carlton Rooming House and Sims Flatiron Store May Change Hands in Few Days. … The sale of the Carlton rooming house at No. 75 Broadway by the present proprietress, Mrs. Katherine Davis to Mrs. A. C. Collier, has been under consideration for several days. … Another deal … is for the sale of the cigar store of Earl Sims and George Schutt in the 'flatiron' point. Mrs. Davis, who is making ready to sell the rooming house, is the prospective buyer. Her two sons will operate the store if acquired." Likely Irene's mother: two sons fit Leo and Merlin, and she bought 57 Washington St. six months later. ${FULTON}`,
      kind: "newspaper",
      year: 1928,
      branch: "dean",
      personIds: ["kathryn-davis", "leo-a-davis", "merlin-j-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Hornell%20NY%20Evening%20Tribune/Hornell%20NY%20Evening%20Tribune%201928/Hornell%20NY%20Evening%20Tribune%201928%20-%200446.pdf",
      sourceIds: ["src-hornell-tribune-1928-katherine-davis"],
      alt: "Newspaper article headed Two Business Deals Are Being Negotiated, about the sale of the Carlton rooming house by Mrs. Katherine Davis.",
    }
  ),
  record(
    "1929_Evening_Tribune_Times_p5_MJ_Davis_57_Washington_St_lost_dog.jpg",
    {
      id: "snap-1929-hornell-tribune-mj-davis",
      title:
        'Evening Tribune-Times, 10 Jan 1929, p. 5: "M. J. Davis, 57 Washington street"',
      caption: `Classified, LOST: "Female fox-colored German police dog wearing tan harness. Reward. M. J. Davis, 57 Washington street." Kathryn Davis's house; M. J. is most likely her son Merlin J. Davis, not Irene's father. ${FULTON}`,
      kind: "newspaper",
      year: 1929,
      branch: "dean",
      personIds: ["merlin-j-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201929/Hornell%20NY%20Evening%20Tribune%20Times%201929%2000039_2.pdf",
      sourceIds: ["src-hornell-tribune-1929-1930-davis"],
      alt: "Two-line lost-dog advertisement signed M. J. Davis, 57 Washington street.",
    }
  ),
  record(
    "1929_Evening_Tribune_Times_Merlin_Davis_of_Andover_home_Washington_St.jpg",
    {
      id: "snap-1929-hornell-tribune-merlin-davis",
      title: "Evening Tribune-Times, 21 Jun 1929: Merlin Davis",
      caption: `Personals: "Merlin Davis of Andover spent yesterday at his home in Washington street." A week earlier: "Merlin Davis, who is working in Wellsville has returned after a visit at his home in this city." ${FULTON}`,
      kind: "newspaper",
      year: 1929,
      branch: "dean",
      personIds: ["merlin-j-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201929/Hornell%20NY%20Evening%20Tribune%20Times%201929%2000837_2.pdf",
      sourceIds: ["src-hornell-tribune-1929-1930-davis"],
      alt: "One-line personals item about Merlin Davis of Andover visiting his home on Washington Street.",
    }
  ),
  record("1930_Evening_Tribune_Times_p3_Irene_Davis_seriously_ill.jpg", {
    id: "snap-1930-hornell-tribune-irene-ill",
    title: "Evening Tribune-Times, 5 Apr 1930, p. 3: Irene Davis ill",
    caption: `"Miss Irene Davis of 57 Washington street is seriously ill at her home." On 26 Mar 1930: "Miss Irene Davis is confined to her home, 57 Washington street by illness." The census taker called the day before this item; Irene, 19, had no occupation. ${FULTON}`,
    kind: "newspaper",
    year: 1930,
    branch: "dean",
    personIds: ["kathryn-irene-davis"],
    originalUrl:
      "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201933/Hornell%20NY%20Evening%20Tribune%20Times%201933%2000978_2.pdf",
    sourceIds: ["src-hornell-tribune-1929-1930-davis"],
    alt: "One-line personals item: Miss Irene Davis of 57 Washington street is seriously ill at her home.",
  }),
  record(
    "1932_Evening_Tribune_Times_p6_Kathryn_Davis_house_fire_Washington_St.jpg",
    {
      id: "snap-1932-hornell-tribune-davis-fire",
      title:
        "Evening Tribune-Times, 13 Aug 1932, p. 6: fire at the Davis house",
      caption: `"Fire Wrecks Home While Owner Seeks To Sell It Out Of Town. Double House Owned by Mrs. Kathryn Davis Scene of Bad Fire. While Mrs. Kathryn Davis of 57 Washington street was in Dansville today trying to sell her house, the local fire department was at the house trying to save it from total destruction. Damage estimated at $2,000 resulted from the blaze before the firemen got it under control. The fire is believed to have originated in an upstairs bedroom from which it spread to the attic and across the attic to the other side of the house. The house is occupied by Mrs. Davis on one side and by her son, Leo Davis and family, on the other. … During the height of the fire neighbors assisted in rescuing much of the furniture. … Police spent a busy twenty minutes tying green tags on the cars while the crowd watched Mrs. Kathryn Davis' home burn at 55-57 Washington." ${FULTON}`,
      kind: "newspaper",
      year: 1932,
      branch: "dean",
      personIds: ["kathryn-davis", "leo-a-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201932/Hornell%20NY%20Evening%20Tribune%20Times%201932%2001030_1.pdf",
      sourceIds: ["src-hornell-tribune-1932-davis-fire"],
      alt: "Newspaper article headed Fire Wrecks Home While Owner Seeks To Sell It Out Of Town.",
    }
  ),
  record("1944_Andover_News_p3_Sgt_George_Dean_USMC_Terminal_Island.jpg", {
    id: "snap-1944-andover-news-george-dean-usmc",
    title: "Andover News, 3 Aug 1944, p. 3: Sgt. George Dean, USMC",
    caption: `From the paper's list of service addresses for Andover men: "Sgt. George Dean, USMC, Marine Guard, USN Disciplinary Barracks, N.O.B. Terminal Island, San Pedro, Calif." ${FULTON}`,
    kind: "newspaper",
    year: 1944,
    branch: "dean",
    personIds: ["george-dean"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201944/Andover%20NY%20News%201944%208449.pdf",
    sourceIds: ["src-andover-news-george-dean-usmc"],
    alt: "Service address listing for Sgt. George Dean, USMC, Marine Guard at Terminal Island, California.",
  }),
  record("1975_Andover_News_p3_George_Dean_1945_USS_Solace_San_Diego.jpg", {
    id: "snap-1945-andover-news-george-dean-solace",
    title: "Andover News, 1945 (reprinted 1975): George Dean on the USS Solace",
    caption: `From the "30 Years Ago" column (20 Aug 1975, p. 3), reprinting August 1945: "Word has been received that Sgt. George Dean USMC, arrived July 22 on the USS Salace [Solace] Hospital Ship from South Pacific. He was transferred to the US Naval Hospital at San Diego, Calif., for medical treatment. He enlisted in the Marines on January 1, 1941." ${FULTON}`,
    kind: "newspaper",
    year: 1945,
    branch: "dean",
    personIds: ["george-dean"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201975/Andover%20NY%20News%201975%205600.pdf",
    sourceIds: ["src-andover-news-george-dean-usmc"],
    alt: "Newspaper paragraph reporting Sgt. George Dean's arrival on the hospital ship Solace from the South Pacific.",
  }),
  record("1975_Andover_News_p5_George_Dean_1945_Marine_Corps_discharge.jpg", {
    id: "snap-1945-andover-news-george-dean-discharge",
    title: "Andover News, 15 Nov 1945 (reprinted 1975): George Dean discharged",
    caption: `From a retrospective column (3 Dec 1975, p. 5), reprinting 15 Nov 1945: "Sgt. George Dean arrived home this week being discharged from the U. S. Marine Corps after five years service, 30 months of which was spent overseas in the South Pacific Area. After visiting his parents, Mr. and Mrs. Frank Dean, he expects to return to Los Angeles, Calif., next month, where he has a position." ${FULTON}`,
    kind: "newspaper",
    year: 1945,
    branch: "dean",
    personIds: ["george-dean", "frank-b-dean", "margaret-shine"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201975/Andover%20NY%20News%201975%205713.pdf",
    sourceIds: ["src-andover-news-george-dean-usmc"],
    alt: "Newspaper paragraph: Sgt. George Dean home after five years in the Marine Corps, 30 months in the South Pacific.",
  }),
  record("1947_Andover_News_p8_George_Dean_of_Los_Angeles_visits_parents.jpg", {
    id: "snap-1947-andover-news-george-dean-visit",
    title: "Andover News, 3 Apr 1947, p. 8: George Dean of Los Angeles",
    caption: `"George Dean of Los Angeles, Calif., is spending two weeks' vacation with his parents, Mr. and Mrs. Frank Dean, also his sisters, Mrs. Howard McAndrew and Mrs. Kenneth Burdick of Olean." ${FULTON}`,
    kind: "newspaper",
    year: 1947,
    branch: "dean",
    personIds: [
      "george-dean",
      "frank-b-dean",
      "teresa-ann-dean",
      "rita-l-dean",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201947/Andover%20NY%20News%201947%209061.pdf",
    sourceIds: ["src-andover-news-george-dean-california"],
    alt: "Personals item: George Dean of Los Angeles visiting his parents and sisters.",
  }),
  record(
    "1948_Andover_News_p8_Frank_B_Dean_visits_son_George_Los_Angeles.jpg",
    {
      id: "snap-1948-andover-news-frank-visits-george",
      title: "Andover News, 18 Mar 1948, p. 8: Frank B. Dean in Los Angeles",
      caption: `"Frank B. Dean in company wtih his daughter, Mrs. Kenneth Burdic[k] of Olean, returned last Wednesday from Los Angeles, California, where they passed three weeks visiting their son and brother, George Dean." ${FULTON}`,
      kind: "newspaper",
      year: 1948,
      branch: "dean",
      personIds: ["frank-b-dean", "george-dean", "rita-l-dean"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201948/Andover%20NY%20News%201948%2019275.pdf",
      sourceIds: ["src-andover-news-george-dean-california"],
      alt: "Personals item: Frank B. Dean returns from three weeks visiting his son George in Los Angeles.",
    }
  ),
  record(
    "1949_Andover_News_p1_George_Dean_Andover_potatoes_in_California.jpg",
    {
      id: "snap-1949-andover-news-george-potatoes",
      title:
        'Andover News, 26 May 1949, p. 1: "Andover Potatoes Growing in California"',
      caption: `"A letter was received this week from George Dean, son of Mr. and Mrs. Frank Dean, who resides in California, with a picture of potato vines enclosed. The letter in part says: ‘My father sent me some red seed potatoes last winter and I planted them the 10th of March. The tops are now above my knees. Thought you might be interested in seeing what Andover potatoes will do out here.’ The date of the letter was May 11." ${FULTON}`,
      kind: "newspaper",
      year: 1949,
      branch: "dean",
      personIds: ["george-dean", "frank-b-dean"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201949/Andover%20NY%20News%201949%209576.pdf",
      sourceIds: ["src-andover-news-george-dean-california"],
      alt: "Front-page newspaper item headed Andover Potatoes Growing in California, quoting George Dean's letter.",
    }
  ),
  record(
    "1950_Andover_News_p8_Mr_and_Mrs_George_Dean_return_to_California.jpg",
    {
      id: "snap-1950-andover-news-mr-mrs-george-dean",
      title: "Andover News, 21 Sep 1950, p. 8: Mr. and Mrs. George Dean",
      caption: `"Mr. and Mrs. George Dean left for their home in California Saturday after having spent the past two weeks visiting his parents, Mr. and Mrs. Frank B. Dean." Irene was in Hornell, separated, that April, so this Mrs. George Dean was evidently a second wife; she is never named. ${FULTON}`,
      kind: "newspaper",
      year: 1950,
      branch: "dean",
      personIds: ["george-dean", "frank-b-dean"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201950/Andover%20NY%20News%201950%209799.pdf",
      sourceIds: ["src-andover-news-george-dean-california"],
      alt: "Personals item: Mr. and Mrs. George Dean leave for their home in California after visiting his parents.",
    }
  ),
  record("1952_Andover_News_p8_George_Dean_and_family_Los_Angeles.jpg", {
    id: "snap-1952-andover-news-george-dean-family",
    title:
      "Andover News, Sept. 1952, p. 8: George Dean and family, Los Angeles",
    caption: `11 Sep 1952: "Mr. and Mrs. Howard E. McAndrew left Saturday for Los Angeles, Calif., to visit her brother Mr. and Mrs. George Dean and family." 25 Sep: they "returned Saturday from a two weeks visit with her brother, Mr. and Mrs. George Dean of Los Angeles, California." ${FULTON}`,
    kind: "newspaper",
    year: 1952,
    branch: "dean",
    personIds: ["george-dean", "teresa-ann-dean"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201952/Andover%20NY%20News%201952%200293.pdf",
    sourceIds: ["src-andover-news-george-dean-california"],
    alt: "Personals item: the McAndrews leave to visit Mr. and Mrs. George Dean and family in Los Angeles.",
  }),
  record("1964_Andover_News_p10_Mr_and_Mrs_George_Dean_of_Calimesa.jpg", {
    id: "snap-1964-andover-news-george-dean-calimesa",
    title: "Andover News, 9 Jul 1964, p. 10: George Dean of Calimesa",
    caption: `"Mr. and Mrs. George Dean left for their home in Calimesa, Calif., Monday, after spending the past two weeks visiting at the homes of his parents, Mr. and Mrs. Frank B. Dean and sister, Mr. and Mrs. Howard E. McAndrew." He lived at Calimesa, Riverside Co., from at least 1964 to 1976. ${FULTON}`,
    kind: "newspaper",
    year: 1964,
    branch: "dean",
    personIds: ["george-dean", "frank-b-dean", "teresa-ann-dean"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201964/Andover%20NY%20News%201964%201679.pdf",
    sourceIds: ["src-andover-news-george-dean-california"],
    alt: "Personals item: Mr. and Mrs. George Dean return to Calimesa, California, after visiting his parents.",
  }),
  record(
    "1971_Andover_News_p8_George_Dean_Calimesa_mother_Margaret_death.jpg",
    {
      id: "snap-1971-andover-news-george-mother-death",
      title:
        "Andover News, 1 Apr 1971, p. 8: called home by their mother's death",
      caption: `"Mrs. Kenneth Burdick of Scotsdale, Arizona and George Dean of Calimesa, California, have returned to their home after being called to Andover by the death of their mother, Mrs. Margaret Dean." ${FULTON}`,
      kind: "newspaper",
      year: 1971,
      branch: "dean",
      personIds: ["george-dean", "rita-l-dean", "margaret-shine"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201971/Andover%20NY%20News%201971%204605.pdf",
      sourceIds: ["src-andover-news-george-dean-california"],
      alt: "Personals item: George Dean and his sister return home after their mother's death.",
    }
  ),
  record("1968_Andover_News_p8_Frank_B_Dean_funeral_out_of_town_mourners.jpg", {
    id: "snap-1968-andover-news-frank-dean-mourners",
    title:
      "Andover News, 29 Aug 1968, p. 8: mourners at Frank B. Dean's funeral",
    caption: `"Miss Catherine Shine, Mrs. Helen LaChance and childen, Mrs. Gertrude O'Brien, Walter Shine, Bernard Shine, Mr. and Mrs. Charles Shine, Mr. and Mrs. Harold Keough, Mr. and Mrs. Charles Dean, Leo Anderson and Joseph Anderson, all of Wellsville, N Y. and Mr. and Mrs. Francis Dean of Honell, N. Y., and Mr. and Mrs. David Dean of Corning, N, Y. and Mr. and Mrs. Maynard Burrows of Portville, N. Y,. were among those from out-of-town who attended the funeral of Frank B. Dean on Tuesday." The Shines and Andersons were Margaret's family; David Dean of Corning is likely Frank's grandson David. ${FULTON}`,
    kind: "newspaper",
    year: 1968,
    branch: "dean",
    personIds: ["frank-b-dean", "david-phillip-dean"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201968/Andover%20NY%20News%201968%203384.pdf",
    sourceIds: ["src-andover-news-1968-frank-dean-mourners"],
    alt: "Personals item listing out-of-town mourners at Frank B. Dean's funeral, among them Mr. and Mrs. David Dean of Corning.",
  }),
]

/* ------------------------------------------------------------------ */
/* Kieff, McGill and McAuliffe records, Dec 2026 deep dive            */
/* ------------------------------------------------------------------ */

const KIEFF_RECORDS: Array<SnapshotAsset> = [
  record("1912_Canisteo_Times_Kieff_McGill_wedding.jpg", {
    id: "snap-1912-canisteo-times-kieff-mcgill-wedding",
    title: 'Canisteo Times, 17 Jan 1912: "Kieff-McGill"',
    caption: `Rexville column: "The marriage of Miss Mary McGill and Lagouri Kieff took place Wednesday morning at St. Mary's church. Miss Mary Campbell, cousin of the bride acted as bride's maid, and Harry Kieff, brother of the groom was best man. A large wedding was given in their honor at the home of the bride's parents, Mr. and Mrs. Jas. McGill. They moved immediately to their furnished home in Jasper, where they have rented a farm for the coming season. The young couple have the congratulations of their many friends." ${FULTON}`,
    kind: "newspaper",
    year: 1912,
    branch: "green-kieff",
    personIds: [
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "james-j-mcgill",
      "rose-anne-hamilton",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201912-1913/Canisteo%20NY%20Times%201912-1913%20-%200025.pdf",
    sourceIds: ["src-canisteo-times-1912-kieff-mcgill-wedding"],
    alt: "Newspaper item headed Kieff-McGill, reporting the wedding of Mary McGill and Lagouri Kieff at St. Mary's church.",
  }),
  record("1920_Canisteo_Times_p6_Michael_Mary_OKieff_golden_wedding.jpg", {
    id: "snap-1920-canisteo-times-okieff-golden-wedding",
    title:
      'Canisteo Times, 18 Aug 1920, p. 6: "Golden Wedding of Mr. and Mrs. O\'Kieff"',
    caption: `"The golden wedding anniversary of Mr. and Mrs. Michael O'Kieff of Rexville, N. Y., was oserved at their home, Wednesday, August 11. Mr. O'Kieff was born in Ogdensburg, N. Y., in 1843, removing to Canandaigua, N. Y., and after a short time there came with his parents to Rexville. Mrs. O'Kieff was born at Sartwell, Pa., in 1847, a daughter of Mr. and Mrs. McAuliff of that place. The young couple were maried at Sartwell in 1870 by the Rev. Peter Patterson, the pastor of the bride. Wednesday morning a solemn mass was celebrated for the jubilarians in their parish church at Rexville … At eleven o'clock a breakfast was served at the home for the happy couple, their children and grand children and visiting clergy. The celebration was attended by the following children: Frank and wife of Bradford, Pa., Harry of Pittsburg, Edwin and Liguori and wife of Rexville, Margaret of New York, and Mrs. Talbot and daughter Marion of Providence, R. I. … Six children offered felicitations while six others have gone to their eternal rest." ${FULTON}`,
    kind: "newspaper",
    year: 1920,
    branch: "green-kieff",
    personIds: [
      "michael-okieff",
      "mary-c-mcauliffe",
      "legouri-michael-kieff",
      "michael-mcauliffe",
      "bridget-regan",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201920-1921/Canisteo%20NY%20Times%201920-1921%20-%200267.pdf",
    sourceIds: ["src-canisteo-times-1920-okieff-golden-wedding"],
    alt: "Newspaper article headed Golden Wedding of Mr. and Mrs. O'Kieff, under the Rexville column.",
  }),
  record("1924_Canisteo_Times_p1_Michael_OKieff_obituary.jpg", {
    id: "snap-1924-canisteo-times-michael-okieff",
    title: "Canisteo Times, 23 Oct 1924, p. 1: Michael O'Kieff",
    caption: `"Michael O'Kieff Dies at Home in Rexvile. Michael O'Kieff, 81 years old, a pioneer settler of Rexville, died Sunday morning at his home in that village. He was born in Ogdensburg, N. Y. He removed with his parents to Rexville early in the fifties. He was a devout member of St. Mary's church of that place and an esteemed farmer. He leaves his wife and four sons: Frank G., of Bradford, Pa., Edward LaGorie and Henry O'Kieff of Rexville; and 2 daughters, Miss Margaret O'Kieff and Mrs. Mary Talbot,, both of New York. Funeral services were held from the late home Tuesday morning at 9:3[0] o'clock and a half hour later from St. Mary's church. Interment in St. Mary's cemetery." ${FULTON}`,
    kind: "newspaper",
    year: 1924,
    branch: "green-kieff",
    personIds: [
      "michael-okieff",
      "mary-c-mcauliffe",
      "legouri-michael-kieff",
      "dennis-okeeffe",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201924-1925/Canisteo%20NY%20Times%201924-1925%20-%200504.pdf",
    sourceIds: ["src-canisteo-times-1924-michael-okieff"],
    alt: "Front-page newspaper obituary headed Michael O'Kieff Dies at Home in Rexville.",
  }),
  record("1927_Hornell_Evening_Tribune_Times_p10_James_McGill_obituary.jpg", {
    id: "snap-1927-hornell-tribune-james-mcgill",
    title: "Evening Tribune-Times, 3 Jan 1927, p. 10: James McGill",
    caption: `"James M'Gill Dies After Long Illness. Well Known Rexville Resident Dies After Prolonged Ill Health. Rexville, Dec. 31.—James McGill died at this place early Wednesday morning after a prolonged illness. He is survived by his wife and one daughter, Mrs. Ligori Kiefe, five grand children, one brother, John, of Hornell and a brother and sister of this town. The funeral will be held in St. Mary's church Friday morning and burial in St. Mary's cemetery." ${FULTON}`,
    kind: "newspaper",
    year: 1927,
    branch: "green-kieff",
    personIds: [
      "james-j-mcgill",
      "rose-anne-hamilton",
      "mary-magdalene-mcgill",
      "legouri-michael-kieff",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Hornell%20NY%20Evening%20Tribune/Hornell%20NY%20Evening%20Tribune%201927/Hornell%20NY%20Evening%20Tribune%201927%20-%200005.pdf",
    sourceIds: ["src-hornell-tribune-1927-james-mcgill"],
    alt: "Newspaper obituary headed James M'Gill Dies After Long Illness.",
  }),
  record("1927_Canisteo_Times_p3_James_McGill_death_notice.jpg", {
    id: "snap-1927-canisteo-times-james-mcgill",
    title: "Canisteo Times, 6 Jan 1927, p. 3: James McGill",
    caption: `"James McGill of Greenwood died last [we]ek. He had been ill for a long time." (Faded page edge; contrast raised.) ${FULTON}`,
    kind: "newspaper",
    year: 1927,
    branch: "green-kieff",
    personIds: ["james-j-mcgill"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201926-1927/Canisteo%20NY%20Times%201926-1927%20-%200654.pdf",
    sourceIds: ["src-hornell-tribune-1927-james-mcgill"],
    alt: "Faded two-line death notice for James McGill of Greenwood.",
  }),
  record(
    "1930_Canisteo_Times_p5_Wileyville_Rose_Ann_McGill_and_Mary_Kieff_ill.jpg",
    {
      id: "snap-1930-canisteo-times-rose-ann-mcgill-ill",
      title: 'Canisteo Times, 17 Apr 1930, p. 5: "both of whom are very ill"',
      caption: `Wileyville column (heading and item from the same column): "Miss Rosetta McGill spent Saturday night at Ligori Keife's on Irish Hill helping care for Mrs. Keefe and he rmother, Mrs. Roseanna McGill both of whom are very ill." ${FULTON}`,
      kind: "newspaper",
      year: 1930,
      branch: "green-kieff",
      personIds: [
        "rose-anne-hamilton",
        "mary-magdalene-mcgill",
        "legouri-michael-kieff",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201930-1931/Canisteo%20NY%20Times%201930-1931%20-%200125.pdf",
      sourceIds: ["src-canisteo-times-1930-rose-ann-mcgill"],
      alt: "Country-column item: Miss Rosetta McGill helps care for Mrs. Keefe and her mother, Mrs. Roseanna McGill, on Irish Hill.",
    }
  ),
  record("1934_Canisteo_Times_p4_Mary_C_OKieff_obituary.jpg", {
    id: "snap-1934-canisteo-times-mary-okieff",
    title: "Canisteo Times, 26 Apr 1934, p. 4: Mrs. Michael O'Kieff",
    caption: `"Mrs. Michael O'Kieff of Rexville Passed Away. Mrs. Mary C. O'Kieff, wife of the late Michael O'Kieff, prominent residents of Rexville, died at her home in that place on Thursday. She had been ill for several months. She had been a resident of Rexville for 65 years. She was a devout member of St. Mary's Catholic church. She was widely known and highly respected. She leaves 5 children: Mrs. Mary Talbot and Miss Margaret O'Kieff of New York; Harry O'Kieff, Genesee; and Edmond and Leguorea O'Kieff of Rexville. A requiem mass was celebrated at St. Mary's church Monday morning by Father Cannan. Burial was made in St. Mary's cemetery." ${FULTON}`,
    kind: "newspaper",
    year: 1934,
    branch: "green-kieff",
    personIds: ["mary-c-mcauliffe", "michael-okieff", "legouri-michael-kieff"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201934-1935/Canisteo%20NY%20Times%201934-1935%20-%200139.pdf",
    sourceIds: ["src-canisteo-times-1934-mary-okieff"],
    alt: "Newspaper obituary headed Mrs. Michael O'Kieff of Rexville Passed Away.",
  }),
  record("1934_Canisteo_Times_p4_Mary_OKieff_funeral_Rexville_column.jpg", {
    id: "snap-1934-canisteo-times-mary-okieff-funeral",
    title: 'Canisteo Times, 26 Apr 1934, p. 4: "Funeral of Mrs. Kieffe"',
    caption: `Rexville column: "The funeral of Mrs. Michael Kieffe who died Thursday was held from her late home Monday morning at 10:00 o'clock. Requiem mass was celebrated by Rev. Wm. Cannan assisted by Rev. C. A. Silke. A number of relatives from Olean, Bradford and Coudersport attended the funeral. Mrs. Kieffe was among the oldest residents of this community and is survived by three sons and two daughters. Burial was in St. Mary's cemetery." Further down: "Miss Marion Talbot of Brooklyn came Sunday to attend the funeral of her grandmother, Mrs. Keiffe." ${FULTON}`,
    kind: "newspaper",
    year: 1934,
    branch: "green-kieff",
    personIds: ["mary-c-mcauliffe"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201934-1935/Canisteo%20NY%20Times%201934-1935%20-%200139.pdf",
    sourceIds: ["src-canisteo-times-1934-mary-okieff"],
    alt: "Rexville column with the item Funeral of Mrs. Kieffe.",
  }),
  record("1934_Canisteo_Times_p2_Mary_OKieff_will_probate.jpg", {
    id: "snap-1934-canisteo-times-mary-okieff-will",
    title: "Canisteo Times, 10 May 1934, p. 2: Mary O'Kieff's will",
    caption: `"Surrogate. The will of Mary O'Kieff of West Union was admitted for probate by Judge John C. Wheeler at Bath and letters issued to Mark K. Talbot and Mary O'Kieff. The estate is $2,000 realty and more than $5,000 personalty. A residence in the village of Rexville is willed jointly to her son, Harry and daughter, Margaret O'Kieff, monies, stocks bonds and other securities are willed equally to the daughter Margaret, and her sister Mary K. Talbot. Liguori M. O'Kieff, a grandson of the testatrix, is willed $350 and Marion Talbot, a granddaughter, $400. The residue of the property is divided with a son, Edmond D. O'Kieff, and the children of Liguori O'Kieff." ${FULTON}`,
    kind: "newspaper",
    year: 1934,
    branch: "green-kieff",
    personIds: [
      "mary-c-mcauliffe",
      "legouri-michael-kieff",
      "margaret-teresa-kieff",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201934-1935/Canisteo%20NY%20Times%201934-1935%20-%200153.pdf",
    sourceIds: ["src-canisteo-times-1934-mary-okieff-will"],
    alt: "Newspaper Surrogate column item on the probate of Mary O'Kieff's will.",
  }),
  record("1938_Canisteo_Times_p5_Greenwood_class_of_1938_Margaret_Kieff.jpg", {
    id: "snap-1938-canisteo-times-greenwood-class",
    title: "Canisteo Times, 23 Jun 1938, p. 5: Greenwood's class of 1938",
    caption: `"Greenwood to Hold Exercises Monday. Three Honor Students in Class of 8. … Members of the Senior class are: President, Elizabeth McCormick, honor student; vice-president, J. D. Armstrong, editor of the school paper; treasurer, Louise Mahoney, honor student; secretary, Rachel Teribury and highest honor student; Dorothy Vanderhoef, Margaret Kieff, Beatrice McCarthy and Donald McNeill. The seniors will start for Washington with representatives of Jasper school Tuesday morning, June 28." The baccalaureate preacher was Rev. Raymond Lynd, pastor of St. Mary's, Rexville. ${FULTON}`,
    kind: "newspaper",
    year: 1938,
    branch: "green-kieff",
    personIds: ["margaret-teresa-kieff"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201938-1939/Canisteo%20NY%20Times%201938-1939%20-%200199.pdf",
    sourceIds: ["src-canisteo-times-1938-greenwood-class"],
    alt: "Newspaper article headed Greenwood to Hold Exercises Monday, listing the eight members of the senior class including Margaret Kieff.",
  }),
  record("1938_Canisteo_Times_p3_Greenwood_commencement_Margaret_Kieff.jpg", {
    id: "snap-1938-canisteo-times-greenwood-commencement",
    title: 'Canisteo Times, 30 Jun 1938, p. 3: "Commencement at Greenwood"',
    caption: `"GREENWOOD, N. Y., June 28.—The Central school commencement exercises were held in the school auditorium Monday evening, June 27 with the following class members receiving diplomas presented by president of the board of education M. L. Brundage; Elizabeth McCormick, president, J. D. Armstrong, vice-president, Rachel M. Teribury, secretary; Louise M. Mahoney, treasurer; Margaret I. Kieff, Beatrice I. McCarthy, Donald M. McNeill and Dorothy Vanderhoef. … The auditorium seating capacity was taxed to take care of the parents and friends of the class." Her middle initial is printed "I.", not "T.". ${FULTON}`,
    kind: "newspaper",
    year: 1938,
    branch: "green-kieff",
    personIds: ["margaret-teresa-kieff"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201938-1939/Canisteo%20NY%20Times%201938-1939%20-%200205.pdf",
    sourceIds: ["src-canisteo-times-1938-greenwood-class"],
    alt: "Newspaper article headed Commencement at Greenwood, listing Margaret I. Kieff among the graduates.",
  }),
  record("1938_Canisteo_Times_p3_Greenwood_class_party_Margaret_Kieff.jpg", {
    id: "snap-1938-canisteo-times-greenwood-class-party",
    title: "Canisteo Times, 29 Dec 1938, p. 3: the class of 1938 at Christmas",
    caption: `"Many Reunions at Greenwood. … Mrs. Stanley Murray entertained with a Christmas party for the graduating class of which she was advisor at her home Thursday evening. Games and refreshments were enjoyed by all. Among those present were: Miss Betty McCormick, Donald McNeill, Carol Bassett, Margaret Kieff." ${FULTON}`,
    kind: "newspaper",
    year: 1938,
    branch: "green-kieff",
    personIds: ["margaret-teresa-kieff"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201938-1939/Canisteo%20NY%20Times%201938-1939%20-%200449.pdf",
    sourceIds: ["src-canisteo-times-1938-greenwood-class"],
    alt: "Newspaper item about a Christmas party for Greenwood's graduating class, naming Margaret Kieff.",
  }),
  record(
    "1953_Canisteo_Times_p8_Margaret_Greene_of_Corning_visits_parents.jpg",
    {
      id: "snap-1953-canisteo-times-margaret-greene-corning",
      title:
        "Canisteo Times, 20 Aug 1953, p. 8: Mrs. Margaret Greene of Corning",
      caption: `"Mrs. Craig Smith, of West Union and Mrs. Margaret Greene, of Corning visited her parents, Mr. and Mrs. L. M. Kieff of Maple street, last week." ${FULTON}`,
      kind: "newspaper",
      year: 1953,
      branch: "green-kieff",
      personIds: [
        "margaret-teresa-kieff",
        "legouri-michael-kieff",
        "mary-magdalene-mcgill",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201952-1953/Canisteo%20NY%20Times%201952-1953%20-%200739.pdf",
      sourceIds: ["src-canisteo-times-1953-kieff-family"],
      alt: "Personals item: Mrs. Margaret Greene of Corning visits her parents, Mr. and Mrs. L. M. Kieff.",
    }
  ),
  record("1953_Canisteo_Times_p4_Legouri_Kieff_Christmas_hosts.jpg", {
    id: "snap-1953-canisteo-times-kieff-christmas",
    title: 'Canisteo Times, 31 Dec 1953, p. 4: "Christmas Hosts"',
    caption: `"Mr. and Mrs. Legouri Kieff [of] 66 Maple street held a Christm[as] party at their home Friday. A ho[li]day repast was enjoyed and g[ifts] distributed. Those present were [Mr.] and Mrs. Alex Brown, Mr. and M[rs.] Craig Lewis, Mr. and Mrs. Har[...] Coddington, Mr. and Mrs. Rich[ard] O'Brien, Mr. and Mrs. Victor Cle[ve]land, Mrs. Marion Ryan; and a[ll] 14 grandchildren." The scan cuts the right edge of the column. Margaret had married Vic Cleveland two weeks before. ${FULTON}`,
    kind: "newspaper",
    year: 1953,
    branch: "green-kieff",
    personIds: [
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "margaret-teresa-kieff",
      "vic-i-cleveland",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201952-1953/Canisteo%20NY%20Times%201952-1953%20-%200906.pdf",
    sourceIds: ["src-canisteo-times-1953-kieff-family"],
    alt: "Newspaper item headed Christmas Hosts, listing the Kieffs' family guests including Mr. and Mrs. Victor Cleveland.",
  }),
  record(
    "1961_Rochester_Democrat_and_Chronicle_p11A_Legouri_M_Kieff_obituary.jpg",
    {
      id: "snap-1961-democrat-chronicle-legouri-kieff",
      title: "Democrat and Chronicle, 5 Feb 1961, p. 11A: Legouri M. Kieff",
      caption: `"CANISTEO — Legouri M. Kieff, 77, of 66 Maple St., Canisteo, died at home yesterday (Feb. 4, 1961) following a long illness. A native of West Union, he resided there most of his life. He retired as a farmer 12 years ago and moved to Canisteo. Surviving are his wife, Mrs. Mary McGill Kieff; four daughters, Mrs. Victor Cleveland and Mrs. Richard O'Brien, both of Canisteo, Mrs. Alex Brown and Mrs. Craig Lewis, both of Rexville; two sons, Francis Kieff of Corning and M.Sgt. James Kieff of Laurel, Md.; one brother, Edmund Kieff of Hornell; one sister, Mrs. Margaret Skaehill of Delray Beach, Fla.; 21 grandchildren, and eight great-grandchildren. … requiem high Mass in St. Mary's Church in Rexville. Burial will be in St. Mary's Cemetery at Rexville." The two column segments are stacked. ${FULTON}`,
      kind: "newspaper",
      year: 1961,
      branch: "green-kieff",
      personIds: [
        "legouri-michael-kieff",
        "mary-magdalene-mcgill",
        "margaret-teresa-kieff",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Rochester%20NY%20Democrat%20Chronicle%201949-1970/Rochester%20NY%20Democrat%20Chronicle%201961/Rochester%20NY%20Democrat%20Chronicle%201961%20-%202123.pdf",
      sourceIds: ["src-democrat-chronicle-1961-legouri-kieff"],
      alt: "Newspaper obituary headed Legouri M. Kieff, naming his daughter Mrs. Victor Cleveland.",
    }
  ),
  record(
    "1965_Rochester_Democrat_and_Chronicle_p9A_Mary_McGill_Kieff_obituary.jpg",
    {
      id: "snap-1965-democrat-chronicle-mary-kieff",
      title: "Democrat and Chronicle, 25 Aug 1965, p. 9A: Mrs. Mary Kieff",
      caption: `"CANISTEO—Mrs. Mary Kieff, 76, of 66 Maple St., Canisteo, died Tuesday (Aug. 24, 1965) in her home. A native of West Union, she resided most of her life in Rexville, moving to Canisteo 16 years ago. Surviving are four daughters, Mrs. Richard O'Brien and Mrs. Vic Cleveland, both of Canisteo, Mrs. Craig Lewis and Mrs. Alex Brown, both of Rexville; two sons, Francis Kieff of Corning and James Kieff with the U.S. Army at Coventry, R.I.; 24 grandchildren, and 24 great-grandchildren. The body is at the Crandall & Crandall Funeral Home in Canisteo. … requiem high Mass in St. Mary's Church in Rexville. Burial will be in St. Mary's Cemetery at Rexville." ${FULTON}`,
      kind: "newspaper",
      year: 1965,
      branch: "green-kieff",
      personIds: [
        "mary-magdalene-mcgill",
        "legouri-michael-kieff",
        "margaret-teresa-kieff",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Rochester%20NY%20Democrat%20Chronicle%201949-1970/Rochester%20NY%20Democrat%20Chronicle%201965/Rochester%20NY%20Democrat%20Chronicle%201965%20a%20-%208022.pdf",
      sourceIds: ["src-democrat-chronicle-1965-mary-kieff"],
      alt: "Newspaper obituary headed Mrs. Mary Kieff.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Lester, the Greenes and the Wheatons, Dec 2026 deep dive           */
/* ------------------------------------------------------------------ */

const GREENE_RECORDS: Array<SnapshotAsset> = [
  record("1941_Andover_News_p5_Greene_Kieff_wedding.jpg", {
    id: "snap-1941-andover-news-greene-kieff-wedding",
    title: 'Andover News, 22 May 1941, p. 5: "Greene—Kieff"',
    caption: `"Miss Margaret Kieff, daughter of Mr. and Mrs. Ligouri Kieff of Rexville and Lester Greene, son of Mr. and Mrs. Elmer Greene of Andover were united in marriage Saturday morning at 9 o'clock, by Rev. P. C. Tracy at the Immaculate Conception rectory in Wellsville. They were attended by Veronica Bassett and Walter Manion." Saturday 17 May 1941. ${FULTON}`,
    kind: "newspaper",
    year: 1941,
    branch: "green-kieff",
    personIds: [
      "lester-green",
      "margaret-teresa-kieff",
      "elmer-r-greene",
      "edythe-cora-wheaton",
      "legouri-michael-kieff",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201941/Andover%20NY%20News%201941%207347.pdf",
    sourceIds: ["src-andover-news-1941-greene-kieff-wedding"],
    alt: "Short newspaper wedding notice headed Greene—Kieff.",
  }),
  record("1944_Andover_News_p1_Lester_and_Montrose_Greene_photos.jpg", {
    id: "snap-1944-andover-news-greene-brothers-photos",
    title: 'Andover News, 9 Nov 1944, p. 1: "In Our Armed Forces"',
    caption: `Newspaper photographs: "Pfc. LESTER L. GREENE, 32282417, Co. C, 85th Infantry, APO 345, Camp Swift, Texas" and "Pfc. MONTROSE C. GREENE, 13154552, 'C' Co., 132nd Infantry, APO 716, c/o Postmaster, San Francisco, Calif." The caption: "This week's servicemen's pictures are of Private First Class Lester L. Greene and Private First Class Montrose C. Greene, sons of Mr. and Mrs. Elmer Greene of Andover." Lester's halftone is very dark. ${FULTON}`,
    kind: "newspaper",
    year: 1944,
    branch: "green-kieff",
    personIds: [
      "lester-green",
      "montrose-clinton-greene",
      "elmer-r-greene",
      "edythe-cora-wheaton",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201944/Andover%20NY%20News%201944%208375.pdf",
    sourceIds: ["src-andover-news-lester-greene-army"],
    alt: "Newspaper box headed In Our Armed Forces with two dark halftone photographs of Pfc. Lester L. Greene and Pfc. Montrose C. Greene in uniform.",
  }),
  record("1944_Andover_News_p1_Lester_and_Montrose_Greene_caption.jpg", {
    id: "snap-1944-andover-news-greene-brothers-caption",
    title:
      'Andover News, 9 Nov 1944, p. 1: "sons of Mr. and Mrs. Elmer Greene"',
    caption: `"In Our Armed Forces. This week's servicemen's pictures are of Private First Class Lester L. Greene and Private First Class Montrose C. Greene, sons of Mr. and Mrs. Elmer Greene of Andover." ${FULTON}`,
    kind: "newspaper",
    year: 1944,
    branch: "green-kieff",
    personIds: ["lester-green", "montrose-clinton-greene", "elmer-r-greene"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201944/Andover%20NY%20News%201944%208375.pdf",
    sourceIds: ["src-andover-news-lester-greene-army"],
    alt: "Newspaper caption naming Lester L. and Montrose C. Greene as sons of Mr. and Mrs. Elmer Greene.",
  }),
  record("1943_Andover_News_p1_Lester_Greene_Camp_Hale_letter.jpg", {
    id: "snap-1943-andover-news-lester-camp-hale-letter",
    title: "Andover News, 3 Dec 1943, p. 1: Lester's letter from Camp Hale",
    caption: `"The following letter was received by Mrs. Lester Greene of this village from her husband who has recently been granted his transfer from the Military Police to the Ski Troop Infantry: Dearest: Tomorrow is Thanksgiving. What are you folks going to do? … The snow is late here this year so they tell me. So far we have had only ten or twelve feet. … They have 7,800 mules here. I don't have anything to do with them tho. We have to carry 90-pound packs while we ski. I am in a rifle platoon and hope to stay in it. That is what I wanted. … Tell dad I bet he wishes he had what I have on my feet right now. I have a pair of shoes with rubber bottoms and leather tops. Oh yes, what do you think they have in the icebox in the mess hall—a whole deer. … Well, I am going to the Service Club with another fellow now. It is only a step from my barracks. Love, LES. P.S.—Tell the folks hello. His new address is: Pvt. Lester L. Greene, Co. C, 85th Infantry, A.P.O. 345, Camp Hale, Colorado." ${FULTON}`,
    kind: "newspaper",
    year: 1943,
    branch: "green-kieff",
    personIds: ["lester-green", "margaret-teresa-kieff", "elmer-r-greene"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201943/Andover%20NY%20News%201943%208165.pdf",
    sourceIds: ["src-andover-news-lester-greene-army"],
    alt: "Long newspaper column printing Lester Greene's Thanksgiving letter to his wife from Camp Hale, Colorado.",
  }),
  record("1942_Andover_News_p1_Corp_Lester_L_Greene_793_MP_Bn_Camp_Maxey.jpg", {
    id: "snap-1942-andover-news-lester-mp",
    title: "Andover News, 31 Dec 1942, p. 1: Corp. Lester L. Greene, M.P.",
    caption: `"Word has been received by Mr. and Mrs. Elmer Greene of change in address of their sons as follows: Corp. Lester L. Greene, Co. A, 793 M. P. Bn., Camp Maxey, Texas. Pvt. Montrose C. Greene, Co. C, 4th Platoon, 13th Training Bn., Camp Wheeler, Ga." ${FULTON}`,
    kind: "newspaper",
    year: 1942,
    branch: "green-kieff",
    personIds: [
      "lester-green",
      "montrose-clinton-greene",
      "elmer-r-greene",
      "edythe-cora-wheaton",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201942/Andover%20NY%20News%201942%207688.pdf",
    sourceIds: ["src-andover-news-lester-greene-army"],
    alt: "Newspaper item giving the new service addresses of Corp. Lester L. Greene and Pvt. Montrose C. Greene.",
  }),
  record(
    "1942_Andover_News_p7_Local_Boys_in_US_Service_Pvt_Lester_LaVern_Greene.jpg",
    {
      id: "snap-1942-andover-news-lester-lavern",
      title: 'Andover News, 24 Sep 1942, p. 7: "Pvt. Lester LaVern Greene"',
      caption: `From the paper's list of "Local Boys in U. S. Service": "Pvt. Jeane E. Greenan / Pvt. Lester LaVern Greene / Pvt. Fordyce E. Hall". His full middle name, as on his Social Security application. ${FULTON}`,
      kind: "newspaper",
      year: 1942,
      branch: "green-kieff",
      personIds: ["lester-green"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201942/Andover%20NY%20News%201942%207865.pdf",
      sourceIds: ["src-andover-news-lester-greene-army"],
      alt: "Lines from a printed list of Andover servicemen including Pvt. Lester LaVern Greene.",
    }
  ),
  record(
    "1944_Canisteo_Times_Rexville_Mrs_Lester_Greene_home_from_Colorado.jpg",
    {
      id: "snap-1944-canisteo-times-mrs-lester-greene-colorado",
      title:
        "Canisteo Times, 14 Sep 1944: Mrs. Lester Greene home from Colorado",
      caption: `Rexville and West Union News: "Mrs. Lester Greene arrived home last week from Colorado, where she has been with her husband. Pfc. Greene has been transferred to a Southern camp." ${FULTON}`,
      kind: "newspaper",
      year: 1944,
      branch: "green-kieff",
      personIds: ["margaret-teresa-kieff", "lester-green"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201944-1945/Canisteo%20NY%20Times%201944-1945%20-%200294.pdf",
      sourceIds: ["src-canisteo-times-1944-1945-lester-greene"],
      alt: "Rexville column item: Mrs. Lester Greene home from Colorado, where she had been with her husband.",
    }
  ),
  record("1944_Canisteo_Times_p8_Pfc_Lester_Greene_furlough_Camp_Swift.jpg", {
    id: "snap-1944-canisteo-times-lester-furlough",
    title: "Canisteo Times, 5 Oct 1944, p. 8: Lester's furlough",
    caption: `"Pfc. Lester Greene, who has been spending a 17-day furlough with his wife and parents, last week returned to Camp Swift, Texas." ${FULTON}`,
    kind: "newspaper",
    year: 1944,
    branch: "green-kieff",
    personIds: ["lester-green", "margaret-teresa-kieff"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201944-1945/Canisteo%20NY%20Times%201944-1945%20-%200323.pdf",
    sourceIds: ["src-canisteo-times-1944-1945-lester-greene"],
    alt: "One-line item: Pfc. Lester Greene returns to Camp Swift after a 17-day furlough.",
  }),
  record("1945_Olean_Times_Herald_p7_Lester_Greene_Italian_front.jpg", {
    id: "snap-1945-olean-times-herald-lester-italy",
    title: "Olean Times Herald, 10 Mar 1945, p. 7: on the Italian front",
    caption: `Men and Women in Service, Andover: "PFC. LESTER GREENE is now fighting on the Italian front, and his brother, Pfc. Montrose Greene is in the Philippines, according to word received by their parents, Mr. and Mrs. Elmer Greene." ${FULTON}`,
    kind: "newspaper",
    year: 1945,
    branch: "green-kieff",
    personIds: ["lester-green", "montrose-clinton-greene", "elmer-r-greene"],
    originalUrl:
      "https://fultonhistory.com/Newspaper%2024/Olean%20NY%20Times%20Herald/Olean%20NY%20Times%20Herald%201945/.00332.pdf",
    sourceIds: ["src-olean-times-herald-1945-lester-greene"],
    alt: "Newspaper item: Pfc. Lester Greene fighting on the Italian front, his brother in the Philippines.",
  }),
  record(
    "1945_Olean_Times_Herald_p7_Pfc_Lester_L_Greene_wounded_convalescing.jpg",
    {
      id: "snap-1945-olean-times-herald-lester-wounded",
      title: 'Olean Times Herald, 24 Mar 1945, p. 7: "a deep shrapnel wound"',
      caption: `"PFC. LESTER L. GREENE, [w]ho was wounded last February, [is] convalescing satisfactorily, ac[c]ording to word received by his [w]ife, Mrs Greene. Pfc. Greene received a deep [sh]rapnel wound in his right leg [w]hile fighting on the Italian front." The left edge of the column is lost in the scan. ${FULTON}`,
      kind: "newspaper",
      year: 1945,
      branch: "green-kieff",
      personIds: ["lester-green", "margaret-teresa-kieff"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Olean%20NY%20Times%20Herald/Olean%20NY%20Times%20Herald%201945/.00407.pdf",
      sourceIds: ["src-olean-times-herald-1945-lester-greene"],
      alt: "Newspaper item: Pfc. Lester L. Greene convalescing from a deep shrapnel wound in his right leg received in Italy.",
    }
  ),
  record("1945_Canisteo_Times_p8_Pfc_Lester_Greene_wounded.jpg", {
    id: "snap-1945-canisteo-times-lester-wounded",
    title: 'Canisteo Times, 5 Apr 1945, p. 8: "her husband … has been wounded"',
    caption: `"Mrs Margaret K. Greene has received word that her husband, Pfc. Lester Greene, has been wounded in action." ${FULTON}`,
    kind: "newspaper",
    year: 1945,
    branch: "green-kieff",
    personIds: ["margaret-teresa-kieff", "lester-green"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201944-1945/Canisteo%20NY%20Times%201944-1945%20-%200532.pdf",
    sourceIds: ["src-canisteo-times-1944-1945-lester-greene"],
    alt: "One-line item: Mrs. Margaret K. Greene learns her husband Pfc. Lester Greene has been wounded in action.",
  }),
  record(
    "1945_Andover_News_p8_Lester_Greene_wife_daughter_Linda_visit_Kieffs.jpg",
    {
      id: "snap-1945-andover-news-lester-linda-kieffs",
      title: 'Andover News, 19 Jul 1945, p. 8: "and daughter Linda"',
      caption: `"Mr. and Mrs. Lester Greene and daughter Linda passed Sunday with her parents, Mr. and Mrs. Ligouri Kieff of Rexville." ${FULTON}`,
      kind: "newspaper",
      year: 1945,
      branch: "green-kieff",
      personIds: [
        "lester-green",
        "margaret-teresa-kieff",
        "linda-a-green",
        "legouri-michael-kieff",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201945/Andover%20NY%20News%201945%208773.pdf",
      sourceIds: ["src-andover-news-1945-1946-lester-linda"],
      alt: "Personals item: Mr. and Mrs. Lester Greene and daughter Linda visit her parents, the Ligouri Kieffs of Rexville.",
    }
  ),
  record("1945_Andover_News_p9_Pfc_Lester_Green_home_discharged.jpg", {
    id: "snap-1945-andover-news-lester-discharged",
    title: "Andover News, 15 Nov 1945, p. 9: home, discharged",
    caption: `"Pfc. Lester Green arrived home Sunday, discharged from the Army after four years' service." Likely him: the spelling is Green and no family is named. Sunday was 11 Nov 1945. ${FULTON}`,
    kind: "newspaper",
    year: 1945,
    branch: "green-kieff",
    personIds: ["lester-green"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201945/Andover%20NY%20News%201945%208799.pdf",
    sourceIds: ["src-andover-news-1945-1946-lester-linda"],
    alt: "One-line item: Pfc. Lester Green arrives home, discharged from the Army.",
  }),
  record(
    "1946_Andover_News_p8_Lester_Greene_daughter_Linda_of_Wellsville.jpg",
    {
      id: "snap-1946-andover-news-lester-linda-wellsville",
      title: "Andover News, 14 Mar 1946, p. 8: Lester and Linda of Wellsville",
      caption: `"Lester Greene and daughter Linda of Wellsville are spending a few days with his parents, Mr. and Mrs. Elmer Greene while Mrs. Greene is in the Jones Memorial hospital." ${FULTON}`,
      kind: "newspaper",
      year: 1946,
      branch: "green-kieff",
      personIds: [
        "lester-green",
        "linda-a-green",
        "elmer-r-greene",
        "edythe-cora-wheaton",
        "margaret-teresa-kieff",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201946/Andover%20NY%20News%201946%208968.pdf",
      sourceIds: ["src-andover-news-1945-1946-lester-linda"],
      alt: "Personals item: Lester Greene and daughter Linda of Wellsville stay with his parents, Mr. and Mrs. Elmer Greene.",
    }
  ),
  record("1934_Andover_News_p6_Hi_Herald_Lester_Green_quits_school.jpg", {
    id: "snap-1934-andover-news-lester-quits-school",
    title: 'Andover News, 8 Jun 1934, p. 6: "Andover\'s fast shortstop"',
    caption: `From the Andover High School page: "Generally the team was in poor condition, as a result of excessive swimming and dancing. Lester Green, Andover's fast shortstop has quit school thus lessening A. H. S. chances considerably in next week's game." Likely him, aged 16. ${FULTON}`,
    kind: "newspaper",
    year: 1934,
    branch: "green-kieff",
    personIds: ["lester-green"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201934/Andover%20NY%20News%201934%204201.pdf",
    sourceIds: ["src-andover-news-1934-lester-quits-school"],
    alt: "School sports column item: Lester Green, Andover's fast shortstop, has quit school.",
  }),
  record(
    "1918_Andover_News_Crittenden_District_Elmer_Green_8_pound_boy_born.jpg",
    {
      id: "snap-1918-andover-news-elmer-green-boy",
      title: 'Andover News, June 1918: "an 8-pound boy"',
      caption: `Crittenden District: "Lefferts Crittenden and lady friend, of Hornell, are visiting at Chas. Crittenden's for a few days. Miss Mary Wheaton is visiting Mrs. Elmer Green. Mr. and Mrs. Hayden Rogers and Mr. and Mrs. Ray Rogers have been spending a few days in Buffalo and Olean. Mr. and Mrs. Elmer Green welcomed an 8-pound boy at their home Tuesday. Mother and child are doing nicely." Lester was born on Tuesday 28 May 1918; the boy is not named, so this is Likely. ${FULTON}`,
      kind: "newspaper",
      year: 1918,
      branch: "green-kieff",
      personIds: ["lester-green", "elmer-r-greene", "edythe-cora-wheaton"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201918/Andover%20NY%20News%201918%209075.pdf",
      sourceIds: ["src-andover-news-1918-elmer-green-boy"],
      alt: "Country column: Mr. and Mrs. Elmer Green welcomed an 8-pound boy at their home Tuesday.",
    }
  ),
  record("1910_Andover_News_p1_Clarence_Green_accidentally_shot_obituary.jpg", {
    id: "snap-1910-andover-news-clarence-green",
    title: 'Andover News, 2 Dec 1910, p. 1: "Clarence Green Accidentally Shot"',
    caption: `"A terrible tragedy happened at Hallsport, Monday noon, on the Melvin Mingus farm, which caused the instant death of Clarence Green. … Green's brother, Earle, was in the room at the time and saw his brother drop lifeless to the floor. … Clarence Green was born on Oct. 4, 1890, in the town of Willing, the son of O. M. Green and Eunice Dickinson Green, and was twenty-one years of age at the time of his death. He was a farmer and had resided in the town of Independence for the past two years. Besides his parents, he is survived by three brothers: Edward, of Willing; and Earle and Elmer Green of Independence; also by two sisters: Mrs. Lottie Hodgkins and Mrs. Nellie Loring, both of Willing. The funeral will be held from his late home at Hallsport … and from the M. E. Church at Yorks Corners … interment will be at Yorks Corners." Elmer's brother; the obituary names their parents. ${FULTON}`,
    kind: "newspaper",
    year: 1910,
    branch: "green-kieff",
    personIds: [
      "elmer-r-greene",
      "oliver-montrose-green",
      "eunice-f-dickinson",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201910/Andover%20NY%20News%201910%206982.pdf",
    sourceIds: ["src-andover-news-1910-clarence-green"],
    alt: "Front-page newspaper article headed Clarence Green Accidentally Shot.",
  }),
  record("1944_Andover_News_p4_Eunice_Windsor_visits_son_Elmer_Greene.jpg", {
    id: "snap-1944-andover-news-eunice-windsor",
    title: "Andover News, 17 Aug 1944, p. 4: Mrs. Eunice Windsor",
    caption: `"Mrs. Eunice Windsor of Wellsville is spending this week at the home of her son, Mr. and Mrs. Elmer Greene." Elmer's mother, born Eunice Dickinson, remarried after Oliver Green's death in 1917. ${FULTON}`,
    kind: "newspaper",
    year: 1944,
    branch: "green-kieff",
    personIds: ["eunice-f-dickinson", "elmer-r-greene"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201944/Andover%20NY%20News%201944%208505.pdf",
    sourceIds: ["src-andover-news-eunice-windsor"],
    alt: "Personals item: Mrs. Eunice Windsor of Wellsville visits her son Elmer Greene.",
  }),
  record(
    "1950_Andover_News_p8_Eunice_Windsor_and_Earl_Greene_visit_Elmer_Greene.jpg",
    {
      id: "snap-1950-andover-news-eunice-windsor",
      title: "Andover News, 23 Feb 1950, p. 8: Eunice Windsor and Earl Greene",
      caption: `"Mrs. Eunice Windsor and son Earl Greene of Wellsville were Sunday visitors at the home of their son and brother, Mr. and Mrs. Elmer Greene." ${FULTON}`,
      kind: "newspaper",
      year: 1950,
      branch: "green-kieff",
      personIds: ["eunice-f-dickinson", "elmer-r-greene"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201950/Andover%20NY%20News%201950%209779.pdf",
      sourceIds: ["src-andover-news-eunice-windsor"],
      alt: "Personals item: Mrs. Eunice Windsor and her son Earl Greene visit her son Elmer Greene.",
    }
  ),
  record(
    "1945_Andover_News_p8_Elmer_and_Mrs_Lester_Greene_visit_brother_Earl_Greene_Belmont.jpg",
    {
      id: "snap-1945-andover-news-elmer-visits-earl",
      title: "Andover News, 22 Mar 1945, p. 8: visiting Earl Greene at Belmont",
      caption: `"Mr. and Mrs. Elmer Greene and Mrs. Lester Greene were recent guests at the home of his brother, Mr. and Mrs. Earl Greene of Belmont." Margaret, with Lester in Italy, visiting with his parents. ${FULTON}`,
      kind: "newspaper",
      year: 1945,
      branch: "green-kieff",
      personIds: [
        "elmer-r-greene",
        "edythe-cora-wheaton",
        "margaret-teresa-kieff",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201945/Andover%20NY%20News%201945%208756.pdf",
      sourceIds: ["src-andover-news-eunice-windsor"],
      alt: "Personals item: Mr. and Mrs. Elmer Greene and Mrs. Lester Greene visit his brother Earl Greene at Belmont.",
    }
  ),
  record(
    "1933_Hornell_Evening_Tribune_Times_p2_Clinton_Wheaton_funeral_daughters.jpg",
    {
      id: "snap-1933-hornell-tribune-clinton-wheaton-funeral",
      title: 'Evening Tribune-Times, 30 Jan 1933, p. 2: "Attend Funeral"',
      caption: `"Whitesville, Jan. 30—Mr. and Mrs. Merle Crittenden, Mr. and Mrs. Ray Rogers and Mr. and Mrs. Elmer Greene were in Ulysses, Pa., Sunday attending the funeral of Clinton Wheaton, father of Mrs. Crittenden, Mrs. Rogers and Mrs. Greene." ${FULTON}`,
      kind: "newspaper",
      year: 1933,
      branch: "green-kieff",
      personIds: ["clinton-a-wheaton", "edythe-cora-wheaton", "elmer-r-greene"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201933/Hornell%20NY%20Evening%20Tribune%20Times%201933%2000106_1.pdf",
      sourceIds: ["src-hornell-tribune-1933-clinton-wheaton"],
      alt: "Short newspaper item headed Attend Funeral, naming Clinton Wheaton as father of Mrs. Elmer Greene.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* The Murdoughs and Kemps, Dec 2026 deep dive                        */
/* ------------------------------------------------------------------ */

const MURDOUGH_RECORDS: Array<SnapshotAsset> = [
  record("1945_NYS_Death_Index_p1258_Roy_B_Murdough.jpg", {
    id: "snap-1945-death-index-roy-murdough",
    title: "1945 NY Death Index, p. 1258: Roy B. Murdough",
    caption: `"632 MURDOUGH ROY B BUFFALO 65Y 11 19 62261": Roy B. Murdough died at Buffalo on 19 Nov 1945, aged 65, certificate 62261. The only Roy B. Murdough death in the index besides his son's in 2001. Image: archive.org (Reclaim the Records).`,
    kind: "death-index",
    year: 1945,
    branch: "murdough-kemp",
    personIds: ["roy-b-murdough-sr"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1945/page/n991/mode/1up",
    sourceIds: ["src-ny-death-index"],
    alt: "Typed index line for Murdough, Roy B., Buffalo, 65 years, 19 November, 62261.",
  }),
  record("1950_US_Census_Buffalo_ED65-35_p15_Robert_C_Murdough_household.jpg", {
    id: "snap-1950-census-buffalo-robert-murdough",
    title: "1950 census, Buffalo: Robert C. Murdough",
    caption: `Buffalo, Erie Co., ED 65-35, sheet 15, lines 3–5 (7 Apr 1950), 317 Abbott Rd., upstairs: "Murdough, Robert C", head, 39, born Pennsylvania, rate clerk at a trucking company; "Louise K.", wife, 40, born N.Y.; Charles K., son, 7, born N.Y. Image: National Archives.`,
    kind: "census",
    year: 1950,
    branch: "murdough-kemp",
    personIds: ["robert-c-murdough", "lois-m-kemp", "charles-k-murdough"],
    originalUrl:
      "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_York/43290879-New_York-117147/43290879-New_York-117147-0016.jpg",
    sourceIds: ["src-1950-census-buffalo-robert-murdough"],
    alt: "Handwritten 1950 census rows for Robert C. Murdough, his wife and son on Abbott Road, Buffalo.",
  }),
  record("1909_NYS_Birth_Index_p543_Kemp_female_Orchard_Park.jpg", {
    id: "snap-1909-birth-index-kemp-orchard-park",
    title: "1909 NY Birth Index, p. 543: a Kemp girl at Orchard Park",
    caption: `Kemp section: "f | 12 Aug | Orchard Park | 3629[1?]", an unnamed girl born at Orchard Park on 12 Aug 1909. Probably Lois: she was 40 in April 1950 and 80 in July 1990, and this is the only Kemp birth at Orchard Park in the 1909 or 1910 index. Certificate 36291 should name her parents. Image: archive.org (Reclaim the Records).`,
    kind: "birth-index",
    year: 1909,
    branch: "murdough-kemp",
    personIds: ["lois-m-kemp", "father-of-lois-kemp", "mother-of-lois-kemp"],
    originalUrl:
      "https://archive.org/details/New_York_State_Birth_Index_1909/page/n552/mode/1up",
    sourceIds: ["src-ny-birth-index-1909"],
    alt: "Typed index column of Kemp births in 1909, including an unnamed female born 12 August at Orchard Park.",
  }),
  record("1895_PA_Soldiers_Orphan_Schools_Report_p64_Murdough_children.jpg", {
    id: "snap-1895-pa-orphan-schools-murdough",
    title: "Pennsylvania Soldiers' Orphan Schools report, 1895, p. 64",
    caption: `Tioga County pupils: "Murdough, Chester P., May 21, 1883, Aug. 16, 1893, Harford, Dead, [Living]"; "Murdough, Roy B., Mar. 29, 1880, Aug. 16, 1893, Industrial"; "Murdough, Edith B., April 22, 1881, Aug. 16, 1893". On the facing page: father "Chester P. Murdough", Co. E, 35th [Pa.]; application by "Addie L. Smith, Mainesburg". Likely our Roy: born 29 Mar 1880, he fits his age at death, 65 in Nov 1945. Image: archive.org (State Library of Pennsylvania).`,
    kind: "record",
    year: 1895,
    branch: "murdough-kemp",
    personIds: ["roy-b-murdough-sr", "chester-p-murdough", "adelaide-l-holden"],
    originalUrl:
      "https://archive.org/details/annualreportofpe00penn_9/page/n417/mode/2up",
    sourceIds: ["src-pa-soldiers-orphan-schools-1895"],
    alt: "Printed table of orphan-school pupils listing Chester P., Roy B. and Edith B. Murdough with their birth dates.",
  }),
  record("1895_Scranton_Tribune_p3_Roy_Murdough_Harford_runaways.jpg", {
    id: "snap-1895-scranton-tribune-harford-runaways",
    title: 'Scranton Tribune, 26 Feb 1895, p. 3: "Left Harford School"',
    caption: `"Six Truants from the Orphan's School Are at Large. Six boys escaped from the Soldiers' Orphan school, at Harford, Susquehanna county, on Sunday night. Their names are Bert Bath, of Pittston; Arthur Gardner, Earl Keely, Claude Thompson, Roy Murdough and Joseph McCandless. As they wear the uniform of the school it is very probable that they will soon be arrested. …" Roy was fourteen. Image: Pennsylvania Newspaper Archive / Chronicling America.`,
    kind: "newspaper",
    year: 1895,
    branch: "murdough-kemp",
    personIds: ["roy-b-murdough-sr"],
    originalUrl:
      "https://panewsarchive.psu.edu/lccn/sn84026355/1895-02-26/ed-1/seq-3/",
    sourceIds: ["src-scranton-tribune-1895-roy-murdough"],
    alt: "Newspaper article headed Left Harford School, naming six boys who ran away, Roy Murdough among them.",
  }),
  record("1895_Scranton_Tribune_p5_Roy_Murdough_Blue_Beard_operetta.jpg", {
    id: "snap-1895-scranton-tribune-blue-beard",
    title: "Scranton Tribune, 25 May 1895, p. 5: Roy Murdough as Blue Beard",
    caption: `From "Day Spent at Harford", the annual examination day at the Soldiers' Orphans school, 24 May 1895. The evening programme: "OPERETTA. Fair Fatima … Fatima, Grace Thomas / Blue Beard, Roy Murdough / Annie, Kate Davies / Mustapha, Rupert Thomas / Favorite Slave, Rupert Haight / Chorus of Slaves." Image: Pennsylvania Newspaper Archive / Chronicling America.`,
    kind: "newspaper",
    year: 1895,
    branch: "murdough-kemp",
    personIds: ["roy-b-murdough-sr"],
    originalUrl:
      "https://panewsarchive.psu.edu/lccn/sn84026355/1895-05-25/ed-1/seq-5/",
    sourceIds: ["src-scranton-tribune-1895-roy-murdough"],
    alt: "Printed programme for an operetta at the Harford orphan school, listing Roy Murdough as Blue Beard.",
  }),
]

/* ------------------------------------------------------------------ */
/* Accadia, Ruvo del Monte and Buffalo, Dec 2026 deep dive            */
/* ------------------------------------------------------------------ */

const MAULUCCI_RECORDS: Array<SnapshotAsset> = [
  record("1888_Accadia_Nati_act189_Paolo_Maulucci_birth.jpg", {
    id: "snap-1888-accadia-paolo-maulucci-birth",
    title: "Accadia, 1888: birth act of Paolo Maulucci",
    caption: `Comune di Accadia, births 1888, act no. 189 ("Numero centottantanove — Paolo Maulucci"). On 25 Nov 1888 the midwife Maddalena Fratello reported that at 9:23 a.m. on the 24th, at via P[a]lazzo no. 2[7], "Maria Teresa Marinaccio di anni trenta, giornaliera, moglie di Donato Maulucci, di anni quarantatre, vaccaro, ambi domiciliati in Accadia" gave birth to a boy, "a cui dà il nome di Paolo". In English: Maria Teresa Marinaccio, 30, a day labourer, wife of Donato Maulucci, 43, a cowherd, both of Accadia, bore a son named Paolo. The midwife registered the birth because the father was away. Image: Antenati, Archivio di Stato di Foggia.`,
    kind: "record",
    year: 1888,
    branch: "maulucci-pelosi",
    personIds: [
      "paul-maulucci",
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
    ],
    originalUrl:
      "https://antenati.cultura.gov.it/ark:/12657/an_ua36024959/Lay31VA",
    sourceIds: ["src-accadia-1888-paolo-maulucci"],
    alt: "Handwritten Italian civil birth record on a printed form, with the margin heading Paolo Maulucci.",
  }),
  record("1929_Buffalo_Courier_Express_p22_Donato_Maulucci_death_notice.jpg", {
    id: "snap-1929-courier-express-donato-maulucci",
    title: "Buffalo Courier-Express, 27 Aug 1929, p. 22: Donato Maulucci",
    caption: `"MAULUCCI—In this city, Aug. 25, 1929, Donato, beloved husband of Rose (nee Zanelli), father of Michael, Paul, Pasquale, John, Joseph, Anthony, Carl, Mary, Angeline and Concetta. Funeral will be held from the family residence, 1470 East Delavan avenue, on Wednesday morning at 8 o'clock and from St. Gerard Church at 9 o'clock. Burial at Mount Calvary Cemetery. Friends are invited to attend." ${FULTON}`,
    kind: "newspaper",
    year: 1929,
    branch: "maulucci-pelosi",
    personIds: ["donato-tony-maulucci", "paul-maulucci", "rose-maulucci"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201929/Buffalo%20NY%20Courier%20Express%201929%20-%207518.pdf",
    sourceIds: ["src-buffalo-1929-donato-maulucci"],
    alt: "Death notice for Donato Maulucci, husband of Rose, listing ten children including Paul.",
  }),
  record("1929_Buffalo_Evening_News_Donato_Maulucci_will_probate.jpg", {
    id: "snap-1929-evening-news-donato-maulucci-will",
    title: "Buffalo Evening News, 23 Sep 1929: Donato Maulucci's will",
    caption: `"The will of Donato Maulucci leaves an estate of [$100?] and upwards entirely to the widow, Rosa Maulucci, 1470 East Delavan avenue, for her life use. At the death of the widow, the sons, Pa[olo] Maulucci, 221 Virginia street, and Michael Maulucci, 31[8?] Maryland street, each are to receive $1000 and the remaining estate is to be divided equally among the children, John, Donato, Concetta, Carmine and Angelina of 1470 East Delavan avenue; Pasquale Maulucci, 49 Edison street; Joseph Maulucci, Shirley avenue, and Mary Chiesi, 1470 East Delavan avenue." The badly inked print names Paul at his own house, 221 Virginia St. ${FULTON}`,
    kind: "newspaper",
    year: 1929,
    branch: "maulucci-pelosi",
    personIds: ["donato-tony-maulucci", "paul-maulucci", "rose-maulucci"],
    originalUrl:
      "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201929/Buffalo%20NY%20Evening%20News%201929%20d%20-%205291.pdf",
    sourceIds: ["src-buffalo-1929-donato-maulucci"],
    alt: "Newspaper paragraph on the probate of Donato Maulucci's will, naming his sons Paul and Michael.",
  }),
  record(
    "1945_Buffalo_Evening_News_p28_Rose_Zanelli_Maulucci_death_notice.jpg",
    {
      id: "snap-1945-evening-news-rose-maulucci",
      title:
        "Buffalo Evening News, 23 Feb 1945, p. 28: Rose (Zanelli) Maulucci",
      caption: `"MAULUCCI—Rose (nee Zanelli) Maulucci, Feb. 21, 1945, beloved wife of the late Donato; mother of Pasquale, John, Joseph, Mrs. Virginia Chiesi, Mrs. Leo Algiati, Anthony, Pvt. Carl, U.S.A., somewhere in England, and Concetta; stepmother of Michael and Paul. Funeral from the family residence, 1470 East Delavan Ave., Saturday morning at 8:15 o'clock and from St. Lawrence Church at 9 o'clock." ${FULTON}`,
      kind: "newspaper",
      year: 1945,
      branch: "maulucci-pelosi",
      personIds: ["rose-maulucci", "paul-maulucci", "donato-tony-maulucci"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201945/Buffalo%20NY%20Evening%20News%201945%20-%200509.pdf",
      sourceIds: ["src-evening-news-1945-rose-maulucci"],
      alt: "Death notice for Rose Maulucci, naming her as stepmother of Michael and Paul.",
    }
  ),
  record("1980_Buffalo_Courier_Express_Paul_Maulucci_death_notice.jpg", {
    id: "snap-1980-courier-express-paul-maulucci",
    title: "Buffalo Courier-Express, 13 Jan 1980: Paul Maulucci",
    caption: `"MAULUCCI — Paul, of Buffalo, N.Y., January 12, 1980; beloved husband of Briget Pelosi; devoted father of Daniel (Jean) Maulucci; Mrs. Clayton (Marie) Kennedy; son of the late Donato and Mari[e] Maulucci; grandfather of eight grandchildren and ten great-grandchildren.; brother of Mrs. Angeline Olgiati, Joseph Maulucci, Anthony Maulucci, Conne Maulucci, both of Florida. … A Mass of Christian Burial will be celebrated at Blessed Sacrament Chapel, Delaware Ave., at 10 a.m. … Interment Mt. Calvary Cemetery." ${FULTON}`,
    kind: "newspaper",
    year: 1980,
    branch: "maulucci-pelosi",
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "daniel-rocco-maulucci",
      "maria-teresa-marinaccio",
      "donato-tony-maulucci",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201980/Buffalo%20NY%20Courier%20Express%201980%20a%2006160_2.pdf",
    sourceIds: ["src-courier-express-1980-paul-maulucci"],
    alt: "Death notice for Paul Maulucci, husband of Briget Pelosi and son of the late Donato and Marie Maulucci.",
  }),
  record("1935_Buffalo_Courier_Express_p20_Donato_Pelosi_death_notice.jpg", {
    id: "snap-1935-courier-express-donato-pelosi",
    title: "Buffalo Courier-Express, 16 Aug 1935, p. 20: Donato Pelosi",
    caption: `"PELOSI—In Buffalo, August 13, 1935, Donato, beloved husband of Margaret Carnevale; father of Mrs. Frank Maraschiello, Mrs. Paul Maulucci, Mrs. Joseph Mambrea, Mrs. John Petock and Pasquale Pelosi. Funeral will be held from the family residence, 221 Virginia Street, on Saturday morning at 8 o'clock and from St. Anthony's Church at 9 o'clock." ${FULTON}`,
    kind: "newspaper",
    year: 1935,
    branch: "maulucci-pelosi",
    personIds: [
      "donato-daniel-pelosi",
      "margherita-carnevale",
      "bridget-pelosi",
      "paul-maulucci",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201935/Buffalo%20NY%20Courier%20Express%201935%20-%206691.pdf",
    sourceIds: ["src-courier-express-pelosi-notices"],
    alt: "Death notice for Donato Pelosi, husband of Margaret Carnevale, with the funeral from 221 Virginia Street.",
  }),
  record(
    "1948_Buffalo_Courier_Express_p22_Margaret_Carnevale_Pelosi_death_notice.jpg",
    {
      id: "snap-1948-courier-express-margaret-pelosi",
      title:
        "Buffalo Courier-Express, 20 Dec 1948, p. 22: Margaret (Carnevale) Pelosi",
      caption: `"PELOSI—Margaret Pelosi (nee Carnevale) in Buffalo, N. Y., December 19, 1948, wife of the late Donato Pelosi; mother of Mrs. Frank Maraschiello, Mrs. Paul Maulucci, Mrs. John Petock, Pasquale and Mrs. Joseph Mombrea. Funeral will take place at the Joseph Rubino & Sons Funeral Home, 202 Niagara St., where funeral will take place Wednesday morning at 9 and at St. Anthony's Church at 10." ${FULTON}`,
      kind: "newspaper",
      year: 1948,
      branch: "maulucci-pelosi",
      personIds: [
        "margherita-carnevale",
        "donato-daniel-pelosi",
        "bridget-pelosi",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201948/Buffalo%20NY%20Courier%20Express%201948%20a%20-%200824.pdf",
      sourceIds: ["src-courier-express-pelosi-notices"],
      alt: "Death notice for Margaret Pelosi, nee Carnevale.",
    }
  ),
  record(
    "1939_Buffalo_Courier_Express_p7_Paul_Maulucci_caretaker_burglary.jpg",
    {
      id: "snap-1939-courier-express-paul-caretaker",
      title:
        "Buffalo Courier-Express, 19 Aug 1939, p. 7: Paul Maulucci, caretaker",
      caption: `"Burglars Loot Two Homes in North Buffalo. … The Notingham Terrace burglary was reported by Paul Maulucci, 242 Virginia Street, caretaker for Clinton R. Wyckoff. Entrance had been gained by cutting a side door screen and breaking glass in the door." Likely Paul, the landscape gardener of the 1934 directory. ${FULTON}`,
      kind: "newspaper",
      year: 1939,
      branch: "maulucci-pelosi",
      personIds: ["paul-maulucci"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201939/Buffalo%20NY%20Courier%20Express%201939%20-%204189.pdf",
      sourceIds: ["src-courier-express-1939-paul-caretaker"],
      alt: "Newspaper article about two North Buffalo burglaries, one reported by Paul Maulucci, caretaker.",
    }
  ),
  record(
    "1943_Buffalo_Courier_Express_pD1_Daniel_Maulucci_NLRB_complaint.jpg",
    {
      id: "snap-1943-courier-express-dnx-complaint",
      title:
        'Buffalo Courier-Express, 28 Nov 1943, p. D-1: "Hearing Scheduled On CIO Complaint"',
      caption: `"A complaint against the D-N-X Engine Corp., 901 Fuhrmann Blvd., and a notice of hearing December 13th in City Court, were issued yesterday by the regional NLRB … Based on charges filed by the CIO United Auto Workers, the complaint alleges the company discharged Albert Nappo, Daniel Maulucci and Leonard Cislo because of union membership and their activity …" Likely Daniel, named beside his brother-in-law Leonard Cislo. ${FULTON}`,
      kind: "newspaper",
      year: 1943,
      branch: "maulucci-pelosi",
      personIds: ["daniel-rocco-maulucci"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201943/Buffalo%20NY%20Courier%20Express%201943%20-%208533.pdf",
      sourceIds: ["src-buffalo-daniel-maulucci-business"],
      alt: "Newspaper article about an NLRB complaint naming Daniel Maulucci and Leonard Cislo as workers discharged for union activity.",
    }
  ),
  record("1950_Buffalo_Evening_News_p90_Seneca_Plating_business_name.jpg", {
    id: "snap-1950-evening-news-seneca-plating",
    title: "Buffalo Evening News, 11 Oct 1950, p. 90: Seneca Plating Co.",
    caption: `Vital Statistics, Business Names: "Seneca Plating Co., 1121 Seneca—Daniel Maul[u]cci." The filing dates the founding of Daniel's business to 1950. ${FULTON}`,
    kind: "newspaper",
    year: 1950,
    branch: "maulucci-pelosi",
    personIds: ["daniel-rocco-maulucci"],
    originalUrl:
      "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201950/Buffalo%20NY%20Evening%20News%201950%20c%20-%205516.pdf",
    sourceIds: ["src-buffalo-daniel-maulucci-business"],
    alt: "Business-names listing: Seneca Plating Co., 1121 Seneca, Daniel Maulucci.",
  }),
  record("1975_Buffalo_Courier_Express_p11_Seneca_Plating_arson_fire.jpg", {
    id: "snap-1975-courier-express-seneca-plating-fire",
    title:
      "Buffalo Courier-Express, 20 Jan 1975, p. 11: fire at Seneca Plating",
    caption: `"Fire Believed Preceded By Burglary. Burglars may have been responsible for a two-alarm fire early Sunday which caused $25,000 damage at the Seneca Plating Co., 1121 Seneca St., and injured two fire fighters. … damage amounted to $15,000 to the 2½-story wooden structure and $10,000 to contents including machinery and a quantity of seat belt buckles which the firm was chrome-plating." ${FULTON}`,
    kind: "newspaper",
    year: 1975,
    branch: "maulucci-pelosi",
    personIds: ["daniel-rocco-maulucci"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201975/Buffalo%20NY%20Courier%20Express%201975%2000242.pdf",
    sourceIds: ["src-buffalo-daniel-maulucci-business"],
    alt: "Newspaper article headed Fire Believed Preceded By Burglary, about a fire at Seneca Plating Co.",
  }),
  record("1991_Front_Page_p18_Daniel_R_Maulucci_obituary.jpg", {
    id: "snap-1991-front-page-daniel-maulucci",
    title: "The Front Page, 13 Feb 1991, p. 18: Daniel R. Maulucci",
    caption: `"Daniel R. Maulucci, Retired Businessman. Funeral services were held Saturday, February 9 for Daniel R. Maulucci, retired founder and president of Seneca Plating Company in Buffalo. Maulucci, 76, of Lackawanna, died Wednesday, February 6, 1991 in Millard Fillmore Hospital after a long illness. Born in Buffalo, Maulucci was a graduate of the former Hutchinson Central High School. An accomplished drummer, he played in several area dance bands during the 1920s and '30s. He was particularly proud of his Italian heritage and enjoyed expressing that pride through cooking favorite Italian foods and in his activities as a member of the Lake Erie Italian Club in Lackawanna. Maulucci founded Seneca Plating, a metal-polishing business, in the early 1950s. He retired in 1982. Survivors include his wife, Jean Cislo Maulucci; three daughters, Beatrice J. Quinn of Orchard Park, Barbara A. Murdough of West Seneca and Diane M. Gabioud; and a son, the Rev. David D. Maulucci of Syracuse; his mother, Bridget Pelosi Maulucci; a sister, Marie Kennedy of Wheatfield; 14 grandchildren and four great-grandchildren." ${FULTON}`,
    kind: "newspaper",
    year: 1991,
    branch: "maulucci-pelosi",
    personIds: [
      "daniel-rocco-maulucci",
      "jean-cislo",
      "bridget-pelosi",
      "barbara-ann-maulucci",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Blasdall%20NY%20Front%20Page/Blasdall%20NY%20Front%20Page%201991/Blasdall%20NY%20Front%20Page%201991%2000064_1.pdf",
    sourceIds: ["src-front-page-1991-daniel-maulucci"],
    alt: "Newspaper obituary headed Daniel R. Maulucci, Retired Businessman.",
  }),
  record(
    "1950_Buffalo_Courier_Express_p17D_Marie_Maulucci_Kennedy_luncheon.jpg",
    {
      id: "snap-1950-courier-express-marie-maulucci",
      title: 'Buffalo Courier-Express, 8 Jan 1950, p. 17-D: "Will Entertain"',
      caption: `"Miss Henrietta Petock will entertain 20 guests at a luncheon today at Castle Inn Restaurant in Delaware Ave. to compliment Miss Marie M. Maulucci of Elmwood Ave., who will be married on January 21st to Clayton W. Kennedy, Jr., of Boston, Mass." ${FULTON}`,
      kind: "newspaper",
      year: 1950,
      branch: "maulucci-pelosi",
      personIds: ["marie-maulucci-kennedy", "clayton-w-kennedy-jr"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201950/Buffalo%20NY%20Courier%20Express%201950%20-%200324.pdf",
      sourceIds: ["src-courier-express-1950-marie-maulucci"],
      alt: "Society item: a luncheon for Miss Marie M. Maulucci before her marriage to Clayton W. Kennedy Jr.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* The Cislos and Zacharyaszes, Dec 2026 deep dive                    */
/* ------------------------------------------------------------------ */

const CISLO_RECORDS: Array<SnapshotAsset> = [
  record("1951_Buffalo_Evening_News_p52_John_Cislo_death_notice.jpg", {
    id: "snap-1951-evening-news-john-cislo",
    title: "Buffalo Evening News, 15 Nov 1951, p. 52: John Cislo",
    caption: `"CISLO—John, Nov. 13, 1951, beloved husband of Stella (nee Zacharyasz); father of Walter, Leonard, Mrs. Bertha Dobala, Mrs. Jean Maulucci, Mrs. Viola Pokorski, Edward, Mrs. Mary LaPenna, Bernard, Mrs Florence Radominski, Mrs. Dorothy Cochrane, Mrs. Cecelia Polchlopek and John Jr.; brother of Mrs. Henrietta Stec and Mrs. Tekla Augustyn. Funeral from his late residence, 1261 Seneca, Saturday morning at 8:30 and from Corpus Christi Church at 9. Burial in St. Stanislaus Cemetery. Friends are invited." ${FULTON}`,
    kind: "newspaper",
    year: 1951,
    branch: "cislo",
    personIds: [
      "john-cislo",
      "stella-zacharyasz",
      "jean-cislo",
      "florence-radominski",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201950/Buffalo%20NY%20Evening%20News%201951%20a%20-%201775.pdf",
    sourceIds: ["src-evening-news-1951-john-cislo"],
    alt: "Death notice for John Cislo, husband of Stella nee Zacharyasz, listing twelve children including Mrs. Jean Maulucci.",
  }),
  record("1970_Buffalo_Courier_Express_p32_Stella_Cislo_obituary.jpg", {
    id: "snap-1970-courier-express-stella-cislo",
    title: "Buffalo Courier-Express, 27 Sep 1970, p. 32: Stella Cislo",
    caption: `"CISLO—Stella (nee Zacharyasz), of Seneca St., Sept. 24, 1970, wife of the late John; dear mother of Walter (Lillian), Bernice Dobala, Mrs. Daniel (Jean) Maulucci, Mrs. John (Viola) Pokorski, Edward (Emilie), Mrs. Rocco (Mary) Lapenna, Bernard (Jean), Mrs. Myron (Florence) Radominski, Mrs. Paul (Dorothy) Cochran, Mrs. William (Cecelia) Polchlopek, John (Joan), and the late Leonard (Mary) Cislo; grandmother of 32 grandchildren and 28 great-grandchildren; sister of Stanley and Frances Burkowski, Victoria Musialowski, Walter (Mary) Zacharyasz. Funeral from the Pacer Funeral Home … Monday at 9 a.m. and at St. Monica's Church at 9:30." ${FULTON}`,
    kind: "newspaper",
    year: 1970,
    branch: "cislo",
    personIds: [
      "stella-zacharyasz",
      "john-cislo",
      "jean-cislo",
      "florence-radominski",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201970/Buffalo%20NY%20Courier%20Express%201970%20c%20-%206925.pdf",
    sourceIds: ["src-courier-express-1970-stella-cislo"],
    alt: "Death notice for Stella Cislo, nee Zacharyasz, listing her twelve children and her Zacharyasz brothers and sisters.",
  }),
  record(
    "1933_Buffalo_Evening_News_p13_Michael_Zacharyasz_estate_children.jpg",
    {
      id: "snap-1933-evening-news-zacharyasz-estate",
      title:
        'Buffalo Evening News, 9 Feb 1933, p. 13: "Children to Share Zacharyasz Estate"',
      caption: `"Five to Divide $9000, Will Filed in Surrogate's Court Reveals. Children of Michael Zacharyasz share his $9000 estate, his will filed Thursday for probate with Surrogate Louis B. Hart, stipulates. Mr. Zacharyasz died Jan. 28. Franciszka Burkowska, daughter, Lockport, receives $2500. Stanislawa Cislo, daughter, 191 Fillmore avenue, receives $500. Stanislaus Zacharyasz, 152 Miller avenue, Wladyslaw Zacharyasz, 105 Miller avenue, sons, and Wiktorya Musialowski, 1275 Walden avenue, daughter, receive $2000 each." Stanisława is Stella. ${FULTON}`,
      kind: "newspaper",
      year: 1933,
      branch: "cislo",
      personIds: ["michael-zacharyasz", "stella-zacharyasz"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201933/Buffalo%20NY%20Evening%20News%201933%20c%20-%200995.pdf",
      sourceIds: ["src-evening-news-1933-zacharyasz-estate"],
      alt: "Newspaper item headed Children to Share Zacharyasz Estate, naming Stanislawa Cislo as Michael Zacharyasz's daughter.",
    }
  ),
  record(
    "1926_Buffalo_Evening_News_John_Cislo_mortgage_to_Michael_Zacharyasz_discharged.jpg",
    {
      id: "snap-1926-evening-news-cislo-mortgage",
      title:
        'Buffalo Evening News, 23 Jun 1926: "John Cislo to Michael Zacharyasz"',
      caption: `Legal Records, Discharge of Mortgages: "John Cislo to Michael Zacharyasz, June 1, 1920." Likely John borrowing from his father-in-law in 1920, paid off by 1926. ${FULTON}`,
      kind: "newspaper",
      year: 1926,
      branch: "cislo",
      personIds: ["john-cislo", "michael-zacharyasz"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201926/Buffalo%20NY%20Evening%20News%201926%20b%20np%20-%204015.pdf",
      sourceIds: ["src-buffalo-zacharyasz-records"],
      alt: "Column of discharged mortgages including John Cislo to Michael Zacharyasz, June 1, 1920.",
    }
  ),
  record("1902-1906_Buffalo_City_Directory_Michael_Zachariasz_entries.jpg", {
    id: "snap-1902-buffalo-directory-michael-zachariasz",
    title: "Buffalo city directories, 1902–06: Michael Zachariasz",
    caption: `Three directory lines: "Zachariasz Michael lab. r. 27 Concord" (1902), "Zachariasz Michael, lab. r. 45 Newton" (1903) and "Zacharyacz Michael lab r 485 Lovejoy" (1906). A laborer on the Polish East Side; likely Stella's father. Image: archive.org.`,
    kind: "directory",
    year: 1902,
    branch: "cislo",
    personIds: ["michael-zacharyasz"],
    originalUrl:
      "https://archive.org/details/1902-buffalo-ny-directory/page/n1259/mode/1up",
    sourceIds: ["src-buffalo-zacharyasz-records"],
    alt: "Three Buffalo city directory entries for Michael Zachariasz, laborer.",
  }),
  record("1958_Buffalo_Evening_News_p46_Leonard_Cislo_death_notice.jpg", {
    id: "snap-1958-evening-news-leonard-cislo",
    title: "Buffalo Evening News, 22 Oct 1958, p. 46: Leonard Cislo",
    caption: `"CISLO—Leonard, of 117 E. Center Rd., Ebenezer, N. Y., Oct. 19, 1958, beloved husband of Maryann (nee Kornowicz); … son of Stella (nee Zacharyasz) and the late John Cislo; brother of Walter, Mrs. Bernice Dobala, Mrs. Jane Maulucci, Mrs. Viola Pokorski, Edward, Mrs. Mary LaPenna, Bernard, Mrs. Florence Radominski, Mrs. Dorothy Cochrane, Mrs. June Polchlopek and John. … Mr. Cislo was a life member of East Seneca Volunteer Fire Company." Jean's brother. ${FULTON}`,
    kind: "newspaper",
    year: 1958,
    branch: "cislo",
    personIds: ["jean-cislo", "stella-zacharyasz", "john-cislo"],
    originalUrl:
      "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201958/Buffalo%20NY%20Evening%20News%201958%20a%20-%202591.pdf",
    sourceIds: ["src-buffalo-cislo-family-notices"],
    alt: "Death notice for Leonard Cislo, son of Stella nee Zacharyasz and the late John Cislo.",
  }),
  record(
    "1962_Buffalo_Courier_Express_p10C_Tekla_Augustyn_nee_Cislo_death_notice.jpg",
    {
      id: "snap-1962-courier-express-tekla-augustyn",
      title:
        "Buffalo Courier-Express, 12 Aug 1962, p. 10-C: Tekla (Cislo) Augustyn",
      caption: `"AUGUSTYN—Tekla (nee Cislo), Aug. 9, 1962, of 241 Peckham St., dearest wife of John; … sister of Mrs. Henrietta Stec and the late John Cislo. Funeral services … in Corpus Christi Church at 10 a.m. Burial in St. Stanislaus Cemetery." John Cislo's sister. ${FULTON}`,
      kind: "newspaper",
      year: 1962,
      branch: "cislo",
      personIds: ["john-cislo"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201962/Buffalo%20NY%20Courier%20Express%201962%20-%207019.pdf",
      sourceIds: ["src-evening-news-1951-john-cislo"],
      alt: "Death notice for Tekla Augustyn, nee Cislo, sister of the late John Cislo.",
    }
  ),
  record(
    "1981_Buffalo_Courier_Express_pB9_Frances_Burkowski_nee_Zacharyasz_death_notice.jpg",
    {
      id: "snap-1981-courier-express-frances-burkowski",
      title:
        "Buffalo Courier-Express, 5 Dec 1981, p. B-9: Frances (Zacharyasz) Burkowski",
      caption: `"BURKOWSKI — Frances (nee Zacharyasz), December 3, 1981; beloved wife of the late John Burkowski; … sister of Victoria Zachary and the late Stella (late John) Cislo, Stanley and Walter (late Mary) Zacharyasz … St. John Kanty Church … Interment in St. Stanislaus Cemetery. Mrs. Burkowski was a 50 year member of the parish Mothers Club." Stella's sister. ${FULTON}`,
      kind: "newspaper",
      year: 1981,
      branch: "cislo",
      personIds: ["stella-zacharyasz", "michael-zacharyasz"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201981/Buffalo%20NY%20Courier%20Express%201981%2011648_1.pdf",
      sourceIds: ["src-buffalo-cislo-family-notices"],
      alt: "Death notice for Frances Burkowski, nee Zacharyasz, sister of the late Stella Cislo.",
    }
  ),
  record(
    "1937_Buffalo_Evening_News_p32_Viola_Cislo_John_Pokorski_marriage_license.jpg",
    {
      id: "snap-1937-evening-news-pokorski-cislo-license",
      title:
        "Buffalo Evening News, 14 Sep 1937, p. 32: Viola Cislo's marriage licence",
      caption: `Marriage Licenses: "John Pokorski, 100 Fillmore ave.—Viola Cislo, 100 Fillmore ave." Jean's sister; the Cislos were still at 100 Fillmore Ave. in September 1937. ${FULTON}`,
      kind: "newspaper",
      year: 1937,
      branch: "cislo",
      personIds: ["john-cislo"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201937/Buffalo%20NY%20Evening%20News%201937%20a%20-%202193.pdf",
      sourceIds: ["src-buffalo-cislo-family-notices"],
      alt: "Marriage licence listing for John Pokorski and Viola Cislo, both of 100 Fillmore Avenue.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Andover round two: Patrick's brother and the 1870 census           */
/* ------------------------------------------------------------------ */

const ANDOVER_RECORDS_2: Array<SnapshotAsset> = [
  record("1901_Andover_News_p1_Anthony_P_Dean_obituary_brother_Patrick.jpg", {
    id: "snap-1901-andover-news-anthony-dean",
    title: 'Andover News, 6 Feb 1901, p. 1: "Anthony Dean"',
    caption: `"After a short illness, Anthony Dean died Jan. 29, 1901, at the home of his daughter, Mrs. J. A. O'Leary. He was born in Ballana, County Mayo, Ireland, in 1822, and came to America, accompanied by his wife, about 55 years ago, landing in Quebec, Canada, whence he shortly removed to the vicinity of Binghamton, where he worked for a few years on the Erie railroad then in course of construction. Mr. Dean was one of the pioneer settlers of this town, coming here in 1850 or '51, to the home of his brother Patrick, now deceased, who had settled on what is now the old Dyer estate. Buying land near by, in the then forest, his first work was the clearing of the plot of ground on which to erect a dwelling, the first road to which was made by marking the trees with an ax. … ‘Uncle Anthony’ was a man of sterling worth and integrity, honored and respected by all. He is survived by one brother residing in Wisconsin, an invalid wife and seven children … Interment in St. John's Cemetery." Anthony was Patrick Dean's brother, and the obituary gives their home county: Mayo. ${FULTON}`,
    kind: "newspaper",
    year: 1901,
    branch: "dean",
    personIds: ["patrick-dean", "michael-dean"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201901/Andover%20NY%20News%201901%204774.pdf",
    sourceIds: ["src-andover-news-1901-anthony-dean-obituary"],
    alt: "Newspaper obituary headed Anthony Dean, saying he was born in Ballana, County Mayo, and came to Andover to the home of his brother Patrick.",
  }),
  record("1870_US_Census_Andover_p26_Patrick_Deane_household.jpg", {
    id: "snap-1870-census-patrick-deane",
    title: '1870 census, Andover, p. 26: Patrick "Deane"',
    caption: `Andover, Allegany Co., post office Whitesville, 18 Jul 1870, dwelling 206: "Deane, Patrick", 60, farmer, real estate $2,500, personal estate $600, born Ireland, cannot read or write; Bridget, 53, keeping house, born Ireland; Anthony, 23, farm laborer; Helen [Ellen], 16; Bartley, 13, at school; Mary, 24, domestic servant. Henry Horan, who married Ellen, is four dwellings up. Image: archive.org.`,
    kind: "census",
    year: 1870,
    branch: "dean",
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "anthony-c-dean",
      "ellen-dean",
      "bartley-dean",
      "mary-dean",
    ],
    originalUrl:
      "https://archive.org/details/populationschedu0904unit/page/n207/mode/1up",
    sourceIds: ["src-1870-census-andover"],
    alt: "Handwritten 1870 census rows for Patrick Deane, 60, born Ireland, with Bridget and their children.",
  }),
  record("1870_US_Census_Andover_p15_Michael_Deane_household.jpg", {
    id: "snap-1870-census-michael-deane",
    title: '1870 census, Andover, p. 15: Michael "Deane"',
    caption: `13 Jul 1870, dwelling 128: "Deane, Michael", 27, farmer, real estate $2,000, born New York of foreign-born parents; "Terressa", 24, keeping house; Mary E., 4/12, born in January 1870, the future Mrs. Mary Gallagher. Image: archive.org.`,
    kind: "census",
    year: 1870,
    branch: "dean",
    personIds: ["michael-dean", "teresa-m-mccormick", "mary-e-dean"],
    originalUrl:
      "https://archive.org/details/populationschedu0904unit/page/n196/mode/1up",
    sourceIds: ["src-1870-census-andover"],
    alt: "Handwritten 1870 census rows for Michael Deane, 27, with Terressa and the baby Mary E.",
  }),
  record("1869_Beers_Atlas_Allegany_p25_Andover_Dean_lots_52_68_78.jpg", {
    id: "snap-1869-beers-atlas-andover-deans",
    title: "1869 Beers atlas, Andover: the Dean lots",
    caption: `Detail of the Andover map, south half (Beers atlas of Allegany County, 1869, p. 25), enlarged: "P. Dean" on lot 52, "A. Dean" on lot 68 and "M. Dean" on lot 78. Likely Patrick, his brother Anthony and Michael: the map gives initials only, but P. Dean's and A. Dean's neighbours match their 1870 census neighbours. Image: Allegany County Historical Society gallery.`,
    kind: "directory",
    year: 1869,
    branch: "dean",
    personIds: ["patrick-dean", "michael-dean"],
    originalUrl:
      "https://gallery2.alleganyhistory.org/gallery/Maps/1869%20Allegany%20County%20Atlas/Andover/AndoverTown-South.jpg",
    sourceIds: ["src-beers-atlas-1869-andover"],
    alt: "Enlarged detail of an 1869 township map showing the lots of P. Dean, A. Dean and M. Dean in southern Andover.",
  }),
  record(
    "1907_NYS_Marriage_Index_p265_p966_Frank_B_Dean_Margaret_G_Shine.jpg",
    {
      id: "snap-1907-marriage-index-dean-shine",
      title: "1907 NY Marriage Index: Frank B. Dean and Margaret G. Shine",
      caption: `Groom, p. 265: "Dean | Frank B. | 26 Nov | Wellsville | 28358". Bride, p. 966: "Shine | Margaret G. | 26 Nov | Wellsville | 28358". The shared certificate number fixes the wedding to Tuesday 26 Nov 1907. Image: archive.org (Reclaim the Records).`,
      kind: "marriage-index",
      year: 1907,
      branch: "dean",
      personIds: ["frank-b-dean", "margaret-shine"],
      originalUrl:
        "https://archive.org/details/New_York_State_Marriage_Index_1907/page/n269/mode/1up",
      sourceIds: ["src-ny-marriage-index-1907"],
      alt: "Two typed marriage-index lines for Frank B. Dean and Margaret G. Shine, both 26 November, Wellsville, certificate 28358.",
    }
  ),
  record("1909_Andover_News_Horan_family_reunion_and_Ed_Dean_visit.jpg", {
    id: "snap-1909-andover-news-dean-reunion",
    title: "Andover News, November 1909: a Dean family reunion",
    caption: `"A family reunion was enjoyed at the home of Henry Horan, Sunday. Mrs. Horan's brothers Michael and Edward Dean and sisters Mesdame Sheilds and Rourke taking dinner with her. A niece, Mrs. Margaret Marcy was also one of the party." Higher in the same column: "Ed. Dean, of Scranton was the guest of his sister, Mrs. M. Shields and other relatives the first of the week." ${FULTON}`,
    kind: "newspaper",
    year: 1909,
    branch: "dean",
    personIds: [
      "michael-dean",
      "ellen-dean",
      "edward-dean",
      "mary-dean",
      "bridget-dean",
    ],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201909/Andover%20NY%20News%201909%206717.pdf",
    sourceIds: ["src-andover-news-1909-dean-reunion"],
    alt: "Two personals items: a Dean family reunion at Henry Horan's, and Ed. Dean of Scranton visiting his sister Mrs. M. Shields.",
  }),
  record("1897_Andover_News_Bridget_Dean_aged_87_recent_deaths.jpg", {
    id: "snap-1897-andover-news-bridget-aged-87",
    title: "Andover News, 15 Sep 1897: recent deaths of old people",
    caption: `"Among recent deaths of old people in Allegany county are those of George Andrews of West Almond, aged 89 years; Mrs. Bridget Dean of Andover, aged 87 years; Samuel Karr of Almond, aged 80 years; Mrs. Ora Rew of Friendship, aged 78 years; and F. M. Janson of Wellsville, aged 74 years." ${FULTON}`,
    kind: "newspaper",
    year: 1897,
    branch: "dean",
    personIds: ["bridget-omalley"],
    originalUrl:
      "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201897/Andover%20NY%20News%201897%203963.pdf",
    sourceIds: ["src-andover-news-1897-bridget-dean-aged-87"],
    alt: "Short newspaper item listing recent deaths of old people, including Mrs. Bridget Dean of Andover, aged 87.",
  }),
]

/* ------------------------------------------------------------------ */
/* The Davises of Stephens Mills, round two                           */
/* ------------------------------------------------------------------ */

const DAVIS_RECORDS_2: Array<SnapshotAsset> = [
  record(
    "1922_Canisteo_Times_p1_Kathryn_Davis_suing_Harry_Davis_for_separation.jpg",
    {
      id: "snap-1922-canisteo-times-davis-separation",
      title:
        'Canisteo Times, 25 Oct 1922, p. 1: "Kathryn Davis is suing Harry Davis"',
      caption: `"SIXTY-ONE CASES IN SUPREME COURT. Supreme court conevened at Corning on Monday. Among the cases on the calendar are: … Kathryn Davis is suing Harry Davis for a separation." Likely Irene's parents: no residence or children are given. ${FULTON}`,
      kind: "newspaper",
      year: 1922,
      branch: "dean",
      personIds: ["kathryn-davis", "father-of-irene-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201922-1923/Canisteo%20NY%20Times%201922-1923%20-%200393.pdf",
      sourceIds: ["src-davis-separation-1922"],
      alt: "Newspaper list of supreme court cases ending with Kathryn Davis suing Harry Davis for a separation.",
    }
  ),
  record(
    "1922_Corning_Evening_Leader_Equity_Court_Kathryn_Davis_vs_Harry_Davis.jpg",
    {
      id: "snap-1922-corning-leader-davis-separation",
      title:
        'Corning Evening Leader, 20 Oct 1922: "Kathryn Davis vs. Harry Davis"',
      caption: `"EQUITY COURT OPENS MONDAY. Sixty Two Cases Listed for Trial … A special equity term of supreme court with Justice Cunningham presiding, will open here Monday … 51—Kathryn Davis vs. Harry Davis. Separation." A composite: the headline from one column above the entries from the next. ${FULTON}`,
      kind: "newspaper",
      year: 1922,
      branch: "dean",
      personIds: ["kathryn-davis", "father-of-irene-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2011/Corning%20NY%20Evening%20%20Leader/Corning%20NY%20Evening%20%20Leader%201922%20Oct-Feb/Corning%20NY%20Evening%20%20Leader%201922%20Oct-Feb%201923%20a%20%20Grayscale%20-%200087.pdf",
      sourceIds: ["src-davis-separation-1922"],
      alt: "Newspaper trial list with entry 51: Kathryn Davis versus Harry Davis, separation.",
    }
  ),
  record(
    "1922_Cohocton_Valley_Times_Index_Moses_A_Davis_obituary_sons_Ira_and_Harry.jpg",
    {
      id: "snap-1922-cohocton-moses-davis",
      title: 'Cohocton Valley Times-Index, 22 Mar 1922: "Moses A. Davis"',
      caption: `"After a long illness, Moses A. Davis died at the home of his son, Ira Davis, about one and one-half miles west of this village, March 17, 1922. Mr. Davis was born January 15, 1849, being 73 years of age at the time of his death. In the year 1871, he was united in marriage to Miss Viola Peterson by Elisha G. Stephens at Stephens Mills. To them were born two children, Ira and Harry Davis. … Beside his wife he is survived by two sons Harry of Hornell and Ira of this place; six grandchildren and one great grandchild." ${FULTON}`,
      kind: "newspaper",
      year: 1922,
      branch: "dean",
      personIds: ["moses-a-davis", "viola-peterson", "father-of-irene-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Cohocton%20NY%20Times%20Index/Cohocton%20NY%20Times%20Index%201920-1922/Cohocton%20NY%20Times%20Index%201920-1922%20-%200787.pdf",
      sourceIds: ["src-moses-a-davis-obituary-1922"],
      alt: "Newspaper obituary headed Moses A. Davis, naming his wife Viola Peterson and sons Ira and Harry.",
    }
  ),
  record(
    "1918_Evening_Tribune_Times_Merlin_Leo_and_Irene_Davis_of_Hornell_visit_grandparents_Moses_Davis.jpg",
    {
      id: "snap-1918-hornell-tribune-davis-grandparents",
      title: 'Evening Tribune-Times, 5 Jul 1918: "Merlin, Leo and Irene Davis"',
      caption: `Stephens Mills column: "Merlin, Leo and Irene Davis of Hornell are visiting their grandparents, Mr. and Mrs. Moses Davis." Irene was seven. A composite: the column head from one column above the continuation in the next. ${FULTON}`,
      kind: "newspaper",
      year: 1918,
      branch: "dean",
      personIds: [
        "kathryn-irene-davis",
        "leo-a-davis",
        "merlin-j-davis",
        "moses-a-davis",
        "viola-peterson",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201918/Hornell%20NY%20Evening%20Tribune%20Times%201918%2000676_1.pdf",
      sourceIds: ["src-hornell-tribune-davis-grandparents"],
      alt: "Country-column item: Merlin, Leo and Irene Davis of Hornell visiting their grandparents, Mr. and Mrs. Moses Davis.",
    }
  ),
  record(
    "1916_Evening_Tribune_Times_p5_Mrs_Moses_Davis_visits_son_Harry_Davis_of_North_Hornell.jpg",
    {
      id: "snap-1916-hornell-tribune-harry-davis",
      title:
        'Evening Tribune-Times, 9 Nov 1916, p. 5: "her son Harry Davis of North Hornell"',
      caption: `Stephens Mills column: "Mrs. Moses Davis. spent the week end at the home of her son Harry Davis of North Hornell." Leo and Merlin were "of North Hornell" in 1917. ${FULTON}`,
      kind: "newspaper",
      year: 1916,
      branch: "dean",
      personIds: ["viola-peterson", "father-of-irene-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201916/Hornell%20NY%20Evening%20Tribune%20Times%201916%2001255_2.pdf",
      sourceIds: ["src-hornell-tribune-davis-grandparents"],
      alt: "Country-column item: Mrs. Moses Davis visits her son Harry Davis of North Hornell.",
    }
  ),
  record(
    "1917_Evening_Tribune_Times_p10_Leo_and_Merlin_Davis_of_North_Hornell_visit_grandparents_Moses_Davis.jpg",
    {
      id: "snap-1917-hornell-tribune-leo-merlin",
      title:
        "Evening Tribune-Times, 20 Apr 1917, p. 10: Leo and Merlin of North Hornell",
      caption: `Stephens Mills column: "Moses Davis and John Wagoner have had a very successful season of sugar making. … Leo and Merlin Davis of North Hornell spent the week end with their grand parents, Moses Davis and also at Edwin Davis's of Maple Hill." ${FULTON}`,
      kind: "newspaper",
      year: 1917,
      branch: "dean",
      personIds: ["leo-a-davis", "merlin-j-davis", "moses-a-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201917/Hornell%20NY%20Evening%20Tribune%20Times%201917%2000425_1.pdf",
      sourceIds: ["src-hornell-tribune-davis-grandparents"],
      alt: "Country-column items about Moses Davis's maple sugaring and his grandsons Leo and Merlin of North Hornell visiting.",
    }
  ),
  record(
    "1919_Evening_Tribune_Times_p9_Leo_and_Merlin_Davis_visit_grandparents_Mose_Davis.jpg",
    {
      id: "snap-1919-hornell-tribune-leo-merlin",
      title:
        "Evening Tribune-Times, 10 Jun 1919, p. 9: Leo and Merlin at Stephens Mills",
      caption: `Stephens Mills column: "Leo and Merlin Davis spent Sunday with their grandparents, Mr. and Mrs. Mose Davis." ${FULTON}`,
      kind: "newspaper",
      year: 1919,
      branch: "dean",
      personIds: [
        "leo-a-davis",
        "merlin-j-davis",
        "moses-a-davis",
        "viola-peterson",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201919/Hornell%20NY%20Evening%20Tribune%20Times%201919%2000613_2.pdf",
      sourceIds: ["src-hornell-tribune-davis-grandparents"],
      alt: "Country-column item: Leo and Merlin Davis spend Sunday with their grandparents, Mr. and Mrs. Mose Davis.",
    }
  ),
  record(
    "1931_Steuben_Farmers_Advocate_p3_funeral_of_Mrs_Moses_Davis_at_Fremont.jpg",
    {
      id: "snap-1931-advocate-mrs-moses-davis-funeral",
      title:
        "Steuben Farmers' Advocate, 7 Oct 1931, p. 3: Mrs. Moses Davis's funeral",
      caption: `Jones District column: "Several from this place attended the funeral of Mrs. Moses Davis at Fremont Tues. afternoon. … Mr. and Mrs. Homer Jones and family called on Mr. and Mrs. Ira Davis at Fremont, Monday evening." ${FULTON}`,
      kind: "newspaper",
      year: 1931,
      branch: "dean",
      personIds: ["viola-peterson"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Bath%20NY%20Stuben%20Advocate/Bath%20NY%20Farmers%20Advocate%201931-1932%20a/Bath%20NY%20Farmers%20Advocate%201931-1932%20-%200392.pdf",
      sourceIds: ["src-hornell-tribune-davis-grandparents"],
      alt: "Country-column item about the funeral of Mrs. Moses Davis at Fremont.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round two: Accadia death and marriage acts (Dec 2026)              */
/* ------------------------------------------------------------------ */

const MAULUCCI_RECORDS_2: Array<SnapshotAsset> = [
  record("1893_Accadia_Morti_act90_Maria_Teresa_Marinaccio_death.jpg", {
    id: "snap-1893-accadia-maria-teresa-marinaccio-death",
    title: "Accadia, 1893: death act of Maria Teresa Marinaccio",
    caption: `Comune di Accadia, deaths 1893, act no. 90 ("Numero novanta — Marinaccio Maria Teresa"). On 25 Aug 1893 two neighbours reported that at 3:20 p.m. the day before, in the house at Via Palazzo no. 51, "è morta Maria Teresa Marinaccio, di anni trentotto, agricola … nata in Accadia dal fu Giuseppe, agricoltore … e dalla fu Concetta Paoletta … moglie di Donato Maulucci". In English: Maria Teresa Marinaccio, 38, farm worker, born at Accadia to the late Giuseppe, a farmer, and the late Concetta Paoletta, wife of Donato Maulucci, died. Paul was four. Image: Antenati, Archivio di Stato di Foggia.`,
    kind: "record",
    year: 1893,
    branch: "maulucci-pelosi",
    personIds: [
      "maria-teresa-marinaccio",
      "donato-tony-maulucci",
      "giuseppe-marinaccio",
      "concetta-paoletta",
    ],
    originalUrl:
      "https://antenati.cultura.gov.it/ark:/12657/an_ua36025060/5Y6zzYm",
    sourceIds: ["src-accadia-1893-maria-teresa-marinaccio"],
    alt: "Handwritten Italian civil death record on a printed form, with the margin heading Marinaccio Maria Teresa.",
  }),
  record(
    "1896_Accadia_Matrimoni_act1_Donato_Maulucci_Rosa_Zannella_marriage.jpg",
    {
      id: "snap-1896-accadia-donato-rosa-marriage",
      title: "Accadia, 1896: marriage act of Donato Maulucci and Rosa Zannella",
      caption: `Comune di Accadia, marriages 1896, act no. 1 ("Numero uno — Maulucci Donato e Zannella Rosa"). On 6 Jan 1896 at 4:30 p.m. "Donato Maulucci, di anni quarantaquattro, contadino … figlio del fu Michele … e della fu Maria Danza" married "Rosa Zannella, di anni ventuno, contadina … figlia del fu Carmine … e di Carmela Grieco". Donato signed at the foot; Rosa could not write. Likely Paul's father's second marriage: the act doesn't mention his first wife, but the bride is the "Rose (nee Zanelli)" of his 1929 death notice. Image: Antenati, Archivio di Stato di Foggia.`,
      kind: "record",
      year: 1896,
      branch: "maulucci-pelosi",
      personIds: [
        "donato-tony-maulucci",
        "rose-maulucci",
        "michele-maulucci",
        "maria-danza",
      ],
      originalUrl:
        "https://antenati.cultura.gov.it/ark:/12657/an_ua36025000/022V2Ey",
      sourceIds: ["src-accadia-1896-donato-rosa-marriage"],
      alt: "Handwritten Italian civil marriage record on a printed form, signed at the foot by Donato Maulucci and the witnesses.",
    }
  ),
  record(
    "1896_Accadia_Matrimoni_act1_Donato_Maulucci_Rosa_Zannella_parents_closeup.jpg",
    {
      id: "snap-1896-accadia-donato-rosa-marriage-parents",
      title: "Accadia, 1896: the spouses and their parents (close-up)",
      caption: `Close-up of the 1896 marriage act: "1° Donato Maulucci, di anni quarantaquattro, contadino, nato in Accadia … figlio del fu Michele … e della fu Maria Danza … 2° Rosa Zannella, di anni ventuno, contadina … figlia del fu Carmine … e di Carmela Grieco". "Fu" means late: both of Donato's parents were dead by 1896. Image: Antenati, Archivio di Stato di Foggia.`,
      kind: "record",
      year: 1896,
      branch: "maulucci-pelosi",
      personIds: [
        "donato-tony-maulucci",
        "rose-maulucci",
        "michele-maulucci",
        "maria-danza",
      ],
      originalUrl:
        "https://antenati.cultura.gov.it/ark:/12657/an_ua36025000/022V2Ey",
      sourceIds: ["src-accadia-1896-donato-rosa-marriage"],
      alt: "Close-up of handwritten lines naming Donato Maulucci, Rosa Zannella and their parents.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round two: Cislo marriages, Jean's birth and the 1950 census       */
/* ------------------------------------------------------------------ */

const CISLO_RECORDS_2: Array<SnapshotAsset> = [
  record(
    "1909_NY_Marriage_Index_John_Cislo_and_Stella_Zacharyasz_cert_20373.jpg",
    {
      id: "snap-1909-ny-marriage-index-cislo-zacharyasz",
      title: "NY State Marriage Index 1909: John Cislo and Stella Zacharyasz",
      caption: `The grooms' and brides' indexes for 1909: "CISLO | JOHN | BUFFALO | ZACH | 10 6 | 20373" and "ZACHARYASZ | STELLA | BUFFALO | CISL | 10 6 | 20373". Each names the first letters of the other's surname, with the same date and certificate number: John and Stella married at Buffalo on 6 Oct 1909. The row above John's is an Andrew Cislo, married that July. Image: Reclaim The Records, via archive.org.`,
      kind: "marriage-index",
      year: 1909,
      branch: "cislo",
      personIds: ["john-cislo", "stella-zacharyasz"],
      originalUrl:
        "https://archive.org/details/New_York_State_Marriage_Index_1909_Grooms/page/n96/mode/1up",
      sourceIds: ["src-ny-marriage-index-1909-cislo"],
      alt: "Typed index rows for John Cislo and Stella Zacharyasz, both with certificate number 20373.",
    }
  ),
  record(
    "1915_NY_Birth_Index_p282_Genowefa_Ciste_Cislo_27_Mar_1915_Buffalo.jpg",
    {
      id: "snap-1915-ny-birth-index-genowefa-cislo",
      title: 'NY State Birth Index 1915: "Ciste, Genowefa", 27 Mar, Buffalo',
      caption: `"Ciste [or Cisto] Genowefa, 27 Mar, Buf, 19480." Likely Jean's birth, registered under her Polish name Genowefa (Jennie) with the surname misspelled: the day and place match, and no Cislo birth is indexed nearby. Image: Reclaim The Records, via archive.org.`,
      kind: "birth-index",
      year: 1915,
      branch: "cislo",
      personIds: ["jean-cislo"],
      originalUrl:
        "https://archive.org/details/New_York_State_Birth_Index_1915/page/n286/mode/1up",
      sourceIds: ["src-ny-birth-index-1915-genowefa-cislo"],
      alt: "Typed birth index page with the entry Ciste Genowefa, 27 March, Buffalo, certificate 19480.",
    }
  ),
  record(
    "1926_Buffalo_Evening_News_pNA_Helena_Sobowiec_to_John_Cislo_deed_mortgage_SDivision_Fillmore.jpg",
    {
      id: "snap-1926-evening-news-sobowiec-cislo-deed",
      title: "Buffalo Evening News, 28 Jun 1926: Helena Sobowiec to John Cislo",
      caption: `Legal Records: "Deeds … Helena Sobowiec to John Cislo, cor. S. Division and Fillmore. Mortgages … John Cislo to Helena Sobowiec, $4000, corner South Division and Fillmore. Bills of Sale … Helena Sobowied to John Cislo, same, same." Likely the purchase of the family home at 100 Fillmore Ave., which stands at that corner; no house number is printed. ${FULTON}`,
      kind: "newspaper",
      year: 1926,
      branch: "cislo",
      personIds: ["john-cislo"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201926/Buffalo%20NY%20Evening%20News%201926%20b%20np%20-%204857.pdf",
      sourceIds: ["src-evening-news-1926-sobowiec-cislo-deed"],
      alt: "Newspaper legal-records column with a deed and a $4,000 mortgage between Helena Sobowiec and John Cislo.",
    }
  ),
  record(
    "1937_NY_Marriage_Index_Jean_Cislo_and_Daniel_Maulucci_4_Sep_1937_cert_47340.jpg",
    {
      id: "snap-1937-ny-marriage-index-maulucci-cislo",
      title: "NY State Marriage Index 1937: Jean Cislo and Daniel Maulucci",
      caption: `"Cislo, Jean, 4 Sep, Buf., 47340" and "Maulucci, Daniel, 4 Sep, Buf., 47340": the same day and certificate, so Daniel and Jean married at Buffalo on 4 Sep 1937. Below Jean is her sister Viola, married on 25 Sep 1937. Image: Reclaim The Records, via archive.org.`,
      kind: "marriage-index",
      year: 1937,
      branch: "cislo",
      personIds: ["jean-cislo", "daniel-rocco-maulucci"],
      originalUrl:
        "https://archive.org/details/New_York_State_Marriage_Index_1937/page/n372/mode/1up",
      sourceIds: ["src-ny-marriage-index-1937-maulucci-cislo"],
      alt: "Typed index rows for Jean Cislo and Daniel Maulucci, both married 4 September at Buffalo, certificate 47340.",
    }
  ),
  record(
    "1950_Census_Buffalo_ED65-240_sh74_John_and_Stella_Cislo_1261_Seneca.jpg",
    {
      id: "snap-1950-census-buffalo-cislo",
      title: "1950 census, Buffalo: John and Stella Cislo at 1261 Seneca St.",
      caption: `ED 65-240, sheet 74, lines 2–3 (19 Apr 1950): "Ceslo, John", head, 62, born Poland, naturalized, a fitter helper for a construction company, and Stella, wife, 57, keeping house, her birthplace written "Pol." and corrected to "N.Y.". The household's other lines are not shown. Image: National Archives, 1950 census.`,
      kind: "census",
      year: 1950,
      branch: "cislo",
      personIds: ["john-cislo", "stella-zacharyasz"],
      originalUrl:
        "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-036241%2F43290879-New_York-036241-0039.jpg/full/1800,/0/default.jpg",
      sourceIds: ["src-1950-census-buffalo-cislo"],
      alt: "1950 census form showing only the lines for John Ceslo, 62, and his wife Stella, 57, at 1261 Seneca.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round two: Murdough and Kemp notices (Dec 2026)                    */
/* ------------------------------------------------------------------ */

const MURDOUGH_RECORDS_2: Array<SnapshotAsset> = [
  record("1945_Buffalo_Evening_News_p27_Roy_B_Murdough_Sr_death_notice.jpg", {
    id: "snap-1945-evening-news-roy-murdough-sr",
    title: "Buffalo Evening News, 20 Nov 1945: Roy B. Murdough Sr.",
    caption: `"MURDOUGH—Roy B. Murdough Sr., suddenly, Nov. 19, 1945, husband of Ruth Wesley; father of Robert C., Sgt. Kenneth R. and Pfc. Roy B. Jr.; brother of Edith B. and Chester C. of California. Funeral from the family residence, 473 Abbott Rd., Friday afternoon at 2 o'clock. Friends invited. Deceased was a member of Grain Elevator Employes' Union, Local No. 1286." His brother and sister, Chester and Edith B., are the Tioga County orphan-school children; this notice proves Roy's Pennsylvania family. ${FULTON}`,
    kind: "newspaper",
    year: 1945,
    branch: "murdough-kemp",
    personIds: ["roy-b-murdough-sr", "ruth-murdough", "robert-c-murdough"],
    originalUrl:
      "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201945/Buffalo%20NY%20Evening%20News%201945%20-%207317.pdf",
    sourceIds: ["src-evening-news-1945-roy-murdough-sr"],
    alt: "Death notice for Roy B. Murdough Sr., husband of Ruth Wesley, naming his sons and his brother and sister.",
  }),
  record(
    "1954_Buffalo_Courier_Express_p25_Ruth_Murdough_Heidinger_death_notice.jpg",
    {
      id: "snap-1954-courier-express-ruth-heidinger",
      title: "Buffalo Courier-Express, 5 Nov 1954: Ruth Murdough Heidinger",
      caption: `"HEIDINGER—Ruth Murdough Heidinger, formerly of 317 Abbott Rd., Nov. 3, 1954, wife of the late Charles Heidinger; mother of Robert C., Kenneth R., and Roy B. Murdough; daughter of Belle Wesley Peffer and the late Libern Wesley; sister of Mrs. Emerson Yeager, and Mrs. John Hill; survived also by 8 grandchildren." ${FULTON}`,
      kind: "newspaper",
      year: 1954,
      branch: "murdough-kemp",
      personIds: [
        "ruth-murdough",
        "libern-wesley",
        "belle-wesley-peffer",
        "robert-c-murdough",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201954/Buffalo%20NY%20Courier%20Express%201954%20a%20%283637%29.pdf",
      sourceIds: ["src-ruth-murdough-heidinger-1954"],
      alt: "Death notice for Ruth Murdough Heidinger, naming her sons and her parents Belle Wesley Peffer and Libern Wesley.",
    }
  ),
  record("1954_NYS_Death_Index_p652_Ruth_W_Heidenger.jpg", {
    id: "snap-1954-death-index-ruth-heidenger",
    title: "NY State Death Index 1954: Ruth W. Heidenger, Irondequoit",
    caption: `"HEIDENGER RUTH W, IRONDEQUOIT, 60, Nov 3, 69267." Ruth (Wesley) Murdough Heidinger's death, aged 60, at Irondequoit, Monroe County. Image: Reclaim The Records, via archive.org.`,
    kind: "death-index",
    year: 1954,
    branch: "murdough-kemp",
    personIds: ["ruth-murdough"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1954/page/n655/mode/1up",
    sourceIds: ["src-ruth-murdough-heidinger-1954", "src-ny-death-index"],
    alt: "Typed death index row for Ruth W. Heidenger, age 60, Irondequoit, certificate 69267.",
  }),
  record(
    "1947_Buffalo_Evening_News_p33_Heidinger_Murdough_marriage_license.jpg",
    {
      id: "snap-1947-evening-news-heidinger-murdough-licence",
      title: "Buffalo Evening News, 22 Dec 1947: Heidinger–Murdough licence",
      caption: `Marriage licences: "Charles J. Heidinger, 30 Melrose, and Ruth W. Murdough, 153 Choate." Ruth's second marriage, two years after Roy's death. ${FULTON}`,
      kind: "newspaper",
      year: 1947,
      branch: "murdough-kemp",
      personIds: ["ruth-murdough"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201947/Buffalo%20NY%20Evening%20News%201947%20a%20-%200232.pdf",
      sourceIds: ["src-heidinger-licence-1947-death-1952"],
      alt: "Marriage licence listing for Charles J. Heidinger and Ruth W. Murdough.",
    }
  ),
  record("1952_Buffalo_Evening_News_p26_Charles_J_Heidinger_death_notice.jpg", {
    id: "snap-1952-evening-news-charles-heidinger",
    title: "Buffalo Evening News, 23 Jun 1952: Charles J. Heidinger",
    caption: `"HEIDINGER—Charles J., June 22, 1952, husband of Ruth Murdough Heidinger; father of Mrs. James McGlynn, Charles J. Jr., Raymond F., Thomas J. and Jean A. Heidinger …" Ruth's second husband. ${FULTON}`,
    kind: "newspaper",
    year: 1952,
    branch: "murdough-kemp",
    personIds: ["ruth-murdough"],
    originalUrl:
      "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201952/Buffalo%20NY%20Evening%20News%201952%20-%205553.pdf",
    sourceIds: ["src-heidinger-licence-1947-death-1952"],
    alt: "Death notice for Charles J. Heidinger, husband of Ruth Murdough Heidinger.",
  }),
  record("1937_Buffalo_Courier_Express_p6_Charles_W_Kemp_death_notice.jpg", {
    id: "snap-1937-courier-express-charles-w-kemp",
    title: "Buffalo Courier-Express, 30 May 1937: Charles W. Kemp",
    caption: `"KEMP—May 29, 1937, Charles W., beloved husband of Alice M. Hambleton; father of Robert H., Lois M., Olive M. Kemp of Orchard Park, N. Y., Hazel M. Kemp of East Aurora, N. Y., and Harry U. Kemp of Detroit, Mich. Funeral from the family residence, 12 Harvard Place, Orchard Park, N. Y., Tuesday afternoon at 2 o'clock. Deceased was a member of Zion Lodge No. 514, F. & A. M." Lois's father: "Lois M." is named among his children. ${FULTON}`,
    kind: "newspaper",
    year: 1937,
    branch: "murdough-kemp",
    personIds: ["father-of-lois-kemp", "mother-of-lois-kemp", "lois-m-kemp"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201937/Buffalo%20NY%20Courier%20Express%201937%20-%204445.pdf",
    sourceIds: ["src-charles-w-kemp-1937"],
    alt: "Death notice for Charles W. Kemp, husband of Alice M. Hambleton, naming his children including Lois M.",
  }),
  record(
    "1964_Buffalo_Courier_Express_p18_Olive_Kemp_Broughton_death_notice.jpg",
    {
      id: "snap-1964-courier-express-olive-broughton",
      title: "Buffalo Courier-Express, 21 Jul 1964: Olive Kemp Broughton",
      caption: `"BROUGHTON—Olive Kemp, of 17 Ferndale Dr., Orchard Park, N. Y., July 18, 1964, wife of Edmund L. Broughton; … sister of Robert H. Kemp and Mrs. Robert (Lois) Murdough; … niece of Mrs. Clarence (Mildred) Sweet." Lois's sister: it joins Charles W. Kemp's family to Mrs. Robert Murdough. ${FULTON}`,
      kind: "newspaper",
      year: 1964,
      branch: "murdough-kemp",
      personIds: ["lois-m-kemp", "father-of-lois-kemp"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201964/Buffalo%20NY%20Courier%20Express%201964%20-%207927.pdf",
      sourceIds: ["src-olive-kemp-broughton-1964"],
      alt: "Death notice for Olive Kemp Broughton, sister of Mrs. Robert (Lois) Murdough.",
    }
  ),
  record(
    "1940_Buffalo_Courier_Express_p24_Jennie_Atterbury_Boy_death_notice.jpg",
    {
      id: "snap-1940-courier-express-jennie-atterbury-boy",
      title: "Buffalo Courier-Express, 14 Mar 1940: Jennie Atterbury Boy",
      caption: `"BOY—Jennie Atterbury Boy, formerly of Orchard Park, N. Y., March 13, 1940, wife of the late John Boy; sister of the late Mrs. Pember Hambleton, Mrs. William L. Smith, Matilda, William and Mary Atterbury; aunt of Mrs. Gerhard W. Sjoden, Mrs. Charles W. Kemp and Mrs. Clarence W. Sweet." Mrs. Charles W. Kemp was Alice M. (Hambleton) Kemp, so her mother was Likely Jennie's late sister, Mrs. Pember Hambleton. ${FULTON}`,
      kind: "newspaper",
      year: 1940,
      branch: "murdough-kemp",
      personIds: [
        "mother-of-lois-kemp",
        "pember-hambleton",
        "mrs-pember-hambleton",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201940/Buffalo%20NY%20Courier%20Express%201940%20-%202283.pdf",
      sourceIds: ["src-jennie-atterbury-boy-1940"],
      alt: "Death notice for Jennie Atterbury Boy, naming her sister Mrs. Pember Hambleton and her niece Mrs. Charles W. Kemp.",
    }
  ),
  record("1940_NYS_Death_Index_p740_Alice_M_Kemp.jpg", {
    id: "snap-1940-death-index-alice-m-kemp",
    title: "NY State Death Index 1940: Alice M. Kemp, Buffalo",
    caption: `"KEMP ALICE M, BUFFALO, 59Y, AUG 5, 45470." Likely Lois's mother, Charles W. Kemp's widow. Image: Reclaim The Records, via archive.org.`,
    kind: "death-index",
    year: 1940,
    branch: "murdough-kemp",
    personIds: ["mother-of-lois-kemp"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1940/page/n753/mode/1up",
    sourceIds: ["src-jennie-atterbury-boy-1940", "src-ny-death-index"],
    alt: "Typed death index row for Alice M. Kemp, age 59, Buffalo, certificate 45470.",
  }),
  record("1939_Buffalo_Evening_News_p25_Murdough_Kemp_marriage_license.jpg", {
    id: "snap-1939-evening-news-murdough-kemp-licence",
    title: "Buffalo Evening News, 13 Nov 1939: Murdough–Kemp licence",
    caption: `Marriage licences: "Robert C. Murdough, 1273 Abbott—Lois M. Kemp, 1117 Abbott." They married eleven days later, on 24 Nov 1939. ${FULTON}`,
    kind: "newspaper",
    year: 1939,
    branch: "murdough-kemp",
    personIds: ["robert-c-murdough", "lois-m-kemp"],
    originalUrl:
      "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201939/Buffalo%20NY%20Evening%20News%201939%20a%20-%204296.pdf",
    sourceIds: ["src-murdough-kemp-licence-1939"],
    alt: "Marriage licence listing for Robert C. Murdough and Lois M. Kemp.",
  }),
  record(
    "1982_Buffalo_Courier_Express_pC8_Robert_C_Murdough_death_notice.jpg",
    {
      id: "snap-1982-courier-express-robert-murdough",
      title: "Buffalo Courier-Express, 15 Jun 1982: Robert C. Murdough",
      caption: `"MURDOUGH — Robert C., of Orchard Park, N.Y., June 13, 1982; beloved husband of Louis Kemp Murdough; father of Charles K. (Barbara) Murdough; grandfather of Charles R., Rebecca L., Michelle M., and Heather M. Murdough; brother of Kenneth (Leta) and Roy (Ben) (Helen) Murdough; also survived by nieces and nephews." ("Louis" is a misprint for Lois.) ${FULTON}`,
      kind: "newspaper",
      year: 1982,
      branch: "murdough-kemp",
      personIds: ["robert-c-murdough", "lois-m-kemp", "charles-k-murdough"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201982/Buffalo%20NY%20Courier%20Express%201982%2007369_1.pdf",
      sourceIds: ["src-courier-express-1982-robert-murdough"],
      alt: "Death notice for Robert C. Murdough of Orchard Park, naming his wife, son, grandchildren and brothers.",
    }
  ),
  record(
    "1926_Buffalo_Evening_News_School_28_graduation_Robert_C_and_Kenneth_R_Murdough.jpg",
    {
      id: "snap-1926-evening-news-school-28-murdough",
      title: "Buffalo Evening News, 26 Jun 1926: School 28 graduation",
      caption: `"There were 66 members in the class of which Bessie May Biddlecombe was president, Kenneth Raymond Murdough, vice president …" The graduates included "Kenneth Murdough, Robert C. Murdough": the brothers finished grammar school together in South Buffalo. ${FULTON}`,
      kind: "newspaper",
      year: 1926,
      branch: "murdough-kemp",
      personIds: ["robert-c-murdough", "kenneth-r-murdough"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201926/Buffalo%20NY%20Evening%20News%201926%20b%20np%20-%204655.pdf",
      sourceIds: ["src-school-28-graduation-1926"],
      alt: "Newspaper report of the School 28 graduation listing Kenneth Raymond Murdough and Robert C. Murdough.",
    }
  ),
  record(
    "1922_Erie_County_Independent_p3_Orchard_Park_Regents_Lois_and_Robert_Kemp.jpg",
    {
      id: "snap-1922-erie-county-independent-lois-kemp-regents",
      title: "Erie County Independent, 29 Jun 1922: Orchard Park Regents",
      caption: `"The following passed Regents at O. P. H. S. last week: … Lois Kemp, Robert Kemp …" Lois and her brother Robert at Orchard Park High School. ${FULTON}`,
      kind: "newspaper",
      year: 1922,
      branch: "murdough-kemp",
      personIds: ["lois-m-kemp"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2011/Hamburg%20NY%20Erie%20County%20Independent/Hamburg%20NY%20Erie%20County%20Independent%201920-1923%20Grayscale/Hamburg%20NY%20Erie%20County%20Independent%201920-1923%20Grayscale%20-%200929.pdf",
      sourceIds: ["src-lois-kemp-orchard-park-1922-1928"],
      alt: "High school notes listing Lois Kemp and Robert Kemp among Orchard Park students who passed Regents exams.",
    }
  ),
  record(
    "1928_Buffalo_Evening_News_p42_Orchard_Park_Lois_Kemp_Rochester_Dental_Dispensary.jpg",
    {
      id: "snap-1928-evening-news-lois-kemp-dental-dispensary",
      title:
        "Buffalo Evening News, 13 Sep 1928: Lois Kemp to the Rochester Dental Dispensary",
      caption: `Orchard Park news: "Among the young people leaving soon for college are: … Lois Kemp, Rochester Dental dispensary … Mrs. Andrew Brown, West Quaker street, is entertaining Thursday evening at her home in honor of Lois Kemp, who leaves soon for Rochester, where she will enter school." ${FULTON}`,
      kind: "newspaper",
      year: 1928,
      branch: "murdough-kemp",
      personIds: ["lois-m-kemp"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201928/Buffalo%20NY%20Evening%20News%201928%20e%20-%200672.pdf",
      sourceIds: ["src-lois-kemp-orchard-park-1922-1928"],
      alt: "Orchard Park news column noting Lois Kemp's departure for the Rochester Dental Dispensary.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round two: Greens of Willing, Wheatons of Bingham, Lester's war    */
/* ------------------------------------------------------------------ */

const GREENE_RECORDS_2: Array<SnapshotAsset> = [
  record(
    "1918_Whitesville_News_Yorks_O_M_Green_obituary_Oliver_Montrose_Green.jpg",
    {
      id: "snap-1918-whitesville-news-o-m-green",
      title: "Whitesville News, 3 Jan 1918: Oliver Montrose Green",
      caption: `"Oliver Montrose Green died at his home near Hallsport, Dec 20, [He] was born in town of Willing, Feb 13, 1857, and had lived nearly all his life in this locality He is survived by a widow and the following children: Mrs Lottie Hotchkiss, Earl and Elmer Green of Hallsport; Edward Green of Wellsville; and Mrs Nellie Loring of this place, also one sister, Mrs Nettie Finch of Machias". The printed 1857 should be 1851. ${FULTON}`,
      kind: "newspaper",
      year: 1918,
      branch: "green-kieff",
      personIds: [
        "oliver-montrose-green",
        "eunice-f-dickinson",
        "elmer-r-greene",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201916-1918/Whitesville%20NY%20News%201916-1918%20-%200531.pdf",
      sourceIds: ["src-whitesville-news-1918-o-m-green"],
      alt: "Short obituary of Oliver Montrose Green in the Yorks column, naming his children and his sister Nettie Finch.",
    }
  ),
  record(
    "1916_Whitesville_News_Yorks_William_R_Greene_obituary_brother_O_M_Greene_sister_Nettie_Finch.jpg",
    {
      id: "snap-1916-whitesville-news-william-r-greene",
      title: "Whitesville News, 7 Dec 1916: William R. Greene",
      caption: `"William Riley Greene died at the General hospital at Wellsville, Dec. 1st, aged 69 years. He is survived by a widow and one son; one brother, O. M. Greene of the Vandermark; also a sister, Mrs. Nettie Finch of Machias, N. Y. … He was one of the few remaining veterans of the Civil War." Oliver's brother. ${FULTON}`,
      kind: "newspaper",
      year: 1916,
      branch: "green-kieff",
      personIds: ["oliver-montrose-green", "samuel-green"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201916-1918/Whitesville%20NY%20News%201916-1918%20-%200087.pdf",
      sourceIds: ["src-whitesville-news-1916-william-r-greene"],
      alt: "Obituary of William Riley Greene naming his brother O. M. Greene and sister Nettie Finch.",
    }
  ),
  record(
    "1929_Cuba_Patriot_p4_Mrs_Jeanette_Finch_obituary_daughter_of_Samuel_and_Ruth_Eudy_Green.jpg",
    {
      id: "snap-1929-cuba-patriot-jeanette-finch",
      title: "Cuba Patriot, 28 Feb 1929: Mrs. Jeanette Finch",
      caption: `"Mrs. Finch was born in Milton, Wis., July 21, 1852, the daughter of Samuel and Ruth Eudy Green. When a small child she came to Allegany county and had resided in its confines since, except for a 20 years' residence in Machias." Oliver's sister Nettie: her obituary is the only record found that names the parents, Samuel and Ruth (Eudy) Green. ${FULTON}`,
      kind: "newspaper",
      year: 1929,
      branch: "green-kieff",
      personIds: ["samuel-green", "ruth-eudy", "oliver-montrose-green"],
      originalUrl:
        "https://fultonhistory.com/Login_18/Cuba%20NY%20Patriot/Cuba%20NY%20Patriot%201928-1929/Cuba%20NY%20Patriot%201928-1929%20-%200533.pdf",
      sourceIds: ["src-cuba-patriot-1929-jeanette-finch"],
      alt: "Obituary of Mrs. Jeanette Finch, born at Milton, Wisconsin, daughter of Samuel and Ruth Eudy Green.",
    }
  ),
  record(
    "1862_NY_Adjutant_General_roster_136th_NY_Infantry_p797_Samuel_Green_of_Willing.jpg",
    {
      id: "snap-1862-ny-roster-samuel-green",
      title: "NY Adjutant-General's roster, 136th NY Infantry: Samuel Green",
      caption: `"GREEN, SAMUEL.—Age, 37 years. Enlisted, August 12, 1862, at Willing, to serve three years; mustered in as private, Co. A, September 26, 1862; wounded in action, May 15, 1864, at Resaca, Ga.; discharged for disability, May 15, 1865, at hospital, Jefferson, Ind." Image: NY State Military Museum (DMNA).`,
      kind: "record",
      year: 1862,
      branch: "green-kieff",
      personIds: ["samuel-green"],
      originalUrl:
        "https://dmna.ny.gov/historic/reghist/civil/rosters/Infantry/136th_Infantry_CW_Roster.pdf",
      sourceIds: ["src-ny-roster-136th-infantry"],
      alt: "Printed roster entry for Samuel Green, aged 37, enlisted at Willing in 1862, wounded at Resaca.",
    }
  ),
  record(
    "1943_Whitesville_News_p1_Rev_W_E_Windsor_obituary_married_Eunice_Green_1927_stepsons_Earl_and_Elmer.jpg",
    {
      id: "snap-1943-whitesville-news-windsor",
      title: "Whitesville News, 21 Oct 1943: Rev. W. E. Windsor",
      caption: `"REV. W. E. WINDSOR DEAD … Rev. Mr. Windsor who was twice married, first in 1876 to Olive Angeline Evans who died in 1916 and in 1927 to Eunice Green, is survived by the latter and the following children: … 2 stepsons, Earl Green of Belmont and Elmer Green of Andover". Eunice (Dickinson) Green's second husband. ${FULTON}`,
      kind: "newspaper",
      year: 1943,
      branch: "green-kieff",
      personIds: ["eunice-f-dickinson", "elmer-r-greene"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201942-1946/Whitesville%20NY%20News%201942-1946%20-%200251.pdf",
      sourceIds: ["src-whitesville-news-1943-windsor"],
      alt: "Front-page obituary of Rev. W. E. Windsor, who married Eunice Green in 1927, naming his stepsons Earl and Elmer Green.",
    }
  ),
  record(
    "1917_Corning_Evening_Leader_p4_Bingham_Ambrose_Wheaton_and_Mrs_Susie_Hawley_Wheaton_obituaries.jpg",
    {
      id: "snap-1917-corning-leader-wheaton-obituaries",
      title:
        "Corning Evening Leader, 16 Feb 1917: Ambrose Wheaton and Susie Hawley Wheaton",
      caption: `Bingham news: "BINGHAM, Feb. 16.—After a brief illness Ambrose Wheaton passed away at his home near North Bingham, Monday afternoon. Mr. Wheaton was 77 years old, had been a life long resident of Bingham township and was also a soldier in the Civil War. He leaves … three daughters … also one son Clinton Wheaton of West Bingham" Directly below: "Mrs. Susie Hawley Wheaton, wife of Clinton Wheaton died at her home near West Bingham on Thursday morning at 3 o'clock following an illness of only a few days. Mrs. Wheaton was 47 years of age." Father and daughter-in-law died in the same week. ${FULTON}`,
      kind: "newspaper",
      year: 1917,
      branch: "green-kieff",
      personIds: ["ambrose-h-wheaton", "clinton-a-wheaton", "susan-e-hawley"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2011/Corning%20NY%20Evening%20%20Leader/Corning%20NY%20Evening%20%20Leader%201917%20Feb-Jul%20%20%20Grayscale/Corning%20NY%20Evening%20%20Leader%201917%20Feb-Jul%20%20%20Grayscale%20-%200097.pdf",
      sourceIds: ["src-corning-leader-1917-wheaton"],
      alt: "Two obituaries in one column: Ambrose Wheaton, Civil War soldier, and Mrs. Susie Hawley Wheaton, wife of Clinton.",
    }
  ),
  record(
    "1933_Corning_Evening_Leader_Vicinity_Deaths_Clinton_Wheaton_obituary.jpg",
    {
      id: "snap-1933-corning-leader-clinton-wheaton",
      title: "Corning Evening Leader, 31 Jan 1933: Clinton Wheaton",
      caption: `"The body of Clinton Wheaton of West Bingham, Pa., who died Friday in the Blossburg Hospital … Mr. Wheaton was 62 years of age. He was twice married, first to Miss Susie Hawley, to which union 11 children were born, seven of whom survive. His second wife was Mrs. Anna Smith, who survives. He leaves five daughters, Mrs. Ray Rogers, Mrs. Elmer Green …" ${FULTON}`,
      kind: "newspaper",
      year: 1933,
      branch: "green-kieff",
      personIds: ["clinton-a-wheaton", "susan-e-hawley", "edythe-cora-wheaton"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2011/Corning%20NY%20Evening%20%20Leader/Corning%20NY%20Evening%20%20Leader%201932%20Nov-Mar%201933%20%20a%20%20Grayscale/Corning%20NY%20Evening%20%20Leader%201932%20Nov-Mar%201933%20%20a%20%20Grayscale%20-%200895.pdf",
      sourceIds: ["src-corning-leader-1933-clinton-wheaton"],
      alt: "Obituary of Clinton Wheaton of West Bingham, naming his first wife Susie Hawley and his daughter Mrs. Elmer Green.",
    }
  ),
  record(
    "1943_Andover_News_p8_Cpl_and_Mrs_Lester_Green_of_Camp_Maxey_Texas.jpg",
    {
      id: "snap-1943-andover-news-lester-camp-maxey",
      title:
        "Andover News, 10 Jun 1943: Cpl. and Mrs. Lester Green of Camp Maxey",
      caption: `"Cpl. and Mrs. Lester Green of Camp Maxey, Texas and Mr. and Mrs. Elmer Green were Sunday dinner guests of Mr. and Mrs. Charles Scott." Margaret was with Lester in Texas. ${FULTON}`,
      kind: "newspaper",
      year: 1943,
      branch: "green-kieff",
      personIds: ["lester-green", "margaret-teresa-kieff", "elmer-r-greene"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201943/Andover%20NY%20News%201943%208149.pdf",
      sourceIds: ["src-andover-news-lester-greene-1943-1946"],
      alt: "Personal item: Cpl. and Mrs. Lester Green of Camp Maxey, Texas, at Sunday dinner.",
    }
  ),
  record(
    "1944_Andover_News_p1_Pfc_and_Mrs_Lester_L_Greene_of_Camp_Hale_furlough.jpg",
    {
      id: "snap-1944-andover-news-lester-camp-hale",
      title:
        "Andover News, 4 May 1944: Pfc. and Mrs. Lester L. Greene of Camp Hale",
      caption: `"Pfc. and Mrs. Lester L. Greene of Camp Hale, Colo., are enjoying a furlough with his parents, Mr. and Mrs. Elmer Greene." ${FULTON}`,
      kind: "newspaper",
      year: 1944,
      branch: "green-kieff",
      personIds: ["lester-green", "margaret-teresa-kieff", "elmer-r-greene"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201944/Andover%20NY%20News%201944%208404.pdf",
      sourceIds: ["src-andover-news-lester-greene-1943-1946"],
      alt: "Front-page item: Pfc. and Mrs. Lester L. Greene of Camp Hale, Colorado, on furlough.",
    }
  ),
  record(
    "1945_Olean_Times_Herald_p7_Andover_Pfc_Lester_Greene_Tilton_Hilton_General_Hospital_Fort_Dix.jpg",
    {
      id: "snap-1945-olean-times-herald-lester-tilton",
      title:
        "Olean Times Herald, 30 Jun 1945: Pfc. Lester Greene back to Fort Dix",
      caption: `"PFC. LESTER GREENE has returned to Hilton [Tilton] General Hospital at Fort Dix, N. J., following a visit with his family at Rochambeau Avenue. Pvt. Greene is convalescing from wounds received in the European war area." ${FULTON}`,
      kind: "newspaper",
      year: 1945,
      branch: "green-kieff",
      personIds: ["lester-green"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Olean%20NY%20Times%20Herald/Olean%20NY%20Times%20Herald%201945/Olean%20NY%20Times%20Herald%201945%20%28684%29_2.pdf",
      sourceIds: ["src-olean-times-herald-1945-lester-tilton"],
      alt: "Servicemen's news item on Pfc. Lester Greene convalescing at the Fort Dix hospital.",
    }
  ),
  record("1946_Andover_News_Lester_Greene_left_for_Cleveland_Ohio_Apr.jpg", {
    id: "snap-1946-andover-news-lester-cleveland",
    title: "Andover News, April 1946: Lester Greene leaves for Cleveland",
    caption: `"Lester Greene left for Cleveland, Ohio Wednesday morning." No relatives are named, so Likely him. ${FULTON}`,
    kind: "newspaper",
    year: 1946,
    branch: "green-kieff",
    personIds: ["lester-green"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201946/Andover%20NY%20News%201946%208871.pdf",
    sourceIds: ["src-andover-news-lester-greene-1943-1946"],
    alt: "One-line personal: Lester Greene left for Cleveland, Ohio.",
  }),
  record(
    "1946_Andover_News_p8_Mrs_Lester_Green_and_daughter_Linda_of_Rexville_Oct_sister_Leeta_Rogers.jpg",
    {
      id: "snap-1946-andover-news-margaret-linda-rexville",
      title:
        "Andover News, 31 Oct 1946: Mrs. Lester Green and Linda of Rexville",
      caption: `"Mrs. Lester Green and daughter Linda of Rexville are spending this week at the home of Mr. and Mrs. Elmer Green. Mrs. Leeta Rogers of Canisteo was a guest of her sister, Mrs. Elmer Greene, on Tuesday." ${FULTON}`,
      kind: "newspaper",
      year: 1946,
      branch: "green-kieff",
      personIds: ["margaret-teresa-kieff", "linda-a-green", "elmer-r-greene"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201946/Andover%20NY%20News%201946%209000.pdf",
      sourceIds: ["src-andover-news-lester-greene-1943-1946"],
      alt: "Personal items: Mrs. Lester Green and daughter Linda of Rexville visit Mr. and Mrs. Elmer Green.",
    }
  ),
  record(
    "1973_Andover_News_p7_From_Our_Files_May_1943_Elmer_Green_buys_Rochambeau_Avenue_house.jpg",
    {
      id: "snap-1973-andover-news-elmer-rochambeau",
      title:
        "Andover News, 1973 reprint of 6 May 1943: Elmer Green buys a house",
      caption: `"From Our Files — 30 Years Ago — May 6, 1943": "Elmer Green has purchased the Martha Blo[ss] residence on Rochambeau Avenue." ${FULTON}`,
      kind: "newspaper",
      year: 1943,
      branch: "green-kieff",
      personIds: ["elmer-r-greene"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201973/Andover%20NY%20News%201973%204965.pdf",
      sourceIds: ["src-andover-news-1973-elmer-rochambeau"],
      alt: "Reprinted 1943 news item: Elmer Green has purchased a residence on Rochambeau Avenue.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round two: Irish Hill, the McGills and the Kieffs                  */
/* ------------------------------------------------------------------ */

const KIEFF_RECORDS_2: Array<SnapshotAsset> = [
  record("1943_Canisteo_Times_p1_William_L_Kieff_killed_in_action.jpg", {
    id: "snap-1943-canisteo-times-william-l-kieff",
    title: "Canisteo Times, 25 Feb 1943: Rexville boy killed in war",
    caption: `"Mr. and Mrs. Ligouri Kieff received a telegram from the War Department Monday stating that their son, Private First Class William L. Kieff had been killed in action Sunday, Dec. 6, 1942, in North Africa. … He was born in West Union, June 13, 1917 … Surviving are his parents, Mr. and Mrs. Ligouri Kieff; 2 brothers, Francis and James Kieff; 4 sisters, Mrs. Richard O'Brien of Greenwood; Mrs. Alex Brown of Rexville; Mrs. Lester Greene of Texas; Miss Betty Kieff, at home." Margaret's brother; "Mrs. Lester Greene of Texas" is Margaret. ${FULTON}`,
    kind: "newspaper",
    year: 1943,
    branch: "green-kieff",
    personIds: [
      "margaret-teresa-kieff",
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
    ],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201942-1943/Canisteo%20NY%20Times%201942-1943%20-%200515.pdf",
    sourceIds: ["src-canisteo-times-1943-william-l-kieff"],
    alt: "Front-page report that Pfc. William L. Kieff of Rexville was killed in action in North Africa, listing his sisters.",
  }),
  record("1930_NYS_Death_Index_p715_Rose_A_McGill_West_Union.jpg", {
    id: "snap-1930-death-index-rose-a-mcgill",
    title: "NY State Death Index 1930: Rose A. McGill, West Union",
    caption: `"McGill, Rose A., 8 Apr, W. Union, 26496." It confirms the tree's 8 Apr 1930; the "very ill" item of 17 Apr was a late country-column report. Image: Reclaim The Records, via archive.org.`,
    kind: "death-index",
    year: 1930,
    branch: "green-kieff",
    personIds: ["rose-anne-hamilton"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1930/page/n726/mode/1up",
    sourceIds: ["src-ny-death-index-mcgill-hamilton"],
    alt: "Typed death index rows for the McGill surname, including Rose A., 8 April, West Union.",
  }),
  record("1907_NYS_Death_Index_p370_Margret_Hamilton_Rexville.jpg", {
    id: "snap-1907-death-index-margret-hamilton",
    title: "NY State Death Index 1907: Margret Hamilton, Rexville",
    caption: `"Hamilton, Margret, 27 Jan, Rexville, 4490." Likely Margaret (McKendry) Hamilton: the month is faint, but the certificate numbers on the page put it in January. No age or spouse is given. Image: Reclaim The Records, via archive.org.`,
    kind: "death-index",
    year: 1907,
    branch: "green-kieff",
    personIds: ["margaret-mckendry"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1907/page/n377/mode/1up",
    sourceIds: ["src-ny-death-index-mcgill-hamilton"],
    alt: "Typed death index row for Margret Hamilton, Rexville, certificate 4490.",
  }),
  record("1894_NYS_Death_Index_pNA_Mary_A_and_William_McGill.jpg", {
    id: "snap-1894-death-index-mcgill",
    title: "NY State Death Index 1894: Mary A. McGill and a William McGill",
    caption: `"McGill, Mary A., 2 Sep, W. Union, 35844" and, below, "William, 28 Aug, Hornellsville, 35045". Mary A. is James McGill's mother. The Hornellsville William is not shown to be his father, who was Likely alive in October. Image: Reclaim The Records, via archive.org.`,
    kind: "death-index",
    year: 1894,
    branch: "green-kieff",
    personIds: ["mary-a-mcgill", "william-mcgill"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1894/page/n514/mode/1up",
    sourceIds: ["src-ny-death-index-mcgill-hamilton"],
    alt: "Typed death index rows for Mary A. McGill of West Union and William McGill of Hornellsville, 1894.",
  }),
  record("1914_NYS_Death_Index_p681_William_McGill_West_Union.jpg", {
    id: "snap-1914-death-index-william-mcgill",
    title: "NY State Death Index 1914: William McGill, West Union",
    caption: `"Mc Gill, William, 2 Jun, W Union, 36551." Likely James McGill's father. Image: Reclaim The Records, via archive.org.`,
    kind: "death-index",
    year: 1914,
    branch: "green-kieff",
    personIds: ["william-mcgill"],
    originalUrl:
      "https://archive.org/details/New_York_State_Death_Index_1914/page/n692/mode/1up",
    sourceIds: ["src-ny-death-index-mcgill-hamilton"],
    alt: "Typed death index row for William McGill, West Union, 2 June 1914.",
  }),
  record("1894_Canisteo_Times_pNA_Mary_A_McGill_to_Wm_McGill_deed.jpg", {
    id: "snap-1894-canisteo-times-mary-a-mcgill-deed",
    title: "Canisteo Times, 23 Aug 1894: Mary A. McGill to Wm. McGill",
    caption: `Deeds recorded: "West Union—… Mary A. McGill to Wm. McGill, land, $1." Ten days before her death. ${FULTON}`,
    kind: "newspaper",
    year: 1894,
    branch: "green-kieff",
    personIds: ["mary-a-mcgill", "william-mcgill"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201894-1895/Canisteo%20NY%20Times%201894-1895%20-%200272.pdf",
    sourceIds: ["src-canisteo-times-1894-mcgill-deeds"],
    alt: "Deeds column listing Mary A. McGill to Wm. McGill, land, one dollar.",
  }),
  record("1894_Canisteo_Times_pNA_Wm_McGill_to_Wm_McGill_jr_deed.jpg", {
    id: "snap-1894-canisteo-times-mcgill-jr-deed",
    title: "Canisteo Times, 18 Oct 1894: Wm. McGill to Wm. McGill, jr.",
    caption: `Deeds recorded: "West Union—Wm. McGill to Wm. McGill, jr., land, $2000." William senior was alive after Mary's death. ${FULTON}`,
    kind: "newspaper",
    year: 1894,
    branch: "green-kieff",
    personIds: ["william-mcgill"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201894-1895/Canisteo%20NY%20Times%201894-1895%20-%200336.pdf",
    sourceIds: ["src-canisteo-times-1894-mcgill-deeds"],
    alt: "Deeds column listing Wm. McGill to Wm. McGill, jr., land, two thousand dollars.",
  }),
  record("1945_Canisteo_Times_p6_William_McGill_obituary.jpg", {
    id: "snap-1945-canisteo-times-william-mcgill",
    title: "Canisteo Times, 10 May 1945: William McGill",
    caption: `"Funeral services for William McGill, who died at his home Thursday, May 3, after an extended illness, were held Monday … from St. Mary's church … He was 79 years old. He is survived by a brother, John McGill of Hornell; a sister, Miss Rosetta McGill of Rexville; and several nieces and nephews." (The type is set out of order on the page.) James McGill's brother. ${FULTON}`,
    kind: "newspaper",
    year: 1945,
    branch: "green-kieff",
    personIds: ["james-j-mcgill"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201944-1945/Canisteo%20NY%20Times%201944-1945%20-%200570.pdf",
    sourceIds: ["src-canisteo-times-1945-william-mcgill"],
    alt: "Obituary of William McGill of Rexville, naming his brother John and sister Rosetta.",
  }),
  record("1956_Canisteo_Times_pNA_Rosetta_McGill_obituary.jpg", {
    id: "snap-1956-canisteo-times-rosetta-mcgill",
    title: "Canisteo Times, 3 May 1956: Miss Rosetta McGill",
    caption: `"Miss Rosetta McGill, formerly of Rexville, died April 25 at the Mullen Nursing Home in Canisteo … She was 89 years old. Born in West Union, she was a lifelong resident of this area. Survivors include four nieces, Mrs. Mary Riefer, Mrs. Helen Hogan and Miss Margaret McGill, all of Hornell, and Mrs. Ligouri Kieff of Canisteo; two nephews, Lewis McGill of Waverly and George McGill of Hornell." Her niece Mrs. Ligouri Kieff is Mary Magdalene (McGill) Kieff. ${FULTON}`,
    kind: "newspaper",
    year: 1956,
    branch: "green-kieff",
    personIds: ["james-j-mcgill", "mary-magdalene-mcgill"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201957/Canisteo%20NY%20Times%201957%20-%200138.pdf",
    sourceIds: ["src-canisteo-times-1956-rosetta-mcgill"],
    alt: "Obituary of Miss Rosetta McGill, naming her niece Mrs. Ligouri Kieff.",
  }),
  record("1931_Canisteo_Times_p4_John_McGill_golden_wedding.jpg", {
    id: "snap-1931-canisteo-times-john-mcgill-golden-wedding",
    title: "Canisteo Times, 24 Sep 1931: John McGill's golden wedding",
    caption: `"Mr. and Mrs. John McGill, 72 Jane street, Hornell, observed their golden wedding anniversary Tuesday, Sept. 15 at the home of friends in Rexville. … Mr. and Mrs. McGill started life at Rexville. Present at the dinner given in their honor were three persons who attended the ceremonies 50 years ago. They are William and Rose McGill and Mrs. William Coleman, Rexville." John was James McGill's brother. ${FULTON}`,
    kind: "newspaper",
    year: 1931,
    branch: "green-kieff",
    personIds: ["james-j-mcgill"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201930-1931/Canisteo%20NY%20Times%201930-1931%20-%200781.pdf",
    sourceIds: ["src-canisteo-times-1931-john-mcgill-golden-wedding"],
    alt: "Article on the golden wedding of Mr. and Mrs. John McGill of Hornell, a former Rexville couple.",
  }),
  record(
    "1873_Beers_Atlas_of_Steuben_Co_p123_West_Union_map_District_4_D_Kieff_Hamiltons.jpg",
    {
      id: "snap-1873-beers-atlas-west-union-map",
      title: "1873 Beers atlas, West Union: D. Kieff and the Hamiltons",
      caption: `School District No. 4, west of Rexville: "D. Kieff" (Likely Dennis O'Keeffe), with "J. D. Hamilton", "T. Birmingham" and "D. Hamilton" close by. A "D. O. Keefe" farmed in the same district.`,
      kind: "directory",
      year: 1873,
      branch: "green-kieff",
      personIds: ["dennis-okeeffe", "dennis-hamilton", "michael-okieff"],
      originalUrl:
        "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~219748~5504753",
      sourceIds: ["src-beers-atlas-1873-west-union"],
      credit:
        "David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries (CC BY-NC-SA 3.0).",
      alt: "Detail of an 1873 township map showing farm names D. Kieff, J. D. Hamilton and D. Hamilton in West Union.",
    }
  ),
  record(
    "1873_Beers_Atlas_of_Steuben_Co_p123_West_Union_Business_Notices_Kieff_Hamilton.jpg",
    {
      id: "snap-1873-beers-atlas-west-union-directory",
      title: "1873 Beers atlas: West Union business notices",
      caption: `"Hamilton J. D., Farmer, Dist. No. 4, P. O. Rexville … Kieff D., Farmer, Dist. No. 4, P. O. Rexville." The farmers' directory printed on the West Union plate.`,
      kind: "directory",
      year: 1873,
      branch: "green-kieff",
      personIds: ["dennis-okeeffe", "dennis-hamilton"],
      originalUrl:
        "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~219748~5504753",
      sourceIds: ["src-beers-atlas-1873-west-union"],
      credit:
        "David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries (CC BY-NC-SA 3.0).",
      alt: "Atlas business directory listing Kieff D. and Hamilton J. D., farmers, District 4, Rexville.",
    }
  ),
  record(
    "1879_Clayton_History_of_Steuben_County_p435_West_Union_Mike_Kieffe_place.jpg",
    {
      id: "snap-1879-clayton-west-union-kieffe-place",
      title:
        "Clayton's History of Steuben County (1879): the Mike Kieffe place",
      caption: `"The first settlement was made after the completion of the old Blossburg Railroad, in 1840, by John Shehan, who settled on its highest point, and was joined the year after by Dennis Malone, who made his first clearing on the Mike Kieffe place, on the Whitesville road. These men were both natives of Ireland." Image: archive.org (public domain).`,
      kind: "record",
      year: 1879,
      branch: "green-kieff",
      personIds: ["michael-okieff", "dennis-okeeffe"],
      originalUrl:
        "https://archive.org/details/CUbiodiversity1484882/page/n616/mode/1up",
      sourceIds: ["src-clayton-1879-west-union"],
      alt: "Printed county history paragraph about the Big Woods of West Union and the Mike Kieffe place on the Whitesville road.",
    }
  ),
  record("1908_Canisteo_Times_p1_William_E_Kieff_death.jpg", {
    id: "snap-1908-canisteo-times-william-e-kieff",
    title: "Canisteo Times, November 1908: William E. Kieff dead",
    caption: `"William Emmett Kieff, son of Mr. and [Mrs.] Michael Kieff, died at the home of his parents in Rexville Friday morning, November 6, aged 32 years. He leaves a father and mother and four brothers and four sisters." Legouri's brother. ${FULTON}`,
    kind: "newspaper",
    year: 1908,
    branch: "green-kieff",
    personIds: ["michael-okieff", "mary-c-mcauliffe", "legouri-michael-kieff"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201908-1909/Canisteo%20NY%20Times%201908-1909%20-%200372.pdf",
    sourceIds: ["src-canisteo-times-1908-william-e-kieff"],
    alt: "Short death notice of William Emmett Kieff, son of Michael Kieff, at Rexville.",
  }),
  record("1955_Canisteo_Times_pNA_Harry_Kieff_obituaries.jpg", {
    id: "snap-1955-canisteo-times-harry-kieff",
    title: "Canisteo Times, 7 Apr 1955: Harry Kieff",
    caption: `"Harry Kieff of Rexville died Mar. 30 at the Yanni Nursing Home in Canisteo … He was 70 years old. He was a farmer in Rexville for many years. Survivors include a sister, Mrs. Margaret Skaehill of Delray Beach, Fla.; two brothers, Edmund Kieff of Hornell and Legouri Kieff of Canisteo …" Legouri's brother. ${FULTON}`,
    kind: "newspaper",
    year: 1955,
    branch: "green-kieff",
    personIds: ["legouri-michael-kieff"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201955/Cohocton%20NY%20Times%20Index%201920-1922%20-%200830%20-%200563.pdf",
    sourceIds: ["src-canisteo-times-1955-harry-kieff"],
    alt: "Two obituary notices for Harry Kieff of Rexville, naming his brothers Edmund and Legouri.",
  }),
]

/* ------------------------------------------------------------------ */
/* Round three: the McCormicks of Greenwood, and Mayo                 */
/* ------------------------------------------------------------------ */

const DEAN_RECORDS_3: Array<SnapshotAsset> = [
  record(
    "1893_Andover_News_p1_TA_McCormick_killed_brother_of_Mrs_Michael_Dean.jpg",
    {
      id: "snap-1893-andover-news-ta-mccormick",
      title: "Andover News, 6 Sep 1893: T. A. McCormick killed by the cars",
      caption: `"Killed by the Cars. Supervisor T. A. McCormick of West Union, was struck by Erie train 18, at 8:30 o'clock Wednesday morning, near Hodgman's Mill, and instantly killed. … He was postmaster at Rexville, and was well known and highly respected throughout this section. Mr. McCormick was a brother of Mrs. Michael Dean, and a brother-in-law of Mrs. C. McCormick, both of Andover." Teresa (McCormick) Dean's brother. ${FULTON}`,
      kind: "newspaper",
      year: 1893,
      branch: "dean",
      personIds: ["teresa-m-mccormick"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201893/Andover%20NY%20News%201893%202278.pdf",
      sourceIds: ["src-andover-news-1893-ta-mccormick"],
      alt: "Front-page report that Supervisor T. A. McCormick of West Union, a brother of Mrs. Michael Dean, was killed by an Erie train.",
    }
  ),
  record(
    "1850_census_Greenwood_Steuben_p312_Patrick_McCormick_household_Tereza.jpg",
    {
      id: "snap-1850-census-greenwood-mccormick",
      title: "1850 census, Greenwood: Patrick McCormick's household",
      caption: `Greenwood, Steuben Co., p. 312, 17 Oct 1850: "Patrick McComick", farmer, born Ireland, with Harriet, John, Mary, Ann, Margaret, James, Monina, "Tereza", 8, Harriet and Theodore, 3. Likely Teresa with her parents and her brother Theodore. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1850,
      branch: "dean",
      personIds: [
        "teresa-m-mccormick",
        "patrick-mccormick",
        "harriet-mccormick",
      ],
      originalUrl:
        "https://archive.org/details/populationschedu0599unix/page/n154/mode/1up",
      sourceIds: ["src-1850-census-greenwood-mccormick"],
      alt: "Handwritten 1850 census rows for Patrick McCormick's household at Greenwood, including Tereza and Theodore.",
    }
  ),
  record(
    "1919_Hornell_Evening_Tribune_Times_p6_James_McCormick_funeral_Mack_James_Frank_Dean.jpg",
    {
      id: "snap-1919-hornell-tribune-james-mccormick",
      title: "Evening Tribune-Times, 26 Nov 1919: James McCormick's funeral",
      caption: `"Solemn requiem high mass was celebrated at Saint Marys church in Rexville on Saturday in honor of James McCormick … who died at his home in Greenwood on November 20th. Mr. McCormick was 78 years old. He was born in the town of Greenwood and had always lived there. … Among those from out of town who attended the funeral were: … Max, James and Frank Dean of Andover … and Mrs. Hattie Broderick … of Hornell." Teresa's brother; Frank Dean, his brothers and their sister Hattie were his nephews and niece. ${FULTON}`,
      kind: "newspaper",
      year: 1919,
      branch: "dean",
      personIds: ["teresa-m-mccormick", "frank-b-dean"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201919/Hornell%20NY%20Evening%20Tribune%20Times%201919%2001298_1.pdf",
      sourceIds: ["src-hornell-tribune-1919-james-mccormick"],
      alt: "Obituary and funeral report for James McCormick of Greenwood, listing Max, James and Frank Dean of Andover among the mourners.",
    }
  ),
  record(
    "1855_Griffiths_Valuation_Kilcommon_Erris_p24_Tristia_Deane_OMealy_and_Ballina.jpg",
    {
      id: "snap-1855-griffiths-kilcommon-deane-omealy",
      title: "Griffith's Valuation, Kilcommon (Erris), Mayo, 1855",
      caption: `Parish of Kilcommon, barony of Erris, printed 1855, p. 24: Deanes (Patrick, Michael, James, John) and O'Mealys (Michael, Anthony, Edmond) farming side by side in Tristia, next to Ballina townland. A lead for "Ballana, County Mayo", Anthony P. Dean's birthplace.`,
      kind: "record",
      year: 1855,
      branch: "dean",
      personIds: ["patrick-dean", "bridget-omalley"],
      originalUrl: "https://griffiths.librariesireland.ie/page/209032",
      sourceIds: ["src-griffiths-kilcommon-1855"],
      credit: "Griffith's Valuation (1855), courtesy of Libraries Ireland.",
      alt: "Printed valuation page listing Deane and O'Mealy occupiers in Tristia and the start of Ballina townland.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round three: the Hambletons, Lois's mother and the 1909 wedding    */
/* ------------------------------------------------------------------ */

const MURDOUGH_RECORDS_3: Array<SnapshotAsset> = [
  record(
    "1925_Erie_County_Independent_Jun18_Mrs_Charles_Kemp_and_daughter_Lois_Hambleton_dinner.jpg",
    {
      id: "snap-1925-erie-county-independent-kemp-lois",
      title:
        "Erie County Independent, 18 Jun 1925: Mrs. Charles Kemp and daughter Lois",
      caption: `"Mr. and Mrs. Carleton Hambleton, Mr. and Mrs. Pember Hambleton, Mr. and Mrs. George Wasson and Mrs. Charles Kemp and daughter Lois and Olive were dinner guests Sunday of Mr. and Mrs. Clarence Sweet of Buffalo. Mr. Charles Kemp is spending a month in Cleveland on business." The proof that Alice (Hambleton) Kemp was Lois's mother: she, Lois and Olive dine with Alice's parents, the Pember Hambletons. ${FULTON}`,
      kind: "newspaper",
      year: 1925,
      branch: "murdough-kemp",
      personIds: [
        "mother-of-lois-kemp",
        "lois-m-kemp",
        "pember-hambleton",
        "mrs-pember-hambleton",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2011/Hamburg%20NY%20Erie%20County%20Independent/Hamburg%20NY%20Erie%20County%20Independent%201923-1925%20Grayscale/Hamburg%20NY%20Erie%20County%20Independent%201923-1925%20Grayscale%20-%200954.pdf",
      sourceIds: ["src-erie-county-independent-1925-kemp"],
      alt: "Society item: the Hambletons and Mrs. Charles Kemp and daughter Lois and Olive were Sunday dinner guests of the Clarence Sweets.",
    }
  ),
  record(
    "1935_Buffalo_Courier_Express_p22_Pember_E_Hambleton_death_notice.jpg",
    {
      id: "snap-1935-courier-express-pember-hambleton",
      title: "Buffalo Courier-Express, 25 Apr 1935: Pember E. Hambleton",
      caption: `"HAMBLETON—At Orchard Park, N. Y., April 23, 1935, Pember E., husband of the late Minerva Atterbury Hambleton; father of Carlton E., Mrs. Alice Kemp, Mrs. Mildred C. Sweet and the late Raymond G. Hambleton; brother of Mrs. Nettie Belknap and Mrs. Olive Pinkel of Buffalo, N. Y. Funeral from the residence of his daughter, Mrs. Charles A. Kemp, 76 North Buffalo Street, Orchard Park, N. Y. … Deceased was a member of Zion Lodge No. 514, F. & A. M." ("Charles A." is a misprint for Charles W. Kemp.) ${FULTON}`,
      kind: "newspaper",
      year: 1935,
      branch: "murdough-kemp",
      personIds: [
        "pember-hambleton",
        "mrs-pember-hambleton",
        "mother-of-lois-kemp",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201935/Buffalo%20NY%20Courier%20Express%201935%20-%203813.pdf",
      sourceIds: ["src-pember-hambleton-1935"],
      alt: "Death notice of Pember E. Hambleton, husband of the late Minerva Atterbury Hambleton and father of Mrs. Alice Kemp.",
    }
  ),
  record(
    "1928_Buffalo_Evening_News_Jan24_Minerva_Atterbury_Hambleton_death_notice.jpg",
    {
      id: "snap-1928-evening-news-minerva-hambleton",
      title: "Buffalo Evening News, 24 Jan 1928: Minerva Atterbury Hambleton",
      caption: `"HAMBLETON—In Orchard Park, N. Y., Jan. 24, 1928, Minerva Atterbury, wife of Pember E. Hambleton, mother of Carlton E. Hambleton, Mrs. Charles W. Kemp and Mrs. Clarence W. Sweet. Funeral from the family residence Thursday afternoon at 2:30 o'clock." ${FULTON}`,
      kind: "newspaper",
      year: 1928,
      branch: "murdough-kemp",
      personIds: [
        "mrs-pember-hambleton",
        "pember-hambleton",
        "mother-of-lois-kemp",
      ],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201928/Buffalo%20NY%20Evening%20News%201928%20-%203324.pdf",
      sourceIds: ["src-minerva-hambleton-1928"],
      alt: "Death notice of Minerva Atterbury Hambleton, mother of Mrs. Charles W. Kemp.",
    }
  ),
  record("1937_Buffalo_Courier_Express_p1_Charles_W_Kemp_obituary.jpg", {
    id: "snap-1937-courier-express-charles-w-kemp-obituary",
    title: "Buffalo Courier-Express, 30 May 1937: Kemp rites Tuesday",
    caption: `"Funeral services for Charles W. Kemp, 64 years old, wallpaper dealer and salesman, will be held at 2 p. m. Tuesday in the family residence, 12 Harvard Place, Orchard Park. … Born in Buffalo, Mr. Kemp attended public schools here. His first job was with the Adam, Meldrum & Anderson Company. For the last 30 years, he has been connected with the Bailey Wallpaper Company, which has main offices in Cleveland, O. … Burial will be in Woodlawn Cemetery, Orchard Park." ${FULTON}`,
    kind: "newspaper",
    year: 1937,
    branch: "murdough-kemp",
    personIds: ["father-of-lois-kemp", "mother-of-lois-kemp", "lois-m-kemp"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201937/Buffalo%20NY%20Courier%20Express%201937%20-%204432.pdf",
    sourceIds: ["src-charles-w-kemp-obituary-1937"],
    alt: "News obituary of Charles W. Kemp, wallpaper salesman of Orchard Park, born in Buffalo.",
  }),
  record(
    "1940_Buffalo_Courier_Express_Aug8_Alice_M_Kemp_deaths_list_317_Abbott.jpg",
    {
      id: "snap-1940-courier-express-alice-kemp-deaths-list",
      title: "Buffalo Courier-Express, 8 Aug 1940: Alice M. Kemp, 317 Abbott",
      caption: `Deaths filed up to 7 Aug: "5—Alice M. Kemp, 59, 317 Abbott." She died at the home of her daughter Lois and son-in-law Robert Murdough. ${FULTON}`,
      kind: "newspaper",
      year: 1940,
      branch: "murdough-kemp",
      personIds: ["mother-of-lois-kemp", "lois-m-kemp"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201940/Buffalo%20NY%20Courier%20Express%201940%20-%205724.pdf",
      sourceIds: ["src-alice-kemp-deaths-list-1940"],
      alt: "Newspaper deaths list with the line Alice M. Kemp, 59, 317 Abbott.",
    }
  ),
  record(
    "1937_Buffalo_Courier_Express_Sep10_Carlton_E_Hambleton_obituary.jpg",
    {
      id: "snap-1937-courier-express-carlton-hambleton",
      title: "Buffalo Courier-Express, 10 Sep 1937: Carlton E. Hambleton",
      caption: `"Funeral services for Carlton E. Hambleton, former mayor of Orchard Park … Born in Websters Corners … He is survived by his wife, Mrs. Mattie Hoag Hambleton, and two sisters, Mrs. Alice Kemp and Mrs. Clarence Sweet, both of Orchard Park." Alice's brother. ${FULTON}`,
      kind: "newspaper",
      year: 1937,
      branch: "murdough-kemp",
      personIds: ["mother-of-lois-kemp", "pember-hambleton"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201937/Buffalo%20NY%20Courier%20Express%201937%20-%207320.pdf",
      sourceIds: ["src-hambleton-atterbury-notices"],
      alt: "News obituary of Carlton E. Hambleton, former mayor of Orchard Park, naming his sisters Mrs. Alice Kemp and Mrs. Clarence Sweet.",
    }
  ),
  record(
    "1934_Buffalo_Courier_Express_Jul25_Mary_E_Atterbury_death_notice.jpg",
    {
      id: "snap-1934-courier-express-mary-e-atterbury",
      title: "Buffalo Courier-Express, 25 Jul 1934: Mary E. Atterbury",
      caption: `"ATTERBURY—In Orchard Park, N. Y., July 23, 1934, Mary E., sister of Mrs. Jennie Boy and the late Matilda Atterbury, Mrs. Minerva Hambleton, Mrs. Harriet Smith and William Atterbury. Funeral services at the home of her niece, Mrs. Charles Kemp …" Minerva's sister. ${FULTON}`,
      kind: "newspaper",
      year: 1934,
      branch: "murdough-kemp",
      personIds: ["mrs-pember-hambleton", "mother-of-lois-kemp"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201934/Buffalo%20NY%20Courier%20Express%201934%20a%20-%201390.pdf",
      sourceIds: ["src-hambleton-atterbury-notices"],
      alt: "Death notice of Mary E. Atterbury, sister of Mrs. Minerva Hambleton, with the funeral at her niece Mrs. Charles Kemp's.",
    }
  ),
  record(
    "1946_Buffalo_Courier_Express_Orchard_Park_HS_class_of_1926_reunion_Mrs_Robert_Murdough.jpg",
    {
      id: "snap-1946-courier-express-ophs-class-1926",
      title:
        "Buffalo Courier-Express, 12 Jul 1946: Orchard Park High School Class of '26",
      caption: `"The 20th annual class reunion of the Class of '26 of Orchard Park High School will be held tomorrow evening … Mrs. Robert Loveland, chairman of activities, will be assisted by Mrs. Robert Murdough and Mrs. Raymond Dunbar." Likely Lois's class. ${FULTON}`,
      kind: "newspaper",
      year: 1946,
      branch: "murdough-kemp",
      personIds: ["lois-m-kemp"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201946/Buffalo%20NY%20Courier%20Express%201946%20-%203458.pdf",
      sourceIds: ["src-ophs-class-1926-reunion"],
      alt: "Society item on the Orchard Park High School Class of 1926 reunion, naming Mrs. Robert Murdough.",
    }
  ),
  record(
    "1909_Niagara_Falls_Gazette_Dec7_Roy_Murdough_Ruth_Wesley_marriage_license.jpg",
    {
      id: "snap-1909-niagara-gazette-murdough-wesley-licence",
      title: "Niagara Falls Gazette, 7 Dec 1909: Roy Murdough and Ruth Wesley",
      caption: `"MARRIAGE LICENSES. Marriage licenses were issued yesterday to … Mr. Roy Murdough of Galeton, Pa., and Miss Ruth Wesley of No. 101 Ferry avenue." ${FULTON}`,
      kind: "newspaper",
      year: 1909,
      branch: "murdough-kemp",
      personIds: ["roy-b-murdough-sr", "ruth-murdough"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%208/Niagara%20Falls%20NY%20Gazette/Niagara%20Falls%20NY%20Gazette%201909%20Aug-1910%20Jan%20Grayscale/Niagara%20Falls%20NY%20Gazette%201909%20Aug-1910%20Jan%20Grayscale%20-%200979.pdf",
      sourceIds: ["src-murdough-wesley-marriage-1909"],
      alt: "Marriage licence item: Roy Murdough of Galeton, Pa., and Miss Ruth Wesley of 101 Ferry Avenue.",
    }
  ),
  record(
    "1909_NYS_Marriage_Index_Grooms_p6267_Roy_Murdough_Niagara_Falls.jpg",
    {
      id: "snap-1909-ny-marriage-index-murdough",
      title: "NY State Marriage Index 1909: Roy Murdough, Niagara Falls",
      caption: `Grooms, p. 6267: "MURDOUCH ROY | NIAGRA F | WESL | 12 6 | 19222": married at Niagara Falls on 6 Dec 1909 to a bride whose surname begins Wesl-. Image: Reclaim The Records, via archive.org.`,
      kind: "marriage-index",
      year: 1909,
      branch: "murdough-kemp",
      personIds: ["roy-b-murdough-sr", "ruth-murdough"],
      originalUrl:
        "https://archive.org/details/New_York_State_Marriage_Index_1909_Grooms/page/n432/mode/1up",
      sourceIds: ["src-murdough-wesley-marriage-1909"],
      alt: "Typed marriage index row for Roy Murdouch, Niagara Falls, 6 December, certificate 19222.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round three: the 1865 census proves Oliver's parents               */
/* ------------------------------------------------------------------ */

const GREENE_RECORDS_3: Array<SnapshotAsset> = [
  record(
    "1865_NY_State_Census_Willing_p13_Samuel_Green_household_son_Oliver_M_and_Isaac_Dickenson_daughter_Eunice_F.jpg",
    {
      id: "snap-1865-ny-census-willing-greens-dickinsons",
      title: "1865 NY state census, Willing: the Greens and the Dickinsons",
      caption: `Page 13, 14 Jun 1865: "Samuel Green, 40 … Farmer"; "Ruth green, 41, wife"; "William R Green, 18, Son … In the Army"; "Sarah S Green, 16, Daught"; "Oliver M Green, 13, Son"; "Abigal G Green, 12, Daugh, Wis". Next house: "Isaac Dickenson, 28, Steuben, Farmer"; "Harriet M Dickenson, 23, wife"; "Eunice F Dickenson, 11/12, Daugh". Oliver's parents, and his future wife as a baby next door.`,
      kind: "census",
      year: 1865,
      branch: "green-kieff",
      personIds: [
        "oliver-montrose-green",
        "samuel-green",
        "ruth-eudy",
        "eunice-f-dickinson",
        "isaac-dickinson",
        "harriet-m-dickinson",
      ],
      originalUrl:
        "http://gallery2.alleganyhistory.org/gallery/Census%20Pages/1865%20Census/1865%20Census-Towns%20P-Z/Willing/Willing_389.jpg",
      sourceIds: ["src-1865-ny-census-willing"],
      credit: "Allegany County Historical Society census gallery.",
      alt: "Handwritten 1865 state census rows: Samuel Green's household with son Oliver M., and Isaac Dickenson's with daughter Eunice F.",
    }
  ),
  record(
    "1880_US_Census_Willing_ED29_p8-9_Samuel_Green_son_Oliver_M_daughter-in-law_Eunice_and_Harriet_Rogers_stepson_George_Dickinson.jpg",
    {
      id: "snap-1880-census-willing-greens",
      title:
        "1880 census, Willing: Oliver M., son, and Eunice, daughter-in-law",
      caption: `ED 29, 4 Jun 1880: Samuel Green, 55; Ruth, 56, wife; Oliver M., son, married within the year; and Eunice, 16, "Daughter in law". Next door: John and Harriett Rogers, with "Step Son" George Dickinson, 13. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1880,
      branch: "green-kieff",
      personIds: [
        "samuel-green",
        "ruth-eudy",
        "oliver-montrose-green",
        "eunice-f-dickinson",
        "harriet-m-dickinson",
      ],
      originalUrl: "https://archive.org/details/10thcensus0810unit/page/n84",
      sourceIds: ["src-census-willing-1870-1880"],
      alt: "Handwritten 1880 census rows for Samuel Green's household and the Rogers family next door.",
    }
  ),
  record(
    "1870_US_Census_Willing_pp2_and_12_Samuel_Green_household_Oliver_M_and_Harriet_Dickerson_with_Eunice.jpg",
    {
      id: "snap-1870-census-willing-greens",
      title:
        "1870 census, Willing: Samuel Green's household and Harriet Dickerson",
      caption: `Samuel Green, Ruth, Oliver M., 19, and Abigal, 17 (born Wisconsin); and, on page 12, "Dickerson, Harriet, 28, Domestic Servt", with Eunice, 5, and George, 2. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1870,
      branch: "green-kieff",
      personIds: [
        "samuel-green",
        "ruth-eudy",
        "oliver-montrose-green",
        "eunice-f-dickinson",
        "harriet-m-dickinson",
      ],
      originalUrl:
        "https://archive.org/details/populationschedu0905unit/page/n464",
      sourceIds: ["src-census-willing-1870-1880"],
      alt: "Handwritten 1870 census rows for the Green household and for Harriet Dickerson with Eunice and George.",
    }
  ),
  record(
    "1890_Belmont_Dispatch_19_Aug_A_Fiendish_Attempt_dynamite_at_Samuel_Green_house_Beach_Hill_Willing.jpg",
    {
      id: "snap-1890-belmont-dispatch-samuel-green",
      title:
        "Belmont Dispatch, 19 Aug 1890: a dynamite cartridge at Samuel Green's",
      caption: `"A Fiendish Attempt. On Monday morning the attention of Samuel Green who lives on Beach Hill, town of Willing, was called by his wife to a peculiar looking article … a dynamite cartridge filled with three pounds of the fearful explosive." The fuse had burned and the cap exploded, but the charge failed. ${FULTON}`,
      kind: "newspaper",
      year: 1890,
      branch: "green-kieff",
      personIds: ["samuel-green"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Belmont%20NY%20Dispatch/Belmont%20NY%20Weekly%20Dispatch%201889-1913/Belmont%20NY%20Weekly%20Dispatch%201889-1913%20-%200216.pdf",
      sourceIds: ["src-belmont-dispatch-1890-samuel-green"],
      alt: "Newspaper item about a failed dynamite attack on Samuel Green's house on Beech Hill, Willing.",
    }
  ),
  record(
    "1927_NY_State_Marriage_Index_Eunice_Dickinson_and_William_E_Windsor_15_Jun_West_Union_cert_13310.jpg",
    {
      id: "snap-1927-ny-marriage-index-windsor-dickinson",
      title:
        "NY State Marriage Index 1927: Eunice Dickinson and William E. Windsor",
      caption: `"Dickinson, Eunice, 15 Jun, W. Union, 13310" and "Windsor, William E., 15 Jun, W. Union, 13310": Eunice's second marriage, indexed under her maiden name. Image: Reclaim The Records, via archive.org.`,
      kind: "marriage-index",
      year: 1927,
      branch: "green-kieff",
      personIds: ["eunice-f-dickinson"],
      originalUrl:
        "https://archive.org/details/New_York_State_Marriage_Index_1927/page/n396",
      sourceIds: ["src-ny-marriage-index-1927-windsor"],
      alt: "Typed marriage index rows for Eunice Dickinson and William E. Windsor, 15 June, West Union, certificate 13310.",
    }
  ),
  record(
    "1955_NY_State_Death_Index_p2772_Eunice_Windsor_Wellsville_age_90_11_Jan_cert_298.jpg",
    {
      id: "snap-1955-death-index-eunice-windsor",
      title: "NY State Death Index 1955: Eunice Windsor, Wellsville",
      caption: `"WINDSOR | EUNICE | WELLSVILL | 90 | … | 1 11 | 298": Eunice (Dickinson) Green Windsor died at Wellsville on 11 Jan 1955, aged 90. Image: Reclaim The Records, via archive.org.`,
      kind: "death-index",
      year: 1955,
      branch: "green-kieff",
      personIds: ["eunice-f-dickinson"],
      originalUrl:
        "https://archive.org/details/New_York_State_Death_Index_1955/page/n1762",
      sourceIds: ["src-ny-death-index-1955-windsor"],
      alt: "Typed death index row for Eunice Windsor, Wellsville, age 90, certificate 298.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round three: Harry Davis proven; the Clarkes of Burns              */
/* ------------------------------------------------------------------ */

const DAVIS_RECORDS_3: Array<SnapshotAsset> = [
  record("1903_Canaseraga_Times_Clarke_Davis_wedding_St_Marys.jpg", {
    id: "snap-1903-canaseraga-times-clarke-davis-wedding",
    title:
      "Canaseraga Times, 24 Apr 1903: Kathryn H. Clarke marries Harry Davis",
    caption: `"—Married, at St. Mary's church, Wednesday morning, by Rev. Frank Meyer, Miss Kathryn H. Clarke and Mr. Harry Davis, both of Burns. The best man was M. H. Fitzgerald of Hornellsville and Mae Irene Clarke acted as bride's maid." ${FULTON}`,
    kind: "newspaper",
    year: 1903,
    branch: "dean",
    personIds: ["kathryn-davis", "father-of-irene-davis"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201901-1903/Canaseraga%20NY%20Times%201901-1903%20-%200417.pdf",
    sourceIds: ["src-canaseraga-times-1903-clarke-davis-wedding"],
    alt: "Wedding notice: Miss Kathryn H. Clarke and Mr. Harry Davis, both of Burns, married at St. Mary's church.",
  }),
  record("1903_NY_Marriage_Index_p169_Clarke_Kathryn_H_Canaseraga_7091.jpg", {
    id: "snap-1903-ny-marriage-index-clarke",
    title: "NY State Marriage Index 1903: Clarke, Kathryn H.",
    caption: `"Clarke, Kathryn H., 22 Apr, Canaseraga, 7091." Image: Reclaim The Records, via archive.org.`,
    kind: "marriage-index",
    year: 1903,
    branch: "dean",
    personIds: ["kathryn-davis"],
    originalUrl:
      "https://archive.org/details/New_York_State_Marriage_Index_1903/page/n171/mode/1up",
    sourceIds: ["src-ny-marriage-index-1903-davis-clarke"],
    alt: "Typed marriage index row for Kathryn H. Clarke, Canaseraga, certificate 7091.",
  }),
  record("1903_NY_Marriage_Index_p227_Davis_Harry_Canaseraga_7091.jpg", {
    id: "snap-1903-ny-marriage-index-davis",
    title: "NY State Marriage Index 1903: Davis, Harry",
    caption: `"Davis, Harry, 22 Apr, Canaseraga, 7091": the same certificate as Kathryn H. Clarke's. Image: Reclaim The Records, via archive.org.`,
    kind: "marriage-index",
    year: 1903,
    branch: "dean",
    personIds: ["father-of-irene-davis"],
    originalUrl:
      "https://archive.org/details/New_York_State_Marriage_Index_1903/page/n230/mode/1up",
    sourceIds: ["src-ny-marriage-index-1903-davis-clarke"],
    alt: "Typed marriage index row for Harry Davis, Canaseraga, certificate 7091.",
  }),
  record(
    "1923_Corning_Evening_Leader_p10_Kathryn_Davis_granted_separation_from_Harry_Davis.jpg",
    {
      id: "snap-1923-corning-leader-davis-separation",
      title:
        "Corning Evening Leader, 23 May 1923: Kathryn Davis granted a separation",
      caption: `"In supreme court in Hornell this morning, Kathryn Davis, of Hornell was granted a separation from her husband Harry Davis. They were married at Canaseraga in 1903 and have three children. Davis and his wife have not been living together since 1919 when Mrs. Davis alleged, he had left her. She was awarded $12.50 a week alimony and the custody of her three children." ${FULTON}`,
      kind: "newspaper",
      year: 1923,
      branch: "dean",
      personIds: ["kathryn-davis", "father-of-irene-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2011/Corning%20NY%20Evening%20%20Leader/Corning%20NY%20Evening%20%20Leader%201923%20%20Grayscale/Corning%20NY%20Evening%20%20Leader%201923%20%20Grayscale%20-%201017.pdf",
      sourceIds: ["src-corning-leader-1923-davis-separation"],
      alt: "Court news: Kathryn Davis of Hornell granted a separation from her husband Harry Davis, married at Canaseraga in 1903.",
    }
  ),
  record(
    "1930_Wayland_Register_p1_Mrs_Elizabeth_Clark_obituary_mother_of_Kathryn_Davis.jpg",
    {
      id: "snap-1930-wayland-register-elizabeth-clark",
      title: "Wayland Register, 22 May 1930: Mrs. Elizabeth Clark",
      caption: `"Mrs. Elizabeth Clark died at her home, 203 East Naples street, Tuesday evening, May 20th, after several months' illness. She was born in Queens county, Ireland, January 1, 1848. Immigrating to this country at the age of fourteen, she has always lived in New York state. … Mrs. Clark was the mother of twelve children, nine of whom are living. They are James Clark and Mrs. Kathryn Davis of Hornell, Elizabeth Clark and Mrs. Mary Hargrove of Rochester, Mrs. Anna Welch of Buffalo, Michael Clark of Canaseraga, Mrs. Burt Wallace and Mrs. Dorr Swick of Wayland and Francis Clark at home." ${FULTON}`,
      kind: "newspaper",
      year: 1930,
      branch: "dean",
      personIds: ["elizabeth-cleary", "kathryn-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Wayland%20NY%20Register/Wayland%20NY%20Register%201928-1931/Wayland%20NY%20Register%201928-1931%20-%200634.pdf",
      sourceIds: ["src-wayland-register-1930-elizabeth-clark"],
      alt: "Obituary of Mrs. Elizabeth Clark, born in Queens County, Ireland, naming her daughter Mrs. Kathryn Davis of Hornell.",
    }
  ),
  record(
    "1931_Hornell_Evening_Tribune_Times_p5_Viola_Peterson_Davis_obituary.jpg",
    {
      id: "snap-1931-hornell-tribune-viola-davis",
      title: "Evening Tribune-Times, 28 Sep 1931: Mrs. Viola Peterson Davis",
      caption: `"Mrs. Viola Peterson Davis, 76 years old, mother of Ira Davis of Fremont, died there Sunday after a long period of ill health. … Her sons, Ira of Fremont and Harry of Lansing, Mich., six grandchildren; two great grandchildren and a sister, Mrs. Del F[a]ssett of Canaseraga, survive." ${FULTON}`,
      kind: "newspaper",
      year: 1931,
      branch: "dean",
      personIds: ["viola-peterson", "father-of-irene-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201931/Hornell%20NY%20Evening%20Tribune%20Times%201931%2001343_2.pdf",
      sourceIds: ["src-hornell-tribune-1931-viola-davis"],
      alt: "Obituary of Mrs. Viola Peterson Davis, 76, naming her sons Ira of Fremont and Harry of Lansing, Michigan.",
    }
  ),
  record("1901_Canaseraga_Times_Burns_No2_Moses_and_Harry_Davis.jpg", {
    id: "snap-1901-canaseraga-times-moses-harry-davis",
    title: "Canaseraga Times, 30 Aug 1901: Moses and Harry Davis at Burns",
    caption: `Burns No. 2 column: "Harry Davis was on the sick list last week … Mr. and Mrs. Moses Davis and Harry Davis attended the Davis re-union last week at Glenwood. A good time was enjoyed by about one hundred, it being the sixth re-union." ${FULTON}`,
    kind: "newspaper",
    year: 1901,
    branch: "dean",
    personIds: ["moses-a-davis", "viola-peterson", "father-of-irene-davis"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201901-1903/Canaseraga%20NY%20Times%201901-1903%20-%200073.pdf",
    sourceIds: ["src-canaseraga-times-davis-clark-burns"],
    alt: "Country column items about Moses Davis and his son Harry Davis of Burns.",
  }),
  record("1904_Canaseraga_Times_Burns_Harry_Davis_moved_to_Hornellsville.jpg", {
    id: "snap-1904-canaseraga-times-harry-davis-moved",
    title: "Canaseraga Times, 27 May 1904: the Davises move to Hornellsville",
    caption: `Burns column: "Mr. and Mrs. Harry Davis have moved to Hornellsville." ${FULTON}`,
    kind: "newspaper",
    year: 1904,
    branch: "dean",
    personIds: ["father-of-irene-davis", "kathryn-davis"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201903-1905/Canaseraga%20NY%20Times%201903-1905%20-%200234.pdf",
    sourceIds: ["src-canaseraga-times-davis-clark-burns"],
    alt: "One-line item: Mr. and Mrs. Harry Davis have moved to Hornellsville.",
  }),
  record(
    "1907-09_Canaseraga_Times_Burns_Mr_and_Mrs_Harry_Davis_visiting_her_sister_Mrs_B_E_Wallace.jpg",
    {
      id: "snap-1908-canaseraga-times-davis-wallace",
      title:
        "Canaseraga Times, about 1907–09: visiting her sister, Mrs. B. E. Wallace",
      caption: `Burns column: "Mr. and Mrs. Harry Davis of Hornell are visiting her sister, Mrs. B. E. Wallace." ${FULTON}`,
      kind: "newspaper",
      year: 1908,
      branch: "dean",
      personIds: ["father-of-irene-davis", "kathryn-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201907-1909/Canaseraga%20NY%20Times%201907-1909%20sp%20-%200803.pdf",
      sourceIds: ["src-canaseraga-times-davis-clark-burns"],
      alt: "Country column item: Mr. and Mrs. Harry Davis of Hornell visiting her sister.",
    }
  ),
  record("1899_Canaseraga_Times_Mrs_Michael_Clark_of_Burns_house_fire.jpg", {
    id: "snap-1899-canaseraga-times-mrs-michael-clark-fire",
    title: "Canaseraga Times, 17 Nov 1899: Mrs. Michael Clark's house burns",
    caption: `"Sunday evening about six o'clock the residence of Mrs. Michael Clark, of Burns, was entirely destroyed by fire, together with nearly all its contents." Likely Kathryn's widowed mother. ${FULTON}`,
    kind: "newspaper",
    year: 1899,
    branch: "dean",
    personIds: ["elizabeth-cleary", "michael-clarke"],
    originalUrl:
      "https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201899-1901/Canaseraga%20NY%20Times%201899-1901%20-%200117.pdf",
    sourceIds: ["src-canaseraga-times-davis-clark-burns"],
    alt: "Local item reporting that the residence of Mrs. Michael Clark of Burns burned.",
  }),
  record(
    "1907_Steuben_Farmers_Advocate_Howard_Mrs_Moses_Davis_formerly_Viola_Peterson_of_this_place.jpg",
    {
      id: "snap-1907-steuben-advocate-viola-peterson-howard",
      title:
        "Steuben Farmers' Advocate, 25 Sep 1907: formerly Miss Viola Peterson",
      caption: `Howard column: "Mr. and Mrs. Moses Davis, of Hornell, was shaking hands with quite a few of his old friends here Saturday. Mrs. Davis was formerly Miss Viola Peterson, of this place but she has not been here for a number of years." ${FULTON}`,
      kind: "newspaper",
      year: 1907,
      branch: "dean",
      personIds: ["viola-peterson", "moses-a-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Bath%20NY%20Stuben%20Advocate/Bath%20NY%20Farmers%20Advocate%201907-1909/Bath%20NY%20Farmers%20Advocate%201907-1909%20-%200171.pdf",
      sourceIds: ["src-steuben-advocate-1907-viola-peterson"],
      alt: "Howard correspondence: Mrs. Moses Davis was formerly Miss Viola Peterson of this place.",
    }
  ),
  record(
    "1975_Genesee_Country_Express_p4_Mrs_Dorr_May_Swick_obituary_sister_Kathryn_Davis.jpg",
    {
      id: "snap-1975-genesee-express-swick-obituary",
      title: "Genesee Country Express, 31 Jul 1975: Mrs. Dorr W. Swick",
      caption: `"Mrs. Dorr (May) Swick, formerly of 7 Water St., in Wayland, died Friday (July 25, 1975) … She was 89. … a sister, Mrs. Kathryn Davis of Hornell". Kathryn's sister and 1903 bridesmaid. ${FULTON}`,
      kind: "newspaper",
      year: 1975,
      branch: "dean",
      personIds: ["kathryn-davis"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Dansville%20NY%20Genesee%20County%20Express/Dansville%20NY%20Genesee%20County%20Express%201975/Dansville%20NY%20Genesee%20County%20Express%201975%20-%200509.pdf",
      sourceIds: ["src-swick-obituary-1975"],
      alt: "Obituary of Mrs. Dorr (May) Swick naming her sister Mrs. Kathryn Davis of Hornell.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round three: the McGills, Hamiltons and McAuliffes in the census   */
/* ------------------------------------------------------------------ */

const KIEFF_RECORDS_3: Array<SnapshotAsset> = [
  record(
    "1900_US_Census_West_Union_ED114_sheet6A_William_McGill_widower_b1831_Ireland.jpg",
    {
      id: "snap-1900-census-west-union-william-mcgill",
      title: "1900 census, West Union: William McGill, widower, born 1831",
      caption: `ED 114, sheet 6A, 13 Jun 1900: "McGill William, Head, Nov 1831, 68, Wd, Ireland … 1855, 45, Na, Farmer", with William Jr. and Rose. James McGill's father, alive and widowed in 1900. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1900,
      branch: "green-kieff",
      personIds: ["william-mcgill"],
      originalUrl:
        "https://archive.org/details/12thcensusofpopu1164unit/page/n630/mode/1up",
      sourceIds: ["src-census-west-union-mcgill"],
      alt: "Handwritten 1900 census rows for William McGill, widower, born November 1831 in Ireland, with his son and daughter.",
    }
  ),
  record(
    "1880_US_Census_West_Union_ED199_p15_McGill_William_Mary_sons_John_James_William_Rosetta.jpg",
    {
      id: "snap-1880-census-west-union-mcgill",
      title: "1880 census, West Union: William and Mary McGill and family",
      caption: `ED 199, p. 15: William, 47, farmer, and Mary, 47, both born in Ireland, with John, 20, James, 18, William, 16, and Rosetta, 12. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1880,
      branch: "green-kieff",
      personIds: ["william-mcgill", "mary-a-mcgill", "james-j-mcgill"],
      originalUrl:
        "https://archive.org/details/10thcensus0934unit/page/n469/mode/1up",
      sourceIds: ["src-census-west-union-mcgill"],
      alt: "Handwritten 1880 census rows for the McGill household of West Union.",
    }
  ),
  record(
    "1870_US_Census_West_Union_pp20-21_McGill_William_Mary_A_and_children.jpg",
    {
      id: "snap-1870-census-west-union-mcgill",
      title: "1870 census, West Union: William and Mary A. McGill",
      caption: `pp. 20–21: William McGill, 35, farmer, and "Mary A.", 34, both born in Ireland, with John, James, William, Rosetta and a daughter born in April 1870. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1870,
      branch: "green-kieff",
      personIds: ["william-mcgill", "mary-a-mcgill", "james-j-mcgill"],
      originalUrl:
        "https://archive.org/details/populationschedu1096unit/page/n516/mode/1up",
      sourceIds: ["src-census-west-union-mcgill"],
      alt: "Handwritten 1870 census rows for William and Mary A. McGill and their children, across a page break.",
    }
  ),
  record(
    "1880_US_Census_West_Union_ED199_p21_Hamilton_Dennis_Margaret_daughter_Rosanna.jpg",
    {
      id: "snap-1880-census-west-union-hamilton",
      title: "1880 census, West Union: Dennis and Margaret Hamilton",
      caption: `ED 199, p. 21: "Hamilton Denis, 55", farmer, and Margaret, 55, both born in Ireland, with Catherine, 19, Rosanna, 16, and Francis, 14. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1880,
      branch: "green-kieff",
      personIds: ["dennis-hamilton", "margaret-mckendry", "rose-anne-hamilton"],
      originalUrl:
        "https://archive.org/details/10thcensus0934unit/page/n475/mode/1up",
      sourceIds: ["src-1880-census-west-union-hamilton-kieff"],
      alt: "Handwritten 1880 census rows for Dennis and Margaret Hamilton with Rosanna.",
    }
  ),
  record(
    "1880_US_Census_West_Union_ED199_p5_Kieff_Mary_widow_son_John_D_and_Michael_household.jpg",
    {
      id: "snap-1880-census-west-union-kieff",
      title:
        "1880 census, West Union: the widowed Mary Kieff and Michael's family",
      caption: `ED 199, p. 5: "Kieff Mary, 70", widowed, born Ireland, with "John D, 46, Son"; next door "Kieffe Michael, 37", Mary, 32, and their children Gertrude, Stephen J., William, Frank and Mary. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1880,
      branch: "green-kieff",
      personIds: ["mary-dunne", "michael-okieff", "mary-c-mcauliffe"],
      originalUrl:
        "https://archive.org/details/10thcensus0934unit/page/n459/mode/1up",
      sourceIds: ["src-1880-census-west-union-hamilton-kieff"],
      alt: "Handwritten 1880 census rows for the widow Mary Kieff with her son John D. and Michael Kieffe's household.",
    }
  ),
  record(
    "1860_US_Census_Eldred_McKean_PA_p87_McAuliff_Michael_Bridget_daughter_Mary_and_Michael_Doyle_Helen.jpg",
    {
      id: "snap-1860-census-eldred-mcauliffe",
      title: "1860 census, Eldred Twp., Pa.: Michael and Bridget McAuliff",
      caption: `p. 87: Michael McAuliff, 40, farmer, and Bridget, 35, both born in Ireland, with nine children including Mary, 11; Michael and Helen (O'Keeffe) Doyle two doors away. Image: National Archives, via archive.org.`,
      kind: "census",
      year: 1860,
      branch: "green-kieff",
      personIds: ["michael-mcauliffe", "bridget-regan", "mary-c-mcauliffe"],
      originalUrl:
        "https://archive.org/details/populationschedu1138unix/page/n99/mode/1up",
      sourceIds: ["src-1860-census-eldred-mcauliffe"],
      alt: "Handwritten 1860 census rows for the McAuliff and Doyle households in Eldred Township.",
    }
  ),
  record(
    "1887_12_29_Canisteo_Times_deed_Harden_to_Mary_A_McGill_West_Union_10_acres.jpg",
    {
      id: "snap-1887-canisteo-times-mary-a-mcgill-deed",
      title: "Canisteo Times, 29 Dec 1887: ten acres to Mary A. McGill",
      caption: `Real-estate transfers: "West Union.—Mr. Harden to Mary A. McGill, 10 acres, $344.13." ${FULTON}`,
      kind: "newspaper",
      year: 1887,
      branch: "green-kieff",
      personIds: ["mary-a-mcgill"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201886-1888/Canisteo%20NY%20Times%201886-1888%20-%200414.pdf",
      sourceIds: ["src-mcgill-mcauliffe-newspapers-1887-1900"],
      alt: "Transfers column: Mr. Harden to Mary A. McGill, 10 acres.",
    }
  ),
  record(
    "1892_07_18_Bath_Steuben_Advocate_JJ_McGill_of_Rexville_opens_restaurant_in_Hornellsville.jpg",
    {
      id: "snap-1892-steuben-advocate-jj-mcgill-restaurant",
      title: "Steuben Advocate, 18 Jul 1892: J. J. McGill opens a restaurant",
      caption: `"J. J. McGill of Rexville, has opened a restaurant in Hornellsville." ${FULTON}`,
      kind: "newspaper",
      year: 1892,
      branch: "green-kieff",
      personIds: ["james-j-mcgill"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2023/Bath%20NY%20Stuben%20Advocate/Bath%20NY%20Stuben%20Advocate%201892-1894/Bath%20NY%20Stuben%20Advocate%201892-1894%20-%200105.pdf",
      sourceIds: ["src-mcgill-mcauliffe-newspapers-1887-1900"],
      alt: "Local item: J. J. McGill of Rexville has opened a restaurant in Hornellsville.",
    }
  ),
  record(
    "c1900_03_Whitesville_Allegany_County_News_JJ_McGill_from_Rexville_rents_Clark_White_farm.jpg",
    {
      id: "snap-1900-allegany-news-jj-mcgill-farm",
      title: "Allegany County News, about Mar 1900: J. J. McGill rents a farm",
      caption: `"J. J. McGill from Rexville has rented the farm of Clark White on West Main street and has moved into the house vacated by Lee Tucker." ${FULTON}`,
      kind: "newspaper",
      year: 1900,
      branch: "green-kieff",
      personIds: ["james-j-mcgill"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201897-1900/Whitesville%20NY%20News%201897-1900%20-%200498.pdf",
      sourceIds: ["src-mcgill-mcauliffe-newspapers-1887-1900"],
      alt: "Local item: J. J. McGill from Rexville has rented the farm of Clark White.",
    }
  ),
  record(
    "c1900_08_Whitesville_Allegany_County_News_Mrs_Michael_McAuliff_falls_at_daughter_Mrs_John_Ryans_Coudersport.jpg",
    {
      id: "snap-1900-allegany-news-mrs-mcauliff-fall",
      title: "Allegany County News, Aug 1900: Mrs. Michael McAuliff's fall",
      caption: `"Mrs. Michael McAuliff who resides with her daughter, Mrs. John Ryan of Coudersport, fell down stairs at their residence early last Tuesday morning, and suffered a bad fracture of both arms and her right leg. Dr. O. T. Ellison relieved her sufferings as much as possible but it is doubtful if she recovers as she is 78 years of age." She died on 7 Sep 1900. ${FULTON}`,
      kind: "newspaper",
      year: 1900,
      branch: "green-kieff",
      personIds: ["bridget-regan"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201900-1902/Whitesville%20NY%20News%201900-1902%20-%200078.pdf",
      sourceIds: ["src-mcgill-mcauliffe-newspapers-1887-1900"],
      alt: "News item: Mrs. Michael McAuliff, 78, badly hurt in a fall at her daughter's home in Coudersport.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Round three: Donato's birth and first marriage                     */
/* ------------------------------------------------------------------ */

const MAULUCCI_RECORDS_3: Array<SnapshotAsset> = [
  record(
    "1851_Accadia_Nati_act37_Donato_Maulucci_margin_and_parents_closeup.jpg",
    {
      id: "snap-1851-accadia-donato-birth-closeup",
      title:
        "Accadia, 1851: Donato Maulucci's birth act, with his 1896 marriage in the margin",
      caption: `Act no. 37, 3 Mar 1851. Margin: "Addì 6 gennaio 96 il controscritto si coniugò con Zannella Rosa" (on 6 Jan 1896 the person named opposite married Rosa Zannella). The act: Michele Maulucci, 34, shepherd, presented a boy born to him and "Maria Danza sua moglie legittima, d'anni trentotto". Image: Antenati, Archivio di Stato di Avellino.`,
      kind: "record",
      year: 1851,
      branch: "maulucci-pelosi",
      personIds: ["donato-tony-maulucci", "michele-maulucci", "maria-danza"],
      originalUrl:
        "https://antenati.cultura.gov.it/ark:/12657/an_ua347539/LmqovWa",
      sourceIds: ["src-accadia-1851-donato-birth"],
      alt: "Close-up of a handwritten 1851 birth act with a later marginal note of the 1896 marriage.",
    }
  ),
  record("1851_Accadia_Nati_act37_Donato_Maulucci_birth.jpg", {
    id: "snap-1851-accadia-donato-birth",
    title: "Accadia, 1851: birth act of Donato Maulucci (whole act)",
    caption: `Accadia births 1851, act no. 37 (Fol. 37), on the printed form of the Kingdom of the Two Sicilies, with the baptism notation of the same day in the right column. Image: Antenati, Archivio di Stato di Avellino.`,
    kind: "record",
    year: 1851,
    branch: "maulucci-pelosi",
    personIds: ["donato-tony-maulucci", "michele-maulucci", "maria-danza"],
    originalUrl:
      "https://antenati.cultura.gov.it/ark:/12657/an_ua347539/LmqovWa",
    sourceIds: ["src-accadia-1851-donato-birth"],
    alt: "Handwritten 1851 Italian civil birth record on a printed form.",
  }),
  record("1875_Accadia_Matrimoni_act41_spouses_and_parents_closeup.jpg", {
    id: "snap-1875-accadia-donato-maria-teresa-marriage-closeup",
    title: "Accadia, 1875: Donato Maulucci marries Maria Teresa Marinaccio",
    caption: `Act no. 41, 6 Nov 1875: "Donato Maulucci, di anni ventiquattro, pastore … figlio di Michele … e di Maria Danza" and "Maria Teresa Marinaccio, di anni venti, giornaliera … figlia di Giuseppe … e di Concetta Paoletta". Paul's parents' wedding. Image: Antenati, Archivio di Stato di Foggia.`,
    kind: "record",
    year: 1875,
    branch: "maulucci-pelosi",
    personIds: [
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
      "michele-maulucci",
      "maria-danza",
      "giuseppe-marinaccio",
      "concetta-paoletta",
    ],
    originalUrl:
      "https://antenati.cultura.gov.it/ark:/12657/an_ua36024979/wXOdOm1",
    sourceIds: ["src-accadia-1875-donato-maria-teresa-marriage"],
    alt: "Close-up of handwritten lines naming Donato Maulucci, Maria Teresa Marinaccio and their parents.",
  }),
  record(
    "1875_Accadia_Matrimoni_act41_Donato_Maulucci_Maria_Teresa_Marinaccio_marriage.jpg",
    {
      id: "snap-1875-accadia-donato-maria-teresa-marriage",
      title: "Accadia, 1875: marriage act no. 41 (whole act)",
      caption: `The whole marriage act of Donato Maulucci and Maria Teresa Marinaccio, Accadia, 6 Nov 1875; banns on 22 and 29 Aug 1875; the spouses could not write. Image: Antenati, Archivio di Stato di Foggia.`,
      kind: "record",
      year: 1875,
      branch: "maulucci-pelosi",
      personIds: ["donato-tony-maulucci", "maria-teresa-marinaccio"],
      originalUrl:
        "https://antenati.cultura.gov.it/ark:/12657/an_ua36024979/wXOdOm1",
      sourceIds: ["src-accadia-1875-donato-maria-teresa-marriage"],
      alt: "Handwritten 1875 Italian civil marriage record on a printed form.",
    }
  ),
  record("1878_Accadia_Nati_act178_Michele_Maulucci_birth.jpg", {
    id: "snap-1878-accadia-michele-maulucci-birth",
    title: "Accadia, 1878: birth act of Michele Maulucci, Paul's brother",
    caption: `Act no. 178, 16 Oct 1878: Donato Maulucci, 27, cowherd, reported that at via Palazzo no. 27 "da Maria Teresa Marinaccio sua moglie, di anni ventitre" a boy, Michele, was born. A witness was Giuseppe Marinaccio, 60. Donato signed. Image: Antenati, Archivio di Stato di Foggia.`,
    kind: "record",
    year: 1878,
    branch: "maulucci-pelosi",
    personIds: [
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
      "giuseppe-marinaccio",
    ],
    originalUrl:
      "https://antenati.cultura.gov.it/ark:/12657/an_ua36024949/LN4qyMJ",
    sourceIds: ["src-accadia-1877-1878-maulucci-births"],
    alt: "Handwritten 1878 Italian civil birth record for Michele Maulucci.",
  }),
  record("1877_Accadia_Nati_act38_Maria_Maulucci_birth.jpg", {
    id: "snap-1877-accadia-maria-maulucci-birth",
    title: "Accadia, 1877: birth act of Maria Maulucci, Paul's elder sister",
    caption: `Act no. 38, 16 Feb 1877: Donato Maulucci, pastore, reported the birth of a girl, Maria, to "Maria Teresa Marinaccio sua moglie, di anni ventidue". Image: Antenati, Archivio di Stato di Foggia.`,
    kind: "record",
    year: 1877,
    branch: "maulucci-pelosi",
    personIds: ["donato-tony-maulucci", "maria-teresa-marinaccio"],
    originalUrl:
      "https://antenati.cultura.gov.it/ark:/12657/an_ua36024948/5xk32jO",
    sourceIds: ["src-accadia-1877-1878-maulucci-births"],
    alt: "Handwritten 1877 Italian civil birth record for Maria Maulucci.",
  }),
]

/* ------------------------------------------------------------------ */
/* Round three: Mielec, and the Zacharyaszes in Buffalo               */
/* ------------------------------------------------------------------ */

const CISLO_RECORDS_3: Array<SnapshotAsset> = [
  record("1942_WWII_Draft_Card_John_Cislo_born_24_Apr_1888_Mielec_Poland.jpg", {
    id: "snap-1942-draft-card-john-cislo",
    title:
      "WWII draft card, 1942: John Cislo, born 24 Apr 1888 at Mielec, Poland",
    caption: `Fourth Registration, serial U-2394: "JOHN CISLO … 195 Orlando St. Bf Erie N.Y. … AGE IN YEARS 53 … DATE OF BIRTH 4 24 1888 … PLACE OF BIRTH Mielec Poland … Stella wife same address … Lackawanna Steel Co." Image: National Archives (public domain).`,
    kind: "record",
    year: 1942,
    branch: "cislo",
    personIds: ["john-cislo", "stella-zacharyasz"],
    originalUrl: "https://catalog.archives.gov/id/260476290",
    sourceIds: ["src-wwii-draft-card-john-cislo"],
    alt: "WWII draft registration card for John Cislo, born April 24, 1888, Mielec, Poland, wife Stella.",
  }),
  record(
    "1940_Census_Buffalo_ED64-130_sh5B_John_and_Stanislawa_Cislo_100-104_Fillmore.jpg",
    {
      id: "snap-1940-census-buffalo-cislo",
      title: "1940 census, Buffalo: John and Stanislawa Cislo",
      caption: `ED 64-130, sheet 5B, 100–104 Fillmore Ave.: "Cislo, John", head, 50, born Poland, naturalized, foreman at a radiator factory; "Stanislawa", wife, 49, born Poland, naturalized. The children's lines are not shown. Image: National Archives.`,
      kind: "census",
      year: 1940,
      branch: "cislo",
      personIds: ["john-cislo", "stella-zacharyasz"],
      originalUrl: "https://catalog.archives.gov/id/133545646",
      sourceIds: ["src-1940-census-buffalo-cislo"],
      alt: "1940 census rows for John Cislo, 50, and his wife Stanislawa, 49, both born in Poland.",
    }
  ),
  record(
    "1920_Buffalo_Courier_Michael_Zacharyasz_deed_and_mortgage_John_Cislo_Lovejoy.jpg",
    {
      id: "snap-1920-buffalo-courier-zacharyasz-cislo-deed",
      title: "Buffalo Courier, 8 Jun 1920: Michael Zacharyasz to John Cislo",
      caption: `"DEEDS—CITY … Michael Zacharyasz to John Cislo, Lovejoy, south side, 100 ft. of Hilton, 33x100." and "MORTGAGES—CITY … John Cislo to Michael Zacnaryasz, Lovejoy, e. of Hilton". John bought his father-in-law's Lovejoy St. lot. ${FULTON}`,
      kind: "newspaper",
      year: 1920,
      branch: "cislo",
      personIds: ["john-cislo", "michael-zacharyasz"],
      originalUrl:
        "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier/Buffalo%20Ny%20Courier%201920/Buffalo%20Ny%20Courier%201920%20-%204345.pdf",
      sourceIds: ["src-buffalo-courier-1920-zacharyasz-cislo-deed"],
      alt: "Real-estate column listing a deed from Michael Zacharyasz to John Cislo and a mortgage back.",
    }
  ),
  record(
    "1902_Buffalo_Review_Discharge_of_Mortgages_Mary_H_Foster_to_Michael_Zachariasz.jpg",
    {
      id: "snap-1902-buffalo-review-michael-zachariasz",
      title: "Buffalo Review, 18 Jun 1902: a mortgage to Michael Zachariasz",
      caption: `"Discharge of Mortgages. Mary H. Foster to Michael Zachariasz. May 1902." Michael held property in Buffalo by 1902. ${FULTON}`,
      kind: "newspaper",
      year: 1902,
      branch: "cislo",
      personIds: ["michael-zacharyasz"],
      originalUrl:
        "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Review/Buffalo%20NY%20Review1902/Buffalo%20NY%20Review%201902%2008540.pdf",
      sourceIds: ["src-zacharyasz-buffalo-1896-1902"],
      alt: "County transcripts column listing the discharge of a mortgage between Mary H. Foster and Michael Zachariasz.",
    }
  ),
]

/* ------------------------------------------------------------------ */
/* Snapshots (public records captured as images)                       */
/* ------------------------------------------------------------------ */

export const SNAPSHOTS: Array<SnapshotAsset> = [
  {
    id: "snap-1950-hornell-dean",
    fileName: "1950_census_Hornell_Irene_and_David_Dean_household.jpg",
    src: snap("1950_census_Hornell_Irene_and_David_Dean_household.jpg"),
    title: "1950 census, Hornell: Irene, Kathryn and David Dean",
    caption:
      "Hornell, Ward 3, Steuben Co., NY, ED 51-84, sheet 5, lines 1–4 (15 Apr 1950), house 26, Erie Avenue: Dean, Irene, head, 39, separated, bookkeeper at a lumber company; Kathryn, daughter, 12; David, son, 11; Davis, Kathryn, mother, 65, widowed. All born New York.",
    kind: "census",
    year: 1950,
    branch: "dean",
    personIds: [
      "kathryn-irene-davis",
      "kathryn-kay-wall",
      "david-phillip-dean",
      "kathryn-davis",
    ],
    originalUrl:
      "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-052394%2F43290879-New_York-052394-0006.jpg/0,1000,3906,1200/1800,/0/default.jpg",
    sourceIds: ["src-1950-census-hornell"],
    alt: "Handwritten 1950 census rows listing Irene, Kathryn and David Dean and Kathryn Davis at 26 Erie Avenue, Hornell.",
  },
  {
    id: "snap-1950-canisteo-kieff-sheet22",
    fileName: "1950_census_Canisteo_sheet22_Legouri_and_Mary_Kieff.jpg",
    src: snap("1950_census_Canisteo_sheet22_Legouri_and_Mary_Kieff.jpg"),
    title: "1950 census, Canisteo: Legouri and Mary Kieff",
    caption:
      'Canisteo, Steuben Co., NY, ED 51-28, NARA image 0022 (stamped sheet 21), lines 29–30, house #66 (66 Maple St.): Kieff, Legouri M., head, handwritten age 67 (actually 66); Mary M., wife, 61. "Household continued on next sheet."',
    kind: "census",
    year: 1950,
    branch: "green-kieff",
    personIds: ["legouri-michael-kieff", "mary-magdalene-mcgill"],
    originalUrl:
      "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-052338%2F43290879-New_York-052338-0022.jpg/0,2500,3906,1100/1800,/0/default.jpg",
    sourceIds: ["src-1950-census-canisteo-sheet22"],
    alt: "Handwritten 1950 census rows for Legouri M. and Mary M. Kieff in Canisteo.",
  },
  {
    id: "snap-1950-canisteo-kieff-rows",
    fileName: "1950_census_Canisteo_sheet23_Kieff_household_rows1-6.jpg",
    src: snap("1950_census_Canisteo_sheet23_Kieff_household_rows1-6.jpg"),
    title: "1950 census, Canisteo: Francis, Margaret T. Green and Linda A.",
    caption:
      "NARA image 0023 (stamped sheet 22), lines 1–3, continuing the Kieff household: Francis L., son, 30, forestry (State); Green, Margaret T., daughter, 28, separated, clerk at a dress store; Linda A., granddaughter, 5. All born NY.",
    kind: "census",
    year: 1950,
    branch: "green-kieff",
    personIds: ["francis-leo-kieff", "margaret-teresa-kieff", "linda-a-green"],
    originalUrl:
      "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-052338%2F43290879-New_York-052338-0023.jpg/0,1100,3906,700/1800,/0/default.jpg",
    sourceIds: ["src-1950-census-canisteo-sheet23"],
    alt: "Handwritten 1950 census rows listing Francis L. Kieff, Margaret T. Green and granddaughter Linda A.",
  },
  {
    id: "snap-1950-canisteo-margaret-closeup",
    fileName: "1950_census_Canisteo_Margaret_T_Green_closeup.jpg",
    src: snap("1950_census_Canisteo_Margaret_T_Green_closeup.jpg"),
    title: 'Close-up: "Green, Margaret T., daughter"',
    caption:
      "Enlarged view of the 1950 Canisteo entry for Margaret T. Green, daughter of the household head Legouri Kieff.",
    kind: "census",
    year: 1950,
    branch: "green-kieff",
    personIds: ["margaret-teresa-kieff"],
    sourceIds: ["src-1950-census-canisteo-sheet23"],
    alt: "Close-up of the handwritten name Green, Margaret T. on the 1950 census.",
  },
  {
    id: "snap-1950-canisteo-sheet23-header",
    fileName: "1950_census_Canisteo_sheet23_header_and_top.jpg",
    src: snap("1950_census_Canisteo_sheet23_header_and_top.jpg"),
    title: "1950 census, Canisteo: sheet header",
    caption:
      "Header of NARA image 0023 (Steuben Co., ED 51-28) and its first rows, confirming the Kieff household continues from the previous sheet.",
    kind: "census",
    year: 1950,
    branch: "green-kieff",
    personIds: ["legouri-michael-kieff", "linda-a-green"],
    sourceIds: ["src-1950-census-canisteo-sheet23"],
    alt: "Printed header of a 1950 census sheet for Canisteo, Steuben County.",
  },
  {
    id: "snap-1950-buffalo-maulucci-household",
    fileName: "1950_census_Buffalo_Daniel_Maulucci_household.jpg",
    src: snap("1950_census_Buffalo_Daniel_Maulucci_household.jpg"),
    title: "1950 census, Buffalo: Daniel Maulucci household",
    caption:
      "Buffalo, Erie Co., ED 65-195, 189 Orlando [St.], rear upper: Maulucci, Daniel, head (handwritten 36); Jean, wife, 35; Beatrice, daughter, 11; Diana, daughter, 10; Barbara, daughter, 6. All born NY; Daniel and Jean both working.",
    kind: "census",
    year: 1950,
    branch: "maulucci-pelosi",
    personIds: [
      "daniel-rocco-maulucci",
      "jean-cislo",
      "beatrice-quinn",
      "diana-gabioud",
      "barbara-ann-maulucci",
    ],
    originalUrl:
      "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-036196%2F43290879-New_York-036196-0010.jpg/0,1100,3906,700/1800,/0/default.jpg",
    sourceIds: ["src-1950-census-buffalo-maulucci"],
    alt: "Handwritten 1950 census rows for the Maulucci family of Buffalo.",
  },
  {
    id: "snap-1950-buffalo-maulucci-ages",
    fileName: "1950_census_Buffalo_Maulucci_ages_closeup.png",
    src: snap("1950_census_Buffalo_Maulucci_ages_closeup.png"),
    title: "Close-up: Maulucci ages",
    caption:
      "Enlarged ages from the 1950 Buffalo entry. Daniel's handwritten 36 is a year high (born Aug 1914); Barbara's 6 dates her birth to 1943.",
    kind: "census",
    year: 1950,
    branch: "maulucci-pelosi",
    personIds: ["daniel-rocco-maulucci", "barbara-ann-maulucci"],
    sourceIds: ["src-1950-census-buffalo-maulucci"],
    alt: "Close-up of handwritten ages in the Maulucci 1950 census entry.",
  },
  {
    id: "snap-1964-marriage-index-p670",
    fileName: "1964_NY_marriage_index_p670_David_P_Dean_GREE.jpg",
    src: snap("1964_NY_marriage_index_p670_David_P_Dean_GREE.jpg"),
    title: "1964 NY Marriage Index, p. 670: David P. Dean",
    caption:
      "NY State Marriage Index 1964, p. 670: DEAN DAVID P, Canisteo, spouse code GREE, 3/7 (7 Mar 1964), certificate 8922. The spouse code matches Green.",
    kind: "marriage-index",
    year: 1964,
    branch: "dean",
    personIds: ["david-phillip-dean", "linda-a-green"],
    originalUrl:
      "https://archive.org/details/New_York_State_Marriage_Index_1964/page/n684/mode/1up",
    sourceIds: ["src-ny-marriage-index-1964-p670"],
    alt: "Typed index page listing DEAN DAVID P, Canisteo, GREE, certificate 8922.",
  },
  {
    id: "snap-1964-marriage-index-p670-closeup",
    fileName: "1964_NY_marriage_index_p670_closeup.jpg",
    src: snap("1964_NY_marriage_index_p670_closeup.jpg"),
    title: "Close-up: spouse code GREE",
    caption:
      "Enlarged view of the same index lines, showing the spouse code GREE that the OCR text had garbled.",
    kind: "marriage-index",
    year: 1964,
    branch: "dean",
    personIds: ["david-phillip-dean", "linda-a-green"],
    sourceIds: ["src-ny-marriage-index-1964-p670"],
    alt: "Close-up of the typed marriage index entry with spouse code GREE.",
  },
  {
    id: "snap-1937-marriage-index-dean-davis",
    fileName:
      "1937_NY_marriage_index_p486_p493_Kathryn_I_Davis_and_George_Dean.jpg",
    src: snap(
      "1937_NY_marriage_index_p486_p493_Kathryn_I_Davis_and_George_Dean.jpg"
    ),
    title: "1937 NY Marriage Index: George Dean and Kathryn I. Davis",
    caption:
      'NY State Marriage Index 1937. Top, bride page p. 486 (leaf n494), under "Davis": Kathryn I., 17 Apr, Hornell, certificate 15490. Bottom, groom page p. 493 (leaf n501), under "Dean": George, 17 Apr, Hornell, certificate 15490. The 1937 volume has no spouse column, so the matching certificate, date and place pair the two. Each column heading is shown above its entry; the grey lines mark where rows between were cut.',
    kind: "marriage-index",
    year: 1937,
    branch: "dean",
    personIds: ["george-dean", "kathryn-irene-davis"],
    originalUrl:
      "https://archive.org/details/New_York_State_Marriage_Index_1937/page/n501/mode/1up",
    sourceIds: [
      "src-ny-marriage-index-1937-brides",
      "src-ny-marriage-index-1937-grooms",
    ],
    alt: "Typed 1937 marriage index entries: Davis, Kathryn I., 17 Apr, Hornell, 15490, and Dean, George, 17 Apr, Hornell, 15490.",
  },
  {
    id: "snap-1909-birth-index-george-dean",
    fileName: "1909_NY_birth_index_p253_George_Dean.jpg",
    src: snap("1909_NY_birth_index_p253_George_Dean.jpg"),
    title: "1909 NY Birth Index, p. 253: George Dean",
    caption:
      'New York State Birth Index 1909, p. 253 (leaf n257), "Dean" column: George, 17 Nov, Andover, certificate 53958 (the OCR text misreads it as 53366). The next entry, George F., 20 Jul, Centervillage, 63369, is the only other George Dean born in New York in 1909. The grey line marks where rows between the heading and the entry were cut.',
    kind: "birth-index",
    year: 1909,
    branch: "dean",
    personIds: ["george-dean"],
    originalUrl:
      "https://archive.org/details/New_York_State_Birth_Index_1909/page/n257/mode/1up",
    sourceIds: ["src-ny-birth-index-1909"],
    alt: "Typed index lines under Dean reading George, 17 Nov, Andover, 53958, and George F, 20 Jul, Centervillage, 63369.",
  },
  {
    id: "snap-1910-census-frank-b-dean",
    fileName: "1910_census_Andover_ED10_sheet5B_Frank_B_Dean_household.jpg",
    src: snap("1910_census_Andover_ED10_sheet5B_Frank_B_Dean_household.jpg"),
    title: "1910 census, Andover: Frank B., Margaret G. and George D. Dean",
    caption:
      "Andover Township (part of), Allegany Co., NY, SD 20, ED 10, sheet 5B (2–4 May 1910), dwelling 103, family 109, lines 83–85: Dean, Frank B., head, 27, married once, 2 years, born NY; Margaret G., wife, 24, mother of 1 child, 1 living, born NY, her parents born Ireland; George D., son, 4/12 [four months], born NY. Header above, household rows below.",
    kind: "census",
    year: 1910,
    branch: "dean",
    personIds: ["frank-b-dean", "margaret-shine", "george-dean"],
    originalUrl:
      "https://archive.org/details/13thcensus1910po923unit/page/n755/mode/1up",
    sourceIds: ["src-1910-census-andover-frank"],
    alt: "Handwritten 1910 census rows listing Dean, Frank B., head; Margaret G., wife; and George D., son, aged 4/12, at Andover.",
  },
  {
    id: "snap-1900-census-michael-dean",
    fileName: "1900_census_Andover_ED6_sheet14A_Michael_Dean_household.jpg",
    src: snap("1900_census_Andover_ED6_sheet14A_Michael_Dean_household.jpg"),
    title: "1900 census, Andover: Michael Dean's household",
    caption:
      "Andover Township, Allegany Co., NY, SD 16, ED 6, sheet 14A (15 Jun 1900), dwelling 329, family 345, lines 19–23: Dean, Michael, head, born July 1842, 57, married 32 years; Teresa M., wife, born May 1847, 53, mother of 8, 6 living; Frank D. [B.], son, born June 1881; Mack J., son, born Aug 1884; Annie, daughter, born May 1880. Michael and Teresa were born in New York to Irish-born parents. Header above, household rows below.",
    kind: "census",
    year: 1900,
    branch: "dean",
    personIds: [
      "michael-dean",
      "teresa-m-mccormick",
      "frank-b-dean",
      "mack-j-dean",
      "anna-dean",
    ],
    originalUrl:
      "https://archive.org/details/12thcensusofpopu1008unit/page/n177/mode/1up",
    sourceIds: ["src-1900-census-andover"],
    alt: "Handwritten 1900 census rows listing Dean, Michael, head, born July 1842, with Teresa M., Frank, Mack J. and Annie.",
  },
  {
    id: "snap-1880-census-patrick-michael-dean",
    fileName: "1880_census_Andover_ED6_p34_Patrick_and_Michael_Dean.jpg",
    src: snap("1880_census_Andover_ED6_p34_Patrick_and_Michael_Dean.jpg"),
    title: "1880 census, Andover, p. 34: Patrick and Michael Dean",
    caption:
      "Andover, Allegany Co., NY, SD 9, ED 6, page 34 (24 Jun 1880). Dwelling 342, family 374, lines 8–12: Dean, Patrick, 65, farmer, born Ireland; Bridget, 64, wife, born Ireland; Mary, 35, daughter; Anthony, 32, son; Rourke, Maggie, 9, granddaughter. Dwelling 346, family 378, lines 25–30: Dean, Michel, 37, farmer; Teresa, 33, wife; Mary E., 10; Hattie, 5; James, 3; Anna, 1. Between them: Tulis, and the families of Anthony Dean, 54, and Patrick A. Dean, 34, a parallel Dean line with no proven kinship.",
    kind: "census",
    year: 1880,
    branch: "dean",
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "mary-dean",
      "anthony-c-dean",
      "michael-dean",
      "teresa-m-mccormick",
      "mary-e-dean",
      "harriet-t-dean",
      "james-p-dean",
      "anna-dean",
    ],
    originalUrl:
      "https://archive.org/details/10thcensus0809unit/page/n183/mode/1up",
    sourceIds: ["src-1880-census-andover"],
    alt: "Handwritten 1880 census page 34 for Andover, listing Patrick and Bridget Dean's household and, four dwellings on, Michel and Teresa Dean's.",
  },
  {
    id: "snap-1865-ny-census-patrick-dean",
    fileName: "1865_NY_census_Andover_p34_Patrick_Dean_household.jpg",
    src: snap("1865_NY_census_Andover_p34_Patrick_Dean_household.jpg"),
    title: "1865 NY State census, Andover, p. 34: Patrick Dean's household",
    caption:
      "Census of the Inhabitants of the Town of Andover, Allegany Co., NY, page 34, taken 23 Jun 1865 by John Seaman. Dwelling 242 (log, $10), family 250, lines 21–28: Patrick Dean, 56, born Ireland, farmer; Bridget Dean, 35 [sic], wife, born Ireland, mother of 6; Mike Dean, 21, son, born Allegany; Anthony Dean, 17, son; Mary Dean, 19, daughter; Edward Dean, 14, son; Ellen Dean, 12, daughter; Bartley Dean, 8, son. Image: Allegany County Clerk, hosted by the Allegany County Historical Society.",
    kind: "census",
    year: 1865,
    branch: "dean",
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "michael-dean",
      "anthony-c-dean",
      "mary-dean",
      "edward-dean",
      "ellen-dean",
      "bartley-dean",
    ],
    originalUrl:
      "https://gallery2.alleganyhistory.org/gallery/Census%20Pages/1865%20Census/1865%20Census-Towns%20A-E/Andover/Andover0378.jpg",
    sourceIds: ["src-1865-ny-census-andover"],
    alt: "Handwritten 1865 New York State census rows listing Patrick Dean, 56, Bridget Dean, and their children Mike, Anthony, Mary, Edward, Ellen and Bartley.",
  },
  {
    id: "snap-1890-andover-news-patrick-dean",
    fileName: "1890_Andover_News_p3_Patrick_Dean_death_notice.jpg",
    src: snap("1890_Andover_News_p3_Patrick_Dean_death_notice.jpg"),
    title: "Andover News, 12 Feb 1890, p. 3: Patrick Dean's death notice",
    caption:
      'Under "Died.": "In Andover, Sunday, Feb. 9, 1890, Patrick Dean. He was the father of Michael, Edward and Anthony Dean, of Andover, and Mrs. Rourke of Hornellsville. The funeral was held on Tuesday." Image: NYS Historic Newspapers.',
    kind: "newspaper",
    year: 1890,
    branch: "dean",
    personIds: [
      "patrick-dean",
      "michael-dean",
      "edward-dean",
      "anthony-c-dean",
      "bridget-dean",
    ],
    originalUrl: "https://nyshistoricnewspapers.org/?a=d&d=andn18900212-01.1.3",
    sourceIds: ["src-andover-news-1890-patrick-dean"],
    alt: "Printed newspaper column headed Died, with a short notice of Patrick Dean's death at Andover on Sunday, 9 February 1890.",
  },
  {
    id: "snap-1897-andover-news-bridget-dean",
    fileName: "1897_Andover_News_Bridget_Dean_obituary.jpg",
    src: snap("1897_Andover_News_Bridget_Dean_obituary.jpg"),
    title: "Andover News, 25 Aug 1897, p. 1: Bridget Dean's obituary",
    caption:
      'Page 1. The left half of the column is legible; the right half is a dark, damaged band on the microfilm, solid black in the black-and-white scan. Readable: "Mrs. Bridget Dean [died at the home] of her daughter, Mrs. [...] about two miles so[uth of this] village, at 8 o\'clock [...] August 21, 1897, after [...] weeks, aged 8[7?] years. The cause of her death [was] old age. She was the w[idow of Patrick] Dean, who died here [...]. She was born in County [lost] ... [the] children survive her. They are, in the order of birth, as follows: Mrs. [...] Rourke, of H[ornellsville], N.Y., M[ichael] Dean, Mrs. Michael [Shields?], A[nthony] Dean of Andover, Edward Dean [of] Hackensack, N.J., and Mrs. H[...] Horan, of this town." Image: NYS Historic Newspapers.',
    kind: "newspaper",
    year: 1897,
    branch: "dean",
    personIds: [
      "bridget-omalley",
      "patrick-dean",
      "bridget-dean",
      "michael-dean",
      "mary-dean",
      "anthony-c-dean",
      "edward-dean",
      "ellen-dean",
    ],
    originalUrl: "https://nyshistoricnewspapers.org/?a=d&d=andn18970825-01.1.1",
    sourceIds: ["src-andover-news-1897-bridget-dean"],
    alt: "Printed obituary of Mrs. Bridget Dean; the right side of the column is blacked out by damage on the microfilm, cutting off the county where she was born.",
  },
  {
    id: "snap-1918-birth-index-lester-l-green",
    fileName: "1918_NY_birth_index_p644_Lester_L_Green.jpg",
    src: snap("1918_NY_birth_index_p644_Lester_L_Green.jpg"),
    title: "1918 NY Birth Index, p. 644: Lester L. Green",
    caption:
      "New York State Birth Index 1918, p. 644, Green column: Lester L., 28 May, Independence, certificate 37260. Hallsport, the birthplace on his 1939 Social Security application, is a hamlet on the Independence–Willing town line just south of Andover, Allegany Co.",
    kind: "birth-index",
    year: 1918,
    branch: "green-kieff",
    personIds: ["lester-green"],
    originalUrl:
      "https://archive.org/details/New_York_State_Birth_Index_1918/page/n654",
    sourceIds: ["src-ny-birth-index-1918"],
    alt: "Typed index lines reading Lester L., 28 May, Independence, 37260.",
  },
  {
    id: "snap-1922-birth-index-montrose-c-green",
    fileName: "1922_NY_birth_index_p635_Montrose_C_Green.jpg",
    src: snap("1922_NY_birth_index_p635_Montrose_C_Green.jpg"),
    title: "1922 NY Birth Index, p. 635: Montrose C. Green",
    caption:
      "New York State Birth Index 1922, p. 635, Green column: Montrose C., 14 Apr, Andover, certificate 27213. Lester's younger brother.",
    kind: "birth-index",
    year: 1922,
    branch: "green-kieff",
    personIds: ["montrose-clinton-greene"],
    originalUrl:
      "https://archive.org/details/New_York_State_Birth_Index_1922/page/n645",
    sourceIds: ["src-ny-birth-index-1922"],
    alt: "Typed index lines reading Montrose C., 14 Apr, Andover, 27213.",
  },
  {
    id: "snap-1944-marriage-index-lester-p-green",
    fileName: "1944_NY_marriage_index_grooms_p294_Lester_P_Green.jpg",
    src: snap("1944_NY_marriage_index_grooms_p294_Lester_P_Green.jpg"),
    title: "1944 NY Marriage Index, grooms, p. 294: Lester P. Green",
    caption:
      "GREEN LESTER P, Bath, spouse code SLAT, 7/2 (2 Jul 1944), certificate 17839. A different marriage: the bride is not a Kieff, and no Lester Green(e)–Kieff marriage appears in the 1944–45 indexes.",
    kind: "marriage-index",
    year: 1944,
    branch: "green-kieff",
    personIds: ["lester-green"],
    originalUrl:
      "https://archive.org/details/New_York_State_Marriage_Index_1944_Grooms/page/n293/mode/1up",
    sourceIds: ["src-ny-marriage-index-1944-p294"],
    alt: "Typed index page listing GREEN LESTER P, Bath, spouse code SLAT.",
  },
  {
    id: "snap-hayhurst-david-dean",
    fileName: "David_Dean_1939-2024_Hayhurst_memorial_page.jpg",
    src: snap("David_Dean_1939-2024_Hayhurst_memorial_page.jpg"),
    title: "Hayhurst Funeral Home memorial: David Dean",
    caption:
      "Memorial page for David Dean of Broken Arrow, OK: January 28, 1939 – June 21, 2024, with a US flag. No written obituary was posted.",
    kind: "memorial",
    year: 2024,
    branch: "dean",
    personIds: ["david-phillip-dean"],
    originalUrl:
      "https://www.hayhurstfuneralhome.com/obituaries/David-Dean-24/",
    sourceIds: ["src-hayhurst-david-dean"],
    alt: "Funeral home memorial page reading David Dean, January 28, 1939 – June 21, 2024.",
  },
  {
    id: "snap-photo-paul-bridget-daniel-marie",
    fileName: "Maulucci_Paul_Bridget_Daniel_Marie.jpg",
    src: snap("Maulucci_Paul_Bridget_Daniel_Marie.jpg"),
    title: "Paul and Bridget Maulucci with Daniel and Marie",
    caption:
      "Paul and Bridget (Pelosi) Maulucci, the older couple on the left, with their two children, Daniel and Marie (Kennedy), on the right. Undated.",
    kind: "photo",
    branch: "maulucci-pelosi",
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "daniel-rocco-maulucci",
      "marie-maulucci-kennedy",
    ],
    originalUrl: "https://rhapsodyinbluejeans.com/2016/04/30/maulucci-made/",
    sourceIds: ["src-maulucci-made-blog"],
    credit: MAULUCCI_MADE_CREDIT,
    alt: "Black-and-white photo of four people on a sofa under a flamingo painting: an older man in glasses, an older woman, a younger man in a tie with a cigar, and a younger woman.",
  },
  {
    id: "snap-photo-daniel-rocco-car",
    fileName: "Maulucci_Daniel_Rocco_with_car.jpg",
    src: snap("Maulucci_Daniel_Rocco_with_car.jpg"),
    title: "Daniel Rocco Maulucci with a car",
    caption:
      'Shared by his grandson Nicholas as "My Grandpa (Daniel Rocco)". Undated.',
    kind: "photo",
    branch: "maulucci-pelosi",
    personIds: ["daniel-rocco-maulucci"],
    originalUrl: "https://rhapsodyinbluejeans.com/2016/04/30/maulucci-made/",
    sourceIds: ["src-maulucci-made-blog"],
    credit: MAULUCCI_MADE_CREDIT,
    alt: "Black-and-white photo of a young Daniel Rocco Maulucci in work clothes, one foot on the running board of an old sedan.",
  },
  {
    id: "snap-photo-daniel-rocco-boy",
    fileName: "Maulucci_Daniel_Rocco_as_a_boy.jpg",
    src: snap("Maulucci_Daniel_Rocco_as_a_boy.jpg"),
    title: "Daniel Rocco Maulucci as a small boy",
    caption:
      "Daniel Rocco Maulucci as a small boy, in a cap and buttoned jacket, in a studio portrait. Undated.",
    kind: "photo",
    branch: "maulucci-pelosi",
    personIds: ["daniel-rocco-maulucci"],
    credit: "Shared by a cousin on Facebook",
    alt: "Sepia studio portrait of a small boy in a peaked cap, buttoned jacket, short trousers and stockings, standing on a rug before a painted backdrop.",
  },
  {
    id: "snap-1919-buffalo-courier-daniel-sled",
    fileName: "1919_Buffalo_Courier_Daniel_Maulucci_sled_accident.jpg",
    src: snap("1919_Buffalo_Courier_Daniel_Maulucci_sled_accident.jpg"),
    title: "Buffalo Courier, 28 Dec 1919: \"Child 'Coasts' Under Auto\"",
    caption:
      'New Sled Wins Five-year-old Boy a Broken Leg. "While coasting on a sled in Virginia street at Prospect avenue early last evening, Daniel Maulucci, five years old, of No. 221 Virginia street, slid under an automobile driven by Thomas F. L[...], of [...] Allen street. One of the wheels passed over the boy\'s leg, fracturing it. He was taken to Columbus hospital, where physicians stated that he suffered numerous bruises about the body."',
    kind: "newspaper",
    year: 1919,
    branch: "maulucci-pelosi",
    personIds: ["daniel-rocco-maulucci"],
    sourceIds: ["src-buffalo-courier-1919-daniel-sled"],
    credit: "Shared by a cousin on Facebook",
    alt: "Newspaper clipping headed Child Coasts Under Auto, about five-year-old Daniel Maulucci breaking his leg when his sled slid under a car.",
  },
  {
    id: "snap-1919-buffalo-courier-page",
    fileName: "1919_Buffalo_Courier_Part_Eight_front_page.jpg",
    src: snap("1919_Buffalo_Courier_Part_Eight_front_page.jpg"),
    title: "Buffalo Courier, 28 Dec 1919, Part Eight front page",
    caption:
      "The front page of the Sunday Courier's local-news section, with the Maulucci sled article at lower left.",
    kind: "newspaper",
    year: 1919,
    branch: "maulucci-pelosi",
    personIds: ["daniel-rocco-maulucci"],
    sourceIds: ["src-buffalo-courier-1919-daniel-sled"],
    credit: "Shared by a cousin on Facebook",
    alt: "Front page of the Buffalo Courier local-news section for Sunday, December 28, 1919, headlined Think Wood Alcohol Is Sold in Whisky.",
  },
  {
    id: "snap-photo-daniel-holding-david",
    fileName: "Maulucci_Daniel_Rocco_holding_David.jpg",
    src: snap("Maulucci_Daniel_Rocco_holding_David.jpg"),
    title: "Daniel Rocco Maulucci holding his son David",
    caption:
      "Daniel Rocco Maulucci holding his son, David Daniel Maulucci, as a baby. Undated.",
    kind: "photo",
    branch: "maulucci-pelosi",
    personIds: ["daniel-rocco-maulucci", "david-daniel-maulucci"],
    originalUrl: "https://rhapsodyinbluejeans.com/2016/04/30/maulucci-made/",
    sourceIds: ["src-maulucci-made-blog"],
    credit: MAULUCCI_MADE_CREDIT,
    alt: "Black-and-white photo of Daniel Rocco Maulucci smiling at the baby he holds up in his arms against a striped wall.",
  },
  {
    id: "snap-photo-daniel-jean-children",
    fileName: "Maulucci_Daniel_and_Jean_with_children.jpg",
    src: snap("Maulucci_Daniel_and_Jean_with_children.jpg"),
    title: "Daniel and Jean Maulucci with their four children",
    caption:
      "Daniel Rocco and Jean (Cislo) Maulucci with their four children: Beatrice (Quinn), Diane (Gabioud), Barbara (Murdough) and David, the baby. The caption does not say which daughter is which. Undated.",
    kind: "photo",
    branch: "maulucci-pelosi",
    personIds: [
      "daniel-rocco-maulucci",
      "jean-cislo",
      "beatrice-quinn",
      "diana-gabioud",
      "barbara-ann-maulucci",
      "david-daniel-maulucci",
    ],
    originalUrl: "https://rhapsodyinbluejeans.com/2016/04/30/maulucci-made/",
    sourceIds: ["src-maulucci-made-blog"],
    credit: MAULUCCI_MADE_CREDIT,
    alt: "Black-and-white family photo on a sofa: Daniel and Jean Maulucci seated with a young girl holding a doll and a baby boy, and two older girls standing behind them.",
  },
  {
    id: "snap-photo-david-susan-wedding",
    fileName: "Maulucci_David_and_Susan_wedding.jpg",
    src: snap("Maulucci_David_and_Susan_wedding.jpg"),
    title: "David and Susan Maulucci's wedding",
    caption:
      "David and Susan (Braungart) Maulucci on their wedding day. Undated.",
    kind: "photo",
    branch: "maulucci-pelosi",
    personIds: ["susan-jean-braungart", "david-daniel-maulucci"],
    originalUrl: "https://rhapsodyinbluejeans.com/2016/04/30/maulucci-made/",
    sourceIds: ["src-maulucci-made-blog"],
    credit: MAULUCCI_MADE_CREDIT,
    alt: "Color wedding photo of a bride in a long white gown and veil holding pink roses, with the groom in a brown tuxedo, in a garden.",
  },
  {
    id: "snap-photo-diane-gabioud",
    fileName: "Maulucci_Diane_Gabioud.jpg",
    src: snap("Maulucci_Diane_Gabioud.jpg"),
    title: "Diane (Maulucci) Gabioud",
    caption: "Diane (Maulucci) Gabioud, Barbara's sister. Undated.",
    kind: "photo",
    branch: "maulucci-pelosi",
    personIds: ["diana-gabioud"],
    credit: "From the family",
    alt: "Color photo of Diane Gabioud smiling, with short auburn hair and drop earrings.",
  },
  {
    id: "snap-photo-jared",
    fileName: "Dean_Jared.jpg",
    src: snap("Dean_Jared.jpg"),
    title: "Jared Brian Dean",
    caption: "Jared Brian Dean.",
    kind: "photo",
    branch: "dean",
    personIds: ["jared-brian-dean"],
    credit: "From the family",
    alt: "Color photo of Jared Dean, with curly dark hair and glasses, leaning on one arm on a wooden floor.",
  },
  {
    id: "snap-photo-rebecca",
    fileName: "Dean_Rebecca.jpg",
    src: snap("Dean_Rebecca.jpg"),
    title: "Rebecca Lynn Dean",
    caption: "Rebecca Lynn Dean, Jared's sister.",
    kind: "photo",
    branch: "dean",
    personIds: ["rebecca-lynn-dean"],
    credit: "From the family",
    alt: "Color selfie of Rebecca Dean, with wavy blonde hair and bangs, in a green-and-white striped sweater.",
  },
  {
    id: "snap-photo-brian-michelle",
    fileName: "Dean_Brian_and_Michelle.jpg",
    src: snap("Dean_Brian_and_Michelle.jpg"),
    title: "Brian and Michelle Dean",
    caption:
      "Brian David Dean and Michelle Marie (Murdough) Dean, Jared's parents.",
    kind: "photo",
    branch: "dean",
    personIds: ["brian-david-dean", "michelle-marie-murdough"],
    credit: "From the family",
    alt: "Color photo of Brian Dean in a white polo shirt standing beside Michelle Dean in a light blue dress.",
  },
  ...ANDOVER_RECORDS,
  ...HORNELL_RECORDS,
  ...KIEFF_RECORDS,
  ...GREENE_RECORDS,
  ...MURDOUGH_RECORDS,
  ...MAULUCCI_RECORDS,
  ...CISLO_RECORDS,
  ...ANDOVER_RECORDS_2,
  ...DAVIS_RECORDS_2,
  ...MAULUCCI_RECORDS_2,
  ...CISLO_RECORDS_2,
  ...MURDOUGH_RECORDS_2,
  ...GREENE_RECORDS_2,
  ...KIEFF_RECORDS_2,
  ...DEAN_RECORDS_3,
  ...MURDOUGH_RECORDS_3,
  ...GREENE_RECORDS_3,
  ...DAVIS_RECORDS_3,
  ...KIEFF_RECORDS_3,
  ...MAULUCCI_RECORDS_3,
  ...CISLO_RECORDS_3,
]

/* ------------------------------------------------------------------ */
/* Documents                                                           */
/* ------------------------------------------------------------------ */

export const STREETER_COPYRIGHT_NOTICE = [
  "Copyright 1999 Perry Streeter (Content updated 8 August 2003)",
  "© 1999 Perry Streeter @ mailto:perry@streeter.com @ http://www.perry.streeter.com",
  "",
  "This document is Copyright 1999 by Perry Streeter. It may be freely redistributed in its entirety provided that this copyright notice is not removed. It may not be sold for profit or incorporated in commercial documents without the written permission of the copyright holder.",
].join("\n")

export const DOCUMENT_SOURCES: Array<DocumentSource> = [
  {
    id: "doc-streeter-okeeffe",
    title: "Dennis O'Keeffe of West Union, Steuben County, New York",
    author: "Perry Streeter",
    year: "1999 (content updated 8 August 2003)",
    href: `${GENEALOGY_ASSET_BASE}/sources/Perry_Streeter_Dennis_OKeeffe_of_West_Union_NY.pdf`,
    fileName: "Perry_Streeter_Dennis_OKeeffe_of_West_Union_NY.pdf",
    description:
      "A 12-page sourced genealogy of the O'Keeffe / O'Kieff / Kieff family from Dennis O'Keeffe (b. County Cork, 1806) through Michael O'Kieff to Legouri M. Kieff, citing baptisms, censuses, deeds, wills and death certificates. The online edition omits living family members. Redistributed here unaltered and in its entirety, with its copyright notice, as the notice permits.",
    copyrightNotice: STREETER_COPYRIGHT_NOTICE,
    originalUrl: "http://www.perry.streeter.com",
    personIds: [
      "a-okeeffe",
      "dennis-okeeffe",
      "mary-dunne",
      "michael-okieff",
      "mary-c-mcauliffe",
      "michael-mcauliffe",
      "bridget-regan",
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "james-j-mcgill",
      "rose-anne-hamilton",
      "dennis-hamilton",
      "margaret-mckendry",
      "james-mckendry",
      "william-mcgill",
      "mary-a-mcgill",
      "mary-rita-brown",
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Family-supplied transcriptions                                      */
/* ------------------------------------------------------------------ */

export const TRANSCRIPTIONS: Array<TranscriptionEntry> = [
  {
    id: "tx-rebecca-murdough-2000",
    title: "Rebecca L. Murdough death notice",
    publication: "The Buffalo News",
    year: 2000,
    kind: "verbatim",
    paragraphs: [
      "July 29, 2000; beloved daughter of Barbara and Charles K. (Kim) Murdough; dearest sister of Charles R., Michelle (Brian) Dean and Heather (Douglas) Czechowski; aunt of Miranda, Alex and Jared; loving fiancee of Steve Clements; granddaughter of Jean and late Daniel Maulucci and the late Robert and Lois Murdough; also survived by aunts, uncles, cousins and friends from all around the country. Funeral from the JAMES W. CANNAN FUNERAL HOME, (Southtowns Chapel) 3155 Orchard Park Rd., Orchard Park, NY, Friday at 9:15 and Resurrection Life Fellowship Church 10 AM. Friends may call Wednesday 7-9 and Thursday 2-4 and 7-9. Flowers gratefully declined.",
    ],
    personIds: [
      "rebecca-lynn-murdough",
      "barbara-ann-maulucci",
      "charles-k-murdough",
      "kim-murdough",
      "charles-r-murdough",
      "michelle-marie-murdough",
      "brian-david-dean",
      "heather-roberts",
      "douglas-czechowski",
      "miranda-bisner",
      "alex-czechowski",
      "jared-brian-dean",
      "steve-clements",
      "jean-cislo",
      "daniel-rocco-maulucci",
      "robert-c-murdough",
      "lois-m-kemp",
    ],
    sourceIds: ["src-rebecca-murdough-notice-2000"],
  },
  {
    id: "tx-susan-maulucci-2026",
    title: "Susan Jean (Braungart) Maulucci obituary — key facts",
    publication: "Carpenter's Funeral Home",
    year: 2026,
    kind: "key-facts",
    paragraphs: [
      "Born Schenectady, 15 Mar 1955, daughter of Howard Emil Braungart and Millicent Frances (Rouse) Braungart; died 20 Sep 2026.",
      "Married David Daniel Maulucci of Buffalo on 12 Jul 1975; homes in Angola, then Lackawanna; David served as pastor or church staff in Syracuse, Palmyra and Beaver Dams, NY.",
      "Predeceased by sister-in-law Diane Gabioud, brother-in-law Paul Gabioud and niece Becky Murdough; survived by sisters-in-law Beatrice Quinn and Barbara Murdough.",
      "Children: Nicholas (Katie), Jeremy (Summer), Joshua (Lisa), Sarah (Albert) Roe, Elisabeth (Justin) Rarrick, Daniel (Audrey), Anna (Jordan) Schwarz and David (Jessica) Maulucci; 38 grandchildren and 2 great-grandchildren.",
    ],
    personIds: [
      "susan-jean-braungart",
      "david-daniel-maulucci",
      "diana-gabioud",
      "paul-gabioud",
      "rebecca-lynn-murdough",
      "beatrice-quinn",
      "barbara-ann-maulucci",
      ...DAVID_MAULUCCI_FAMILY,
    ],
    sourceIds: ["src-susan-maulucci-obituary-2026"],
  },
]

/* ------------------------------------------------------------------ */
/* Online sources                                                      */
/* ------------------------------------------------------------------ */

/** Access note for newspaper pages found through newspapers.com's index. */
const NEWSPAPER_ACCESS =
  "Cited by headline. The full text needs a newspapers.com subscription or library microfilm; the page was found through newspapers.com's public search index, and the article itself has not been read."

export const ONLINE_SOURCES: Array<SourceEntry> = [
  /* ---------------- Shared indexes ---------------- */
  {
    id: "src-ny-death-index",
    title: "New York State Death Index, 1880–2017 (Reclaim the Records scans)",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Death_Index_-_collected_data_files_-_1880-2017",
    branch: "unknown",
    recordType: "vital-index",
    usedFor:
      "Death dates and certificate numbers across every New York line, read from the page scans.",
    detail:
      "Certificates cited include Irene Dean 060145 (1992), George R. Dean 45767 (1952), Margaret T. Cleveland 072122, Vic I. Cleveland 056149, Legouri M. Kieff 13806, Mary Kieff 62873, Michael O'Kieff 59968, Mary O'Kieff 27062, Robert C. Murdough 043063, Lois M. Murdough 053434, Roy B. Murdough Jr. 001753, Charles W. Kemp 30511, Paul Maulucci 001906, Bridget Maulucci 028874, Donato Pelosi 46762, Margaret Pelosi 71163, Donato Maulucci 50457, Daniel R. Maulucci 008082, Jean Maulucci 015879, John Cislo 67120 and Stella Cislo 67642. Added in the Dec 2026 deep dive, read from the page images or the yearly files: Patrick Dean 6833 (1890, indexed as \"Dan\"), Bridget Dean 34267 (1897), Teresa Dean 52229 (1900), Michael Dean 31463 (1913), Frank B. Dean 65185 (1968), Margaret Dean 16845 (1971), Dennis Shine 20916 (1920), Honora Shine 31454 (1928), Roy B. Murdough 62261 (1945) and Michael Zacharyasz 1379 (1933). A 1946–2017 scan found no Lester L. Greene death; he died in Vermont in 1998.",
    personIds: [
      "kathryn-irene-davis",
      "george-dean",
      "margaret-teresa-kieff",
      "vic-i-cleveland",
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "michael-okieff",
      "mary-c-mcauliffe",
      "robert-c-murdough",
      "lois-m-kemp",
      "roy-b-murdough-jr",
      "father-of-lois-kemp",
      "paul-maulucci",
      "bridget-pelosi",
      "donato-daniel-pelosi",
      "margherita-carnevale",
      "donato-tony-maulucci",
      "daniel-rocco-maulucci",
      "jean-cislo",
      "john-cislo",
      "stella-zacharyasz",
      "lester-green",
      "patrick-dean",
      "bridget-omalley",
      "teresa-m-mccormick",
      "michael-dean",
      "frank-b-dean",
      "margaret-shine",
      "dennis-shine",
      "honora-okeefe",
      "roy-b-murdough-sr",
      "michael-zacharyasz",
    ],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index",
    title: "New York State Marriage Index, 1881–1964 (Reclaim the Records)",
    domain: "reclaimtherecords.org",
    url: "https://www.reclaimtherecords.org/?p=4969",
    branch: "unknown",
    recordType: "marriage-index",
    usedFor:
      "Free index images cover 1881–1964 only. Used for the 1939 Murdough–Kemp marriage and the 1938–45 search for Lester Green(e).",
    detail:
      "1939: Robert C. Murdough and Lois M. Kemp, Orchard Park, 24 Nov 1939, cert. 39796 (pp. 971 and 709). 1938–45: every Green/Greene groom and Kieff bride read by eye; no Lester Green(e)–Margaret Kieff marriage.",
    personIds: ["robert-c-murdough", "lois-m-kemp", "lester-green"],
  },
  {
    id: "src-nyc-marriage-index",
    title: "NYC Marriage Index, 1950–1995",
    domain: "nycmarriageindex.com",
    url: "https://nycmarriageindex.com/",
    branch: "unknown",
    recordType: "marriage-index",
    usedFor:
      "The one place a Lester Green(e)–Margaret Kieff marriage could still hide (NYC marriages are outside the state index).",
    personIds: ["lester-green", "margaret-teresa-kieff"],
  },

  /* ---------------- Dean line ---------------- */
  {
    id: "src-ny-birth-index-1939",
    title: "New York State Birth Index, 1939, p. 310",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Birth_Index_1939/page/n315",
    branch: "dean",
    recordType: "vital-index",
    usedFor: "David P. Dean's birth date, birthplace and certificate number.",
    detail:
      "Dean | David P. | 28 Jan | Hornell | 5576 (read from the page scan).",
    personIds: ["david-phillip-dean"],
    isNew: true,
  },
  {
    id: "src-1950-census-hornell",
    title: "1950 US census, Hornell, Ward 3, Steuben Co., ED 51-84, sheet 5",
    domain: "1950census.archives.gov",
    url: "https://1950census.archives.gov/search/?county=Steuben&ed=51-84&name=Dean&state=NY",
    branch: "dean",
    recordType: "census",
    usedFor:
      "David's childhood household: mother Irene (separated), sister Kathryn and grandmother Kathryn Davis.",
    detail:
      "House 26 [Erie Ave., opposite St. Ann's Church]: Dean, Irene, head, 39, Sep, bookkeeper, lumber company; Kathryn, daughter, 12; David, son, 11; Davis, Kathryn, mother, 65, Wd. All born NY.",
    personIds: [
      "kathryn-irene-davis",
      "kathryn-kay-wall",
      "david-phillip-dean",
      "kathryn-davis",
      "george-dean",
    ],
    isNew: true,
  },
  {
    id: "src-kay-wall-obituary-2023",
    title: 'Kathryn I. "Kay" Wall obituary, 2023',
    domain: "wlea.net",
    url: "https://wlea.net/kathryn-i-kay-wall-formerly-of-hornell/",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      'Names David\'s parents ("the late George and Irene (Davis) Dean"), grandmother Kathryn Davis and "one brother, David Dean".',
    detail:
      "Born Hornell 19 Nov 1937; died 31 Mar 2023 at her daughter's home in Avoca. Married James R. Wall 22 Aug 1959 at St. Ann's, Hornell (he died 13 Jan 2008). Children: Rev. Gus Wall, SVD; Peter (Lisa) Wall; Thomas Wall; Mary (David) Lindeman; Monica (Shane) Ogorzalek; Andrew (Kate) Wall. Her only sibling was her brother David Dean. Interment St. Mary's Cemetery, Town of Fremont.",
    personIds: [
      "kathryn-kay-wall",
      "george-dean",
      "kathryn-irene-davis",
      "kathryn-davis",
      "david-phillip-dean",
      "james-r-wall",
      "gus-wall",
      "peter-wall",
      "thomas-wall",
      "mary-lindeman",
      "monica-ogorzalek",
      "andrew-wall",
      "lisa-wall",
      "david-lindeman",
      "shane-ogorzalek",
      "kate-wall",
    ],
    isNew: true,
  },
  {
    id: "src-olv-bulletin-2018",
    title: "Our Lady of the Valley Parish bulletin, 28–29 Jul 2018",
    domain: "irp-cdn.multiscreensite.com",
    url: "https://irp-cdn.multiscreensite.com/3a26e68e/files/uploaded/7-29-18.pdf",
    branch: "dean",
    recordType: "church",
    usedFor:
      "\"Dave and Linda Dean\" on the prayer list of St. Ann's Church, Hornell: the bridge between David and his sister Kay's parish.",
    personIds: ["david-phillip-dean", "linda-a-green", "peter-wall"],
    isNew: true,
  },
  {
    id: "src-olv-bulletin-2019",
    title: "Our Lady of the Valley Parish bulletin, 13–14 Jul 2019",
    domain: "irp-cdn.multiscreensite.com",
    url: "https://irp-cdn.multiscreensite.com/3a26e68e/files/uploaded/7-14-19.pdf",
    branch: "dean",
    recordType: "church",
    usedFor: '"Dave and Linda Dean" again on the St. Ann\'s prayer list.',
    personIds: ["david-phillip-dean", "linda-a-green"],
    isNew: true,
  },
  {
    id: "src-svd-vocations-gus-wall",
    title: "SVD Vocations: Meet our missionaries, Fr. Gus Wall, SVD",
    domain: "svdvocations.org",
    url: "https://www.svdvocations.org/meet-our-missionaries/archives/fr-gus-wall-svd",
    branch: "dean",
    recordType: "church",
    usedFor:
      "Hornell-born Divine Word missionary: first vows 1984, ordained 1991; Kenya and West Indies; vocation director and Divine Word College posts.",
    personIds: ["gus-wall"],
    isNew: true,
  },
  {
    id: "src-svd-vocations-ihm-lafayette",
    title:
      "SVD Vocations: Missionary spirit cultivated in SVD parishes (Immaculate Heart of Mary, Lafayette)",
    domain: "svdvocations.org",
    url: "https://www.svdvocations.org/meet-our-missionaries/archives/missionary-spirit-cultivated-svd-parishes",
    branch: "dean",
    recordType: "church",
    usedFor:
      "Fr. Gus Wall as pastor of Immaculate Heart of Mary, Lafayette, LA, a historic parish of about 2,000 families founded in 1934.",
    personIds: ["gus-wall"],
    isNew: true,
  },
  {
    id: "src-svd-southern-province-staff",
    title: "SVD Southern Province leadership",
    domain: "divineword-uss.org",
    url: "https://divineword-uss.org/staff",
    branch: "dean",
    recordType: "church",
    usedFor:
      "Very Rev. Augustine Wall, SVD, Provincial Superior of the Southern Province, Bay St. Louis, MS.",
    personIds: ["gus-wall"],
    isNew: true,
  },
  {
    id: "src-dwc-board-trustees",
    title: "Divine Word College Board of Trustees",
    domain: "dwci.edu",
    url: "https://www.dwci.edu/about-dwc/board-trustees",
    branch: "dean",
    recordType: "reference",
    usedFor: "Fr. Gus Wall, SVD, a member of the college's Board of Trustees.",
    personIds: ["gus-wall"],
    isNew: true,
  },
  {
    id: "src-st-pius-x-beaumont-history",
    title: "St. Pius X Catholic Church, Beaumont, TX: parish history",
    domain: "stpiusxbmt.net",
    url: "https://stpiusxbmt.net/history",
    branch: "dean",
    recordType: "church",
    usedFor:
      "Fr. Gus Wall, SVD, pastor from Aug 2014 to Sep 2019; the prayer garden and daily chapel.",
    personIds: ["gus-wall"],
    isNew: true,
  },
  {
    id: "src-diocese-beaumont-farewell-wall",
    title: "Diocese of Beaumont: Farewell to Father Wall (2019)",
    domain: "dioceseofbmt.org",
    url: "https://dioceseofbmt.org/news/farewell-to-father-wall",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      "Fr. Gus Wall leaves St. Pius X, Beaumont, for Lafayette, LA, in 2019.",
    personIds: ["gus-wall"],
    isNew: true,
  },
  {
    id: "src-waters-edge-about",
    title: "Waters Edge Winery & Bistro: About",
    domain: "wewba.com",
    url: "https://wewba.com/about/",
    branch: "dean",
    recordType: "reference",
    usedFor:
      "Brian and Michelle Dean, owners of Waters Edge Winery & Bistro in the Rose District, Broken Arrow, OK.",
    detail:
      "Michelle's restaurant career in New York, Boston, Dallas and Tulsa; Brian's background in music and media.",
    personIds: ["brian-david-dean", "michelle-marie-murdough"],
    isNew: true,
  },
  {
    id: "src-visit-broken-arrow-board",
    title: "Visit Broken Arrow: About & Board",
    domain: "visitbrokenarrowok.com",
    url: "https://visitbrokenarrowok.com/about/",
    branch: "dean",
    recordType: "reference",
    usedFor:
      "Brian Dean listed as Chair of the nine-member Visit Broken Arrow Board.",
    personIds: ["brian-david-dean"],
    isNew: true,
  },
  {
    id: "src-tulsa-world-female-winemaker-2023",
    title:
      "Tulsa World: Waters Edge owner shares wisdom for female entrepreneurs (17 Mar 2023)",
    domain: "tulsaworld.com",
    url: "https://tulsaworld.com/life-entertainment/food-and-cooking/owner-of-waters-edge-winery-in-broken-arrow-shares-wisdom-for-female-entrepreneurs/article_b562ac70-be90-11ed-a561-1ba1b2769991.html",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      "Grace Wood's profile of Michelle Dean as one of the 17.8% of U.S. winemakers who are women.",
    personIds: ["michelle-marie-murdough"],
    isNew: true,
  },
  {
    id: "src-waters-edge-locations",
    title: "Waters Edge Wineries: Locations directory",
    domain: "watersedgewineries.com",
    url: "https://watersedgewineries.com/locations/",
    branch: "dean",
    recordType: "directory",
    usedFor:
      "Broken Arrow Rose District location opened December 2018; Broken Arrow #2 / Event Center opened December 2021.",
    personIds: ["brian-david-dean", "michelle-marie-murdough"],
    isNew: true,
  },
  {
    id: "src-franchising-waters-edge-awards-2022",
    title:
      "Franchising.com: 2022 Waters Edge Wineries Owners Conference awards (5 Apr 2022)",
    domain: "franchising.com",
    url: "https://www.franchising.com/news/20220405_return_of_annual_waters_edge_wineries_owners_conference_celebrates_company_.html",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      "Michelle Dean named 2022 Operator of the Year, with Most Wine Glasses Sold and Most Wine Bottles Sold.",
    personIds: ["michelle-marie-murdough"],
    isNew: true,
  },
  {
    id: "src-ba-sentinel-chamber-gala-2024",
    title: "Broken Arrow Sentinel: 2024 Chamber awards gala (6 Feb 2024)",
    domain: "basentinel.com",
    url: "https://basentinel.com/broken-arrow-chamber-recognizes-businesses-leaders-at-annual-gala/",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      "Waters Edge Winery named Mid-Size Business of the Year (16–50 employees).",
    personIds: ["michelle-marie-murdough", "brian-david-dean"],
    isNew: true,
  },
  {
    id: "src-hayhurst-david-dean",
    title: "Hayhurst Funeral Home memorial page, David Dean",
    domain: "hayhurstfuneralhome.com",
    url: "https://www.hayhurstfuneralhome.com/obituaries/David-Dean-24/",
    branch: "dean",
    recordType: "obituary",
    usedFor: "David Dean of Broken Arrow, OK: 28 Jan 1939 – 21 Jun 2024.",
    detail: "No written obituary; the tribute wall has no family messages.",
    personIds: ["david-phillip-dean"],
  },
  {
    id: "src-va-gravesite-locator",
    title: "VA Nationwide Gravesite Locator",
    domain: "gravelocator.cem.va.gov",
    url: "https://gravelocator.cem.va.gov/",
    branch: "dean",
    recordType: "military",
    usedFor:
      "Checked for David P. Dean: no VA-furnished marker or Fort Gibson National Cemetery burial listed.",
    personIds: ["david-phillip-dean"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1964-p670",
    title: "NY State Marriage Index, 1964, p. 670",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1964/page/n684/mode/1up",
    branch: "dean",
    recordType: "marriage-index",
    usedFor: "David P. Dean married Linda A. Greene, Canisteo, 7 Mar 1964.",
    detail:
      "DEAN DAVID P, Canisteo, spouse code GREE, 3/7, cert. 8922. The archive.org OCR text garbles the spouse column; the page scan is clear.",
    personIds: ["david-phillip-dean", "linda-a-green"],
  },
  {
    id: "src-ny-marriage-index-1964-p1026",
    title: "NY State Marriage Index, 1964, brides, p. 1026",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1964/page/n1047/mode/1up",
    branch: "green-kieff",
    recordType: "marriage-index",
    usedFor:
      "The bride's entry for cert. 8922 proves Linda's legal maiden spelling, Greene.",
    detail:
      'Archive.org leaf 1048, p. 1026: "650 GREENE LINDA A, CANISTE[O], DEAN, 3 7, 8922": the bride page twin of David P. Dean\'s groom entry on p. 670.',
    personIds: ["linda-a-green", "david-phillip-dean"],
    isNew: true,
  },
  {
    id: "src-canisteo-alumni",
    title: "Canisteo High School alumni roster (AlumniClass)",
    domain: "alumniclass.com",
    url: "https://www.alumniclass.com/canisteo-high-school-redskins-ny/alumni/",
    branch: "green-kieff",
    recordType: "directory",
    usedFor: "Linda Greene, Canisteo High School Class of 1963.",
    personIds: ["linda-a-green"],
    isNew: true,
  },
  {
    id: "src-steuben-obit-index-d",
    title: "Steuben County Historian obituary index, D",
    domain: "steubencountyny.gov",
    url: "https://www.steubencountyny.gov/DocumentCenter/View/750/D-DAngelo-to-Dzybon-PDF",
    branch: "dean",
    recordType: "finding-aid",
    usedFor:
      "About 100 Steuben Deans, including Irene (\"DEAN KATHRYN 82 1910 1992 Fremont St Marys Cemetery\") and George D. Dean's first cousins Francis E. (1906–1979, St. Ann's Cemetery, Hornellsville) and Charles D. (1911–1995, Hornellsville).",
    detail:
      'Re-read Dec 2026 (104-page PDF dated 08/25/2023). The only George Dean is "GEORGE … 1904 PRATTSBURGH", not him. No Kathryn or Katherine Davis born about 1884–85 is buried at Hornell or Fremont; the nearest is "DAVIS KATHERINE 95 1880 1975 Erwin Fairview Cemetery", unproven.',
    personIds: [
      "kathryn-irene-davis",
      "george-dean",
      "kathryn-davis",
      "mack-j-dean",
    ],
  },
  {
    id: "src-gate-of-heaven-andover",
    title:
      "Gate of Heaven Catholic Cemetery, Andover, NY (Painted Hills, Wayback Machine copy of 30 Aug 2025)",
    domain: "web.archive.org",
    url: "https://web.archive.org/web/20250830185959/http://www.paintedhills.org/ALLEGANY/GatesofHeaven.html",
    branch: "dean",
    recordType: "cemetery",
    usedFor:
      '"DEAN, George Donald. Born 11/17/1909, died 8/7/1992"; "DEAN, Frank. Spouse of Margaret S. Born 1881, died 1968"; "DEAN, Margaret S. Spouse of Frank. Born 1887, died 1971"; and "MCANDREW, Teresa Ann (Dean) … Dau of Frank B. and Margaret G. (Shine) Dean. Wed 9-12-1940".',
    detail:
      "The live paintedhills.org page refused connections in Dec 2026, so the archived copy is cited. Its death day for George, 7 Aug 1992, is a typo: Social Security and the ACHS veterans list give 17 Aug 1992.",
    personIds: [
      "george-dean",
      "frank-b-dean",
      "margaret-shine",
      "teresa-ann-dean",
    ],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1937-brides",
    title: "NY State Marriage Index, 1937, p. 486 (leaf n494): Davis",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1937/page/n494/mode/1up",
    branch: "dean",
    recordType: "marriage-index",
    usedFor:
      'The bride: "Davis | Kathryn I. | 17 Apr | Hornell | 15490", right-hand column, read from the page scan.',
    detail:
      "Page image: archive.org/download/New_York_State_Marriage_Index_1937/page/n494.jpg. The 1937 volume has no spouse column; the certificate number pairs her with the groom on p. 493.",
    personIds: ["kathryn-irene-davis", "george-dean"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1937-grooms",
    title: "NY State Marriage Index, 1937, p. 493 (leaf n501): Dean",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1937/page/n501/mode/1up",
    branch: "dean",
    recordType: "marriage-index",
    usedFor:
      'The groom: "Dean | George | 17 Apr | Hornell | 15490", left-hand column. Same date, place and certificate as Kathryn I. Davis, so the two are one marriage.',
    detail:
      'The groom has no middle initial. The next entry, "George B., 9 Oct, Rch., 53954", is a different man.',
    personIds: ["george-dean", "kathryn-irene-davis"],
    isNew: true,
  },
  {
    id: "src-ny-birth-index-1909",
    title: "New York State Birth Index, 1909, p. 253 (leaf n257)",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Birth_Index_1909/page/n257/mode/1up",
    branch: "dean",
    recordType: "vital-index",
    usedFor:
      "George D. Dean's birth: \"Dean | George | 17 Nov | Andover | 53958\", read from the page scan (the OCR text's 53366 is wrong).",
    detail:
      'The only other George Dean born in New York in 1909 follows directly: "George F | 20 Jul | Centervillage | 63369".',
    personIds: ["george-dean"],
    isNew: true,
  },
  {
    id: "src-ny-birth-index-1910",
    title: "New York State Birth Index, 1910 (leaf n269)",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Birth_Index_1910/page/n269/mode/1up",
    branch: "dean",
    recordType: "vital-index",
    usedFor:
      'Irene\'s likely birth: "Davis | Katherine I | 16 Jul | Hornell | 38271".',
    detail:
      "Printed page about 266 (the corner number is trimmed). The index names no parents, so it stays Likely until birth certificate 38271 is read.",
    personIds: ["kathryn-irene-davis"],
    isNew: true,
  },
  {
    id: "src-1910-census-andover-frank",
    title:
      "1910 US census, Andover Township, Allegany Co., ED 10, sheet 5B (leaf n755)",
    domain: "archive.org",
    url: "https://archive.org/details/13thcensus1910po923unit/page/n755/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Dwelling 103, family 109, lines 83–85: "Dean, Frank B.", head, 27, farmer; "Margaret G.", wife, 24, mother of 1 child, 1 living; "George D.", son, 4/12.',
    detail:
      'SD 20, enumerated 2–4 May 1910 by Lloyd R. Watson. "4/12" is four months, which fits a 17 Nov 1909 birth.',
    personIds: ["frank-b-dean", "margaret-shine", "george-dean"],
    isNew: true,
  },
  {
    id: "src-1910-census-andover-michael",
    title:
      "1910 US census, Andover Township, Allegany Co., ED 10, sheet 5A (leaf n754)",
    domain: "archive.org",
    url: "https://archive.org/details/13thcensus1910po923unit/page/n754/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Lines 43–48: "Dean, Michael", head, 65, widowed, own income; "Broderick, George T.", son-in-law, 34, traveling fruit salesman; "Hattie T.", daughter, 34, married 9 years, no children. Next dwelling: "Dean, Mac J.", head, 25, farmer, married 4 years; Margaret, wife, 25; Francis, son, 3, born District of Columbia.',
    detail: "Frank B. Dean's household (sheet 5B) is ten dwellings further on.",
    personIds: ["michael-dean", "harriet-t-dean", "mack-j-dean"],
    isNew: true,
  },
  {
    id: "src-1920-census-andover",
    title:
      "1920 US census, Andover Township, Allegany Co., ED 10, sheet 1A (leaf n714)",
    domain: "archive.org",
    url: "https://archive.org/details/14thcensusofpopu1084unit/page/n714/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Dwelling 2, family 2, lines 6–10: "Dean, Frank B.", head, 37, farmer, owner; "Marguerite", wife, 31; "George D.", son, 10; "Teresa", daughter, 5; "Rita", daughter, 1 6/12.',
    detail:
      "SD 22, enumerated 2–3 Jan 1920 by Clifford T. Burdick. This census alone gives Frank's father's birthplace as Ireland; every other record says New York.",
    personIds: [
      "frank-b-dean",
      "margaret-shine",
      "george-dean",
      "teresa-ann-dean",
      "rita-l-dean",
    ],
    isNew: true,
  },
  {
    id: "src-1930-census-andover",
    title:
      "1930 US census, Andover Township, Allegany Co., ED 2-10, sheet 1A (leaf n987)",
    domain: "archive.org",
    url: "https://archive.org/details/newyorkcensus00reel1405/page/n987/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Dwelling 10, family 10, lines 36–40: "Dean, Frank B.", head, 46, owner, farmer, 25 at first marriage; "Margaret S.", wife, 40, 19 at first marriage, her parents born in the Irish Free State; "George D.", son, 20, single, unpaid worker on the farm; "Teresa A.", daughter, 16; "Reta L.", daughter, 11.',
    detail:
      'SD 12, enumerator Charles Hammond. The "Wellsville Road" margin label runs beside lines 40–49, just below this family.',
    personIds: [
      "frank-b-dean",
      "margaret-shine",
      "george-dean",
      "teresa-ann-dean",
      "rita-l-dean",
    ],
    isNew: true,
  },
  {
    id: "src-1950-census-andover-dean",
    title: "1950 US census, Andover Township, Allegany Co., ED 2-12, sheet 3",
    domain: "1950census.archives.gov",
    url: "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-173053%2F43290879-New_York-173053-0004.jpg/full/2400,/0/default.jpg",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Lines 25–26: "Dean, Frank B.", head, 68, farmer; Margaret, wife, 63. George is not with them. Lines 21–24: Dean, Charles, head, carpenter\'s helper at the state university, with Lillian, 38, Harriet, 10, and Charlotte, 7.',
    detail: "Enumerated 3 Apr 1950 by Blaine Benedict.",
    personIds: ["frank-b-dean", "margaret-shine", "george-dean", "mack-j-dean"],
    isNew: true,
  },
  {
    id: "src-1900-census-andover",
    title:
      "1900 US census, Andover Township, Allegany Co., ED 6, sheet 14A (leaf n177)",
    domain: "archive.org",
    url: "https://archive.org/details/12thcensusofpopu1008unit/page/n177/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Dwelling 329, family 345, lines 19–23: "Dean, Michael", head, born July 1842, farmer, married 32 years; "Teresa M.", wife, born May 1847, mother of 8, 6 living; "Frank D." [B.], son, born June 1881; "Mack J.", son, born Aug 1884; "Annie", daughter, born May 1880, saleswoman (dry goods).',
    detail:
      "SD 16, enumerated 15 Jun 1900 by Herbert P. Bundy. The William, Patrick A. and John Dean households on sheets 13B–14A belong to Anthony P. Dean's family, not Michael's brothers.",
    personIds: [
      "michael-dean",
      "teresa-m-mccormick",
      "frank-b-dean",
      "mack-j-dean",
      "anna-dean",
    ],
    isNew: true,
  },
  {
    id: "src-1880-census-andover",
    title: "1880 US census, Andover, Allegany Co., ED 6, page 34 (leaf n183)",
    domain: "archive.org",
    url: "https://archive.org/details/10thcensus0809unit/page/n183/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Dwelling 342: "Dean, Patrick", 65, farmer, born Ireland; Bridget, 64, wife; Mary, 35, daughter; Anthony, 32, son; "Rourke, Maggie", 9, granddaughter. Dwelling 346: "Dean, Michel", 37, farmer; Teresa, 33, wife; Mary E., 10; Hattie, 5; James, 3; Anna, 1.',
    detail:
      'SD 9, enumerated 24 Jun 1880. Between the two: Tulis (343), "Dean, Anthony", 54 (344) and "Dean, Patrick A.", 34 (345).',
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "mary-dean",
      "anthony-c-dean",
      "bridget-dean",
      "michael-dean",
      "teresa-m-mccormick",
      "mary-e-dean",
      "harriet-t-dean",
      "james-p-dean",
      "anna-dean",
    ],
    isNew: true,
  },
  {
    id: "src-1865-ny-census-andover",
    title:
      "1865 New York State census, Andover, Allegany Co., page 34 (ACHS image Andover0378.jpg)",
    domain: "gallery2.alleganyhistory.org",
    url: "https://gallery2.alleganyhistory.org/gallery/Census%20Pages/1865%20Census/1865%20Census-Towns%20A-E/Andover/Andover0378.jpg",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Dwelling 242 (log, $10), family 250, lines 21–28: "Patrick Dean", 56, born Ireland, farmer, naturalized voter, landowner; "Bridget Dean", wife, born Ireland, 6 children; "Mike Dean", 21, son, born Allegany; Anthony, 17, son; Mary, 19, daughter; Edward, 14, son; Ellen, 12, daughter; Bartley, 8, son.',
    detail:
      'Enumerated 23 Jun 1865 by John Seaman; Allegany County Clerk copy hosted by ACHS. Bridget\'s age is written 35, a slip. Page 12 (Andover0356.jpg) has the other Irish-born Dean household, Anthony Dean, 48, whose son "Mike Dean", 12, was born about 1853 and is not our Michael.',
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "michael-dean",
      "anthony-c-dean",
      "mary-dean",
      "edward-dean",
      "ellen-dean",
      "bartley-dean",
    ],
    isNew: true,
  },
  {
    id: "src-1865-andover-index",
    title: "1865 New York State census, Andover: name index (ACHS, PDF)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/images/stories/Research/Research_Pdf/Census_Pdf/andover_index_1865.pdf",
    branch: "dean",
    recordType: "finding-aid",
    usedFor:
      "Finding aid for the 1865 Andover census pages, used to locate Patrick Dean's household on page 34.",
    personIds: ["patrick-dean", "michael-dean"],
    isNew: true,
  },
  {
    id: "src-achs-1850-andover",
    title:
      "1850 Andover census, part 4 (ACHS transcription by Mary Rhodes, 2007)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/census/1850-census/andover1/3034-1850-andover-census-part-4",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Page 23, house 170, family 176: "Dean, Patrick | 40 | m | Farmer | Ireland"; "Dean, Briget | 35 | f | Ireland"; "Dean, Briget | 11 | f | NY".',
    detail:
      'Supporting only: the transcription starts page 24 with "171 176 Burt, Walter…" and lists under Burt the children Emeline 7, Michael 5, Mary A 6 and Anthony 3, probably Deans split across the page break. The 1850 image was not found free online.',
    personIds: ["patrick-dean", "bridget-omalley", "bridget-dean"],
    isNew: true,
  },
  {
    id: "src-andover-news-1890-patrick-dean",
    title: "Andover News, 12 Feb 1890, p. 3: Patrick Dean's death notice",
    domain: "nyshistoricnewspapers.org",
    url: "https://nyshistoricnewspapers.org/?a=d&d=andn18900212-01.1.3",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"In Andover, Sunday, Feb. 9, 1890, Patrick Dean. He was the father of Michael, Edward and Anthony Dean, of Andover, and Mrs. Rourke of Hornellsville. The funeral was held on Tuesday."',
    detail:
      "Confirms his death date and names four children living in 1890, including his daughter Mrs. Rourke of Hornellsville.",
    personIds: [
      "patrick-dean",
      "michael-dean",
      "edward-dean",
      "anthony-c-dean",
      "bridget-dean",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-1897-bridget-dean",
    title: "Andover News, 25 Aug 1897, p. 1: Bridget Dean's obituary",
    domain: "nyshistoricnewspapers.org",
    url: "https://nyshistoricnewspapers.org/?a=d&d=andn18970825-01.1.1",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      "Mrs. Bridget Dean, widow of Patrick Dean, died of old age at 8 o'clock on 21 Aug 1897 at her daughter's home about two miles south of Andover village, aged 8[7?]. It lists her surviving children in order of birth: Mrs. Rourke of H[ornellsville], Michael Dean, Mrs. Michael [Shields?], Anthony Dean of Andover, Edward Dean of Hackensack, N.J., and Mrs. H[...] Horan of Andover.",
    detail:
      'It says "She was born in County", but the county name and the rest of the right half of the column are lost in a dark band on the microfilm. The page survives only as a black-and-white scan, so the band is solid black and no enhancement can bring the name back. The personal column on the same page notes "E. R. [or B.] Dean, of Hackensack, N. J., is visiting friends and relatives in town."',
    personIds: [
      "bridget-omalley",
      "patrick-dean",
      "bridget-dean",
      "michael-dean",
      "mary-dean",
      "anthony-c-dean",
      "edward-dean",
      "ellen-dean",
    ],
    isNew: true,
  },
  {
    id: "src-michael-dean-obituary-1913",
    title:
      "Michael Dean obituary, Andover News, 1 Aug 1913 (ACHS transcription)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/obituaries/allegany-county-obituaries/c-d103/3425-dean-michael",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Michael Dean was born in Andover seventy-one years ago, the 18th of last July … He leaves six children, Mrs. Mary Gallagher of Washington D.C., Mrs. George Broderick of Hornell, Mrs. J. E. Cannon of Andover, James P., Frank and Mack Dean of Andover."',
    detail:
      'Found dead in a chair on his front porch on a Friday morning by his son Mack, "who lives in a house in the same yard". "Mr. Dean\'s wife died some thirteen years ago." Rev. Charles Maxwell of Attica, "a nephew of Mrs. Dean", assisted; interment in St. John\'s Catholic cemetery.',
    personIds: [
      "michael-dean",
      "teresa-m-mccormick",
      "mary-e-dean",
      "harriet-t-dean",
      "anna-dean",
      "james-p-dean",
      "frank-b-dean",
      "mack-j-dean",
    ],
    isNew: true,
  },
  {
    id: "src-achs-st-johns-andover",
    title: "St. John's Cemetery (Lever Hill), Andover (ACHS list)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/cemeteries/a-e241/andover220/1428-st-johns",
    branch: "dean",
    recordType: "cemetery",
    usedFor:
      '"Dean, Patrick (hus.of Bridget O\'Malley) | 0/0/1812 | 2/9/1890 85yrs."; "Dean, Bridget O\'Malley (wife of Patrick) | 0/0/1815 | 8/23/1897 82yrs."; "Dean, Michael (hus of Theresa McCormick) | 7/18/1843 | 7/24/1913"; "Dean, Theresa McCormick (wife of Michael) | 4/23/1845 | 9/27/1900"; "Dean, Anthony C. (son of Patrick & Bridget) | 11/15/1846 | 9/1/1905 58yrs.6mo."',
    detail:
      "The only source for the maiden names O'Malley and McCormick, which therefore stay Likely. Also Bartholomew Dean, d. 29 Oct 1879, 22 yrs, and Bridget Dean O'Rourke, wife of Timothy.",
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "michael-dean",
      "teresa-m-mccormick",
      "anthony-c-dean",
      "bartley-dean",
      "bridget-dean",
    ],
    isNew: true,
  },
  {
    id: "src-achs-gate-of-heaven",
    title:
      "Gate of Heaven Cemetery, Andover, A–H (ACHS list, compiled by William A. Greene)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/cemeteries/a-e241/andover220/1429-gate-of-heaven",
    branch: "dean",
    recordType: "cemetery",
    usedFor:
      '"Dean, George D. (son of Frank & Margaret) WWII | 11/17/1909 | 8/17/1991"; "Dean, Frank B. (hus of Margaret Shine) | 0/0/1881 | 8/24/1968"; "Dean, Margaret Shine (wife of Frank B.) | 0/0/1887 | 3/22/1971".',
    detail:
      'Updated 31 Jan 2017. George\'s death year, 1991, is a typo: Social Security and the ACHS WWII veterans list give 1992. Also lists Hattie Broderick (d. 3 Jul 1946) as "dau of Michael & Teresa".',
    personIds: [
      "george-dean",
      "frank-b-dean",
      "margaret-shine",
      "harriet-t-dean",
    ],
    isNew: true,
  },
  {
    id: "src-achs-andover-all-veterans",
    title: "All veterans buried in Andover (ACHS)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/veterans-of-allegany-county-ny/veterans-a-e/andover-veterans/1883-all-veterans-buried-in-andover",
    branch: "dean",
    recordType: "military",
    usedFor: '"Dean, George D. | WWII | Gate of Heaven".',
    personIds: ["george-dean"],
    isNew: true,
  },
  {
    id: "src-ssa-death-george-d-dean",
    title:
      "Social Security death record (NUMIDENT), George D. Dean, 1992 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=3401&mtch=7&cat=all&tf=F&sc=31405,31421,31423,31392,31393,31394,31395,31412,31413,31414&bc=sl,fd&txt_31421=GEORGE&op_31421=0&nfo_31421=V,16,1900&txt_31423=DEAN&op_31423=0&nfo_31423=V,21,1900&txt_31394=1909&op_31394=3&nfo_31394=N,4,1900&rpp=10&pg=1&rid=4617792&rlst=4454369,4472782,4484764,4536198,4553360,4617792,4786764",
    branch: "dean",
    recordType: "vital-index",
    usedFor:
      "GEORGE D DEAN, born 17 Nov 1909, died 17 Aug 1992; last residence ZIP 75080, Richardson, Texas. A New York-issued number.",
    detail:
      "NUMIDENT death files, last names C–D. The Texas residence matches the family's memory that David moved George to Texas and George died there, which makes this record part of the proof of his identity. No SS-5 application for him is in NARA's online application file.",
    personIds: ["george-dean"],
    isNew: true,
  },
  {
    id: "src-ssa-claim-george-d-dean",
    title:
      "Social Security claim record (NUMIDENT), George D. Dean, 1972 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=3441&mtch=6&cat=all&tf=F&sc=31558,31521,31539,31541,31512,31511,31517,31537&bc=sl,fd&txt_31521=GEORGE&op_31521=0&nfo_31521=V,15,1900&txt_31539=DEAN&op_31539=0&nfo_31539=V,20,1900&txt_31511=1909&op_31511=3&nfo_31511=N,4,1900&rpp=10&pg=1&rid=316956&rlst=315355,315654,316956,317360,317511,317956",
    branch: "dean",
    recordType: "vital-index",
    usedFor:
      "Life claim filed 14 Oct 1972 at the San Bernardino, California field office by George D. Dean, born 17 Nov 1909.",
    detail: "Both parents' name fields are blank.",
    personIds: ["george-dean"],
    isNew: true,
  },
  {
    id: "src-ny-death-index-1952",
    title: "New York State Death Index, 1952, p. 380 (leaf n385)",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Death_Index_1952/page/n385/mode/1up",
    branch: "dean",
    recordType: "vital-index",
    usedFor:
      "George R. Dean, died 27 Jul 1952 at Bath, age 52 or 53 (the second digit is faint), certificate 45767: once a weak candidate for Irene's husband, now ruled out.",
    detail:
      "The 1952 index has a numeric cause-of-death column; his code, 540, is ulcer of the stomach in ICD-6. Nothing else on the line describes the death.",
    personIds: ["george-dean"],
    isNew: true,
  },
  {
    id: "src-st-marys-fremont",
    title: "St. Mary's Cemetery, Fremont, NY (Painted Hills), A–K",
    domain: "paintedhills.org",
    url: "https://www.paintedhills.org/STEUBEN/StMarysFremont/StMarysFremontAK.html",
    branch: "dean",
    recordType: "cemetery",
    usedFor:
      "Burial of Irene (Davis) Dean; Kay Wall is buried in the same cemetery.",
    detail:
      'The A–K list also has "DAVIS, Leo A., Born 1905, Died 1986", "DAVIS, Merlin J., Born 1906, Died 1985" and "DAVIS, Helen E, Born 1899, Died 1988": Irene\'s brothers and Leo\'s wife. The list is alphabetical, not by plot.',
    personIds: [
      "kathryn-irene-davis",
      "kathryn-kay-wall",
      "leo-a-davis",
      "merlin-j-davis",
    ],
    isNew: true,
  },
  {
    id: "src-rebecca-murdough-notice-2000",
    title: "Rebecca L. Murdough death notice, Buffalo News, 2 Aug 2000",
    domain: "legacy.com",
    url: "https://www.legacy.com/obituaries/name/rebecca-murdough-obituary?pid=1278544",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      "The keystone record: proves Jared's parents, Charles K. and Barbara, Kim, both sets of Michelle's grandparents and Michelle's siblings.",
    personIds: [
      "rebecca-lynn-murdough",
      "jared-brian-dean",
      "brian-david-dean",
      "michelle-marie-murdough",
      "charles-k-murdough",
      "barbara-ann-maulucci",
      "kim-murdough",
      "charles-r-murdough",
      "heather-roberts",
      "douglas-czechowski",
      "miranda-bisner",
      "alex-czechowski",
      "steve-clements",
      "jean-cislo",
      "daniel-rocco-maulucci",
      "robert-c-murdough",
      "lois-m-kemp",
    ],
  },
  /* Andover and Wellsville newspapers on Old Fulton NY Post Cards (Dec 2026) */
  {
    id: "src-bolivar-breeze-1897-bridget-dean",
    title:
      "Bolivar Breeze, 2 Sep 1897: Bridget Dean's death (from the Andover News)",
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2021/Bolivar%20NY%20Breeze/Bolivar%20NY%20Breeze%201895-1898/Bolivar%20NY%20Breeze%201895-1898%20-%200861.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"Mrs. Bridget Dean died at the home of her daughter, Mrs. Michael Shields about two miles southwest of this village, at 2 o\'clock p. m., Saturday, August 21, 1897, after an illlness of two weeks, aged 87 years."',
    detail:
      "Reprinted under \"Andover Antics. From the Andover News.\" The page is undated; the issue date comes from the neighbouring pages and the correspondents' datelines. It confirms the daughter's name, Shields, which is blurred in the Andover News, and gives the hour as 2 p.m. It does not name her county.",
    personIds: ["bridget-omalley", "mary-dean"],
    isNew: true,
  },
  {
    id: "src-andover-news-1900-teresa-dean",
    title: 'Andover News, 3 Oct 1900, p. 1: "Mrs. Michael Dean Buried"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201900/Andover%20NY%20News%201900%204562.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      'Teresa\'s obituary: "Mrs. Teressa McCormick Dean … was born in Greenwood, N. Y., April 23, 1845", survived by her husband Michael and six children. Proves her maiden name.',
    detail:
      "Funeral at Blessed Sacrament the Thursday before (27 Sep 1900), solemn Requiem High Mass, Father O'Brien of Wellsville celebrant; burial in the Catholic cemetery. She had kidney trouble and had recently come home from the Sisters' Hospital at Buffalo. The children are listed as Mrs. Gallagher and James of Washington, D.C., Harriet, Anna, Robert and Frank.",
    personIds: ["teresa-m-mccormick", "michael-dean", "frank-b-dean"],
    isNew: true,
  },
  {
    id: "src-andover-news-1913-michael-dean-page",
    title:
      "Andover News, 1 Aug 1913, p. 1: Michael Dean's obituary (page image)",
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201913/Andover%20NY%20News%201913%207281.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      'The original page of Michael\'s obituary, until now known from the ACHS transcription. It adds the cause of death, "dilation of the heart", and his early life.',
    detail:
      'As a boy he helped plant the trees along the farm he later bought and lived on for twenty-five years; as a young man he worked some months at railroad construction. His daughter-in-law, Mack\'s wife, found him. Funeral Monday at Blessed Sacrament, Rev. J. J. Sheehy, assisted by Rev. Charles Maxwell of Attica, "a nephew of Mrs. Dean".',
    personIds: [
      "michael-dean",
      "teresa-m-mccormick",
      "frank-b-dean",
      "mack-j-dean",
    ],
    isNew: true,
  },
  {
    id: "src-greenwood-times-1913-ellen-horan",
    title: 'Greenwood Times, 14 Feb 1913: "Mrs. Henry Horan" (Ellen Dean)',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Greenwood%20NY%20Times/Greenwood%20NY%20Times%201913-1914/Greenwood%20NY%20Times%201913-1914%20-%200056.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Ellen Horan was born Mar. 29, 18[5]3 on the farm now occupied by Frank Dean." Her surviving brothers and sisters: "Michael Dean, Mrs. Rourk and Mrs. Shields of Andover and E. B. Dean of Washington, D. C."',
    detail:
      "Printed by the Andover News office. She died Saturday 8 Feb 1913 after more than a year's illness and was buried at St. John's, carried by her four sons. She married Henry Horan at 19. Mr. and Mrs. Geo. Broderick of Hornell (Michael's daughter Hattie) were among the mourners. The farm where Patrick's daughter was born was Frank B. Dean's in 1913.",
    personIds: [
      "ellen-dean",
      "michael-dean",
      "bridget-dean",
      "mary-dean",
      "edward-dean",
      "frank-b-dean",
      "patrick-dean",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-1905-anthony-c-dean",
    title: 'Andover News, Sept. 1905: "Anthony Dean Dies"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201905/Andover%20NY%20News%201905%205868.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Anthony C. Dean, a life long resident, died at the home of his sister Mrs. Michael Shields, Saturday morning aged 55 years. He is survived by two brothers, Ed. Dean of Hackensac, N. J., and Michael Dean of this village and two sisters, Mrs. Michael Shields and Mrs. Henry Horan."',
    detail:
      "Issue of about 8 Sep 1905. The State death index has Anthony Dean, 2 Sep 1905, Andover, cert. 37941. The notice leaves out his sister Mrs. Rourke, who lived until 1918.",
    personIds: [
      "anthony-c-dean",
      "michael-dean",
      "mary-dean",
      "ellen-dean",
      "edward-dean",
    ],
    isNew: true,
  },
  {
    id: "src-greenwood-times-1918-bridget-rourke",
    title: 'Greenwood Times, 15 Feb 1918: "Mrs. Bridget Rourke Dead"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Greenwood%20NY%20Times/Greenwood%20NY%20Times%201918-1919/Greenwood%20NY%20Times%201918-1919%20-%200052.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"Mrs. Bridget Rourke died Wednesday, February 13th, at her residence on Dyke Street, following an illness of months duration. Deceased was about 80 years of age."',
    detail:
      'The State death index has "Bridget D. Rourke", 13 Feb 1918, Andover, cert. 10280; the middle initial D. is for Dean.',
    personIds: ["bridget-dean"],
    isNew: true,
  },
  {
    id: "src-andover-news-1907-dean-shine-wedding",
    title: 'Andover News, 29 Nov 1907, p. 1: "Shine–Dean" wedding',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201907/Andover%20NY%20News%201907%206265.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      "\"The wedding of Margaret Shine, daughter of Mr. and Mrs. Dennis Shine, of Wellsville, and Frank B. Dean, of this village, took place at the Immaculate Conception church Tuesday morning, Rev. R. O'Brien performing the ceremony.\" Proves Margaret's maiden name and names her parents.",
    detail:
      "Reprinted from the Wellsville Reporter. The bride's sister Elizabeth Shine and the groom's cousin Edward Horan attended them; the wedding dinner was at the bride's parents' home on Dyke Street, Wellsville; the couple left for Buffalo and Washington. The headline says \"Married Sunday\" but the text says Tuesday, most likely 26 Nov 1907.",
    personIds: [
      "frank-b-dean",
      "margaret-shine",
      "dennis-shine",
      "honora-okeefe",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-1907-dean-reception",
    title: 'Andover News, 20 Dec 1907, p. 1: "Reception to Mr. and Mrs. Dean"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201907/Andover%20NY%20News%201907%206236.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      'The Immaculate Conception Lyceum of Wellsville honored "Mr. and Mrs. Frank B. Dean, of Andover, who recently returned from their wedding trip. Mrs. Dean (nee Margaret Shine) was a popular member o[f] the Lyceum".',
    detail:
      "Reprinted from the Wellsville Reporter. The society gave the couple a set of silver spoons.",
    personIds: ["frank-b-dean", "margaret-shine"],
    isNew: true,
  },
  {
    id: "src-andover-news-1920-dennis-shine",
    title: "Andover News, 12 Mar 1920, p. 5: Dennis Shine's death",
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201920/Andover%20NY%20News%201920%209448.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"Dennis Shine died at his home on Dyke Street, Wellsville, Thursday morning, March 4th. Mr. Shine was 8[3?] years of age and was born in Ireland, coming to Wellsville from that country 55 years ago. He was the father of Mrs. Frank Dean, of Andover."',
    detail:
      "State death index: Dennis Shine, 4 Mar 1920, Wellsville, cert. 20916.",
    personIds: ["dennis-shine", "margaret-shine"],
    isNew: true,
  },
  {
    id: "src-andover-news-1928-lenora-shine",
    title: 'Andover News, 18 May 1928, p. 1: "Mrs. Lenora Shine"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201928/Andover%20NY%20News%201928%202260.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Mrs. Lenora O\'Keefe Shine died May 11, at her home on Dyke street, Wellsville. Deceased was the widow of the late Dennis Shine of that village, and was born in County Cork, Ireland, 75 years ago." Her children include "Mrs. Margaret Dean of Andover".',
    detail:
      "Survivors: Daniel Shine of Galeton, Pa.; John Shine of Elmira; Mrs. Elizabeth Grunes of Olean; Jerry, Dennis and Timothy Shine and Mrs. Mary Anderson of Wellsville; and Mrs. Margaret Dean of Andover. Funeral at Immaculate Conception, Wellsville. State death index: Honora Shine, 11 May 1928, cert. 31454.",
    personIds: ["honora-okeefe", "dennis-shine", "margaret-shine"],
    isNew: true,
  },
  {
    id: "src-friendship-register-1928-shine",
    title: "Friendship Register, 24 May 1928, p. 6: Mrs. Dennis Shine",
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Friendship%20NY%20Weekly%20Register/Friendship%20NY%20Weekly%20Register%201928-1929/Friendship%20NY%20Weekly%20Register%201928-1929%20-%200167.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"Mrs. Dennis Shine, 75, a native of County Cork, Ireland, and a resident of Wellsville since 1870, died at her home May 11."',
    detail:
      "Funeral at Immaculate Conception, 14 May 1928; six grandchildren were pall bearers.",
    personIds: ["honora-okeefe"],
    isNew: true,
  },
  {
    id: "src-achs-sacred-heart-wellsville",
    title: "Sacred Heart Cemetery, Wellsville (ACHS lists O–R and S–Z)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/cemeteries/u-z/wellsville43/3477-sacred-heart-cemetery-s-z",
    branch: "dean",
    recordType: "cemetery",
    usedFor:
      '"Shine | Dennis | Dec 25, 1836 - Mar 4, 1920 \\"Father\\" (Hanora O\'Keefe) Son of Patarick and Margaret Fitzgerald Shine"; "Shine | Hanora O\'Keefe | \\"Mother\\" Aug 19, 1852 - May 11, 1928 (Dennis) Dau of Jeremiah and Margaret O\'Brien O\'Keefe".',
    detail:
      "The only source for the next generation, Patrick and Margaret (Fitzgerald) Shine and Jeremiah and Margaret (O'Brien) O'Keefe, who therefore stay Likely. The O–R list has \"O'Keefe | Margaret O'Brien | June 8, 1807 - Sept 10, 1892\". The S–Z list also has the Shine sons: Patrick J. (1872–1915), Jeremiah J. (1873–1946), Dennis F. Jr. (1875–1951), Daniel B. (1877–1949), Timothy J. (1879–1941), John H. (1880–1962) and Joseph R. (1887–1918).",
    personIds: [
      "dennis-shine",
      "honora-okeefe",
      "patrick-shine",
      "margaret-fitzgerald",
      "jeremiah-okeefe",
      "margaret-obrien",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-1968-frank-dean",
    title: "Andover News, 29 Aug 1968, p. 1: Frank B. Dean's obituary",
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201968/Andover%20NY%20News%201968%203022.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"A native and lifelong resident of Andover, he was a son of Michael and Theresa McCormick Dean." Survived by "his widow, Margaret Shine Dean", daughters Theresa McAndrew and Rita Burdick, and "a son, George of Calimesa, Calif."',
    detail:
      "He died at Bethesda Community Hospital, Hornell, Saturday 24 Aug 1968, a retired farmer of Andover RD 1, a member of Blessed Sacrament Church and its Holy Name Society. Requiem Mass at Blessed Sacrament, Rev. John R. Shea; burial Gate of Heaven. Seven grandchildren. State death index file 65185, age 87. The Personals page of 8 Aug 1968 reports George arriving from Calimesa because of his father's illness.",
    personIds: [
      "frank-b-dean",
      "margaret-shine",
      "michael-dean",
      "teresa-m-mccormick",
      "george-dean",
      "teresa-ann-dean",
      "rita-l-dean",
    ],
    isNew: true,
  },
  {
    id: "src-olean-times-herald-1971-margaret-dean",
    title: 'Olean Times Herald, 24 Mar 1971, p. 8: "Mrs. Frank Dean"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspaper%2024/Olean%20NY%20Times%20Herald/Olean%20NY%20Times%20Herald%201971/Olean%20NY%20Times%20Herald%201971%2001092.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Mrs. Dean was born in Wellsville, a daughter of Dennis and Honora Keefe Shine. In November 1907, she married Frank Dean, who died Aug. 24, 1968."',
    detail:
      "She died at the Wellsville Nursing Home on Monday 22 Mar 1971 after a long illness. Survivors: daughters Teresa McAndrew and Rita Burdick, son George Dean of Calimesa, Calif., grandchildren and great-grandchildren, and a sister, Mrs. Leo (Mary) Anderson of Wellsville. A member of Blessed Sacrament Church and its Altar Society; Requiem Mass at Blessed Sacrament and burial at Gate of Heaven. State death index file 16845, age 84.",
    personIds: [
      "margaret-shine",
      "frank-b-dean",
      "dennis-shine",
      "honora-okeefe",
      "george-dean",
      "teresa-ann-dean",
      "rita-l-dean",
    ],
    isNew: true,
  },
  {
    id: "src-child-gazetteer-1875-andover",
    title: "Child's Gazetteer of Allegany County, 1875, p. 149: Andover",
    domain: "archive.org",
    url: "https://archive.org/details/gazetteerbusines00chil/page/n162/mode/1up",
    branch: "dean",
    recordType: "directory",
    usedFor:
      '"DEAN, MICHAEL, (Andover,) r 35, farmer 100." Two entries read "Dean, Patrick, (Andover,) r 37, farmer 100" and "… r 45, farmer 100"; one is Patrick, the other Anthony P. Dean\'s son Patrick A.',
    detail:
      "Hamilton Child, Gazetteer and Business Directory of Allegany County, N.Y., for 1875. Road numbers refer to the gazetteer's map. Anthony Dean (probably Anthony P.) farmed 180 acres on road 35; Henry Horan 100 acres on road 38.",
    personIds: ["michael-dean", "patrick-dean"],
    isNew: true,
  },
  {
    id: "src-andover-news-1926-st-mccormick",
    title: 'Andover News, 18 Jun 1926: "S. T. McCormick"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201926/Andover%20NY%20News%201926%201736.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      "Stanislaus T. McCormick of Andover, a possible brother of Teresa, died at St. James Mercy Hospital, Hornell, 12 Jun 1926. The notice names no parents and no Dean relative, so the kinship stays a lead.",
    detail:
      "Survivors: his wife; a daughter, Mrs. Mary Dempsey of Troupsburg; brothers John of Durango, Colo., and Frank of Hornell; sisters Mrs. William Shannessey and Elizabeth McCormick of Troupsburg and Mrs. James F. Sullivan of Hornell. Buried at St. John's. State death index cert. 40414.",
    personIds: ["teresa-m-mccormick"],
    isNew: true,
  },
  {
    id: "src-andover-news-1901-anthony-p-dean-family",
    title:
      'Andover News, 7 Aug 1901, p. 1: "Mrs. Margaret Dean" (widow of Anthony P. Dean)',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201901/Andover%20NY%20News%201901%204798.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      "The other Andover Dean family: Anthony P. Dean and his wife Margaret came from Ireland about 1846, landing at Quebec, worked on the Erie Railroad near Binghamton, and settled at Andover in 1850 or 1851. Neither this notice nor their daughter's names Patrick Dean.",
    detail:
      "Margaret died at Wellsville aged 79; her six children were Patrick, William, Bartholomew and John Dean of Andover and Michael Dean and Mrs. J. D. Magner of Wellsville. Her husband Anthony died 29 Jan 1901. Their daughter Mrs. James O'Leary Jr.'s obituary (Andover News, 17 Jul 1901) calls her the youngest of Anthony Dean's seven children.",
    personIds: ["patrick-dean"],
    isNew: true,
  },

  /* George, Irene and the Davis family of Hornell (Dec 2026) */
  {
    id: "src-andover-news-1937-davis-dean-wedding",
    title: 'Andover News, 23 Apr 1937, p. 1: "Davis — Dean"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201937/Andover%20NY%20News%201937%205372.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"Miss Kathryn Davis of Hornell became the bride of George D. Dean, son of Mr. and Mrs. Frank Dean of Andover" at St. Ann\'s church, Hornell, on Saturday 17 Apr 1937, attended by "Mr. and Mrs. Leo A. Davis of Hornell, brother and sister-in-law of the bride".',
    detail:
      'The first record found that names George\'s wife and his parents together. The couple were to live at 119 Seneca St., Hornell. The front page is the second page of the PDF. The paper repeated the wedding in "years ago" columns of 27 Apr 1967 and 16 Nov 1977.',
    personIds: [
      "george-dean",
      "kathryn-irene-davis",
      "leo-a-davis",
      "frank-b-dean",
      "margaret-shine",
    ],
    isNew: true,
  },
  {
    id: "src-1930-census-hornell-davis",
    title:
      "1930 census, Hornell Ward 1, ED 51-45, sheets 2B and 3B: the Davis family",
    domain: "archive.org",
    url: "https://archive.org/details/newyorkcensus00reel1649/page/n7/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Sheet 3B, 57 Washington St. (4 Apr 1930): "Davis, Kathryn, Head", owner, $8,000, 45, married, first married at 18, born New York of Irish-born parents; "— Irene, Daughter", 19, single, her father born in New York. Sheet 2B, 55 Washington St.: "Davis, Leo A", 24, a silk weaver, with his wife Hellen E. and daughter Mary E.',
    detail:
      "Kathryn is \"M\" (married), not widowed, but no husband lives with her. Both Irene's and Leo's lines give their father's birthplace as New York. He is not named.",
    personIds: [
      "kathryn-davis",
      "kathryn-irene-davis",
      "father-of-irene-davis",
      "leo-a-davis",
    ],
    isNew: true,
  },
  {
    id: "src-hornell-tribune-1928-katherine-davis",
    title:
      "Evening Tribune-Times, Hornell, 1928: Mrs. Katherine Davis's property",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Hornell%20NY%20Evening%20Tribune/Hornell%20NY%20Evening%20Tribune%201928/Hornell%20NY%20Evening%20Tribune%201928%20-%202219.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '31 Aug 1928, p. 3: "Mrs. Katherine Davis has purchased the two family house at No. 57 Washington street from N. J. Travis". 20 Feb 1928, p. 5 (likely the same woman): the Carlton rooming house at 75 Broadway was being sold "by the present proprietress, Mrs. Katherine Davis", who planned to buy a cigar store that "her two sons will operate".',
    detail:
      "The February item is at https://fultonhistory.com/Newspapers%2023/Hornell%20NY%20Evening%20Tribune/Hornell%20NY%20Evening%20Tribune%201928/Hornell%20NY%20Evening%20Tribune%201928%20-%200446.pdf. Neither item mentions a husband.",
    personIds: ["kathryn-davis", "leo-a-davis", "merlin-j-davis"],
    isNew: true,
  },
  {
    id: "src-hornell-tribune-1929-1930-davis",
    title:
      "Evening Tribune-Times, Hornell, 1929–30: the Davises of 57 Washington St.",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201933/Hornell%20NY%20Evening%20Tribune%20Times%201933%2000978_2.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '5 Apr 1930: "Miss Irene Davis of 57 Washington street is seriously ill at her home." 21 Jun 1929: "Merlin Davis of Andover spent yesterday at his home in Washington street." 10 Jan 1929: a lost-dog notice signed "M. J. Davis, 57 Washington street".',
    detail:
      'Old Fulton NY Post Cards files the 1930 items in its 1933 folder; the mastheads read 1930. "M. J. Davis" is most simply Irene\'s brother Merlin J. Davis, not her father.',
    personIds: ["kathryn-irene-davis", "merlin-j-davis", "kathryn-davis"],
    isNew: true,
  },
  {
    id: "src-hornell-tribune-1932-davis-fire",
    title:
      "Evening Tribune-Times, Hornell, 13 Aug 1932: fire at Mrs. Kathryn Davis's house",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201932/Hornell%20NY%20Evening%20Tribune%20Times%201932%2001030_1.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"Double House Owned by Mrs. Kathryn Davis Scene of Bad Fire … The house is occupied by Mrs. Davis on one side and by her son, Leo Davis and family, on the other." Proves Leo as her son.',
    detail:
      "The fire, on Friday afternoon 12 Aug 1932 at 55–57 Washington St., did about $2,000 of damage while Kathryn was in Dansville trying to sell the house. A fireman hurt his wrist (13 Aug, p. 5).",
    personIds: ["kathryn-davis", "leo-a-davis"],
    isNew: true,
  },
  {
    id: "src-andover-news-george-dean-usmc",
    title: "Andover News: Sgt. George Dean, U.S. Marine Corps (1942–45)",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201975/Andover%20NY%20News%201975%205713.pdf",
    branch: "dean",
    recordType: "military",
    usedFor:
      '"Sgt. George Dean arrived home this week being discharged from the U. S. Marine Corps after five years service, 30 months of which was spent overseas in the South Pacific Area. After visiting his parents, Mr. and Mrs. Frank Dean, he expects to return to Los Angeles, Calif., next month, where he has a position." (15 Nov 1945, reprinted 3 Dec 1975, p. 5.)',
    detail:
      'Also: "Sgt. George Dean USMC, arrived July 22 on the USS Salace [Solace] Hospital Ship from South Pacific. He was transferred to the US Naval Hospital at San Diego … He enlisted in the Marines on January 1, 1941" (1945, reprinted 20 Aug 1975, p. 3); his service address in Aug 1944, "Marine Guard, USN Disciplinary Barracks, N.O.B. Terminal Island, San Pedro, Calif." (3 Aug 1944, p. 3); and "P. F. C. George Dean" on Andover\'s list of servicemen (29 Oct 1942, p. 3).',
    personIds: ["george-dean", "frank-b-dean", "margaret-shine"],
    isNew: true,
  },
  {
    id: "src-andover-news-george-dean-california",
    title:
      "Andover News personals: George Dean of Los Angeles and Calimesa, Calif. (1947–76)",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201949/Andover%20NY%20News%201949%209576.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      'His letter of May 1949: "My father sent me some red seed potatoes last winter and I planted them the 10th of March. The tops are now above my knees. Thought you might be interested in seeing what Andover potatoes will do out here." Visits home from Los Angeles (1947, 1950, 1952) and from Calimesa (1964–76) name his parents and sisters.',
    detail:
      'From September 1950 the paper writes "Mr. and Mrs. George Dean" of California, and in 1952 "Mr. and Mrs. George Dean and family" of Los Angeles: a second wife, never named. In early 1948 Frank B. Dean spent three weeks with George in Los Angeles. In 1968 and 1971 George came from Calimesa for his father\'s last illness and his mother\'s death.',
    personIds: [
      "george-dean",
      "frank-b-dean",
      "margaret-shine",
      "teresa-ann-dean",
      "rita-l-dean",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-1968-frank-dean-mourners",
    title:
      "Andover News, 29 Aug 1968, p. 8: mourners at Frank B. Dean's funeral",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201968/Andover%20NY%20News%201968%203384.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      'Among the out-of-town mourners: Shine, Anderson and Keough relatives from Wellsville, "Mr. and Mrs. Francis Dean of Honell, N. Y., and Mr. and Mrs. David Dean of Corning, N, Y."',
    detail:
      "The paper gives no relationships. David Dean of Corning, married, about 40 miles from Hornell, is likely David P. Dean, Frank's grandson.",
    personIds: ["frank-b-dean", "david-phillip-dean"],
    isNew: true,
  },

  /* Round two (Dec 2026): Patrick's brother, the 1870 census, and the Davises */
  {
    id: "src-andover-news-1901-anthony-dean-obituary",
    title: 'Andover News, 6 Feb 1901, p. 1: "Anthony Dean"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201901/Andover%20NY%20News%201901%204774.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"He was born in Ballana, County Mayo, Ireland, in 1822, and came to America, accompanied by his wife, about 55 years ago, landing in Quebec, Canada … Mr. Dean was one of the pioneer settlers of this town, coming here in 1850 or \'51, to the home of his brother Patrick, now deceased, who had settled on what is now the old Dyer estate."',
    detail:
      "Anthony P. Dean died 29 Jan 1901 at his daughter Mrs. J. A. O'Leary's. He was \"survived by one brother residing in Wisconsin\", his wife and seven children, Patrick, William, Barthy, John and Mrs. J. A. O'Leary of Andover and Michael and Mrs. J. D. Magner of Wellsville. The only Patrick Dean at Andover in 1850 was Jared's ancestor, and \"now deceased\" fits his death in 1890; Anthony's son Patrick A. was living. The paper prints \"Ballana\", not Ballina. The sons' 1924 obituaries (Andover News files 1273 and 0869) add nothing on Mayo, but Michael Dean's daughter Mrs. Hattie Broderick was among the relatives at P. A. Dean's funeral, and Mrs. Frank Dean and Henry Horan attended Michael Dean of Wellsville's.",
    personIds: ["patrick-dean", "michael-dean"],
    isNew: true,
  },
  {
    id: "src-1870-census-andover",
    title:
      "1870 census, Andover, Allegany Co., pages 15 and 26: the Deane households",
    domain: "archive.org",
    url: "https://archive.org/details/populationschedu0904unit/page/n207/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Page 26 (18 Jul 1870), dwelling 206: "Deane, Patrick", 60, farmer, real estate $2,500, born Ireland; Bridget, 53; Anthony, 23; Helen [Ellen], 16; Bartley, 13; Mary, 24, domestic servant. Page 15 (13 Jul 1870), dwelling 128: "Deane, Michael", 27, farmer, real estate $2,000; "Terressa", 24; Mary E., 4/12, born in January.',
    detail:
      "Post office Whitesville. Page 15 is at https://archive.org/details/populationschedu0904unit/page/n196/mode/1up. Anthony P. Dean, 48, born Ireland, $5,400, is on page 17 with Margaret and their children.",
    personIds: [
      "patrick-dean",
      "bridget-omalley",
      "michael-dean",
      "teresa-m-mccormick",
      "anthony-c-dean",
      "ellen-dean",
      "bartley-dean",
      "mary-dean",
      "mary-e-dean",
    ],
    isNew: true,
  },
  {
    id: "src-beers-atlas-1869-andover",
    title:
      "1869 Beers atlas of Allegany County, p. 25: Andover, south half (ACHS gallery)",
    domain: "gallery2.alleganyhistory.org",
    url: "https://gallery2.alleganyhistory.org/gallery/Maps/1869%20Allegany%20County%20Atlas/Andover/AndoverTown-South.jpg",
    branch: "dean",
    recordType: "reference",
    usedFor:
      'The map labels "P. Dean" on lot 52, "A. Dean" on lot 68 and "M. Dean" on lot 78 in southern Andover.',
    detail:
      "Initials only, so Likely. P. Dean's neighbours on the map match Patrick's neighbours in the 1870 census, and A. Dean's match Anthony P.'s. M. Dean's lot is the weakest match for Michael.",
    personIds: ["patrick-dean", "michael-dean"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1907",
    title:
      "New York State Marriage Index 1907, pp. 265 and 966: Frank B. Dean and Margaret G. Shine",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1907/page/n269/mode/1up",
    branch: "dean",
    recordType: "marriage-index",
    usedFor:
      '"Dean | Frank B. | 26 Nov | Wellsville | 28358" (p. 265) and "Shine | Margaret G. | 26 Nov | Wellsville | 28358" (p. 966, https://archive.org/details/New_York_State_Marriage_Index_1907/page/n981/mode/1up).',
    detail:
      "The same date, place and certificate number, so one marriage: Tuesday 26 Nov 1907, as the Andover News implied.",
    personIds: ["frank-b-dean", "margaret-shine"],
    isNew: true,
  },
  {
    id: "src-andover-news-1909-dean-reunion",
    title:
      "Andover News, November 1909: a Dean family reunion at Henry Horan's",
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201909/Andover%20NY%20News%201909%206717.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"A family reunion was enjoyed at the home of Henry Horan, Sunday. Mrs. Horan\'s brothers Michael and Edward Dean and sisters Mesdame Sheilds and Rourke taking dinner with her." In the same column: "Ed. Dean, of Scranton was the guest of his sister, Mrs. M. Shields".',
    detail:
      "Issue of the week ending 12 Nov 1909. Patrick and Bridget's five surviving children together. Michael Shields, Mrs. Shields's husband and a G.A.R. veteran, died that autumn; the funeral notices are in files 6720 and 6719.",
    personIds: [
      "michael-dean",
      "ellen-dean",
      "edward-dean",
      "mary-dean",
      "bridget-dean",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-1897-bridget-dean-aged-87",
    title:
      'Andover News, 15 Sep 1897: "Mrs. Bridget Dean of Andover, aged 87 years"',
    domain: "fultonhistory.com",
    url: "https://www.fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201897/Andover%20NY%20News%201897%203963.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"Among recent deaths of old people in Allegany county are those of … Mrs. Bridget Dean of Andover, aged 87 years".',
    detail:
      "No county is given. Fultonhistory's own 1897 Andover News folder lacks the front pages for 18 Aug – 15 Sep 1897, so its copy of the 25 Aug obituary was not found.",
    personIds: ["bridget-omalley"],
    isNew: true,
  },
  {
    id: "src-davis-separation-1922",
    title:
      'Canisteo Times and Corning Evening Leader, October 1922: "Kathryn Davis vs. Harry Davis. Separation."',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201922-1923/Canisteo%20NY%20Times%201922-1923%20-%200393.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      'Canisteo Times, 25 Oct 1922, p. 1, "Sixty-One Cases in Supreme Court": "Kathryn Davis is suing Harry Davis for a separation." Corning Evening Leader, 20 Oct 1922, trial list for the equity term at Corning: "51—Kathryn Davis vs. Harry Davis. Separation."',
    detail:
      'Neither item gives a residence or children, so on its own it does not prove this is Irene\'s mother. It fits: Kathryn was "married" with no husband at home in 1930 and a widow in 1950, and Harry Davis, son of Moses Davis, lived at North Hornell. Corning item: https://fultonhistory.com/Newspaper%2011/Corning%20NY%20Evening%20%20Leader/Corning%20NY%20Evening%20%20Leader%201922%20Oct-Feb/Corning%20NY%20Evening%20%20Leader%201922%20Oct-Feb%201923%20a%20%20Grayscale%20-%200087.pdf',
    personIds: ["kathryn-davis", "father-of-irene-davis"],
    isNew: true,
  },
  {
    id: "src-moses-a-davis-obituary-1922",
    title: 'Cohocton Valley Times-Index, 22 Mar 1922: "Moses A. Davis"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Cohocton%20NY%20Times%20Index/Cohocton%20NY%20Times%20Index%201920-1922/Cohocton%20NY%20Times%20Index%201920-1922%20-%200787.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Mr. Davis was born January 15, 1849 … In the year 1871, he was united in marriage to Miss Viola Peterson by Elisha G. Stephens at Stephens Mills. To them were born two children, Ira and Harry Davis … Beside his wife he is survived by two sons Harry of Hornell and Ira of this place; six grandchildren".',
    detail:
      "He died 17 Mar 1922 at his son Ira's home near Haskinville and was buried at Stephens Mills. The same obituary ran in the Steuben Farmers' Advocate of 29 Mar 1922, p. 6. A January 1922 deed reads \"Fremont—Moses Davis to Ira F. Davis, land $1\". Ira married about 1893 and was still married in 1925, so Harry is the son who fits Kathryn's husband.",
    personIds: ["moses-a-davis", "viola-peterson", "father-of-irene-davis"],
    isNew: true,
  },
  {
    id: "src-hornell-tribune-davis-grandparents",
    title:
      "Evening Tribune-Times, Hornell, 1916–19: the Davis children and their grandparents at Stephens Mills",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201918/Hornell%20NY%20Evening%20Tribune%20Times%201918%2000676_1.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '5 Jul 1918: "Merlin, Leo and Irene Davis of Hornell are visiting their grandparents, Mr. and Mrs. Moses Davis." 9 Nov 1916: "Mrs. Moses Davis. spent the week end at the home of her son Harry Davis of North Hornell."',
    detail:
      'Also 20 Apr 1917 ("Leo and Merlin Davis of North Hornell spent the week end with their grand parents, Moses Davis") and 10 Jun 1919 ("Leo and Merlin Davis spent Sunday with their grandparents, Mr. and Mrs. Mose Davis"). All from the Stephens Mills column. The three names together, in the right town, make a namesake family very unlikely, though no item names the children\'s parents. Mrs. Moses Davis\'s funeral was at Fremont in early October 1931 (Steuben Farmers\' Advocate, 7 Oct 1931).',
    personIds: [
      "kathryn-irene-davis",
      "leo-a-davis",
      "merlin-j-davis",
      "moses-a-davis",
      "viola-peterson",
      "father-of-irene-davis",
    ],
    isNew: true,
  },

  /* ---------------- Green & Kieff line ---------------- */
  {
    id: "src-ny-birth-index-1918",
    title: "New York State Birth Index, 1918, p. 644",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Birth_Index_1918/page/n654",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor: "Lester's birth date, town and certificate number.",
    detail:
      "Green | Lester L. | 28 May | Independence | 37260 (read from the page scan, leaf n654). The Green and Greene pages for 1915, 1920, 1922 and 1923 show no other Lester L. Green(e) born in Allegany or Steuben County.",
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-ny-birth-index-1922",
    title: "New York State Birth Index, 1922, p. 635",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Birth_Index_1922/page/n645",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor: "Montrose C. Green(e)'s birth at Andover.",
    detail:
      "Green | Montrose C. | 14 Apr | Andover | 27213 (read from the page scan, leaf n645).",
    personIds: ["montrose-clinton-greene"],
    isNew: true,
  },
  {
    id: "src-ssa-application-lester",
    title:
      "Social Security application (SS-5), Lester Lavern Greene, 1939 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=3428&mtch=1&cat=all&tf=F&rid=6782506",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      "Proves his full name and parents: Lester Lavern Greene, born 28 May 1918 at Hallsport, NY; father Elmer R. Greene; mother Edythe C. Wheaton.",
    detail:
      "Original application, March 1939, signed by Lester himself. A later application signed by someone else (record 6782507) repeats the same birth and parents as Lester L. Greene, mother Edyth C. Wheaton.",
    personIds: ["lester-green", "elmer-r-greene", "edythe-cora-wheaton"],
    isNew: true,
  },
  {
    id: "src-ssa-application-montrose",
    title:
      "Social Security application (SS-5), Montrose Clinton Greene, 1940 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=3428&mtch=1&cat=all&tf=F&rid=6799183",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      "Montrose Clinton Greene, born 14 Apr 1922 at Andover, NY; father Elmer R. Greene; mother Edythe C. Wheaton: Lester's full brother.",
    detail: "Filed April 1940.",
    personIds: [
      "montrose-clinton-greene",
      "elmer-r-greene",
      "edythe-cora-wheaton",
    ],
    isNew: true,
  },
  {
    id: "src-ssa-application-edythe",
    title:
      "Social Security application (SS-5), Edythe Cora Greene, 1947 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=3428&mtch=1&cat=all&tf=F&rid=6776307",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      "Edythe Cora Greene, born 25 Jul 1899 at West Bingham, PA; father Clinton A. Wheaton; mother Susan E. Hawley.",
    detail: "Filed December 1947, signed by Edythe herself.",
    personIds: ["edythe-cora-wheaton"],
    isNew: true,
  },
  {
    id: "src-ssa-death-lester",
    title: "Social Security death record, Lester L. Greene, 1998 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=3402&mtch=1&cat=all&tf=F&rid=4859837",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      "Died 23 Aug 1998 (proof of death verified); last residence and death-payment ZIP 05086, West Topsham, Orange Co., Vermont.",
    detail:
      "Born 28 May 1918; death reported 3 Nov 1998. The VA gravesite record and his headstone give 22 Aug 1998; the 1998 news coverage indicates he died on 22 Aug and was found on 23 Aug. In 1998 he lived at Morrisville, VT, so ZIP 05086 was probably an older benefits address.",
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-ssa-death-edythe",
    title: "Social Security death record, Edythe C. Greene, 1997 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=3402&mtch=1&cat=all&tf=F&rid=4504526",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      "Born 25 Jul 1899; died 14 Jul 1997 (proof of death verified); last residence ZIP 14895, Wellsville, Allegany Co., NY.",
    personIds: ["edythe-cora-wheaton"],
    isNew: true,
  },
  {
    id: "src-ssa-death-montrose",
    title: "Social Security death record, Montrose Greene, 2006 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=3402&mtch=1&cat=all&tf=F&rid=4397533",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      "Born 14 Apr 1922; died 7 Dec 2006; last residence ZIP 19063, Media, Delaware Co., Pennsylvania.",
    personIds: ["montrose-clinton-greene"],
    isNew: true,
  },
  {
    id: "src-wwii-enlistment-lester",
    title:
      "WWII Army enlistment record, Lester L. Greene, ASN 32282417 (NARA AAD)",
    domain: "aad.archives.gov",
    url: "https://aad.archives.gov/aad/record-detail.jsp?dt=893&mtch=1&cat=WR26&tf=F&q=32282417&bc=sl&rpp=10&pg=1&rid=2922065",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      "Pvt. Lester L. Greene, inducted 1 May 1942 at Buffalo; resident of Allegany Co., NY; born New York, 1918; married; grammar school; semiskilled construction worker.",
    detail:
      "Selectee, enlisted for the duration of the war plus six months. Proves he was already married by 1 May 1942. No other NARA AAD series lists his serial number.",
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-va-gravesite-lester",
    title: "VA Nationwide Gravesite Locator: Lester L. Greene",
    domain: "gravelocator.cem.va.gov",
    url: "https://gravelocator.cem.va.gov/ngl/index.jsp",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      "GREENE, LESTER L, US Army, World War II, 05/28/1918 – 08/22/1998, East Orange Cemetery, 4261 East Orange Rd, West Topsham, VT.",
    detail:
      "Search last name Greene, first name Lester, born 1918, died 1998. The Social Security death record gives 23 Aug 1998.",
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-andover-purple-heart",
    title: "Andover Purple Heart Winners (Allegany County Historical Society)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/veterans-of-allegany-county-ny/veterans-a-e/andover-veterans/1865-andover-purple-heart-winners",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      'Lists "Greene, Lester L." as a WWII Purple Heart recipient who survived the war.',
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-andover-wwii-veterans",
    title: "Andover, NY WWII veterans list",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/veterans-of-allegany-county-ny/veterans-a-e/andover-veterans/1877-world-war-ii-veterans",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      '"Greene, Lester" and, next to him, his brother "Greene, Montrose C.", both with death date and place left blank.',
    detail:
      'Also "Dean, George D. | 11/17/1909 | 8/17/1992 | Gate of Heaven, Andover", which confirms George D. Dean\'s death date as 17 Aug 1992.',
    personIds: ["lester-green", "montrose-clinton-greene", "george-dean"],
  },
  {
    id: "src-denver-10th-mountain-index",
    title: "10th Mountain Division name index, Denver Public Library (p. 348)",
    domain: "history.denverlibrary.org",
    url: "https://history.denverlibrary.org/sites/history/files/10th_mountain_index_0.pdf",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      "LESTER L GREENE — C 85TH INF (Company C, 85th Mountain Infantry Regiment).",
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-woodlawn-canisteo",
    title: "Woodlawn Cemetery, Canisteo, A–F (Painted Hills)",
    domain: "paintedhills.org",
    url: "https://www.paintedhills.org/STEUBEN/CanisteoVillageCemeteries/WoodlawnAF.html",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      'Sec. A-18: Margaret Teresa Cleveland (9 Sep 1921 – 1 Oct 1994), "spouse of Mr. Greene, Vic Cleveland … d/o Legouri and Mary McGill Kieff"; Vic I. Cleveland (24 Sep 1924 – 4 Aug 1991), "s/o Horace and Grace Spencer Cleveland".',
    personIds: ["margaret-teresa-kieff", "vic-i-cleveland", "lester-green"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1953-brides",
    title: "NY State Marriage Index, 1953, brides, p. 1823",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1953_Brides/page/n586/mode/1up",
    branch: "green-kieff",
    recordType: "marriage-index",
    usedFor:
      "Margaret T. Green(e) married Vic I. Cleveland at Canisteo, 12 Dec 1953, cert. 54429.",
    detail:
      "A handwritten Canisteo return; certificate 54429 matches the groom's entry in the 1953 grooms volume, p. 2815.",
    personIds: ["margaret-teresa-kieff", "vic-i-cleveland", "valerie"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1953-grooms",
    title: "NY State Marriage Index, 1953, grooms, p. 2815",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1953_Grooms/page/n158/mode/1up",
    branch: "green-kieff",
    recordType: "marriage-index",
    usedFor:
      "Vic I. Cleveland married Margaret T. Kieff (Greene) at Canisteo, 12 Dec 1953, cert. 54429.",
    detail:
      "Dates the Cleveland marriage, so Dan Cleveland and Valerie, if Margaret and Vic's children, were born after 1953.",
    personIds: [
      "vic-i-cleveland",
      "margaret-teresa-kieff",
      "dan-cleveland",
      "valerie",
    ],
    isNew: true,
  },
  {
    id: "src-1950-census-canisteo-cleveland",
    title: "1950 US census, Canisteo, ED 51-27, sheet 23 (Cleveland household)",
    domain: "nara-1950-census.s3.amazonaws.com",
    url: "https://nara-1950-census.s3.amazonaws.com/1950census/43290879-New_York/43290879-New_York-052337/43290879-New_York-052337-0024.jpg",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      'Vic Cleveland, 25, never married ("Nev"), with his parents Horace Vick and Grace (Spencer) Cleveland at 3 Spring St., Canisteo, 13 Apr 1950.',
    detail:
      "Horace Vick Cleveland (1878 – 14 May 1951, NY Death Index #33181); Grace (Spencer) Cleveland (born about 1885, Pennsylvania – 28 Apr 1962, NY Death Index #30537).",
    personIds: ["vic-i-cleveland"],
    isNew: true,
  },
  {
    id: "src-b24-466th-bomb-group",
    title: "466th Bombardment Group (2nd Air Division) records, b24.net",
    domain: "b24.net",
    url: "https://www.b24.net/",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      "Lead, unproven: a Vic Cleveland with the 466th Bombardment Group, flying B-24 Liberators in the 2nd Air Division, 8th Air Force.",
    personIds: ["vic-i-cleveland"],
    isNew: true,
  },
  {
    id: "src-betty-lewis-obituary-2021",
    title: 'Mary Elizabeth "Betty" Lewis obituary, 2021 (H.P. Smith & Son)',
    domain: "hpsmithandsonfuneralhome.com",
    url: "https://hpsmithandsonfuneralhome.com/tribute/details/1162/Mary-Elizabeth-Lewis/obituary.html",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      "Proves the full Kieff sibling group, including Margaret Cleveland and William Liguori Kieff.",
    personIds: [
      "betty-lewis",
      "margaret-teresa-kieff",
      "william-liguori-kieff",
      "francis-leo-kieff",
      "james-richard-kieff",
      "mary-rita-brown",
      "kathryn-rose-obrien",
      "teresa-agatha-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-dpaa-wwii-unaccounted-ny",
    title: "DPAA: WWII service members unaccounted for, New York (2020)",
    domain: "dpaa.mil",
    url: "https://www.dpaa.mil/portals/85/WWIIAccounting/wwii_una_NEW%20YORK_20200612.pdf",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      "PFC William L. Kieff, 6th Armored Infantry Regiment, 1st Armored Division: missing 6 Dec 1942, Tunisia; non-recoverable.",
    personIds: ["william-liguori-kieff"],
    isNew: true,
  },
  {
    id: "src-honorstates-william-kieff",
    title: "HonorStates.org profile, PFC William L. Kieff",
    domain: "honorstates.org",
    url: "https://www.honorstates.org/profiles/333485/",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      "Enlisted 13 Feb 1941 (ASN 32033829); Operation Torch; MIA at Tebourba, Tunisia, 6 Dec 1942; Tablets of the Missing, North Africa American Cemetery, Carthage.",
    detail:
      "Awards: Purple Heart, Bronze Star, Combat Infantryman Badge, Good Conduct Medal, EAME Campaign Medal.",
    personIds: ["william-liguori-kieff"],
    isNew: true,
  },
  {
    id: "src-1950-census-canisteo-sheet22",
    title:
      "1950 US census, Canisteo, ED 51-28, NARA image 0022 (stamped sheet 21)",
    domain: "1950census.archives.gov",
    url: "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-052338%2F43290879-New_York-052338-0022.jpg/0,2500,3906,1100/1800,/0/default.jpg",
    branch: "green-kieff",
    recordType: "census",
    usedFor: "Legouri M. Kieff, head (handwritten 67), and Mary M., wife, 61.",
    personIds: ["legouri-michael-kieff", "mary-magdalene-mcgill"],
  },
  {
    id: "src-1950-census-canisteo-sheet23",
    title:
      "1950 US census, Canisteo, ED 51-28, NARA image 0023 (stamped sheet 22)",
    domain: "1950census.archives.gov",
    url: "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-052338%2F43290879-New_York-052338-0023.jpg/0,1100,3906,700/1800,/0/default.jpg",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      "Francis L., son, 30; Green, Margaret T., daughter, 28, separated; Linda A., granddaughter, 5.",
    detail:
      "Margaret is on sample line 2: one year of college (C1), worked 52 weeks in 1949 for $1,300, and lived elsewhere in Steuben County in April 1949. No other child (such as Valerie) is in the household.",
    personIds: [
      "francis-leo-kieff",
      "margaret-teresa-kieff",
      "linda-a-green",
      "valerie",
    ],
  },
  {
    id: "src-1940-census-west-union",
    title: "1940 census index, West Union, Steuben Co.",
    domain: "ldsgenealogy.com",
    url: "https://ldsgenealogy.com/NY/1940-Census-West-Union-NY.htm",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      "The Kieff household ten years earlier: Ligouri, Mary, Francis and Margaret.",
    personIds: [
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "francis-leo-kieff",
      "margaret-teresa-kieff",
    ],
  },
  {
    id: "src-ny-marriage-index-1944-p294",
    title: "NY State Marriage Index 1944, grooms, p. 294",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1944_Grooms/page/n293/mode/1up",
    branch: "green-kieff",
    recordType: "marriage-index",
    usedFor:
      "GREEN LESTER P, Bath, spouse code SLAT, 2 Jul 1944, cert. 17839: a different marriage.",
    personIds: ["lester-green"],
  },
  {
    id: "src-ny-marriage-index-1938-1943",
    title: "NY State Marriage Indexes, 1938–1943: Green and Greene pages",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1942/page/n900",
    branch: "green-kieff",
    recordType: "marriage-index",
    usedFor:
      "Negative search: no Lester Green(e)–Kieff marriage in New York State outside NYC from 1938 through 1943. With the 1944–45 search, 1938–1945 is clear.",
    detail:
      "Read by eye, contrast-enhanced where faint: 1938 leaves n551 and n553; 1939 n541 and n543; 1940 n820 (p. 807, Soundex G650); 1941 n917–n918 (pp. 901–902); 1942 n900 (p. 886); 1943 n700–n701 (pp. 796–797). The only Lester is the 1941 Rochester groom, a different man.",
    personIds: ["lester-green", "margaret-teresa-kieff"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1941-rochester",
    title: "NY State Marriage Index, 1941, pp. 901–902 (Soundex G650)",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1941/page/n917",
    branch: "green-kieff",
    recordType: "marriage-index",
    usedFor:
      "GREENE LESTER, Rochester, 30 May 1941: Lester Greene of Rochester (born 14 Jan 1918), not Lester L. Greene of Andover.",
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-1950-census-andover-greene",
    title: "1950 US census, Andover Village, Allegany Co., ED 2-11, sheet 16",
    domain: "nara-1950-census.s3.amazonaws.com",
    url: "https://nara-1950-census.s3.amazonaws.com/1950census/43290879-New_York/43290879-New_York-173052/43290879-New_York-173052-0017.jpg",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      'Rochambeau Ave., dwelling 156, lines 29–30: "Greene, Elmo R." [Elmer], head, 54, married, born NY, gauging gas for the Empire Gas Co.; "Greene, Edythe C.", wife, 50, born Pennsylvania, keeping house.',
    detail:
      "The census index reads her cursive first name as Edilla or Clylla. Lester is not in the household.",
    personIds: ["elmer-r-greene", "edythe-cora-wheaton"],
    isNew: true,
  },
  {
    id: "src-ny-death-index-open-data",
    title:
      "NY State Genealogical Research Death Index, beginning 1957 (NYS DOH open data)",
    domain: "health.data.ny.gov",
    url: "https://health.data.ny.gov/resource/vafa-pf2s.json?data_year=1960&stfileno=37467",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      "Likely Elmer R. Greene's death: ELMER GREEN, 64, died 26 May 1960, residence code 222 (Andover Village), state file 37467.",
    detail:
      "Residence code 0222 was checked against other Andover Village deaths in the same dataset. The age follows exactly from his 54 in April 1950.",
    personIds: ["elmer-r-greene"],
    isNew: true,
  },
  {
    id: "src-steuben-obit-index-g",
    title: "Steuben County Historian obituary index, G",
    domain: "steubencountyny.gov",
    url: "https://www.steubencountyny.gov/DocumentCenter/View/734",
    branch: "green-kieff",
    recordType: "finding-aid",
    usedFor:
      "About 210 Green/Greene entries, none for Lester: consistent with a death outside New York.",
    personIds: ["lester-green"],
  },
  {
    id: "src-steuben-obit-index-c",
    title: "Steuben County Historian obituary index, C",
    domain: "steubencountyny.gov",
    url: "https://www.steubencountyny.gov/DocumentCenter/View/744",
    branch: "green-kieff",
    recordType: "finding-aid",
    usedFor:
      "Margaret T. Cleveland, 73 (1921–1994) and Vic I. Cleveland, 66 (index: 1925–1991), both Canisteo Woodlawn.",
    personIds: ["margaret-teresa-kieff", "vic-i-cleveland"],
  },
  {
    id: "src-steuben-obit-index-k",
    title: "Steuben County Historian obituary index, K",
    domain: "steubencountyny.gov",
    url: "https://www.steubencountyny.gov/DocumentCenter/View/730/K-Kabisch-to-Kysor-PDF",
    branch: "green-kieff",
    recordType: "finding-aid",
    usedFor:
      "Mary Kieff (1889–1965, West Union) and Francis L. Kieff (1919–1986, Addison). No entry for Legouri.",
    personIds: ["mary-magdalene-mcgill", "francis-leo-kieff"],
  },
  {
    id: "src-steuben-obit-ordering",
    title: "Steuben County Historian: ordering obituary copies",
    domain: "steubencountyny.gov",
    url: "https://www.steubencountyny.gov/207/Obituaries",
    branch: "green-kieff",
    recordType: "finding-aid",
    usedFor: "Copies of indexed obituaries cost $2 each.",
    personIds: ["margaret-teresa-kieff", "kathryn-irene-davis"],
  },
  {
    id: "src-ww1-draft-joycetice",
    title: "WWI draft registration list (transcription)",
    domain: "joycetice.com",
    url: "https://joycetice.com/military/ww1drs35.htm",
    branch: "green-kieff",
    recordType: "military",
    usedFor: "Kieff, Legouri Michael, born 23 Mar 1884.",
    personIds: ["legouri-michael-kieff"],
  },
  {
    id: "src-perry-streeter",
    title:
      'Perry Streeter, "Dennis O\'Keeffe of West Union, Steuben County, New York" (1999/2003)',
    domain: "perry.streeter.com",
    url: "http://www.perry.streeter.com",
    branch: "green-kieff",
    recordType: "compiled-tree",
    usedFor:
      "The sourced O'Keeffe / Kieff genealogy back to County Cork; a copy is in this archive.",
    personIds: [
      "a-okeeffe",
      "dennis-okeeffe",
      "mary-dunne",
      "michael-okieff",
      "mary-c-mcauliffe",
      "michael-mcauliffe",
      "bridget-regan",
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "james-j-mcgill",
      "rose-anne-hamilton",
      "dennis-hamilton",
      "margaret-mckendry",
      "james-mckendry",
      "william-mcgill",
      "mary-a-mcgill",
    ],
  },
  {
    id: "src-vsp-earl-greene",
    title: "Vermont State Police unsolved homicide: Earl J. Greene Jr. (1980)",
    domain: "vsp.vermont.gov",
    url: "https://vsp.vermont.gov/node/277",
    branch: "green-kieff",
    recordType: "reference",
    usedFor:
      "Same-surname Vermont case checked while searching for Lester; first name does not match. Lester's 1998 death is not on the unsolved list: it was charged in September 1998.",
    personIds: ["lester-green"],
  },

  {
    id: "src-findagrave-lester",
    title:
      "Find a Grave: Lester Lavern Greene (1918–1998), East Orange Cemetery",
    domain: "findagrave.com",
    url: "https://www.findagrave.com/memorial/136919000/lester-lavern-greene",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      'Born 28 May 1918, Willing, Allegany Co., NY; died 22 Aug 1998, Bolton, Chittenden Co., VT; buried East Orange Cemetery, East Orange, Orange Co., VT; inscription "US ARMY / WORLD WAR II"; parents Elmer R. Greene and Edythe Cora Wheaton Greene; spouse Thelma A. "Dolly" Temple Greene.',
    detail:
      "A compiled memorial created in 2014. It cites no source for the Bolton death place, which is where his body was recovered.",
    personIds: ["lester-green", "thelma-temple-greene"],
    isNew: true,
  },
  {
    id: "src-findagrave-lester-headstone",
    title: "Find a Grave headstone photo: Lester L. Greene (2014)",
    domain: "images.findagrave.com",
    url: "https://images.findagrave.com/photos/2014/279/136919000_1412675536.jpg",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      'A flat granite government marker with a cross, reading "LESTER L GREENE / US ARMY / WORLD WAR II / MAY 28 1918 AUG 22 1998".',
    detail:
      "Photographed by a Find a Grave volunteer in August 2014. Linked here, not copied.",
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-findagrave-thelma",
    title:
      'Find a Grave: Thelma A. "Dolly" Greene (1909–1983), East Orange Cemetery',
    domain: "findagrave.com",
    url: "https://www.findagrave.com/memorial/136919007/thelma_a-greene",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      'Thelma A. "Dolly" Temple Greene, born 29 Jan 1909, Smithville Flats, Chenango Co., NY; died 15 Jun 1983, Orange, Orange Co., VT; buried East Orange Cemetery. Linked as Lester L. Greene\'s spouse.',
    detail:
      'Her first husband: John D. Johnson Sr. (1903–1945). Three Johnson children are listed; none is an Elizabeth Fadden. A duplicate memorial lists her as Thelma A. "Dolly" Temple Johnson.',
    personIds: ["thelma-temple-greene", "lester-green"],
    isNew: true,
  },
  {
    id: "src-bfp-1998-08-25-p1",
    title:
      "Burlington Free Press, 25 Aug 1998, p. 1: an unidentified body in the Winooski River at Bolton",
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/202637532/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "No headline read. The page's indexed text includes Bolton, Winooski River, body and knee replacement: the first report of the unidentified man, two days after he was found.",
    detail: NEWSPAPER_ACCESS,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-vt-papers-1998-08-29-appeal",
    title:
      "Burlington Free Press, 29 Aug 1998, p. 13, and parallel pages, 29–31 Aug 1998: the police appeal",
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/202656721/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      'Before he was identified. Each page\'s indexed text includes Bolton, Winooski and "artificial knee", consistent with a police appeal describing the unidentified man.',
    detail: `Parallel pages: Bennington Banner and Brattleboro Reformer, 29 Aug 1998, p. 3; Valley News, 30 Aug 1998, p. 13; Rutland Herald, 31 Aug 1998, p. 10. ${NEWSPAPER_ACCESS}`,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-bfp-1998-09-03-p1",
    title:
      'Burlington Free Press, 3 Sep 1998, p. 1: "Elderly stepdaughter accused in killing" / "Police identify body from river"',
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/202562806/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "The front page that named him. The headline and subhead are legible; the page's indexed text also includes Elizabeth Fadden, stepdaughter, Morrisville, knee, fingerprints, medical records, accessory and Thomas Carver.",
    detail: NEWSPAPER_ACCESS,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-bfp-1998-09-03-p10",
    title:
      'Burlington Free Press, 3 Sep 1998, p. 10: "BODY: Elderly stepdaughter to be charged in killing"',
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/202563134/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor: "The continuation of the front-page story.",
    detail: NEWSPAPER_ACCESS,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-bennington-banner-1998-09-03-p3",
    title: 'Bennington Banner, 3 Sep 1998, p. 3: "Police ID murder victim"',
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/546736808/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor: "A short wire-style report of the identification.",
    detail: NEWSPAPER_ACCESS,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-bfp-1998-09-04-p1",
    title:
      'Burlington Free Press, 4 Sep 1998, p. 1: "Police piece together Morrisville death" / "Investigation focuses on stepdaughter"',
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/202565709/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor: "Places the death at Morrisville, Lamoille Co., where he lived.",
    detail: NEWSPAPER_ACCESS,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-valley-news-1998-09-05-p1",
    title:
      'Valley News (West Lebanon, NH), 5 Sep 1998, p. 1: "Dead Man, Accused Killer Had Lived In Area"',
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/834147243/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "The page's indexed text mentions the 10th Mountain Division, tying the man in the news to this Lester. The headline suggests he had once lived in the Upper Valley (unproven).",
    detail: NEWSPAPER_ACCESS,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-news-and-citizen-1998-09-10-p1",
    title:
      'News and Citizen (Morrisville, VT), 10 Sep 1998, p. 1: "Suspect Free Pending Arraignment"',
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/845825980/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "The Morrisville weekly's front-page report. The page's indexed text also includes accessory, fingerprints and medical records.",
    detail: NEWSPAPER_ACCESS,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-rutland-herald-1999-06-16-p14",
    title: 'Rutland Herald, 16 Jun 1999, p. 14: "Suspect Dies Before Trial"',
    domain: "newspapers.com",
    url: "https://www.newspapers.com/image/535409370/",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "The accused stepdaughter, Elizabeth Fadden, died before trial, so the case against her ended without a trial or verdict.",
    detail: `Parallel reports: Burlington Free Press, 16 Jun 1999, p. 15; News and Citizen, 17 Jun 1999, p. 1; Brattleboro Reformer, 17 Jun 1999, p. 3; Valley News, 18 Jun 1999, p. 7. ${NEWSPAPER_ACCESS}`,
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-cap-vermont-reports",
    title:
      "Harvard Caselaw Access Project: Vermont Reports, vols. 167–203 (1997–2018)",
    domain: "static.case.law",
    url: "https://static.case.law/vt/",
    branch: "green-kieff",
    recordType: "reference",
    usedFor:
      "A negative search: every published Vermont Supreme Court opinion from 1997 to 2018 was searched for Lester Greene, Fadden, Carver and the case's details. No opinion concerns the case, which fits a prosecution that ended before trial, with no appeal.",
    detail:
      "The New Hampshire Reports for 1998–2007 have no matching case either. Vermont trial-court files from 1998–99 are not online.",
    personIds: ["lester-green"],
    isNew: true,
  },
  /* Kieff, McGill and McAuliffe records (Dec 2026) */
  {
    id: "src-canisteo-times-1912-kieff-mcgill-wedding",
    title: 'Canisteo Times, 17 Jan 1912: "Kieff-McGill" wedding',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201912-1913/Canisteo%20NY%20Times%201912-1913%20-%200025.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "\"The marriage of Miss Mary McGill and Lagouri Kieff took place Wednesday morning at St. Mary's church\" (10 Jan 1912), with the reception at the home of the bride's parents, Mr. and Mrs. Jas. McGill.",
    detail:
      "Rexville column. The bridesmaid was Miss Mary Campbell, the bride's cousin, and the best man Harry Kieff, the groom's brother. The couple moved at once to a furnished home in Jasper, \"where they have rented a farm for the coming season\".",
    personIds: [
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "james-j-mcgill",
      "rose-anne-hamilton",
    ],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1920-okieff-golden-wedding",
    title:
      'Canisteo Times, 18 Aug 1920, p. 6: "Golden Wedding of Mr. and Mrs. O\'Kieff"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201920-1921/Canisteo%20NY%20Times%201920-1921%20-%200267.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "\"Mr. O'Kieff was born in Ogdensburg, N. Y., in 1843, removing to Canandaigua, N. Y., and after a short time there came with his parents to Rexville. Mrs. O'Kieff was born at Sartwell, Pa., in 1847, a daughter of Mr. and Mrs. McAuliff of that place. The young couple were maried at Sartwell in 1870 by the Rev. Peter Patterson, the pastor of the bride.\"",
    detail:
      "Observed on Wednesday 11 Aug 1920 with a solemn mass at St. Mary's, Rexville, and a breakfast at home. Twelve children were born to them: six were living (Frank of Bradford, Pa., Harry of Pittsburgh, Edwin and Liguori of Rexville, Margaret of New York and Mrs. Talbot of Providence) and six had died.",
    personIds: [
      "michael-okieff",
      "mary-c-mcauliffe",
      "michael-mcauliffe",
      "bridget-regan",
      "dennis-okeeffe",
      "legouri-michael-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1924-michael-okieff",
    title:
      'Canisteo Times, 23 Oct 1924, p. 1: "Michael O\'Kieff Dies at Home in Rexville"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201924-1925/Canisteo%20NY%20Times%201924-1925%20-%200504.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Michael O\'Kieff, 81 years old, a pioneer settler of Rexville, died Sunday morning at his home in that village. He was born in Ogdensburg, N. Y. He removed with his parents to Rexville early in the fifties."',
    detail:
      "Survived by his wife and sons Frank G. of Bradford, Pa., and Edward, LaGorie and Henry O'Kieff of Rexville, and daughters Margaret O'Kieff and Mrs. Mary Talbot of New York. \"Sunday morning\" is 19 Oct; his death certificate gives 9 p.m. on Saturday 18 Oct 1924.",
    personIds: [
      "michael-okieff",
      "mary-c-mcauliffe",
      "legouri-michael-kieff",
      "dennis-okeeffe",
    ],
    isNew: true,
  },
  {
    id: "src-hornell-tribune-1927-james-mcgill",
    title:
      'Evening Tribune-Times, Hornell, 3 Jan 1927, p. 10: "James M\'Gill Dies After Long Illness"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Hornell%20NY%20Evening%20Tribune/Hornell%20NY%20Evening%20Tribune%201927/Hornell%20NY%20Evening%20Tribune%201927%20-%200005.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"James McGill died at this place early Wednesday morning after a prolonged illness. He is survived by his wife and one daughter, Mrs. Ligori Kiefe, five grand children, one brother, John, of Hornell and a brother and sister of this town."',
    detail:
      'Dateline Rexville, 31 Dec 1926; he died on Wednesday 29 Dec. The Canisteo Times of 6 Jan 1927, p. 3, adds only that "James McGill of Greenwood died last week. He had been ill for a long time." The brother and sister at Rexville were probably William B. McGill (1865–1945) and Rosetta McGill (1867–1956).',
    personIds: [
      "james-j-mcgill",
      "rose-anne-hamilton",
      "mary-magdalene-mcgill",
      "legouri-michael-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1930-rose-ann-mcgill",
    title:
      'Canisteo Times, 17 Apr 1930, p. 5: Rose Ann McGill "very ill" on Irish Hill',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201930-1931/Canisteo%20NY%20Times%201930-1931%20-%200125.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      'Wileyville column: "Miss Rosetta McGill spent Saturday night at Ligori Keife\'s on Irish Hill helping care for Mrs. Keefe and her mother, Mrs. Roseanna McGill both of whom are very ill."',
    detail:
      "Rose Ann's death is dated 8 Apr 1930 in the tree, yet this issue of 17 Apr still reports her very ill; either the country column ran late or the date needs checking.",
    personIds: [
      "rose-anne-hamilton",
      "mary-magdalene-mcgill",
      "legouri-michael-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1934-mary-okieff",
    title:
      'Canisteo Times, 26 Apr 1934, p. 4: "Mrs. Michael O\'Kieff of Rexville Passed Away"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201934-1935/Canisteo%20NY%20Times%201934-1935%20-%200139.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      "\"Mrs. Mary C. O'Kieff, wife of the late Michael O'Kieff, prominent residents of Rexville, died at her home in that place on Thursday. She had been ill for several months. She had been a resident of Rexville for 65 years.\"",
    detail:
      "Survived by Mrs. Mary Talbot and Miss Margaret O'Kieff of New York, Harry O'Kieff of Genesee, and Edmond and \"Leguorea\" O'Kieff of Rexville. The Rexville column on the same page reports the funeral on Monday at 10:00, requiem mass by Rev. Wm. Cannan assisted by Rev. C. A. Silke, with relatives from Olean, Bradford and Coudersport.",
    personIds: ["mary-c-mcauliffe", "michael-okieff", "legouri-michael-kieff"],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1934-mary-okieff-will",
    title: "Canisteo Times, 10 May 1934, p. 2: Mary O'Kieff's will",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201934-1935/Canisteo%20NY%20Times%201934-1935%20-%200153.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "\"The will of Mary O'Kieff of West Union was admitted for probate by Judge John C. Wheeler at Bath … The residue of the property is divided with a son, Edmond D. O'Kieff, and the children of Liguori O'Kieff.\"",
    detail:
      'Estate: $2,000 realty and more than $5,000 personalty. The Rexville house went jointly to Harry and Margaret; securities equally to Margaret and Mary K. Talbot; $350 to "Liguori M. O\'Kieff, a grandson" (perhaps a misprint) and $400 to granddaughter Marion Talbot.',
    personIds: [
      "mary-c-mcauliffe",
      "legouri-michael-kieff",
      "margaret-teresa-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1938-greenwood-class",
    title:
      "Canisteo Times, June 1938: Greenwood Central School's class of 1938",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201938-1939/Canisteo%20NY%20Times%201938-1939%20-%200205.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '30 Jun 1938, p. 3: at the commencement on Monday 27 Jun 1938, diplomas went to the eight seniors, among them "Margaret I. Kieff". 23 Jun 1938, p. 5, lists her among the members of the senior class.',
    detail:
      'The middle initial is printed "I." rather than "T." for Teresa. The baccalaureate preacher was Rev. Raymond Lynd, pastor of St. Mary\'s, Rexville. The class\'s Christmas party (29 Dec 1938, p. 3) lists Margaret Kieff with two classmates.',
    personIds: ["margaret-teresa-kieff"],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1953-kieff-family",
    title:
      "Canisteo Times, 1953: Mrs. Margaret Greene and the Victor Clevelands at 66 Maple St.",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201952-1953/Canisteo%20NY%20Times%201952-1953%20-%200906.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '31 Dec 1953, p. 4, "Christmas Hosts": the guests of Mr. and Mrs. Legouri Kieff at 66 Maple St. included "Mr. and Mrs. Victor Cleveland" and all 14 grandchildren. 20 Aug 1953, p. 8: "Mrs. Margaret Greene, of Corning visited her parents, Mr. and Mrs. L. M. Kieff of Maple street".',
    detail:
      "The August item is at https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201952-1953/Canisteo%20NY%20Times%201952-1953%20-%200739.pdf. Margaret married Vic I. Cleveland on 12 Dec 1953, two weeks before the Christmas party.",
    personIds: [
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "margaret-teresa-kieff",
      "vic-i-cleveland",
    ],
    isNew: true,
  },
  {
    id: "src-democrat-chronicle-1961-legouri-kieff",
    title:
      "Democrat and Chronicle, Rochester, 5 Feb 1961, p. 11A: Legouri M. Kieff",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Rochester%20NY%20Democrat%20Chronicle%201949-1970/Rochester%20NY%20Democrat%20Chronicle%201961/Rochester%20NY%20Democrat%20Chronicle%201961%20-%202123.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Legouri M. Kieff, 77, of 66 Maple St., Canisteo, died at home yesterday (Feb. 4, 1961) following a long illness. A native of West Union, he resided there most of his life. He retired as a farmer 12 years ago and moved to Canisteo." Survivors include "four daughters, Mrs. Victor Cleveland and Mrs. Richard O\'Brien, both of Canisteo, Mrs. Alex Brown and Mrs. Craig Lewis, both of Rexville".',
    detail:
      "Also survived by his wife Mary McGill Kieff, sons Francis of Corning and M.Sgt. James Kieff of Laurel, Md., brother Edmund of Hornell, sister Mrs. Margaret Skaehill of Delray Beach, Fla., 21 grandchildren and eight great-grandchildren. Requiem high Mass at St. Mary's, Rexville. It names Margaret as Mrs. Victor Cleveland.",
    personIds: [
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "margaret-teresa-kieff",
      "mary-rita-brown",
      "betty-lewis",
      "kathryn-rose-obrien",
      "francis-leo-kieff",
      "james-richard-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-democrat-chronicle-1965-mary-kieff",
    title:
      "Democrat and Chronicle, Rochester, 25 Aug 1965, p. 9A: Mrs. Mary Kieff",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Rochester%20NY%20Democrat%20Chronicle%201949-1970/Rochester%20NY%20Democrat%20Chronicle%201965/Rochester%20NY%20Democrat%20Chronicle%201965%20a%20-%208022.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Mrs. Mary Kieff, 76, of 66 Maple St., Canisteo, died Tuesday (Aug. 24, 1965) in her home. A native of West Union, she resided most of her life in Rexville, moving to Canisteo 16 years ago."',
    detail:
      "Survived by daughters Mrs. Richard O'Brien and Mrs. Vic Cleveland of Canisteo and Mrs. Craig Lewis and Mrs. Alex Brown of Rexville, sons Francis of Corning and James with the U.S. Army at Coventry, R.I., 24 grandchildren and 24 great-grandchildren. Crandall & Crandall Funeral Home; requiem high Mass at St. Mary's, Rexville.",
    personIds: [
      "mary-magdalene-mcgill",
      "legouri-michael-kieff",
      "margaret-teresa-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-st-marys-old-catholic-west-union",
    title:
      "St. Mary's Old Catholic Cemetery, West Union, and St. Mary's Cemetery, Rexville (Painted Hills)",
    domain: "paintedhills.org",
    url: "https://www.paintedhills.org/STEUBEN/OldCatholicCemWestUnion.html",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      '"HAMILTON Dennis, Spouse Margaret, Born 1819, Died Apr 26 1899, Age 80y"; "MCGILL Mary A, Spouse William, Born 1829, Died Sept 2 1894, Age 65y"; "O\'KIEFF Dennis, Spouse Mary, Born 1806, Died 1880"; "O\'KIEFF Michael, Spouse Mary C. McAulliffe, Born 11 Mar 1843, Died 18 Oct 1924".',
    detail:
      "Walked and photographed by Donna Allen, Aug 2003. The new St. Mary's list (https://www.paintedhills.org/STEUBEN/NewCatholicCem.html) has \"KIEFF, Ligouri M, Born 1883, Died 1961\" (his baptism and draft card say 1884), Mary M. Kieff (1889–1965), William B. McGill (1865–1945) and Rosetta McGill (1867–1956), probably James's brother and sister, and PFC William L. Kieff (1917–1942).",
    personIds: [
      "dennis-hamilton",
      "mary-a-mcgill",
      "dennis-okeeffe",
      "mary-dunne",
      "michael-okieff",
      "mary-c-mcauliffe",
      "james-j-mcgill",
      "rose-anne-hamilton",
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "william-liguori-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-st-marys-sartwell-cemetery",
    title:
      "St. Mary's RC Cemetery, Sartwell, McKean Co., PA (PAGenWeb and Painted Hills)",
    domain: "mckean.pagenweb.org",
    url: "https://mckean.pagenweb.org/cemeteries/stmarycem.html",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      '"McAuliff | Michael | 9/26/1885 | 72y | low on hill" and "McAuliff | Catherine | dau. of M & B McAuliff".',
    detail:
      "Two independent transcriptions (also https://www.paintedhills.org/MCKEAN/StMarysRCcemsartwell.htm) read his death as 26 Sep 1885, aged 72; the tree had 26 Dec. No stone for Bridget (Regan) McAuliffe appears. A younger Michael McAuliff (1847–1927) is buried there too.",
    personIds: ["michael-mcauliffe", "bridget-regan"],
    isNew: true,
  },
  {
    id: "src-mckean-history-1890-annin",
    title:
      "History of the Counties of McKean, Elk, Cameron and Potter (1890): Annin Township",
    domain: "genealogytrails.com",
    url: "https://genealogytrails.com/penn/mckean/1890history9.html",
    branch: "green-kieff",
    recordType: "reference",
    usedFor:
      'Among the "old families" of Newell Creek, settled about 1840, is Michael McAuliffe. St. Mary\'s Church there was established in 1847, and "Father P. J. Patterson, V. F., came in September, 1868. In 1869 he commenced the present church building".',
    detail:
      "So the 1870 wedding of Michael O'Kieff and Mary McAuliffe by \"Rev. Peter Patterson, the pastor of the bride\" took place while the new St. Mary's was being built.",
    personIds: ["michael-mcauliffe", "mary-c-mcauliffe", "michael-okieff"],
    isNew: true,
  },

  /* Lester, the Greenes and the Wheatons (Dec 2026) */
  {
    id: "src-andover-news-1941-greene-kieff-wedding",
    title: 'Andover News, 22 May 1941, p. 5: "Greene—Kieff"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201941/Andover%20NY%20News%201941%207347.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '"Miss Margaret Kieff, daughter of Mr. and Mrs. Ligouri Kieff of Rexville and Lester Greene, son of Mr. and Mrs. Elmer Greene of Andover were united in marriage Saturday morning at 9 o\'clock, by Rev. P. C. Tracy at the Immaculate Conception rectory in Wellsville. They were attended by Veronica Bassett and Walter Manion."',
    detail:
      "Saturday 17 May 1941, at Wellsville, Allegany Co., NY. The item is on page 5, the second page of the PDF. It proves Margaret's first husband was Elmer Greene's son Lester, and puts the wedding in New York, not Pennsylvania.",
    personIds: [
      "lester-green",
      "margaret-teresa-kieff",
      "elmer-r-greene",
      "edythe-cora-wheaton",
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-lester-greene-army",
    title: "Andover News, 1942–44: Lester L. Greene in the Army",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201944/Andover%20NY%20News%201944%208375.pdf",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      '9 Nov 1944, p. 1, "In Our Armed Forces": photographs of "Pfc. Lester L. Greene, 32282417, Co. C, 85th Infantry, APO 345, Camp Swift, Texas" and "Pfc. Montrose C. Greene", "sons of Mr. and Mrs. Elmer Greene of Andover".',
    detail:
      'Also: "Corp. Lester L. Greene, Co. A, 793 M. P. Bn., Camp Maxey, Texas" (31 Dec 1942, p. 1, https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201942/Andover%20NY%20News%201942%207688.pdf); "Pvt. Lester LaVern Greene" on the list of local boys in service (24 Sep 1942, p. 7); and his letter from Camp Hale to "Mrs. Lester Greene of this village" after his transfer "from the Military Police to the Ski Troop Infantry" (3 Dec 1943, p. 1, https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201943/Andover%20NY%20News%201943%208165.pdf).',
    personIds: [
      "lester-green",
      "elmer-r-greene",
      "edythe-cora-wheaton",
      "montrose-clinton-greene",
      "margaret-teresa-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-olean-times-herald-1945-lester-greene",
    title: "Olean Times Herald, March 1945: Pfc. Lester Greene in Italy",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Olean%20NY%20Times%20Herald/Olean%20NY%20Times%20Herald%201945/.00407.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '24 Mar 1945, p. 7: "PFC. LESTER L. GREENE, [w]ho was wounded last February, [is] convalescing satisfactorily, ac[c]ording to word received by his [w]ife, Mrs Greene. Pfc. Greene received a deep [sh]rapnel wound in his right leg [w]hile fighting on the Italian front."',
    detail:
      '10 Mar 1945, p. 7 (https://fultonhistory.com/Newspaper%2024/Olean%20NY%20Times%20Herald/Olean%20NY%20Times%20Herald%201945/.00332.pdf): "PFC. LESTER GREENE is now fighting on the Italian front, and his brother, Pfc. Montrose Greene is in the Philippines, according to word received by their parents, Mr. and Mrs. Elmer Greene."',
    personIds: [
      "lester-green",
      "margaret-teresa-kieff",
      "elmer-r-greene",
      "montrose-clinton-greene",
    ],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1944-1945-lester-greene",
    title: "Canisteo Times, 1944–45: Pfc. Lester Greene and his wife",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201944-1945/Canisteo%20NY%20Times%201944-1945%20-%200532.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '5 Apr 1945, p. 8: "Mrs Margaret K. Greene has received word that her husband, Pfc. Lester Greene, has been wounded in action."',
    detail:
      '14 Sep 1944 (Rexville column): "Mrs. Lester Greene arrived home last week from Colorado, where she has been with her husband. Pfc. Greene has been transferred to a Southern camp." 5 Oct 1944, p. 8: "Pfc. Lester Greene, who has been spending a 17-day furlough with his wife and parents, last week returned to Camp Swift, Texas."',
    personIds: ["lester-green", "margaret-teresa-kieff"],
    isNew: true,
  },
  {
    id: "src-andover-news-1945-1946-lester-linda",
    title: "Andover News, 1945–46: Lester Greene, his wife and daughter Linda",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201945/Andover%20NY%20News%201945%208773.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '19 Jul 1945, p. 8: "Mr. and Mrs. Lester Greene and daughter Linda passed Sunday with her parents, Mr. and Mrs. Ligouri Kieff of Rexville." 14 Mar 1946, p. 8: "Lester Greene and daughter Linda of Wellsville are spending a few days with his parents, Mr. and Mrs. Elmer Greene while Mrs. Greene is in the Jones Memorial hospital."',
    detail:
      "These name Linda as Lester and Margaret's daughter. The March 1946 item is at https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201946/Andover%20NY%20News%201946%208968.pdf. On 15 Nov 1945, p. 9: \"Pfc. Lester Green arrived home Sunday, discharged from the Army after four years' service\" (likely him).",
    personIds: [
      "lester-green",
      "margaret-teresa-kieff",
      "linda-a-green",
      "elmer-r-greene",
      "legouri-michael-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-1934-lester-quits-school",
    title: "Andover News, 8 Jun 1934, p. 6: Andover High School sports column",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201934/Andover%20NY%20News%201934%204201.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      "\"Lester Green, Andover's fast shortstop has quit school thus lessening A. H. S. chances considerably in next week's game.\"",
    detail:
      'From "The Hi Herald", the Andover High School page. He was 16; the other local Lester Green was about 28. Likely him.',
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-andover-news-1918-elmer-green-boy",
    title:
      'Andover News, early June 1918: "Mr. and Mrs. Elmer Green welcomed an 8-pound boy"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201918/Andover%20NY%20News%201918%209075.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      'Crittenden District column: "Miss Mary Wheaton is visiting Mrs. Elmer Green. … Mr. and Mrs. Elmer Green welcomed an 8-pound boy at their home Tuesday. Mother and child are doing nicely."',
    detail:
      "Lester was born on Tuesday 28 May 1918. The paper does not name the boy, and the column's own date is uncertain, so this is Likely. Mary Wheaton was Edythe's younger sister.",
    personIds: ["lester-green", "elmer-r-greene", "edythe-cora-wheaton"],
    isNew: true,
  },
  {
    id: "src-willing-vital-records-genweb",
    title:
      "Willing, Allegany Co., NY: births 1890–1920 and marriages 1849–1920 (NYGenWeb)",
    domain: "allegany.nygenweb.net",
    url: "https://allegany.nygenweb.net/willing-marriages.html",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      'Marriage, Hallsport, 7 Apr 1918: "Green | Elmer R. | Independence NY | 22 | Farmer | Willing NY | Orville M. | … | Dickerson | Eunice" to "Edith Cora | Wheaton | Bingham Pa | 18 | … | Clinton | … | Hawley | Susan". Birth: "Green | Elmer R. | M | 26 Mar 1896 | Willing NY | Eunice | Dickinson | 32 | … | Oliver | Green | 45".',
    detail:
      'Transcriptions of the Town of Willing registers by Charlie Barrett. The births page (https://allegany.nygenweb.net/willing-births.html) also has Elmer\'s brothers Edward (6 Apr 1883, father "Oliver Montrose Greene") and Earl C. (2 Apr 1888). "Orville" in the marriage row is a slip for Oliver.',
    personIds: [
      "elmer-r-greene",
      "edythe-cora-wheaton",
      "oliver-montrose-green",
      "eunice-f-dickinson",
      "clinton-a-wheaton",
      "susan-e-hawley",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-1910-clarence-green",
    title: 'Andover News, 2 Dec 1910, p. 1: "Clarence Green Accidentally Shot"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201910/Andover%20NY%20News%201910%206982.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Clarence Green was born on Oct. 4, 1890, in the town of Willing, the son of O. M. Green and Eunice Dickinson Green … Besides his parents, he is survived by three brothers: Edward, of Willing; and Earle and Elmer Green of Independence; also by two sisters: Mrs. Lottie Hodgkins and Mrs. Nellie Loring, both of Willing."',
    detail:
      "Elmer's brother, killed at Hallsport on Monday 28 Nov 1910 when a friend picked up a new shotgun in the farm kitchen and it went off. Buried at Yorks Corners.",
    personIds: [
      "elmer-r-greene",
      "oliver-montrose-green",
      "eunice-f-dickinson",
    ],
    isNew: true,
  },
  {
    id: "src-andover-news-eunice-windsor",
    title:
      "Andover News, 1944–50: Mrs. Eunice Windsor visits her son Elmer Greene",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201950/Andover%20NY%20News%201950%209779.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '23 Feb 1950, p. 8: "Mrs. Eunice Windsor and son Earl Greene of Wellsville were Sunday visitors at the home of their son and brother, Mr. and Mrs. Elmer Greene."',
    detail:
      'Also 17 Aug 1944, p. 4 ("Mrs. Eunice Windsor of Wellsville is spending this week at the home of her son, Mr. and Mrs. Elmer Greene") and 22 Mar 1945, p. 8 (Elmer, his wife and "Mrs. Lester Greene" visit his brother Earl Greene at Belmont). Elmer\'s mother remarried after Oliver\'s death in 1917.',
    personIds: [
      "eunice-f-dickinson",
      "elmer-r-greene",
      "margaret-teresa-kieff",
    ],
    isNew: true,
  },
  {
    id: "src-achs-yorks-corners",
    title: "Yorks Corners Cemetery, Willing (ACHS listing)",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/index.php/research/cemeteries/u-z/willing41/1697-yorks-corners-cemetery-a-g-listings",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      '"Green | Oliver M. | Feb 13, 1851 - Dec 20, 1917 (Info from Embser Books)"; "Green | Edward | Apr 6, 1883 - Nov 1947 (Died in Owasso Michigan, son of Oliver and Eunice Dickinson Green)".',
    detail:
      "Also Samuel Green (d. 18 Oct 1896, aged 72, Co. G, 136th NYSV) and his wife Ruth (d. 19 Sep 1888, aged 64), in whose 1860 Willing household Oliver M., 9, appears (Painted Hills 1860 census transcription, https://www.paintedhills.org/ALLEGANY/1860WillingCen.html); that they were his parents is a lead only.",
    personIds: ["oliver-montrose-green"],
    isNew: true,
  },
  {
    id: "src-hornell-tribune-1933-clinton-wheaton",
    title:
      'Evening Tribune-Times, Hornell, 30 Jan 1933, p. 2: "Attend Funeral"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201933/Hornell%20NY%20Evening%20Tribune%20Times%201933%2000106_1.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '"Whitesville, Jan. 30—Mr. and Mrs. Merle Crittenden, Mr. and Mrs. Ray Rogers and Mr. and Mrs. Elmer Greene were in Ulysses, Pa., Sunday attending the funeral of Clinton Wheaton, father of Mrs. Crittenden, Mrs. Rogers and Mrs. Greene."',
    detail: "Elmer and Edythe were living at Whitesville in January 1933.",
    personIds: ["clinton-a-wheaton", "edythe-cora-wheaton", "elmer-r-greene"],
    isNew: true,
  },
  {
    id: "src-tri-county-clippings-wheaton",
    title:
      "Tri-County Clippings, p. 546: Clinton Wheaton (1933) and Ambrose Wheaton (1917)",
    domain: "joycetice.com",
    url: "https://www.joycetice.com/clippings/tcobt546.htm",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      'Clinton: "The body of Clinton Wheaton of West Bingham, Pa., who died Friday in the Blossburg Hospital … He was twice married, first to Miss Susie Hawley, to which union 11 children were born, seven of whom survive." His daughters include "Mrs. Elmer Green … of Whitesvllle, N. Y." Ambrose (Corning Evening Leader, 16 Feb 1917): "Ambrose Wheaton died at his home near North Bingham, Monday afternoon … 77 years old … a soldier In the Civil War. He leaves … one son Clinton Wheaton, of West Bingham".',
    detail:
      "Transcriptions by the Tri-Counties Genealogy & History site (The History Center, Mansfield, Pa.); the original pages were not seen. Clinton died on Friday 27 Jan 1933, aged 62, and was buried in the family plot at North Bingham; his second wife was Mrs. Anna Smith. His sisters Mrs. Charles Sherman and Mrs. Cora Drake match Ambrose's daughters.",
    personIds: [
      "clinton-a-wheaton",
      "susan-e-hawley",
      "edythe-cora-wheaton",
      "ambrose-h-wheaton",
    ],
    isNew: true,
  },
  {
    id: "src-sarah-marsh-obituary-2009",
    title:
      'Sarah E. "Sally" (Wheaton) Marsh obituary, Daytona Beach News-Journal, 2009',
    domain: "legacy.com",
    url: "https://www.legacy.com/us/obituaries/news-journalonline/name/sarah-marsh-obituary?id=22445802",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Born June 3, 1908 to Clinton and Susan (Hawley) Wheaton in West Bingham, Pennsylvania … Deceased brothers and sisters; Cleo, Merrick, Merle, Clayton, Leeta, Edythe, Mary, Betty, Aroneta and Donald."',
    detail:
      'Edythe\'s younger sister, aged 101. She recalled "three super mothers: her birth mother, Susan, who died when she was 8 years old; her step-mother, Anna Smith Wheaton; and her mother-in-law". Living survivors are not repeated here.',
    personIds: ["edythe-cora-wheaton", "clinton-a-wheaton", "susan-e-hawley"],
    isNew: true,
  },
  {
    id: "src-north-bingham-cemetery",
    title: "North Bingham Cemetery, Potter Co., PA (Painted Hills)",
    domain: "paintedhills.org",
    url: "https://www.paintedhills.org/POTTER/NBinghamCem.htm",
    branch: "green-kieff",
    recordType: "cemetery",
    usedFor:
      '"WHEATON, Susan E. (Halley). Spouse of Clinton A. Born 4-1871, died 2-25-1917. Age: 46"; "WHEATON, Ambrose H. … Born 8-1840, died 2-8-1917 - Son of Rufus and Elizabeth Wheaton … Civil War Vet, Co G, 53rd Regt PA Vol"; "WHEATON, Rufus. Spouse of Elizabeth. Born 06-10-1799, died 12-18-1875".',
    detail:
      'Clinton A. Wheaton is listed "Born 8-1871, died 6-21-1933"; the death date is wrong (he died 27 Jan 1933). Also Susan C. (Merrick) Wheaton (1842–1892), Ambrose\'s first wife; Elizabeth Wheaton (2 Apr 1801 – 11 Apr 1885); and three infant children of Clinton and Susan: the twins Merle and Merrick (1892) and Cleo (1893).',
    personIds: [
      "clinton-a-wheaton",
      "susan-e-hawley",
      "ambrose-h-wheaton",
      "susan-c-merrick",
      "rufus-wheaton",
      "elizabeth-wheaton",
    ],
    isNew: true,
  },
  {
    id: "src-bingham-census-wheaton-hawley",
    title:
      "Bingham Township, Potter Co., PA, censuses 1850–1920 (Painted Hills transcriptions)",
    domain: "paintedhills.org",
    url: "https://www.paintedhills.org/POTTER/1900Census/1900BinghamCensus.htm",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      '1900, dwelling 175: "WHEATON - Clinton? A. - Head - … Aug - 1871", "Susan E. - Wife - Apr - 1871", and "Edith C. - Dau - … Jul - 10/12"; next door, James C. Hawley (b. Aug 1842) and William A. Hawley. 1880, home 173: "HAWLEY James - 37", "HAWLEY Betsey - 34", "HAWLEY Susan - 9".',
    detail:
      '1910: Clint A. and Susie E. Wheaton with Clayton J., Leeta M., Edith C., Mary E., Bettie C. and Sarah E. 1850 and 1860: Rufus and Elizabeth Wheaton, both born New York, with Ambrose, 10 (1850). The Bingham biographies from the 1890 county history say John Henry\'s daughter Betsey was "Mrs. J.C. Hawley" (https://www.paintedhills.org/POTTER/beersBingham.htm).',
    personIds: [
      "edythe-cora-wheaton",
      "clinton-a-wheaton",
      "susan-e-hawley",
      "james-c-hawley",
      "betsey-henry",
      "ambrose-h-wheaton",
      "rufus-wheaton",
      "elizabeth-wheaton",
      "john-henry",
      "susan-a-thompson",
    ],
    isNew: true,
  },

  /* ---------------- Murdough & Kemp line ---------------- */
  {
    id: "src-buffalo-directory-1934",
    title: "Buffalo City Directory, 1934",
    domain: "archive.org",
    url: "https://archive.org/details/1934-buffalo-ny-directory",
    branch: "murdough-kemp",
    recordType: "directory",
    usedFor:
      "Proves Roy B. and Ruth Murdough as Robert's parents, and places the Maulucci, Pelosi and Cislo households.",
    detail:
      'Murdough: "Roy B (Ruth) asst millwright Gt Eastern Grain Elev h1273 Abbott rd", with "Robt C clk" and "Kenneth R clk". Maulucci: Paul, landscape gardener, and Bridget at 221 Virginia St., with "gdnr Paul Maulucci r221 Virginia" (Dan) and Donato and Margaret Pelosi; Rose, widow of Donato, at 1470 E. Delavan Ave. Cislo: John, molder, with Stella and Jennie at 100 Fillmore Ave.',
    personIds: [
      "roy-b-murdough-sr",
      "ruth-murdough",
      "robert-c-murdough",
      "kenneth-r-murdough",
      "paul-maulucci",
      "bridget-pelosi",
      "daniel-rocco-maulucci",
      "donato-daniel-pelosi",
      "margherita-carnevale",
      "rose-maulucci",
      "donato-tony-maulucci",
      "john-cislo",
      "stella-zacharyasz",
      "jean-cislo",
    ],
    isNew: true,
  },
  {
    id: "src-roy-murdough-jr-obituary",
    title: 'Roy B. "Ben" Murdough Jr. obituary, Buffalo News, 2001',
    domain: "legacy.com",
    url: "https://www.legacy.com/us/obituaries/buffalonews/name/roy-murdough-obituary?id=4587626",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"Brother of the late Ken and Robert Murdough"; formerly married to Helen Boardman.',
    personIds: [
      "roy-b-murdough-jr",
      "robert-c-murdough",
      "kenneth-r-murdough",
      "helen-boardman",
      "roy-b-murdough-sr",
      "deborah-jane-murdough",
      "pam-mikulec",
      "james-howard-murdough",
      "sue-hooley",
      "roy-benjamin-murdough",
      "margaret-spiesz",
      "kathleen-murdough-rochell",
      "mary-frances-cliff",
      "michael-john-murdough",
    ],
    isNew: true,
  },
  {
    id: "src-helen-murdough-obituary-2009",
    title: "Helen M. (Boardman) Murdough obituary, Buffalo News",
    domain: "legacy.com",
    url: "https://www.legacy.com/us/obituaries/buffalonews/name/helen-murdough-obituary?id=4710461",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      "Helen M. Murdough of Orchard Park, d. 31 Dec 2008; with Ben's 2001 and Deborah's 2011 obituaries, it names the nine children of Roy B. \"Ben\" Murdough Jr. and Helen.",
    detail:
      'Together the three obituaries name: Pam A. (Tony) Mikulec, James Howard (Linda), M. Suzanne "Sue" (Mike) Hooley, Deborah Jane, Roy Benjamin, Margaret M. (Phil) Spiesz, Kathleen M. (Hank) Murdough-Rochell, Mary Frances (Greg) Cliff and the late Michael John.',
    personIds: [
      "helen-boardman",
      "roy-b-murdough-jr",
      "pam-mikulec",
      "james-howard-murdough",
      "sue-hooley",
      "deborah-jane-murdough",
      "roy-benjamin-murdough",
      "margaret-spiesz",
      "kathleen-murdough-rochell",
      "mary-frances-cliff",
      "michael-john-murdough",
    ],
    isNew: true,
  },
  {
    id: "src-deborah-murdough-obituary-2011",
    title: "Deborah Jane Murdough obituary, Buffalo News, 2011",
    domain: "legacy.com",
    url: "https://www.legacy.com/us/obituaries/buffalonews/name/deborah-murdough-obituary?id=4768280",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      "Deborah Jane Murdough of Orchard Park, d. 15 Dec 2011, daughter of the late Ben and Helen Murdough; partner Brian Stevens, daughter Laura Baker.",
    personIds: [
      "deborah-jane-murdough",
      "roy-b-murdough-jr",
      "helen-boardman",
      "pam-mikulec",
      "james-howard-murdough",
      "sue-hooley",
      "roy-benjamin-murdough",
      "margaret-spiesz",
      "kathleen-murdough-rochell",
      "mary-frances-cliff",
      "michael-john-murdough",
    ],
    isNew: true,
  },
  {
    id: "src-heather-wedding-buffalo-news",
    title: "Heather M. Murdough wedding, Buffalo News",
    domain: "buffalonews.com",
    url: "https://buffalonews.com/news/mrs-czechowski-performing-the-marriage-ceremony-for-heather-m-murdough-and-douglas-e-czechowski-at/article_e27ba44f-f8b4-5cfe-8243-37b90ebe98e5.html",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      "Barbara A. and Charles K. Murdough as parents of the bride; the Rev. David Maulucci officiating.",
    personIds: [
      "heather-roberts",
      "douglas-czechowski",
      "barbara-ann-maulucci",
      "charles-k-murdough",
      "david-daniel-maulucci",
    ],
  },
  {
    id: "src-ymca-turkey-trot-1981",
    title: "YMCA Turkey Trot results, 26 Nov 1981",
    domain: "ymcabn.org",
    url: "https://www.ymcabn.org/sites/ymcabn/files/2025-09/TT_81.pdf",
    branch: "murdough-kemp",
    recordType: "reference",
    usedFor: "Charles K. Murdough of West Seneca, M35–39: fits a 1943 birth.",
    personIds: ["charles-k-murdough"],
  },
  {
    id: "src-brd-births-index",
    title: "Brockport Republic-Democrat births index, 1925–1953",
    domain: "roccitylibrary.org",
    url: "https://roccitylibrary.org/wp-content/uploads/BRD-births-1925-1953.pdf",
    branch: "murdough-kemp",
    recordType: "finding-aid",
    usedFor:
      "A son born in Buffalo to Robert and Lois (Kemp) Murdough (March 1943 issue, p. 5).",
    personIds: ["robert-c-murdough", "lois-m-kemp", "charles-k-murdough"],
  },
  {
    id: "src-brd-marriages-index",
    title: "Brockport Republic-Democrat marriages index, 1925–1953",
    domain: "roccitylibrary.org",
    url: "https://roccitylibrary.org/wp-content/uploads/BRD-marriages-1925-1953.pdf",
    branch: "murdough-kemp",
    recordType: "finding-aid",
    usedFor:
      "Robert C. Murdough and Lois Kemp married at Orchard Park (issue of 30 Nov 1939, p. 1).",
    personIds: ["robert-c-murdough", "lois-m-kemp"],
  },
  {
    id: "src-brd-deaths-index",
    title: "Brockport Republic-Democrat deaths index, 1925–1953",
    domain: "roccitylibrary.org",
    url: "https://roccitylibrary.org/wp-content/uploads/BRD-deaths-1925-1953.pdf",
    branch: "murdough-kemp",
    recordType: "finding-aid",
    usedFor:
      "Charles W. Kemp of Orchard Park (issue of 2 Jun 1938, a one-year remembrance): the best lead for Lois's father.",
    personIds: ["father-of-lois-kemp"],
  },
  {
    id: "src-geneanet-kemp-1936",
    title: "Newspaper snippet, 22 Oct 1936 (Lois Kemp of Clarendon, Virginia)",
    domain: "geneanet.org",
    url: "https://en.geneanet.org/fonds/bibliotheque/?go=1&lang=en&nom=KEMP&page=42&size=50",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      "Ruled out: the snippet's Clarendon is in Virginia, and that Lois (b. about 1924) is 14 years too young.",
    personIds: ["lois-m-kemp"],
  },

  /* The Murdoughs of Tioga County, Pa. (Dec 2026) */
  {
    id: "src-1950-census-buffalo-robert-murdough",
    title: "1950 census, Buffalo, ED 65-35, sheet 15: Robert C. Murdough",
    domain: "1950census.archives.gov",
    url: "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_York/43290879-New_York-117147/43290879-New_York-117147-0016.jpg",
    branch: "murdough-kemp",
    recordType: "census",
    usedFor:
      '"Murdough, Robert C", head, 39, born Pennsylvania, a rate clerk for a trucking company, at 317 Abbott Rd. (upstairs), with "Louise K." [Lois K.], wife, 40, born New York, and Charles K., son, 7.',
    detail:
      'Enumerated 7 Apr 1950. It shows that Robert was born in Pennsylvania about 1910–11, so Roy Sr.\'s family came to Buffalo from Pennsylvania. His brother Roy B. "Ben" Jr., 31, born New York, a WWII veteran, is in ED 65-66.',
    personIds: [
      "robert-c-murdough",
      "lois-m-kemp",
      "charles-k-murdough",
      "roy-b-murdough-sr",
    ],
    isNew: true,
  },
  {
    id: "src-pa-soldiers-orphan-schools-1895",
    title:
      "Pennsylvania Soldiers' Orphan Schools, annual reports 1895–98: the Murdough children",
    domain: "archive.org",
    url: "https://archive.org/details/annualreportofpe00penn_9/page/n417/mode/2up",
    branch: "murdough-kemp",
    recordType: "reference",
    usedFor:
      'Tioga County list, 1895, pp. 64–65: "Murdough, Roy B., Mar. 29, 1880, Aug. 16, 1893, Industrial", with Edith B. (b. 22 Apr 1881) and Chester P. (b. 21 May 1883); father "Chester P. Murdough, [Pvt.], E, 35th, [Pa.]", dead; mother living; application by "Addie L. Smith, Mainesburg".',
    detail:
      'The 1896 report (https://archive.org/details/annualreportofpe00penn_10/page/n89/mode/2up) repeats Roy and Edith, with the applicant as "Ada L. Smith". Children of dead Civil War soldiers were schooled at state expense; Roy was at the Industrial School (Scotland, Franklin Co.) and at Harford. That this Roy is our Roy rests on the rare name, the birth date (which fits his age at death) and Robert\'s Pennsylvania birth, so it is Likely.',
    personIds: ["roy-b-murdough-sr", "chester-p-murdough", "adelaide-l-holden"],
    isNew: true,
  },
  {
    id: "src-scranton-tribune-1895-roy-murdough",
    title: "Scranton Tribune, 1895: Roy Murdough at the Harford orphan school",
    domain: "panewsarchive.psu.edu",
    url: "https://panewsarchive.psu.edu/lccn/sn84026355/1895-02-26/ed-1/seq-3/",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      '26 Feb 1895, p. 3, "Left Harford School. Six Truants from the Orphan\'s School Are at Large": "Six boys escaped from the Soldiers\' Orphan school, at Harford, Susquehanna county, on Sunday night. Their names are Bert Bath, of Pittston; Arthur Gardner, Earl Keely, Claude Thompson, Roy Murdough and Joseph McCandless."',
    detail:
      '25 May 1895, p. 5, "Day Spent at Harford" (https://panewsarchive.psu.edu/lccn/sn84026355/1895-05-25/ed-1/seq-5/): at the school\'s examination-day operetta "Fair Fatima", "Blue Beard … Roy Murdough". Also on Chronicling America.',
    personIds: ["roy-b-murdough-sr"],
    isNew: true,
  },
  {
    id: "src-tioga-murdough-holden-records",
    title:
      "Tri-Counties transcriptions: Chester P. Murdough and Addie L. Holden",
    domain: "joycetice.com",
    url: "https://www.joycetice.com/marriage/tcobt348.htm",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      'Wellsboro Agitator, 22 Apr 1879: "Murdough-Holden. At Corning, NY, April 6, 1879, by Rev. J. V. Benham, Chester P. Murdough and Addie L. Holden, both of Mansfield, Pa."',
    detail:
      'Also: Prospect Cemetery, Mansfield, "Smith | Adelaide Holden | 1844 | 1908 | w/o Chester P. Murdough & A. J. Smith" (https://www.joycetice.com/cemt/prospectb02.htm); Troy Gazette-Register, 5 Jun 1902, "Miss Edith Murdough of Towanda, is visiting her mother, Mrs. A. J. Smith at Mainesburg"; and the 1957 obituary of Chester Percy Murdough of Los Angeles, "formerly a Mainesburg boy … survived by a sister, Edith at home and several nephews". Transcriptions only; another abstract dates the wedding 9 April.',
    personIds: ["chester-p-murdough", "adelaide-l-holden", "roy-b-murdough-sr"],
    isNew: true,
  },

  /* ---------------- Maulucci & Pelosi line ---------------- */
  {
    id: "src-1950-census-buffalo-maulucci",
    title: "1950 US census, Buffalo, Erie Co., ED 65-195",
    domain: "1950census.archives.gov",
    url: "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-036196%2F43290879-New_York-036196-0010.jpg/0,1100,3906,700/1800,/0/default.jpg",
    branch: "maulucci-pelosi",
    recordType: "census",
    usedFor:
      "Daniel (handwritten 36), Jean, 35, Beatrice, 11, Diana, 10, and Barbara, 6, at 189 Orlando [St.], rear upper.",
    personIds: [
      "daniel-rocco-maulucci",
      "jean-cislo",
      "beatrice-quinn",
      "diana-gabioud",
      "barbara-ann-maulucci",
    ],
  },
  {
    id: "src-rootsweb-kennedy",
    title: "Kennedy family tree (RootsWeb)",
    domain: "rootsweb.com",
    url: "http://sites.rootsweb.com/~nhmerrim/families/AWilleyfamily30.htm",
    branch: "maulucci-pelosi",
    recordType: "compiled-tree",
    usedFor:
      'Marie, b. 14 Apr 1925 Buffalo, "daughter of Paul Maulucci and Bridget Pelosi", m. Clayton W. Kennedy Jr. 1950.',
    personIds: [
      "marie-maulucci-kennedy",
      "paul-maulucci",
      "bridget-pelosi",
      "clayton-w-kennedy-jr",
    ],
  },
  {
    id: "src-clayton-kennedy-obituary-2009",
    title: "Clayton W. Kennedy Jr. obituary, 2009 (Rhoney Funeral Home)",
    domain: "rhoneyfuneralhome.com",
    url: "https://www.rhoneyfuneralhome.com/obituary/Clayton-KennedyJr",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      'Clayton W. Kennedy Jr. (1 Dec 1920 – 23 Sep 2009), husband of Marie: names their children Clayton "Chip" III, Mark, Paul (Sharon) and Cheryl (Fahey).',
    personIds: ["clayton-w-kennedy-jr", "marie-maulucci-kennedy"],
    isNew: true,
  },
  {
    id: "src-ancestry-pelosi",
    title: 'Ancestry public tree, Donato "Daniel" Pelosi',
    domain: "ancestry.com",
    url: "https://www.ancestry.com/genealogy/records/donato-daniel-pelosi-24-b2jrcb",
    branch: "maulucci-pelosi",
    recordType: "compiled-tree",
    usedFor:
      "Places the Pelosis at Ruvo del Monte and gives Margherita's maiden name Carnevale. Its 1940 death year for Donato is wrong (he died in 1935).",
    personIds: [
      "donato-daniel-pelosi",
      "margherita-carnevale",
      "bridget-pelosi",
    ],
  },
  {
    id: "src-mombrea-obituary",
    title: "Joseph L. Mombrea obituary",
    domain: "dignitymemorial.com",
    url: "https://www.dignitymemorial.com/obituaries/fort-lauderdale-fl/joseph-mombrea-10547866",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      '"Son of the late Joseph and Frances (Pelosi) Mombrea": Bridget\'s sister Frances.',
    personIds: ["bridget-pelosi"],
  },
  {
    id: "src-jmaulucci-tree",
    title:
      '"Ancestors of Antonio Christian Maulucci" (compiled by Jeremy Maulucci)',
    domain: "jmaulucci.tripod.com",
    url: "https://jmaulucci.tripod.com/cgi-bin/ancestorbookofantonio.htm",
    branch: "maulucci-pelosi",
    recordType: "compiled-tree",
    usedFor:
      "Dates for Daniel, Jean, Paul and Bridget; Bridget's parents Daniel Pelosi and Margaret.",
    personIds: [
      "daniel-rocco-maulucci",
      "jean-cislo",
      "paul-maulucci",
      "bridget-pelosi",
      "donato-daniel-pelosi",
      "barbara-ann-maulucci",
      "daniel-sonny-maulucci",
      "jeremy-maulucci",
    ],
  },
  {
    id: "src-buffalo-courier-1919-daniel-sled",
    title:
      "Buffalo Courier, 28 Dec 1919, Part Eight, front page: \"Child 'Coasts' Under Auto\"",
    domain: "newspapers.com",
    url: "https://www.newspapers.com/paper/buffalo-courier/5700/",
    branch: "maulucci-pelosi",
    recordType: "newspaper",
    usedFor:
      '"While coasting on a sled in Virginia street at Prospect avenue early last evening, Daniel Maulucci, five years old, of No. 221 Virginia street, slid under an automobile … One of the wheels passed over the boy\'s leg, fracturing it. He was taken to Columbus hospital."',
    detail:
      '"Last evening" was Saturday 27 Dec 1919. The article places the family at 221 Virginia St. by 1919. Shared by a cousin on Facebook; the 1919 Courier is on newspapers.com (subscription) but not on NYS Historic Newspapers or Chronicling America. The driver\'s surname is unclear in the shared copy.',
    personIds: ["daniel-rocco-maulucci"],
    isNew: true,
  },
  {
    id: "src-maulucci-made-blog",
    title: '"Maulucci Made" family blog (2016)',
    domain: "rhapsodyinbluejeans.com",
    url: "https://rhapsodyinbluejeans.com/2016/04/30/maulucci-made/",
    branch: "maulucci-pelosi",
    recordType: "reference",
    usedFor:
      "Daniel was the first of this line born in America; Paul and Bridget came through New York from Accadia.",
    detail:
      'Nicholas Maulucci\'s 2016 essay on his blog Rhapsody in Blue Jeans: memories of his grandfather Daniel (high raspy voice, cigars, fresh fruit and ice cream, Lackawanna kitchen-table gatherings); "Sonny" died in childhood after a tonsillectomy; "about 20 of us cousins"; Jeremy researched the Accadia family history.',
    personIds: [
      "daniel-rocco-maulucci",
      "paul-maulucci",
      "nicholas-maulucci",
      "jeremy-maulucci",
      "daniel-sonny-maulucci",
      "beatrice-quinn",
    ],
  },
  {
    id: "src-susan-maulucci-obituary-2026",
    title: "Susan Jean Maulucci obituary, Sep 2026",
    domain: "carpentersfuneralhome.com",
    url: "https://www.carpentersfuneralhome.com/obituaries/Susan-Jean-Maulucci?obId=49636188",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      "Proves Rev. David D. Maulucci, all eight of his children and their spouses, and Barbara's sisters Beatrice and Diane.",
    detail:
      "Children: Nicholas (Katie), Jeremy (Summer), Joshua (Lisa), Sarah (Albert) Roe, Elisabeth (Justin) Rarrick, Daniel (Audrey), Anna (Jordan) Schwarz and David (Jessica) Maulucci; 38 grandchildren and 2 great-grandchildren.",
    personIds: [
      "susan-jean-braungart",
      "david-daniel-maulucci",
      "barbara-ann-maulucci",
      "beatrice-quinn",
      "diana-gabioud",
      "paul-gabioud",
      "rebecca-lynn-murdough",
      ...DAVID_MAULUCCI_FAMILY,
    ],
  },
  {
    id: "src-grace-baptist-beaver-dams",
    title: "Grace Baptist Church, Beaver Dams, NY (KJV Churches directory)",
    domain: "kjvchurches.com",
    url: "https://www.kjvchurches.com/churches/united-states/new-york/beaver-dams/grace-baptist-church-199/",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      "Pastor David Maulucci of Grace Baptist Church, Beaver Dams, NY, his pastorate of 28 years.",
    personIds: ["david-daniel-maulucci"],
    isNew: true,
  },
  {
    id: "src-grandview-baptist-staff",
    title: "Grand View Baptist Church & Academy staff",
    domain: "grandviewcares.com",
    url: "https://grandviewcares.com/staff/",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      "Jeremy Maulucci, Administrative Pastor and financial / school administrator, Beavercreek, OR (since June 2019).",
    personIds: ["jeremy-maulucci"],
    isNew: true,
  },
  {
    id: "src-nysdec-seneca-street-esa",
    title:
      "NYS DEC Brownfield Cleanup Program C915228: Phase I environmental site assessment (2007)",
    domain: "extapps.dec.ny.gov",
    url: "https://extapps.dec.ny.gov/data/DecDocs/C915228/Application.BCP.C915228.2007-09-03.Phase_1_Part_1.pdf",
    branch: "maulucci-pelosi",
    recordType: "reference",
    usedFor:
      "Daniel and Jean Maulucci as owners of 1121 Seneca Street, Buffalo, the historic address of Seneca Plating Co.",
    personIds: ["daniel-rocco-maulucci", "jean-cislo"],
    isNew: true,
  },
  {
    id: "src-diane-gabioud-obituary-2019",
    title: "Diane M. (Maulucci) Gabioud obituary, Buffalo News, 2019",
    domain: "legacy.com",
    url: "https://www.legacy.com/us/obituaries/buffalonews/name/diane-gabioud-obituary?id=4859946",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      "Diane Gabioud, d. 16 Aug 2019, buried at Woodlawn Cemetery, Orchard Park: names her sons Daniel and Scott (Karen) Kazmierczak.",
    detail:
      "Grandchildren Jason, Phalyn, Tyler, Jacob and Meghan Kazmierczak; stepchildren James Gabioud, Nicole (Capt. Brian, USN) Ginnane and Mark Gabioud.",
    personIds: [
      "diana-gabioud",
      "paul-gabioud",
      "richard-kazmierczak",
      "daniel-kazmierczak",
      "scott-kazmierczak",
      "karen-kazmierczak",
    ],
    isNew: true,
  },
  {
    id: "src-paul-gabioud-obituary-2015",
    title: "Paul A. Gabioud obituary, Buffalo News, 2015",
    domain: "legacy.com",
    url: "https://www.legacy.com/us/obituaries/buffalonews/name/paul-gabioud-obituary?id=4806771",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      "Paul A. Gabioud of Buffalo, d. 6 Jul 2015, husband of Diane; buried at Woodlawn Cemetery, Orchard Park.",
    detail:
      "Father of James Gabioud, Nicole (Capt. Brian, USN) Ginnane and Mark Gabioud by his earlier marriage to Gail E. (Finlayson) Zemak.",
    personIds: ["paul-gabioud", "diana-gabioud"],
    isNew: true,
  },
  {
    id: "src-wojtkowiak-obituary",
    title: "Leonard E. Wojtkowiak obituary, Buffalo News",
    domain: "legacy.com",
    url: "https://www.legacy.com/us/obituaries/buffalonews/name/leonard-wojtkowiak-obituary?id=33416378",
    branch: "married-in",
    recordType: "obituary",
    usedFor: "Corroborates Karen (Wojtkowiak) Kazmierczak's maiden name.",
    personIds: ["karen-kazmierczak"],
    isNew: true,
  },
  {
    id: "src-dyouville-dmensions-2005-spring",
    title: "D'Youville College D'Mensions, Spring 2005",
    domain: "dyu.edu",
    url: "https://www.dyu.edu/sites/default/files/2023-03/05_SP_dmensions.pdf",
    branch: "maulucci-pelosi",
    recordType: "newspaper",
    usedFor:
      "Records the death of John Quinn, husband of Beatrice (Maulucci) Quinn, '60, in late 2004 or early 2005.",
    personIds: ["john-quinn", "beatrice-quinn", "jessica-manns"],
    isNew: true,
  },
  {
    id: "src-dyouville-dmensions-2005-summer",
    title: "D'Youville College D'Mensions, Summer 2005",
    domain: "dyu.edu",
    url: "https://www.dyu.edu/sites/default/files/2023-03/05_SU_dmensions.pdf",
    branch: "maulucci-pelosi",
    recordType: "newspaper",
    usedFor:
      "Beatrice Quinn ('60) and her daughter Jessica (Quinn) Manns ('89) on the college's scholarship committee.",
    personIds: ["beatrice-quinn", "jessica-manns"],
    isNew: true,
  },
  {
    id: "src-dyouville-dmensions-2011-spring",
    title: "D'Youville College D'Mensions, Spring 2011",
    domain: "dyu.edu",
    url: "https://www.dyu.edu/sites/default/files/2023-03/11_SP_dmensions.pdf",
    branch: "maulucci-pelosi",
    recordType: "newspaper",
    usedFor:
      'Beatrice Quinn on the Class of 1960\'s 50th ("Golden") Reunion committee.',
    personIds: ["beatrice-quinn"],
    isNew: true,
  },
  {
    id: "src-reslife-dan-manns",
    title: "Resurrection Life Church leadership: Dan Manns",
    domain: "res-life.com",
    url: "https://res-life.com/leadership/dan-manns/",
    branch: "married-in",
    recordType: "church",
    usedFor:
      "Lead Pastor of Resurrection Life Church since 2024, after 30 years as Youth Pastor (from 1993); USA Hockey official and blacksmith.",
    personIds: ["dan-manns", "jessica-manns"],
    isNew: true,
  },
  {
    id: "src-reslife-jessica-manns",
    title: "Resurrection Life Church leadership: Jessica Manns",
    domain: "res-life.com",
    url: "https://res-life.com/leadership/jessica-manns/",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      "Children's Ministry Director (\"Res Life Kids\"); D'Youville College '89 (BA and MA in bilingual education); 20+ years teaching PreK–8th grade.",
    personIds: ["jessica-manns", "dan-manns"],
    isNew: true,
  },
  {
    id: "src-wikipedia-accadia",
    title: "Accadia (Wikipedia)",
    domain: "wikipedia.org",
    url: "https://en.wikipedia.org/wiki/Accadia",
    branch: "maulucci-pelosi",
    recordType: "reference",
    usedFor:
      "A large share of the town emigrated and formed a community in Buffalo.",
    personIds: ["paul-maulucci", "donato-tony-maulucci"],
  },
  {
    id: "src-antenati",
    title: "Antenati: Italian state archives civil registers",
    domain: "antenati.cultura.gov.it",
    url: "https://antenati.cultura.gov.it/",
    branch: "maulucci-pelosi",
    recordType: "finding-aid",
    usedFor:
      "Free civil registers for Accadia (Foggia) and Ruvo del Monte (Potenza).",
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "donato-tony-maulucci",
      "donato-daniel-pelosi",
    ],
  },

  /* Accadia, Ruvo del Monte and Buffalo (Dec 2026) */
  {
    id: "src-accadia-1888-paolo-maulucci",
    title: "Accadia (Foggia) births 1888, act no. 189: Paolo Maulucci",
    domain: "antenati.cultura.gov.it",
    url: "https://antenati.cultura.gov.it/ark:/12657/an_ua36024959/Lay31VA",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      'Registered 25 Nov 1888: born at 9:23 a.m. on the 24th, in the house at via P[a]lazzo no. 2[7], "da Maria Teresa Marinaccio di anni trenta, giornaliera, moglie di Donato Maulucci, di anni quarantatre, vaccaro, ambi domiciliati in Accadia", a boy named Paolo.',
    detail:
      "Italian civil registration (Stato civile italiano, Archivio di Stato di Foggia), image 115 of 131. The midwife Maddalena Fratello [or Fridello] reported the birth because the father was away. Witnesses Giuseppe Palumbo, 35, and Pietro Zanelli [or Zannelli], 28; Rose Maulucci, Donato's second wife, was born a Zanelli. The birth date is exactly Paul's.",
    personIds: [
      "paul-maulucci",
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
    ],
    isNew: true,
  },
  {
    id: "src-buffalo-1929-donato-maulucci",
    title:
      "Buffalo Courier-Express and Evening News, 1929: Donato Maulucci's death and will",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201929/Buffalo%20NY%20Courier%20Express%201929%20-%207518.pdf",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      '27 Aug 1929: "MAULUCCI—In this city, Aug. 25, 1929, Donato, beloved husband of Rose (nee Zanelli), father of Michael, Paul, Pasquale, John, Joseph, Anthony, Carl, Mary, Angeline and Concetta. Funeral … from the family residence, 1470 East Delavan avenue … and from St. Gerard Church … Burial at Mount Calvary Cemetery."',
    detail:
      "His will (Evening News, 23 Sep 1929, https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201929/Buffalo%20NY%20Evening%20News%201929%20d%20-%205291.pdf) leaves the estate to the widow for life, then $1000 each to \"the sons, Pa[olo] Maulucci, 221 Virginia street, and Michael Maulucci\", with the rest divided among Rose's children. 221 Virginia St. was Paul's house, so the testator is Paul's father.",
    personIds: ["donato-tony-maulucci", "paul-maulucci", "rose-maulucci"],
    isNew: true,
  },
  {
    id: "src-evening-news-1945-rose-maulucci",
    title: "Buffalo Evening News, 23 Feb 1945, p. 28: Rose (Zanelli) Maulucci",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201945/Buffalo%20NY%20Evening%20News%201945%20-%200509.pdf",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      '"MAULUCCI—Rose (nee Zanelli) Maulucci, Feb. 21, 1945, beloved wife of the late Donato; mother of Pasquale, John, Joseph, Mrs. Virginia Chiesi, Mrs. Leo Algiati, Anthony, Pvt. Carl, U.S.A., somewhere in England, and Concetta; stepmother of Michael and Paul."',
    detail:
      "Funeral from 1470 East Delavan Ave. and St. Lawrence Church. It proves Rose was Paul's stepmother, not his mother. The 1956 death notice of Paul's half-sister Mary C. (Maulucci) Chiesi (Evening News, 20 Apr 1956) again lists Michael and Paul among her brothers.",
    personIds: ["rose-maulucci", "paul-maulucci", "donato-tony-maulucci"],
    isNew: true,
  },
  {
    id: "src-courier-express-1980-paul-maulucci",
    title: "Buffalo Courier-Express, 13 Jan 1980: Paul Maulucci",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201980/Buffalo%20NY%20Courier%20Express%201980%20a%2006160_2.pdf",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      '"MAULUCCI — Paul, of Buffalo, N.Y., January 12, 1980; beloved husband of Briget Pelosi; devoted father of Daniel (Jean) Maulucci; Mrs. Clayton (Marie) Kennedy; son of the late Donato and Mari[e] Maulucci; grandfather of eight grandchildren and ten great-grandchildren".',
    detail:
      "Perna Funeral Home, Hertel Ave.; Mass of Christian Burial at Blessed Sacrament Chapel, Delaware Ave.; interment Mt. Calvary Cemetery. His surviving half-siblings: Angeline Olgiati, Joseph, Anthony and Concetta Maulucci. The page has no masthead; the date comes from the insertion code and the page's other notices.",
    personIds: [
      "paul-maulucci",
      "bridget-pelosi",
      "daniel-rocco-maulucci",
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
    ],
    isNew: true,
  },
  {
    id: "src-courier-express-pelosi-notices",
    title: "Buffalo Courier-Express, 1935 and 1948: Donato and Margaret Pelosi",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201935/Buffalo%20NY%20Courier%20Express%201935%20-%206691.pdf",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      '16 Aug 1935: "PELOSI—In Buffalo, August 13, 1935, Donato, beloved husband of Margaret Carnevale; father of Mrs. Frank Maraschiello, Mrs. Paul Maulucci, Mrs. Joseph Mambrea, Mrs. John Petock and Pasquale Pelosi. Funeral will be held from the family residence, 221 Virginia Street … and from St. Anthony\'s Church". 20 Dec 1948: "PELOSI—Margaret Pelosi (nee Carnevale) in Buffalo, N. Y., December 19, 1948, wife of the late Donato Pelosi; mother of … Mrs. Paul Maulucci".',
    detail:
      "The 1948 notice is at https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201948/Buffalo%20NY%20Courier%20Express%201948%20a%20-%200824.pdf: funeral from the Rubino funeral home, 202 Niagara St., and St. Anthony's Church. These are the first primary records of Margaret's maiden name. Bridget's sister Josephine (Pelosi) Maraschiello's 1977 notice confirms the five siblings.",
    personIds: [
      "donato-daniel-pelosi",
      "margherita-carnevale",
      "bridget-pelosi",
      "paul-maulucci",
    ],
    isNew: true,
  },
  {
    id: "src-courier-express-1939-paul-caretaker",
    title:
      'Buffalo Courier-Express, 19 Aug 1939, p. 7: "Burglars Loot Two Homes in North Buffalo"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201939/Buffalo%20NY%20Courier%20Express%201939%20-%204189.pdf",
    branch: "maulucci-pelosi",
    recordType: "newspaper",
    usedFor:
      '"The Notingham Terrace burglary was reported by Paul Maulucci, 242 Virginia Street, caretaker for Clinton R. Wyckoff."',
    detail:
      "Likely Paul: the name, the street and the gardening work fit, but the house number is 242, not the family's 221.",
    personIds: ["paul-maulucci"],
    isNew: true,
  },
  {
    id: "src-buffalo-daniel-maulucci-business",
    title: "Buffalo papers, 1943–75: Daniel R. Maulucci and Seneca Plating Co.",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201950/Buffalo%20NY%20Evening%20News%201950%20c%20-%205516.pdf",
    branch: "maulucci-pelosi",
    recordType: "directory",
    usedFor:
      'Business names, Evening News, 11 Oct 1950: "Seneca Plating Co., 1121 Seneca—Daniel Maul[u]cci." The Courier-Express of 12 Apr 1966 names "the Seneca Plating Co., operated by the building owner, Daniel R. Maulucci".',
    detail:
      'Also: an NLRB complaint against D-N-X Engine Corp. alleging it "discharged Albert Nappo, Daniel Maulucci and Leonard Cislo because of union membership" (Courier-Express, 28 Nov 1943, https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201943/Buffalo%20NY%20Courier%20Express%201943%20-%208533.pdf); judgments against "Daniel R. Maulucci, doing business as Seneca Plating Co." (1954, 1960); a fire at the 2½-story building at 1121 Seneca St. on 11 Apr 1966; and an arson fire on 19 Jan 1975 that did $25,000 of damage, when the firm was chrome-plating seat-belt buckles (https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201975/Buffalo%20NY%20Courier%20Express%201975%2000242.pdf).',
    personIds: ["daniel-rocco-maulucci", "jean-cislo"],
    isNew: true,
  },
  {
    id: "src-front-page-1991-daniel-maulucci",
    title:
      'The Front Page (Lackawanna–Blasdell), 13 Feb 1991, p. 18: "Daniel R. Maulucci, Retired Businessman"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Blasdall%20NY%20Front%20Page/Blasdall%20NY%20Front%20Page%201991/Blasdall%20NY%20Front%20Page%201991%2000064_1.pdf",
    branch: "maulucci-pelosi",
    recordType: "obituary",
    usedFor:
      '"Born in Buffalo, Maulucci was a graduate of the former Hutchinson Central High School. An accomplished drummer, he played in several area dance bands during the 1920s and \'30s. He was particularly proud of his Italian heritage … a member of the Lake Erie Italian Club in Lackawanna. Maulucci founded Seneca Plating, a metal-polishing business, in the early 1950s. He retired in 1982."',
    detail:
      "He died at Millard Fillmore Hospital on Wednesday 6 Feb 1991 after a long illness, aged 76. Survivors: his wife Jean Cislo Maulucci, daughters Beatrice J. Quinn, Barbara A. Murdough and Diane M. Gabioud, son Rev. David D. Maulucci, his mother Bridget Pelosi Maulucci, his sister Marie Kennedy, 14 grandchildren and four great-grandchildren.",
    personIds: [
      "daniel-rocco-maulucci",
      "jean-cislo",
      "bridget-pelosi",
      "barbara-ann-maulucci",
      "beatrice-quinn",
      "diana-gabioud",
      "david-daniel-maulucci",
      "marie-maulucci-kennedy",
    ],
    isNew: true,
  },
  {
    id: "src-buffalo-1943-donald-p-maulucci",
    title:
      "Buffalo Evening News, 28 Oct 1943, p. 18: Pvt. Donald P. Maulucci killed",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201943/Buffalo%20NY%20Evening%20News%201943%20a%20-%200937.pdf",
    branch: "maulucci-pelosi",
    recordType: "military",
    usedFor:
      '"Pvt. Donald P. Maulucci, son of Mr. and Mrs. Rocke Maulucci and brother of Miss Mary Maulucci of 14 Lafayette Ave., was killed in the North African Area, which includes Italy."',
    detail:
      "Settles the old question: the soldier was the son of Rocco Maulucci, not of Paul and Bridget, so he was not Daniel's brother.",
    personIds: ["paul-maulucci"],
    isNew: true,
  },
  {
    id: "src-courier-express-1950-marie-maulucci",
    title: 'Buffalo Courier-Express, 8 Jan 1950, p. 17-D: "Will Entertain"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201950/Buffalo%20NY%20Courier%20Express%201950%20-%200324.pdf",
    branch: "maulucci-pelosi",
    recordType: "newspaper",
    usedFor:
      '"Miss Henrietta Petock will entertain 20 guests at a luncheon today at Castle Inn Restaurant in Delaware Ave. to compliment Miss Marie M. Maulucci of Elmwood Ave., who will be married on January 21st to Clayton W. Kennedy, Jr., of Boston, Mass."',
    detail:
      "Henrietta Petock was presumably Marie's first cousin, a daughter of Bridget's sister Carrie (Mrs. John Petock).",
    personIds: ["marie-maulucci-kennedy", "clayton-w-kennedy-jr"],
    isNew: true,
  },

  /* ---------------- Cislo line ---------------- */
  {
    id: "src-ssaci-cislo",
    title: "Social Security applications index (abstracted), Cislo",
    domain: "sortedbyname.com",
    url: "https://sortedbyname.com/letter_c/cislo/index_4.html",
    branch: "cislo",
    recordType: "vital-index",
    usedFor:
      "Joan Mary Cislo, aka Jean Maulucci, b. Buffalo, daughter of John Cislo and Stella Zacharycz.",
    personIds: ["jean-cislo", "john-cislo", "stella-zacharyasz"],
  },
  {
    id: "src-radominski-notice-2012",
    title: "Florence (Cislo) Radominski death notice, 2012",
    domain: "gannonfuneral.com",
    url: "https://www.gannonfuneral.com/obituary/Florence-Radominski",
    branch: "cislo",
    recordType: "obituary",
    usedFor:
      'Lists "Jean (late Danny) Maulucci" among Florence\'s siblings and corroborates the twelve-child Cislo roster.',
    detail:
      "Siblings named: Jean (late Danny) Maulucci, John E. Cislo, Bernice Dobala, Dorothy Cochran, June Polchlopek, Mary LaPenna, Viola Pokorski, and the late Walter, Leo, Bernard and Edward Cislo.",
    personIds: [
      "florence-radominski",
      "jean-cislo",
      "daniel-rocco-maulucci",
      "john-cislo",
      "stella-zacharyasz",
    ],
  },
  {
    id: "src-john-e-cislo-obituary-1999",
    title: "John E. Cislo obituary, Buffalo News, 1999",
    domain: "legacy.com",
    url: "https://www.legacy.com/us/obituaries/buffalonews/name/john-cislo-obituary?id=4565659",
    branch: "cislo",
    recordType: "obituary",
    usedFor:
      "John E. Cislo (d. 1999, age 64; NY Death Index #028230), son of John and Stella Cislo; his survivors list matches Florence's 2012 notice.",
    detail:
      "Names his sisters Jean Maulucci, Florence Radominski, Bernice Dobala, Dorothy Cochran, June Polchlopek, Mary LaPenna and Viola Pokorski, and his predeceased brothers Walter, Leo and Bernard.",
    personIds: [
      "john-cislo",
      "stella-zacharyasz",
      "jean-cislo",
      "florence-radominski",
    ],
    isNew: true,
  },
  {
    id: "src-myheritage-stella-cislo",
    title: "MyHeritage name index, Stella Cislo",
    domain: "myheritage.com",
    url: "https://www.myheritage.com/names/stella_cislo",
    branch: "cislo",
    recordType: "compiled-tree",
    usedFor: "Stella Cislo (1891–1970); her children include Jean Maulucci.",
    personIds: ["stella-zacharyasz"],
  },

  /* The Cislos and Zacharyaszes (Dec 2026) */
  {
    id: "src-evening-news-1951-john-cislo",
    title: "Buffalo Evening News, 15 Nov 1951, p. 52: John Cislo",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201950/Buffalo%20NY%20Evening%20News%201951%20a%20-%201775.pdf",
    branch: "cislo",
    recordType: "obituary",
    usedFor:
      '"CISLO—John, Nov. 13, 1951, beloved husband of Stella (nee Zacharyasz); father of Walter, Leonard, Mrs. Bertha Dobala, Mrs. Jean Maulucci, Mrs. Viola Pokorski, Edward, Mrs. Mary LaPenna, Bernard, Mrs Florence Radominski, Mrs. Dorothy Cochrane, Mrs. Cecelia Polchlopek and John Jr.; brother of Mrs. Henrietta Stec and Mrs. Tekla Augustyn. Funeral from his late residence, 1261 Seneca, … and from Corpus Christi Church at 9. Burial in St. Stanislaus Cemetery."',
    detail:
      "First printed 14 Nov 1951. It proves John's death date (NY Death Index #67120). His sister Tekla (Cislo) Augustyn's 1962 notice (Courier-Express, 12 Aug 1962) names her as \"sister of Mrs. Henrietta Stec and the late John Cislo\"; she too was buried from Corpus Christi Church.",
    personIds: [
      "john-cislo",
      "stella-zacharyasz",
      "jean-cislo",
      "florence-radominski",
    ],
    isNew: true,
  },
  {
    id: "src-courier-express-1970-stella-cislo",
    title:
      "Buffalo Courier-Express, 27 Sep 1970, p. 32: Stella (Zacharyasz) Cislo",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201970/Buffalo%20NY%20Courier%20Express%201970%20c%20-%206925.pdf",
    branch: "cislo",
    recordType: "obituary",
    usedFor:
      '"CISLO—Stella (nee Zacharyasz), of Seneca St., Sept. 24, 1970, wife of the late John; dear mother of Walter (Lillian), Bernice Dobala, Mrs. Daniel (Jean) Maulucci, … and the late Leonard (Mary) Cislo; grandmother of 32 grandchildren and 28 great-grandchildren; sister of Stanley and Frances Burkowski, Victoria Musialowski, Walter (Mary) Zacharyasz."',
    detail:
      "Funeral from the Pacer Funeral Home, Sycamore St., and St. Monica's Church. Her siblings are the same four named in her father Michael Zacharyasz's 1933 will.",
    personIds: [
      "stella-zacharyasz",
      "john-cislo",
      "jean-cislo",
      "michael-zacharyasz",
    ],
    isNew: true,
  },
  {
    id: "src-evening-news-1933-zacharyasz-estate",
    title:
      'Buffalo Evening News, 9 Feb 1933, p. 13: "Children to Share Zacharyasz Estate"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201933/Buffalo%20NY%20Evening%20News%201933%20c%20-%200995.pdf",
    branch: "cislo",
    recordType: "newspaper",
    usedFor:
      '"Children of Michael Zacharyasz share his $9000 estate, his will filed Thursday for probate with Surrogate Louis B. Hart, stipulates. Mr. Zacharyasz died Jan. 28. Franciszka Burkowska, daughter, Lockport, receives $2500. Stanislawa Cislo, daughter, 191 Fillmore avenue, receives $500. Stanislaus Zacharyasz, 152 Miller avenue, Wladyslaw Zacharyasz, 105 Miller avenue, sons, and Wiktorya Musialowski, 1275 Walden avenue, daughter, receive $2000 each."',
    detail:
      'Stella is Stanisława; her four co-heirs are exactly the siblings in her 1970 obituary, and the later death notices of Stanley (1976), Walter (1977) and Frances Burkowski (1981) name "the late Stella Cislo" as their sister. The State death index has Micheal Zacharyasz, Buffalo, 28 Jan 1933, cert. 1379. The Cislos\' 1934 and 1937 address was 100 Fillmore Ave., so "191" may be a misprint.',
    personIds: ["michael-zacharyasz", "stella-zacharyasz"],
    isNew: true,
  },
  {
    id: "src-buffalo-zacharyasz-records",
    title:
      "Buffalo directories and legal notices: Michael Zachariasz, 1902–1926",
    domain: "archive.org",
    url: "https://archive.org/details/1902-buffalo-ny-directory/page/n1259/mode/1up",
    branch: "cislo",
    recordType: "directory",
    usedFor:
      '"Zachariasz Michael lab. r. 27 Concord" (1902); "Zachariasz Michael, lab. r. 45 Newton" (1903); "Zacharyacz Michael lab r 485 Lovejoy" (1906). The Buffalo Evening News of 23 Jun 1926 lists among discharged mortgages "John Cislo to Michael Zacharyasz, June 1, 1920".',
    detail:
      "The only Michael of the surname, in any spelling, in those directories; all three streets are on the Polish East Side. Likely Stella's father, as is the 1920 mortgage, in which John Cislo borrowed from him (1926 page: https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201926/Buffalo%20NY%20Evening%20News%201926%20b%20np%20-%204015.pdf).",
    personIds: ["michael-zacharyasz", "john-cislo"],
    isNew: true,
  },
  {
    id: "src-buffalo-cislo-family-notices",
    title: "Buffalo papers, 1937–81: Cislo and Zacharyasz family notices",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201958/Buffalo%20NY%20Evening%20News%201958%20a%20-%202591.pdf",
    branch: "cislo",
    recordType: "obituary",
    usedFor:
      'Leonard Cislo, 1958: "son of Stella (nee Zacharyasz) and the late John Cislo; brother of Walter, Mrs. Bernice Dobala, Mrs. Jane Maulucci, Mrs. Viola Pokorski …". Frances Burkowski, 1981: "Frances (nee Zacharyasz) … sister of Victoria Zachary and the late Stella (late John) Cislo, Stanley and Walter (late Mary) Zacharyasz".',
    detail:
      "Also the marriage licence of John Pokorski and Viola Cislo, both of 100 Fillmore Ave. (Evening News, 14 Sep 1937), and the 1950 census, which records Stella's brother Walter (\"Ladislaus\") Zacharyasz, 49, as born in Poland and naturalized, proprietor of an ornamental iron shop, but her brother Stanley M., 54, a coal dealer, as born in New York. Frances's notice is at https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201981/Buffalo%20NY%20Courier%20Express%201981%2011648_1.pdf.",
    personIds: [
      "stella-zacharyasz",
      "john-cislo",
      "jean-cislo",
      "michael-zacharyasz",
    ],
    isNew: true,
  },

  /* ---------------- Ireland ---------------- */
  {
    id: "src-nli-registers",
    title: "National Library of Ireland: Catholic parish registers",
    domain: "registers.nli.ie",
    url: "https://registers.nli.ie/",
    branch: "green-kieff",
    recordType: "church",
    usedFor:
      "Free images of pre-1880 Catholic registers for the Cork and Antrim parishes behind the O'Keeffe, McAuliffe, Regan and McKendry lines.",
    personIds: [
      "dennis-okeeffe",
      "a-okeeffe",
      "michael-mcauliffe",
      "bridget-regan",
      "james-mckendry",
    ],
  },
  {
    id: "src-accadia-1893-maria-teresa-marinaccio",
    title: "Accadia (Foggia) deaths 1893, act no. 90: Maria Teresa Marinaccio",
    domain: "antenati.cultura.gov.it",
    url: "https://antenati.cultura.gov.it/ark:/12657/an_ua36025060/5Y6zzYm",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      'Registered 25 Aug 1893: at 3:20 p.m. the day before, "nella casa posta in Via Palazzo, al numero cinquantuno, è morta Maria Teresa Marinaccio, di anni trentotto, agricola, residente in Accadia, nata in Accadia dal fu Giuseppe, agricoltore … e dalla fu Concetta Paoletta, agricola … moglie di Donato Maulucci".',
    detail:
      'Italian civil registration (Stato civile italiano, Archivio di Stato di Foggia), Registro 123, stamped page 24; the annual index has "Marinaccio Maria Teresa fu Giuseppe — 90". Reported by Lorenzo Nigro, 49, street sweeper, and Pasquale Maulucci, about 46, shepherd, whose kinship is not stated. She was "moglie" (wife), not widow, so Donato was living.',
    personIds: [
      "maria-teresa-marinaccio",
      "donato-tony-maulucci",
      "giuseppe-marinaccio",
      "concetta-paoletta",
    ],
    isNew: true,
  },
  {
    id: "src-accadia-1896-donato-rosa-marriage",
    title:
      "Accadia (Foggia) marriages 1896, act no. 1: Donato Maulucci and Rosa Zannella",
    domain: "antenati.cultura.gov.it",
    url: "https://antenati.cultura.gov.it/ark:/12657/an_ua36025000/022V2Ey",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      '6 Jan 1896, 4:30 p.m., Accadia town hall: "Donato Maulucci, di anni quarantaquattro, contadino, nato in Accadia … figlio del fu Michele … e della fu Maria Danza" married "Rosa Zannella, di anni ventuno, contadina, nata in Accadia … figlia del fu Carmine … e di Carmela Grieco". Banns on 22 and 29 Dec 1895.',
    detail:
      'Registro 63, stamped page 2. The groom signed; the bride could not write. The 1851 birth act and the 1875 marriage act both write "Maria Danza" with a clear D. The form has no field for a previous marriage, and the Dec 1895 banns file, which would name his first wife, is not on Antenati, but the tie to Paul\'s father is now proven by his 1851 birth act, whose margin records this marriage, and his 1875 marriage to Maria Teresa Marinaccio, which names the same parents. The bride also matches "Rose (nee Zanelli)", Donato was widowed in 1893, his first son was Michael (after Michele) and Rose\'s son Carmine bears her father\'s name.',
    personIds: [
      "donato-tony-maulucci",
      "rose-maulucci",
      "michele-maulucci",
      "maria-danza",
    ],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1909-cislo",
    title:
      "New York State Marriage Index 1909, grooms p. 5809 and brides p. 3226: John Cislo and Stella Zacharyasz",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1909_Grooms/page/n96/mode/1up",
    branch: "cislo",
    recordType: "marriage-index",
    usedFor:
      'Grooms: "CISLO | JOHN | BUFFALO | ZACH | 10 6 | 20373". Brides (https://archive.org/details/New_York_State_Marriage_Index_1909_Brides/page/n741/mode/1up): "ZACHARYASZ | STELLA | BUFFALO | CISL | 10 6 | 20373".',
    detail:
      "Each entry gives the first four letters of the spouse's surname, and both share the date (6 Oct 1909) and certificate number 20373, so they are one marriage. Buffalo is the place of marriage, not a residence. An Andrew Cislo also married at Buffalo on 26 Jul 1909 (cert. 11253); nothing links him to John.",
    personIds: ["john-cislo", "stella-zacharyasz"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1937-maulucci-cislo",
    title:
      "New York State Marriage Index 1937, pp. 366 and 1396: Jean Cislo and Daniel Maulucci",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1937/page/n372/mode/1up",
    branch: "cislo",
    recordType: "marriage-index",
    usedFor:
      '"Cislo | Jean | 4 Sep | Buf. | 47340" (p. 366) and "Maulucci | Daniel | 4 Sep | Buf. | 47340" (p. 1396, https://archive.org/details/New_York_State_Marriage_Index_1937/page/n1419/mode/1up).',
    detail:
      "The same date, place and certificate number, so one marriage. The next line on p. 366 is Jean's sister Viola Cislo, married at Buffalo on 25 Sep 1937 (cert. 46839), three weeks later.",
    personIds: ["jean-cislo", "daniel-rocco-maulucci"],
    isNew: true,
  },
  {
    id: "src-ny-birth-index-1915-genowefa-cislo",
    title:
      'New York State Birth Index 1915, p. 282: "Ciste, Genowefa", 27 Mar, Buffalo',
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Birth_Index_1915/page/n286/mode/1up",
    branch: "cislo",
    recordType: "vital-index",
    usedFor: '"Ciste [or Cisto] | Genowefa | 27 Mar | Buf | 19480".',
    detail:
      "The surname is misspelled and the index names no parents, so Likely: the day and place are Jean's, Genowefa is the Polish name anglicized as Jennie (her name in the 1934 directory), and no correctly spelled Cislo birth is on the neighbouring pages. It supports 1915 over the 1916 in the Social Security index.",
    personIds: ["jean-cislo"],
    isNew: true,
  },
  {
    id: "src-evening-news-1926-sobowiec-cislo-deed",
    title:
      "Buffalo Evening News, 28 Jun 1926, Legal Records: Helena Sobowiec to John Cislo",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201926/Buffalo%20NY%20Evening%20News%201926%20b%20np%20-%204857.pdf",
    branch: "cislo",
    recordType: "newspaper",
    usedFor:
      'Deeds: "Helena Sobowiec to John Cislo, cor. S. Division and Fillmore." Mortgages: "John Cislo to Helena Sobowiec, $4000, corner South Division and Fillmore." Bills of sale: "Helena Sobowied [sic] to John Cislo, same, same" ($1, Buffalo).',
    detail:
      "No house number is given, but 100 Fillmore Ave., the family's address in 1931–37, stands at the end of South Division St., so this is Likely the purchase of the family home. The same month the 1920 mortgage from John Cislo to Michael Zacharyasz was discharged.",
    personIds: ["john-cislo"],
    isNew: true,
  },
  {
    id: "src-1950-census-buffalo-cislo",
    title:
      '1950 census, Buffalo, ED 65-240, sheet 74: John and Stella "Ceslo", 1261 Seneca St.',
    domain: "1950census.archives.gov",
    url: "https://1950census.archives.gov/iiif/2/1950census%2F43290879-New_York%2F43290879-New_York-036241%2F43290879-New_York-036241-0039.jpg/full/1800,/0/default.jpg",
    branch: "cislo",
    recordType: "census",
    usedFor:
      'Lines 2–3, enumerated 19 Apr 1950 on a call-back (sheet 26 has "No one at home"): "Ceslo, John", head, 62, married, born Poland, naturalized, fitter helper, construction company; Stella, wife, 57, married, born "Pol." struck out and replaced by "N.Y.".',
    detail:
      "Indexed as Ceslo, which is why name searches missed them; earlier work reported them as not found. 1261 Seneca (lower flat) is the address in John's 1951 death notice. Two of their children also lived there; their lines are not shown. Stella's New York birthplace conflicts with her brother Walter's Polish one, so it is not settled.",
    personIds: ["john-cislo", "stella-zacharyasz"],
    isNew: true,
  },
  {
    id: "src-evening-news-1945-roy-murdough-sr",
    title: "Buffalo Evening News, 20 Nov 1945, p. 27: Roy B. Murdough Sr.",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201945/Buffalo%20NY%20Evening%20News%201945%20-%207317.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      "\"MURDOUGH—Roy B. Murdough Sr., suddenly, Nov. 19, 1945, husband of Ruth Wesley; father of Robert C., Sgt. Kenneth R. and Pfc. Roy B. Jr.; brother of Edith B. and Chester C. of California. Funeral from the family residence, 473 Abbott Rd., Friday afternoon at 2 o'clock. Friends invited. Deceased was a member of Grain Elevator Employes' Union, Local No. 1286.\"",
    detail:
      'Repeated on 21 Nov 1945, p. 19, where the deaths list reads "Roy B. Murdough, 65, 473 Abbott". The paper prints "Chester C.", but a brother Chester in California and a sister Edith B. match the orphan-school children Roy B., Edith B. and Chester P. Murdough of Tioga County, Pa., and Chester Percy Murdough, who died at Los Angeles in 1957. That proves Roy\'s Pennsylvania origin.',
    personIds: [
      "roy-b-murdough-sr",
      "ruth-murdough",
      "robert-c-murdough",
      "chester-p-murdough",
      "adelaide-l-holden",
    ],
    isNew: true,
  },
  {
    id: "src-ruth-murdough-heidinger-1954",
    title:
      "Buffalo Courier-Express, 5 Nov 1954, p. 25: Ruth Murdough Heidinger",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201954/Buffalo%20NY%20Courier%20Express%201954%20a%20%283637%29.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"HEIDINGER—Ruth Murdough Heidinger, formerly of 317 Abbott Rd., Nov. 3, 1954, wife of the late Charles Heidinger; mother of Robert C., Kenneth R., and Roy B. Murdough; daughter of Belle Wesley Peffer and the late Libern Wesley; sister of Mrs. Emerson Yeager, and Mrs. John Hill; survived also by 8 grandchildren."',
    detail:
      'Printed three times (Evening News 4 Nov; Courier-Express 5 and 6 Nov 1954). The State death index has "Heidenger, Ruth W.", 60, died at Irondequoit, Monroe Co., on 3 Nov 1954, cert. 69267 (https://archive.org/details/New_York_State_Death_Index_1954/page/n655/mode/1up). She had remarried Charles J. Heidinger: their licence ("Charles J. Heidinger, 30 Melrose, and Ruth W. Murdough, 153 Choate") was filed by 22 Dec 1947, and he died on 22 Jun 1952.',
    personIds: [
      "ruth-murdough",
      "libern-wesley",
      "belle-wesley-peffer",
      "robert-c-murdough",
    ],
    isNew: true,
  },
  {
    id: "src-heidinger-licence-1947-death-1952",
    title:
      "Buffalo Evening News, 22 Dec 1947 and 23 Jun 1952: Charles J. Heidinger and Ruth W. Murdough",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201947/Buffalo%20NY%20Evening%20News%201947%20a%20-%200232.pdf",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      'Marriage licences, 22 Dec 1947, p. 33: "Charles J. Heidinger, 30 Melrose, and Ruth W. Murdough, 153 Choate." Death notice, 23 Jun 1952, p. 26: "HEIDINGER—Charles J., June 22, 1952, husband of Ruth Murdough Heidinger …"',
    detail:
      "Ruth's second husband, a widower with five children of his own. The 1952 notice: https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201952/Buffalo%20NY%20Evening%20News%201952%20-%205553.pdf",
    personIds: ["ruth-murdough"],
    isNew: true,
  },
  {
    id: "src-charles-w-kemp-1937",
    title: "Buffalo Courier-Express, 30 May 1937: Charles W. Kemp",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201937/Buffalo%20NY%20Courier%20Express%201937%20-%204445.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"KEMP—May 29, 1937, Charles W., beloved husband of Alice M. Hambleton; father of Robert H., Lois M., Olive M. Kemp of Orchard Park, N. Y., Hazel M. Kemp of East Aurora, N. Y., and Harry U. Kemp of Detroit, Mich. Funeral from the family residence, 12 Harvard Place, Orchard Park, N. Y., Tuesday afternoon at 2 o\'clock. Deceased was a member of Zion Lodge No. 514, F. & A. M."',
    detail:
      'Printed three times (Evening News 29 May; Courier-Express 30 and 31 May 1937). "Lois M." of Orchard Park, with her brother Robert H., is Lois M. Kemp, who married Robert C. Murdough in 1939: her sister Olive\'s 1964 notice calls Olive "sister of Robert H. Kemp and Mrs. Robert (Lois) Murdough". NY death index #30511.',
    personIds: ["father-of-lois-kemp", "mother-of-lois-kemp", "lois-m-kemp"],
    isNew: true,
  },
  {
    id: "src-olive-kemp-broughton-1964",
    title: "Buffalo Courier-Express, 21 Jul 1964, p. 18: Olive Kemp Broughton",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201964/Buffalo%20NY%20Courier%20Express%201964%20-%207927.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"BROUGHTON—Olive Kemp, of 17 Ferndale Dr., Orchard Park, N. Y., July 18, 1964, wife of Edmund L. Broughton … sister of Robert H. Kemp and Mrs. Robert (Lois) Murdough … niece of Mrs. Clarence (Mildred) Sweet."',
    detail:
      "Lois's sister. It ties the Orchard Park Kemps of Charles W.'s 1937 notice to Mrs. Robert (Lois) Murdough, and Mildred Sweet, her aunt, was Alice Kemp's sister.",
    personIds: ["lois-m-kemp", "father-of-lois-kemp", "robert-c-murdough"],
    isNew: true,
  },
  {
    id: "src-jennie-atterbury-boy-1940",
    title: "Buffalo Courier-Express, 14 Mar 1940, p. 24: Jennie Atterbury Boy",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201940/Buffalo%20NY%20Courier%20Express%201940%20-%202283.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"BOY—Jennie Atterbury Boy, formerly of Orchard Park, N. Y., March 13, 1940, wife of the late John Boy; sister of the late Mrs. Pember Hambleton, Mrs. William L. Smith, Matilda, William and Mary Atterbury; aunt of Mrs. Gerhard W. Sjoden, Mrs. Charles W. Kemp and Mrs. Clarence W. Sweet."',
    detail:
      'Mrs. Charles W. Kemp (Alice M., née Hambleton) was Jennie\'s niece, and the only Hambleton among Jennie\'s sisters is "the late Mrs. Pember Hambleton": so Pember Hambleton and his Atterbury wife were Likely Alice\'s parents. The State death index has "Kemp, Alice M.", 59, died at Buffalo on 5 Aug 1940, cert. 45470 (https://archive.org/details/New_York_State_Death_Index_1940/page/n753/mode/1up).',
    personIds: [
      "mother-of-lois-kemp",
      "pember-hambleton",
      "mrs-pember-hambleton",
    ],
    isNew: true,
  },
  {
    id: "src-murdough-kemp-licence-1939",
    title:
      "Buffalo Evening News, 13 Nov 1939, p. 25: Robert C. Murdough and Lois M. Kemp",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201939/Buffalo%20NY%20Evening%20News%201939%20a%20-%204296.pdf",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      'Marriage licences: "Robert C. Murdough, 1273 Abbott—Lois M. Kemp, 1117 Abbott."',
    detail:
      "1273 Abbott Rd. was his parents' house in 1934. They married on 24 Nov 1939.",
    personIds: ["robert-c-murdough", "lois-m-kemp"],
    isNew: true,
  },
  {
    id: "src-courier-express-1982-robert-murdough",
    title: "Buffalo Courier-Express, 15 Jun 1982, p. C-8: Robert C. Murdough",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201982/Buffalo%20NY%20Courier%20Express%201982%2007369_1.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"MURDOUGH — Robert C., of Orchard Park, N.Y., June 13, 1982; beloved husband of Louis Kemp Murdough; father of Charles K. (Barbara) Murdough; grandfather of Charles R., Rebecca L., Michelle M., and Heather M. Murdough; brother of Kenneth (Leta) and Roy (Ben) (Helen) Murdough; also survived by nieces and nephews."',
    detail:
      '"Louis" is a misprint for Lois. Funeral from the F. E. Brown Sons Funeral Home, Orchard Park.',
    personIds: ["robert-c-murdough", "lois-m-kemp", "charles-k-murdough"],
    isNew: true,
  },
  {
    id: "src-school-28-graduation-1926",
    title:
      'Buffalo Evening News, 26 Jun 1926: "Captain Mellen Speaks at School 28 Exercises"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201926/Buffalo%20NY%20Evening%20News%201926%20b%20np%20-%204655.pdf",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      "\"There were 66 members in the class of which Bessie May Biddlecombe was president, Kenneth Raymond Murdough, vice president … the declamation of Bok's 'Transformation of an Island,' by Kenneth Murdough … The graduates are: … Kenneth Murdough, Robert C. Murdough …\"",
    detail:
      "School 28's eighth-grade graduation, held at South Park High School. Parents are not named, but both brothers' names together make it them.",
    personIds: ["robert-c-murdough", "kenneth-r-murdough"],
    isNew: true,
  },
  {
    id: "src-lois-kemp-orchard-park-1922-1928",
    title:
      "Erie County Independent and Buffalo Evening News, 1922–28: Lois Kemp of Orchard Park",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2011/Hamburg%20NY%20Erie%20County%20Independent/Hamburg%20NY%20Erie%20County%20Independent%201920-1923%20Grayscale/Hamburg%20NY%20Erie%20County%20Independent%201920-1923%20Grayscale%20-%200929.pdf",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      'Erie County Independent, 29 Jun 1922, p. 3: "The following passed Regents at O. P. H. S. last week: … Lois Kemp, Robert Kemp …" Buffalo Evening News, 13 Sep 1928, p. 42 (Orchard Park): "Among the young people leaving soon for college are: … Lois Kemp, Rochester Dental dispensary".',
    detail:
      'The Erie County Independent added that "Miss Lois Kemp has entered the Rochester Dental dispensary at Rochester, N. Y." (about 20 Sep 1928). 1928 item: https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201928/Buffalo%20NY%20Evening%20News%201928%20e%20-%200672.pdf',
    personIds: ["lois-m-kemp"],
    isNew: true,
  },
  {
    id: "src-whitesville-news-1918-o-m-green",
    title: 'Whitesville News, 3 Jan 1918, Yorks column: "O M Green"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201916-1918/Whitesville%20NY%20News%201916-1918%20-%200531.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Oliver Montrose Green died at his home near Hallsport, Dec 20, [He] was born in town of Willing, Feb 13, 1857, and had lived nearly all his life in this locality He is survived by a widow and the following children: Mrs Lottie Hotchkiss, Earl and Elmer Green of Hallsport; Edward Green of Wellsville; and Mrs Nellie Loring of this place, also one sister, Mrs Nettie Finch of Machias".',
    detail:
      "The printed birth year 1857 is a slip: his gravestone, the 1860 census (aged 9) and his sons' birth records give 1851. It names no parents; the sister it names, Nettie Finch, is the link to Samuel and Ruth Green.",
    personIds: [
      "oliver-montrose-green",
      "eunice-f-dickinson",
      "elmer-r-greene",
    ],
    isNew: true,
  },
  {
    id: "src-whitesville-news-1916-william-r-greene",
    title: 'Whitesville News, 7 Dec 1916, Yorks column: "William R. Greene"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201916-1918/Whitesville%20NY%20News%201916-1918%20-%200087.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"William Riley Greene died at the General hospital at Wellsville, Dec. 1st, aged 69 years. He is survived by a widow and one son; one brother, O. M. Greene of the Vandermark; also a sister, Mrs. Nettie Finch of Machias, N. Y. … He was one of the few remaining veterans of the Civil War."',
    detail:
      "Oliver's elder brother, aged 13 in Samuel and Ruth Green's 1860 Willing household. Like Oliver's obituary, it names their sister Nettie Finch but not their parents.",
    personIds: ["oliver-montrose-green", "samuel-green"],
    isNew: true,
  },
  {
    id: "src-cuba-patriot-1929-jeanette-finch",
    title:
      'Patriot and Free Press, Cuba, 28 Feb 1929, p. 4: "Mrs. Jeanette Finch"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Login_18/Cuba%20NY%20Patriot/Cuba%20NY%20Patriot%201928-1929/Cuba%20NY%20Patriot%201928-1929%20-%200533.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Mrs. Finch was born in Milton, Wis., July 21, 1852, the daughter of Samuel and Ruth Eudy Green. When a small child she came to Allegany county and had resided in its confines since, except for a 20 years\' residence in Machias."',
    detail:
      "She died at Cuba Memorial Hospital on 13 Feb 1929 and was buried at Yorks Corners. Oliver's and William's obituaries both name \"Mrs. Nettie Finch of Machias\" as their sister, and both boys are in Samuel and Ruth's 1860 household, so Samuel and Ruth (Eudy) Green are Likely Oliver's parents too. Ruth's maiden name, Eudy, is known only from this obituary.",
    personIds: ["samuel-green", "ruth-eudy", "oliver-montrose-green"],
    isNew: true,
  },
  {
    id: "src-ny-roster-136th-infantry",
    title:
      "Report of the Adjutant-General of the State of New York: roster of the 136th NY Infantry, p. 797",
    domain: "dmna.ny.gov",
    url: "https://dmna.ny.gov/historic/reghist/civil/rosters/Infantry/136th_Infantry_CW_Roster.pdf",
    branch: "green-kieff",
    recordType: "military",
    usedFor:
      '"GREEN, SAMUEL.—Age, 37 years. Enlisted, August 12, 1862, at Willing, to serve three years; mustered in as private, Co. A, September 26, 1862; wounded in action, May 15, 1864, at Resaca, Ga.; discharged for disability, May 15, 1865, at hospital, Jefferson, Ind."',
    detail:
      "Roster PDF page 49 (NY State Military Museum). His age fits the Samuel Green, 36, of Willing in 1860; the Yorks Corners stone gives Co. G.",
    personIds: ["samuel-green"],
    isNew: true,
  },
  {
    id: "src-whitesville-news-1943-windsor",
    title: 'Whitesville News, 21 Oct 1943, p. 1: "Rev. W. E. Windsor Dead"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201942-1946/Whitesville%20NY%20News%201942-1946%20-%200251.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Rev. Mr. Windsor who was twice married, first in 1876 to Olive Angeline Evans who died in 1916 and in 1927 to Eunice Green, is survived by the latter and the following children: … 2 stepsons, Earl Green of Belmont and Elmer Green of Andover".',
    detail:
      'Rev. W. E. Windsor, a Methodist preacher "known as \'The Bark-peeler\'", was born at Franklinville on 16 Jul 1855 and died in the Proctor District, Wellsville, on 15 Oct 1943. Eunice was living on 2 Mar 1952, when "Mrs. Eunice Windsor" of Wellsville was a guest at Willing\'s centennial dinner (Olean Times Herald, 3 Mar 1952, p. 3).',
    personIds: ["eunice-f-dickinson", "elmer-r-greene"],
    isNew: true,
  },
  {
    id: "src-corning-leader-1917-wheaton",
    title:
      "Corning Evening Leader, 16 Feb 1917, p. 4, Bingham: Ambrose Wheaton and Mrs. Susie Hawley Wheaton",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2011/Corning%20NY%20Evening%20%20Leader/Corning%20NY%20Evening%20%20Leader%201917%20Feb-Jul%20%20%20Grayscale/Corning%20NY%20Evening%20%20Leader%201917%20Feb-Jul%20%20%20Grayscale%20-%200097.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"BINGHAM, Feb. 16.—After a brief illness Ambrose Wheaton passed away at his home near North Bingham, Monday afternoon. Mr. Wheaton was 77 years old, had been a life long resident of Bingham township and was also a soldier in the Civil War. He leaves … three daughters … also one son Clinton Wheaton of West Bingham". "Mrs. Susie Hawley Wheaton, wife of Clinton Wheaton died at her home near West Bingham on Thursday morning at 3 o\'clock following an illness of only a few days. Mrs. Wheaton was 47 years of age."',
    detail:
      "The original page: until now only a transcription of Ambrose's obituary had been read. Susie's obituary in the same column fixes her death as Thursday 15 Feb 1917, not the cemetery list's 25 Feb, and places Clinton's wife and father side by side.",
    personIds: ["ambrose-h-wheaton", "clinton-a-wheaton", "susan-e-hawley"],
    isNew: true,
  },
  {
    id: "src-corning-leader-1933-clinton-wheaton",
    title:
      'Corning Evening Leader, 31 Jan 1933, Vicinity Deaths: "Clinton Wheaton"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2011/Corning%20NY%20Evening%20%20Leader/Corning%20NY%20Evening%20%20Leader%201932%20Nov-Mar%201933%20%20a%20%20Grayscale/Corning%20NY%20Evening%20%20Leader%201932%20Nov-Mar%201933%20%20a%20%20Grayscale%20-%200895.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"The body of Clinton Wheaton of West Bingham, Pa., who died Friday in the Blossburg Hospital … Mr. Wheaton was 62 years of age. He was twice married, first to Miss Susie Hawley, to which union 11 children were born, seven of whom survive. His second wife was Mrs. Anna Smith, who survives. He leaves five daughters, Mrs. Ray Rogers, Mrs. Elmer Green …"',
    detail:
      "The original of the obituary known until now from Tri-County Clippings.",
    personIds: ["clinton-a-wheaton", "susan-e-hawley", "edythe-cora-wheaton"],
    isNew: true,
  },
  {
    id: "src-andover-news-lester-greene-1943-1946",
    title: "Andover News, 1943–46: Lester and Mrs. Lester Greene",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201943/Andover%20NY%20News%201943%208149.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '10 Jun 1943, p. 8: "Cpl. and Mrs. Lester Green of Camp Maxey, Texas and Mr. and Mrs. Elmer Green were Sunday dinner guests …" 4 May 1944, p. 1: "Pfc. and Mrs. Lester L. Greene of Camp Hale, Colo., are enjoying a furlough with his parents, Mr. and Mrs. Elmer Greene." April 1946: "Lester Greene left for Cleveland, Ohio Wednesday morning." 31 Oct 1946, p. 8: "Mrs. Lester Green and daughter Linda of Rexville are spending this week at the home of Mr. and Mrs. Elmer Green."',
    detail:
      'Also 21 Oct 1943 (still a corporal) and 18 May 1944 (back to Camp Hale after a 15-day furlough). In August 1945 Margaret and the baby moved to an apartment in Wellsville; from September 1946 the paper calls her "of Rexville" and she visits his parents without him, so the couple had Likely parted by then. Files: 1944 https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201944/Andover%20NY%20News%201944%208404.pdf; April 1946 https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201946/Andover%20NY%20News%201946%208871.pdf; October 1946 https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201946/Andover%20NY%20News%201946%209000.pdf.',
    personIds: ["lester-green", "margaret-teresa-kieff", "elmer-r-greene"],
    isNew: true,
  },
  {
    id: "src-olean-times-herald-1945-lester-tilton",
    title:
      'Olean Times Herald, 30 Jun 1945, p. 7: "Pfc. Lester Greene" returns to hospital',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2024/Olean%20NY%20Times%20Herald/Olean%20NY%20Times%20Herald%201945/Olean%20NY%20Times%20Herald%201945%20%28684%29_2.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '"PFC. LESTER GREENE has returned to Hilton General Hospital at Fort Dix, N. J., following a visit with his family at Rochambeau Avenue. Pvt. Greene is convalescing from wounds received in the European war area."',
    detail:
      '"Hilton" is a misprint for Tilton General Hospital, the Army hospital at Fort Dix.',
    personIds: ["lester-green"],
    isNew: true,
  },
  {
    id: "src-andover-news-1973-elmer-rochambeau",
    title:
      'Andover News, 16 May 1973, p. 7: "From Our Files — 30 Years Ago — May 6, 1943"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201973/Andover%20NY%20News%201973%204965.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '"Elmer Green has purchased the Martha Blo[ss] residence on Rochambeau Avenue."',
    detail:
      "A reprint; the original 6 May 1943 issue was not seen, so Likely. The family was on Rochambeau Ave. in 1945 and 1950.",
    personIds: ["elmer-r-greene"],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1943-william-l-kieff",
    title: 'Canisteo Times, 25 Feb 1943, p. 1: "Rexville Boy Killed in War"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201942-1943/Canisteo%20NY%20Times%201942-1943%20-%200515.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '"Mr. and Mrs. Ligouri Kieff received a telegram from the War Department Monday stating that their son, Private First Class William L. Kieff had been killed in action Sunday, Dec. 6, 1942, in North Africa. … He was born in West Union, June 13, 1917 … Surviving are his parents, Mr. and Mrs. Ligouri Kieff; 2 brothers, Francis and James Kieff; 4 sisters, Mrs. Richard O\'Brien of Greenwood; Mrs. Alex Brown of Rexville; Mrs. Lester Greene of Texas; Miss Betty Kieff, at home."',
    detail:
      'Legouri\'s 1961 obituary names the same four daughters, with "Mrs. Victor Cleveland" in place of Mrs. Lester Greene, so "Mrs. Lester Greene of Texas" is Margaret: the first record found to give her first husband\'s first name. He served with Co. A, 6th Armored Infantry, and had trained at Fort Knox.',
    personIds: [
      "margaret-teresa-kieff",
      "legouri-michael-kieff",
      "mary-magdalene-mcgill",
      "lester-green",
    ],
    isNew: true,
  },
  {
    id: "src-ny-death-index-mcgill-hamilton",
    title:
      "New York State Death Index, 1894–1930: the McGills and Hamiltons of West Union",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Death_Index_1930/page/n726/mode/1up",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      '1930, p. 715: "McGill, Rose A., 8 Apr, W. Union, 26496". 1907, p. 370: "Hamilton, Margret, 27 Jan, Rexville, 4490". 1894: "McGill, Mary A., 2 Sep, W. Union, 35844" and "William, 28 Aug, Hornellsville, 35045". 1914, p. 681: "Mc Gill, William, 2 Jun, W Union, 36551".',
    detail:
      'Read from the typed page images (1907: https://archive.org/details/New_York_State_Death_Index_1907/page/n377/mode/1up; 1894: https://archive.org/details/New_York_State_Death_Index_1894/page/n514/mode/1up; 1914: https://archive.org/details/New_York_State_Death_Index_1914/page/n692/mode/1up). The 1907 month is faint and looks like "Jun", but the certificate numbers on the page put 4490 in January. The 1894 Hornellsville William is not shown to be James McGill\'s father: a William McGill was alive to sell land to "Wm. McGill, jr." that October, and the 1914 West Union death is the likelier one.',
    personIds: [
      "rose-anne-hamilton",
      "margaret-mckendry",
      "mary-a-mcgill",
      "william-mcgill",
    ],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1894-mcgill-deeds",
    title: "Canisteo Times, 23 Aug and 18 Oct 1894: McGill deeds, West Union",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201894-1895/Canisteo%20NY%20Times%201894-1895%20-%200272.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '23 Aug 1894: "West Union—… Mary A. McGill to Wm. McGill, land, $1." 18 Oct 1894: "West Union—Wm. McGill to Wm. McGill, jr., land, $2000."',
    detail:
      "Deeds recorded, copied from the Hammondsport Herald. Mary A. McGill died on 2 Sep 1894, ten days after the first. October item: https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201894-1895/Canisteo%20NY%20Times%201894-1895%20-%200336.pdf",
    personIds: ["mary-a-mcgill", "william-mcgill"],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1945-william-mcgill",
    title: 'Canisteo Times, 10 May 1945, p. 6: "William McGill"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201944-1945/Canisteo%20NY%20Times%201944-1945%20-%200570.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Funeral services for William McGill, who died at his home Thursday, May 3, after an extended illness, were held Monday … from St. Mary\'s church … He was 79 years old. He is survived by a brother, John McGill of Hornell; a sister, Miss Rosetta McGill of Rexville; and several nieces and nephews."',
    detail:
      'James J. McGill\'s brother William B. McGill (c. 1866–1945), indexed as "William S.", 79, West Union, 3 May 1945, cert. 30075. Probably the "Wm. McGill, jr." of 1894. The type is set out of order on the page.',
    personIds: ["james-j-mcgill", "william-mcgill"],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1956-rosetta-mcgill",
    title: 'Canisteo Times, 3 May 1956: "Miss Rosetta McGill"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201957/Canisteo%20NY%20Times%201957%20-%200138.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Miss Rosetta McGill, formerly of Rexville, died April 25 at the Mullen Nursing Home in Canisteo … She was 89 years old. Born in West Union, she was a lifelong resident of this area. Survivors include four nieces, Mrs. Mary Riefer, Mrs. Helen Hogan and Miss Margaret McGill, all of Hornell, and Mrs. Ligouri Kieff of Canisteo; two nephews, Lewis McGill of Waverly and George McGill of Hornell."',
    detail:
      "\"Mrs. Ligouri Kieff\" (Mary Magdalene McGill) as her niece proves Rosetta was James J. McGill's sister. The other nieces and nephews are John McGill's children. Filed by fultonhistory in its 1957 folder.",
    personIds: ["james-j-mcgill", "mary-magdalene-mcgill", "william-mcgill"],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1931-john-mcgill-golden-wedding",
    title:
      'Canisteo Times, 24 Sep 1931, p. 4: "Golden Wedding of Former Rexville Couple"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201930-1931/Canisteo%20NY%20Times%201930-1931%20-%200781.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '"Mr. and Mrs. John McGill, 72 Jane street, Hornell, observed their golden wedding anniversary Tuesday, Sept. 15 at the home of friends in Rexville. … Mr. and Mrs. McGill started life at Rexville. Present at the dinner given in their honor were three persons who attended the ceremonies 50 years ago. They are William and Rose McGill and Mrs. William Coleman, Rexville."',
    detail:
      "James's brother John (c. 1858–1954), married about 15 Sep 1881. His seven children are the nieces and nephews in Rosetta's 1956 obituary. \"William and Rose McGill\" are William B. and Rosetta.",
    personIds: ["james-j-mcgill"],
    isNew: true,
  },
  {
    id: "src-beers-atlas-1873-west-union",
    title:
      "1873 Beers atlas of Steuben County, p. 123: West Union (David Rumsey Map Collection)",
    domain: "davidrumsey.com",
    url: "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~219748~5504753",
    branch: "green-kieff",
    recordType: "reference",
    usedFor:
      'Map, School District No. 4 west of Rexville: "D. Kieff", with "J. D. Hamilton", "T. Birmingham" and a "D. Hamilton" nearby. Business notices: "Kieff D., Farmer, Dist. No. 4, P. O. Rexville" and "Hamilton J. D., Farmer, Dist. No. 4, P. O. Rexville".',
    detail:
      'D. G. Beers & Co., Atlas of Steuben Co., New York (1873); Rumsey list no. 1568.054, CC BY-NC-SA 3.0. "D. Kieff" is Likely Dennis O\'Keeffe, but the same district also has a "D. O. Keefe" (lot 26). Clayton\'s 1879 history makes J. D. Hamilton the son of a Daniel Hamilton, so the D. Hamiltons need care.',
    personIds: ["dennis-okeeffe", "dennis-hamilton", "michael-okieff"],
    isNew: true,
  },
  {
    id: "src-clayton-1879-west-union",
    title:
      "W. W. Clayton, History of Steuben County, New York (1879), p. 435: Town of West Union",
    domain: "archive.org",
    url: "https://archive.org/details/CUbiodiversity1484882/page/n616/mode/1up",
    branch: "green-kieff",
    recordType: "reference",
    usedFor:
      '"The first settlement was made after the completion of the old Blossburg Railroad, in 1840, by John Shehan, who settled on its highest point, and was joined the year after by Dennis Malone, who made his first clearing on the Mike Kieffe place, on the Whitesville road. These men were both natives of Ireland."',
    detail:
      'The high central ridge of West Union, "the Big Woods", where the Irish Hill settlers farmed. Public domain (Cornell copy).',
    personIds: ["michael-okieff", "dennis-okeeffe"],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1908-william-e-kieff",
    title: 'Canisteo Times, November 1908, p. 1: "William E. Kieff Dead"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201908-1909/Canisteo%20NY%20Times%201908-1909%20-%200372.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"William Emmett Kieff, son of Mr. and [Mrs.] Michael Kieff, died at the home of his parents in Rexville Friday morning, November 6, aged 32 years. He leaves a father and mother and four brothers and four sisters."',
    detail:
      "Legouri's brother. The Greenwood Times ran the same news (\"Died in Rexville\"), with the funeral at St. Mary's on Monday, 9 Nov.",
    personIds: ["michael-okieff", "mary-c-mcauliffe", "legouri-michael-kieff"],
    isNew: true,
  },
  {
    id: "src-canisteo-times-1955-harry-kieff",
    title: 'Canisteo Times, 7 Apr 1955: "Harry Kieff"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201955/Cohocton%20NY%20Times%20Index%201920-1922%20-%200830%20-%200563.pdf",
    branch: "green-kieff",
    recordType: "obituary",
    usedFor:
      '"Harry Kieff of Rexville died Mar. 30 at the Yanni Nursing Home in Canisteo … He was 70 years old. He was a farmer in Rexville for many years. Survivors include a sister, Mrs. Margaret Skaehill of Delray Beach, Fla.; two brothers, Edmund Kieff of Hornell and Legouri Kieff of Canisteo".',
    detail:
      "Legouri's brother, the one child who kept the \"O'\" in family memory. Fultonhistory misfiles the page under the Cohocton Times Index; the issue is dated from its front page.",
    personIds: ["legouri-michael-kieff", "michael-okieff"],
    isNew: true,
  },
  {
    id: "src-andover-news-1893-ta-mccormick",
    title: 'Andover News, 6 Sep 1893, p. 1: "Killed by the Cars"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Andover%20NY%20News/Andover%20NY%20News%201893/Andover%20NY%20News%201893%202278.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      "\"Supervisor T. A. McCormick of West Union, was struck by Erie train 18, at 8:30 o'clock Wednesday morning, near Hodgman's Mill, and instantly killed. … He was postmaster at Rexville, and was well known and highly respected throughout this section. Mr. McCormick was a brother of Mrs. Michael Dean, and a brother-in-law of Mrs. C. McCormick, both of Andover.\"",
    detail:
      'Supervisor Theodore A. McCormick of West Union, postmaster at Rexville. "Mrs. Michael Dean" of Andover in 1893 is Teresa (McCormick) Dean, Michael\'s only wife: a second, independent proof of her maiden name, and her brother.',
    personIds: ["teresa-m-mccormick", "patrick-mccormick"],
    isNew: true,
  },
  {
    id: "src-1850-census-greenwood-mccormick",
    title:
      "1850 census, Greenwood, Steuben Co., p. 312: Patrick McCormick's household",
    domain: "archive.org",
    url: "https://archive.org/details/populationschedu0599unix/page/n154/mode/1up",
    branch: "dean",
    recordType: "census",
    usedFor:
      'Dwelling 1741, family 1772 (17 Oct 1850): "Patrick McComick", farmer, real estate $1,500, born Ireland; Harriet, 34, Ireland; John, 17, Ireland; Mary, 15, Ireland; Ann, 14, N. York; Margaret, 12; James, 11; Monina, 9; "Tereza", 8; Harriet, 6; Theodore, 3.',
    detail:
      'NARA M432 reel 599. The census states no relationships. Tereza is 8 here (born about 1842), three years older than her 1845 obituary birth date, but she sits beside Theodore, whom the 1893 report calls her brother, and her siblings Ann, James and Monina are named as a family in 1904 and 1919. Patrick\'s age is written over the surname and reads "34", which cannot be right for the father of a 17-year-old.',
    personIds: ["teresa-m-mccormick", "patrick-mccormick", "harriet-mccormick"],
    isNew: true,
  },
  {
    id: "src-hornell-tribune-1919-james-mccormick",
    title:
      'Evening Tribune-Times, Hornell, 26 Nov 1919, p. 6: "James McCormick"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201919/Hornell%20NY%20Evening%20Tribune%20Times%201919%2001298_1.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Solemn requiem high mass was celebrated at Saint Marys church in Rexville on Saturday in honor of James McCormick … who died at his home in Greenwood on November 20th. Mr. McCormick was 78 years old. He was born in the town of Greenwood and had always lived there. … Among those from out of town who attended the funeral were: … Max, James and Frank Dean of Andover … and Mrs. Hattie Broderick … of Hornell."',
    detail:
      "Teresa's brother James, of Greenwood (about 1841–1919). Four of Teresa's children, Mack, James and Frank Dean and Hattie (Mrs. George T.) Broderick, came as mourners beside his nephews the Rev. F. Higginbotham and the Maxwells.",
    personIds: ["teresa-m-mccormick", "frank-b-dean", "patrick-mccormick"],
    isNew: true,
  },
  {
    id: "src-greenwood-times-1904-ann-maxwell",
    title: 'Greenwood Times, April 1904: "Death of Mrs. Ann Maxwell"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Greenwood%20NY%20Times/Greenwood%20NY%20Times%201903-1904/Greenwood%20NY%20Times%201903-1904%20-%200519.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Deceased was a sister of James McCormick of Greenwood, Mrs. Patrick McCormick of Rexville, Mrs. Monina Higginbotham of Lima, Ohio, Eliza McCormick (now Sister Angelica) and Mrs. Ellen Maxwell of Buffalo."',
    detail:
      'Ann (McCormick) Maxwell of West Union died on Easter morning (3 Apr 1904). Her sisters\' names match the 1850 Greenwood household. The Maxwells are the probable family of Rev. Charles Maxwell, "a nephew of Mrs. Dean" at Michael Dean\'s 1913 funeral. An estate notice of 1893–96 names Ann and Edward Maxwell administrators of "the $800 estate of Patrick McCormick of West Union".',
    personIds: ["teresa-m-mccormick", "patrick-mccormick"],
    isNew: true,
  },
  {
    id: "src-griffiths-kilcommon-1855",
    title:
      "Griffith's Valuation, Co. Mayo, parish of Kilcommon (Erris), printed 1855, p. 24: Tristia and Ballina",
    domain: "griffiths.librariesireland.ie",
    url: "https://griffiths.librariesireland.ie/page/209032",
    branch: "dean",
    recordType: "reference",
    usedFor:
      'In Tristia: "Patrick Deane", "Michael Deane", "Michael O\'Mealy", "Anthony O\'Mealy", "James Deane", "Edmond O\'Mealy", "Patrick Deane" and "John Deane"; then "BALLINA. (Ord. S. 26.)", where Mary O\'Mealy holds land.',
    detail:
      "A lead for Anthony's \"Ballana\": Mayo has no townland spelled Ballana, and of 176 Mayo Dean or Deane occupiers in Griffith's index, 96 are in Kilcommon (Erris) and none in Kilmoremoy, the parish of Ballina town. Deanes and O'Mealys (the Erris spelling of O'Malley) farmed side by side 2.6 km from Ballina townland. Griffith's lists occupiers about 1855, a decade after the family left, so this narrows the search but proves nothing.",
    personIds: ["patrick-dean", "bridget-omalley"],
    isNew: true,
  },
  {
    id: "src-findagrave-michael-dean-loreta",
    title:
      "Find a Grave: Michael Dean (1827–1905), St. Patrick's Cemetery, Loreta, Sauk Co., Wisconsin",
    domain: "findagrave.com",
    url: "https://www.findagrave.com/memorial/57917898/michael-m-dean",
    branch: "dean",
    recordType: "cemetery",
    usedFor:
      'Headstone: "MICHAEL DEAN. / BORN IN CO. MAYO, IRE. / DIED JULY 23, 1905. Æ 78 YRS. / BRIDGET HIS WIFE / 1833 — 1914".',
    detail:
      'A lead for the third brother, "residing in Wisconsin" in 1901: Mayo-born, alive in 1901, and the father of a Bartholomew Edward, the two rarer names among Patrick\'s sons. Nothing yet ties him to Andover. The photograph belongs to its Find a Grave contributor and is not reproduced.',
    personIds: ["patrick-dean"],
    isNew: true,
  },
  {
    id: "src-pember-hambleton-1935",
    title: "Buffalo Courier-Express, 25 Apr 1935, p. 22: Pember E. Hambleton",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201935/Buffalo%20NY%20Courier%20Express%201935%20-%203813.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"HAMBLETON—At Orchard Park, N. Y., April 23, 1935, Pember E., husband of the late Minerva Atterbury Hambleton; father of Carlton E., Mrs. Alice Kemp, Mrs. Mildred C. Sweet and the late Raymond G. Hambleton; brother of Mrs. Nettie Belknap and Mrs. Olive Pinkel of Buffalo, N. Y. Funeral from the residence of his daughter, Mrs. Charles A. Kemp, 76 North Buffalo Street, Orchard Park, N. Y. … Deceased was a member of Zion Lodge No. 514, F. & A. M."',
    detail:
      'Also in the Buffalo Evening News of 23 Apr 1935, p. 28, with the same wording (including the misprint "Charles A." for Charles W. Kemp). NY death index cert. 24935.',
    personIds: [
      "pember-hambleton",
      "mrs-pember-hambleton",
      "mother-of-lois-kemp",
    ],
    isNew: true,
  },
  {
    id: "src-minerva-hambleton-1928",
    title: "Buffalo Evening News, 24 Jan 1928: Minerva Atterbury Hambleton",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Evening%20News/Buffalo%20NY%20Evening%20News%201928/Buffalo%20NY%20Evening%20News%201928%20-%203324.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"HAMBLETON—In Orchard Park, N. Y., Jan. 24, 1928, Minerva Atterbury, wife of Pember E. Hambleton, mother of Carlton E. Hambleton, Mrs. Charles W. Kemp and Mrs. Clarence W. Sweet. Funeral from the family residence Thursday afternoon at 2:30 o\'clock."',
    detail: "Mrs. Charles W. Kemp is Alice M. (Hambleton) Kemp, Lois's mother.",
    personIds: [
      "mrs-pember-hambleton",
      "pember-hambleton",
      "mother-of-lois-kemp",
    ],
    isNew: true,
  },
  {
    id: "src-erie-county-independent-1925-kemp",
    title:
      "Erie County Independent, Hamburg, 18 Jun 1925: Mrs. Charles Kemp and daughter Lois",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2011/Hamburg%20NY%20Erie%20County%20Independent/Hamburg%20NY%20Erie%20County%20Independent%201923-1925%20Grayscale/Hamburg%20NY%20Erie%20County%20Independent%201923-1925%20Grayscale%20-%200954.pdf",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      '"Mr. and Mrs. Carleton Hambleton, Mr. and Mrs. Pember Hambleton, Mr. and Mrs. George Wasson and Mrs. Charles Kemp and daughter Lois and Olive were dinner guests Sunday of Mr. and Mrs. Clarence Sweet of Buffalo. Mr. Charles Kemp is spending a month in Cleveland on business."',
    detail:
      "Orchard Park news column. It names Lois as Mrs. Charles Kemp's daughter, at a family dinner with Alice's parents and her brother Carlton, and so proves Alice M. (Hambleton) Kemp as Lois's mother.",
    personIds: [
      "mother-of-lois-kemp",
      "lois-m-kemp",
      "father-of-lois-kemp",
      "pember-hambleton",
      "mrs-pember-hambleton",
    ],
    isNew: true,
  },
  {
    id: "src-alice-kemp-deaths-list-1940",
    title:
      'Buffalo Courier-Express, 8 Aug 1940: deaths list, "Alice M. Kemp, 59, 317 Abbott"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201940/Buffalo%20NY%20Courier%20Express%201940%20-%205724.pdf",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      '"Deaths (Filed up to closing time, August 7th; figure indicates date of death). … 5—Alice M. Kemp, 59, 317 Abbott."',
    detail:
      "317 Abbott Rd., Buffalo, was Robert and Lois Murdough's home in 1950: Alice died living with her daughter. No paid death notice was found in the Courier-Express of 6–8 Aug 1940, and the Evening News for that month is not on fultonhistory.",
    personIds: ["mother-of-lois-kemp", "lois-m-kemp"],
    isNew: true,
  },
  {
    id: "src-charles-w-kemp-obituary-1937",
    title:
      'Buffalo Courier-Express, 30 May 1937: "Will Hold Kemp Rites Tuesday"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201937/Buffalo%20NY%20Courier%20Express%201937%20-%204432.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      '"Funeral services for Charles W. Kemp, 64 years old, wallpaper dealer and salesman, will be held at 2 p. m. Tuesday in the family residence, 12 Harvard Place, Orchard Park. … Born in Buffalo, Mr. Kemp attended public schools here. His first job was with the Adam, Meldrum & Anderson Company. For the last 30 years, he has been connected with the Bailey Wallpaper Company, which has main offices in Cleveland, O. … Burial will be in Woodlawn Cemetery, Orchard Park."',
    detail:
      "The news obituary, beside the paid notice already in the tree. He died at Buffalo General Hospital after an operation. Survivors: his wife Alice M. Hambleton, sons Robert H. and Harry U., daughters Lois M., Olive M. and Hazel M. The Rev. Norman J. Irving of Orchard Park Presbyterian Church officiated.",
    personIds: ["father-of-lois-kemp", "mother-of-lois-kemp", "lois-m-kemp"],
    isNew: true,
  },
  {
    id: "src-hambleton-atterbury-notices",
    title:
      "Buffalo Courier-Express, 1934 and 1937: Mary E. Atterbury and Carlton E. Hambleton",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201937/Buffalo%20NY%20Courier%20Express%201937%20-%207320.pdf",
    branch: "murdough-kemp",
    recordType: "obituary",
    usedFor:
      'Carlton E. Hambleton, 10 Sep 1937: "Born in Websters Corners … survived by his wife, Mrs. Mattie Hoag Hambleton, and two sisters, Mrs. Alice Kemp and Mrs. Clarence Sweet, both of Orchard Park." Mary E. Atterbury, 25 Jul 1934: "sister of Mrs. Jennie Boy and the late Matilda Atterbury, Mrs. Minerva Hambleton, Mrs. Harriet Smith and William Atterbury. Funeral services at the home of her niece, Mrs. Charles Kemp".',
    detail:
      "Alice's brother (a former mayor of Orchard Park) and her mother's sister. Mary Atterbury's notice: https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201934/Buffalo%20NY%20Courier%20Express%201934%20a%20-%201390.pdf",
    personIds: [
      "mother-of-lois-kemp",
      "mrs-pember-hambleton",
      "pember-hambleton",
    ],
    isNew: true,
  },
  {
    id: "src-ophs-class-1926-reunion",
    title:
      "Buffalo Courier-Express, 12 Jul 1946: Orchard Park High School Class of '26 reunion",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier%20Express/Buffalo%20NY%20Courier%20Express%201946/Buffalo%20NY%20Courier%20Express%201946%20-%203458.pdf",
    branch: "murdough-kemp",
    recordType: "newspaper",
    usedFor:
      '"The 20th annual class reunion of the Class of \'26 of Orchard Park High School will be held tomorrow evening … Mrs. Robert Loveland, chairman of activities, will be assisted by Mrs. Robert Murdough and Mrs. Raymond Dunbar."',
    detail:
      "Likely Lois's own class: she passed Regents at Orchard Park High School in 1922 and entered the Rochester Dental Dispensary in 1928.",
    personIds: ["lois-m-kemp"],
    isNew: true,
  },
  {
    id: "src-murdough-wesley-marriage-1909",
    title:
      "Niagara Falls Gazette, 7 Dec 1909, and NY State Marriage Index 1909: Roy Murdough and Ruth Wesley",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%208/Niagara%20Falls%20NY%20Gazette/Niagara%20Falls%20NY%20Gazette%201909%20Aug-1910%20Jan%20Grayscale/Niagara%20Falls%20NY%20Gazette%201909%20Aug-1910%20Jan%20Grayscale%20-%200979.pdf",
    branch: "murdough-kemp",
    recordType: "marriage-index",
    usedFor:
      'Gazette: "Marriage licenses were issued yesterday to … Mr. Roy Murdough of Galeton, Pa., and Miss Ruth Wesley of No. 101 Ferry avenue." Grooms index, p. 6267: "MURDOUCH ROY | NIAGRA F | WESL | 12 6 | 19222".',
    detail:
      "Licence and marriage on Monday 6 Dec 1909 at Niagara Falls, NY State certificate no. 19222. Roy then lived at Galeton, Potter Co., Pa.; Ruth's family lived at 101 Ferry Ave., Niagara Falls. Index page: https://archive.org/details/New_York_State_Marriage_Index_1909_Grooms/page/n432/mode/1up",
    personIds: [
      "roy-b-murdough-sr",
      "ruth-murdough",
      "libern-wesley",
      "belle-wesley-peffer",
    ],
    isNew: true,
  },
  {
    id: "src-1865-ny-census-willing",
    title: "1865 New York State census, Town of Willing, Allegany Co., page 13",
    domain: "gallery2.alleganyhistory.org",
    url: "http://gallery2.alleganyhistory.org/gallery/Census%20Pages/1865%20Census/1865%20Census-Towns%20P-Z/Willing/Willing_389.jpg",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      '"Samuel Green, 40 … Farmer"; "Ruth green, 41, wife"; "William R Green, 18, Son … In the Army"; "Sarah S Green, 16, Daught"; "Oliver M Green, 13, Son"; "Abigal G Green, 12, Daugh, Wis". Next house: "Isaac Dickenson, 28, Steuben, Farmer"; "Harriet M Dickenson, 23, wife"; "Eunice F Dickenson, 11/12, Daugh".',
    detail:
      "Enumerated 14 Jun 1865 by Ephraim Rolf (page image in the Allegany County Historical Society's census gallery). The state census has a relationship column: Oliver M. is Samuel and Ruth's son, which proves the link that rested on his sister's obituary. Eunice F. Dickenson, 11 months old, in the next house, is the Eunice F. Dickinson who married Oliver.",
    personIds: [
      "oliver-montrose-green",
      "samuel-green",
      "ruth-eudy",
      "eunice-f-dickinson",
      "isaac-dickinson",
      "harriet-m-dickinson",
    ],
    isNew: true,
  },
  {
    id: "src-census-willing-1870-1880",
    title:
      "1870 and 1880 censuses, Town of Willing: the Greens and Eunice's mother",
    domain: "archive.org",
    url: "https://archive.org/details/10thcensus0810unit/page/n84",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      '1880 (ED 29, pp. 8–9, 4 Jun 1880): "Green, Samuel, 55"; "Ruth, 56, Wife"; "Oliver M., [2]9, Son, married" (ticked married within the census year); "Green – Eunice, 16, Daughter in law". Next door: "Rogers, John, 45"; "Harriett, 38, Wife" … "Dickinson, George, 13, Step Son". 1870 (pp. 2 and 12): Samuel, Ruth, Oliver M., 19, and Abigal, 17; and "Dickerson, Harriet, 28, Domestic Servt", with Eunice, 5, and George, 2, at Asa Parkes\'s.',
    detail:
      "Oliver and Eunice married between June 1879 and June 1880, when she was about 15. By 1880 Eunice's mother Harriet had remarried John Rogers. Ruth's own line gives her father's birthplace as Vermont and her mother's as Massachusetts. 1870 pages: https://archive.org/details/populationschedu0905unit/page/n464",
    personIds: [
      "samuel-green",
      "ruth-eudy",
      "oliver-montrose-green",
      "eunice-f-dickinson",
      "harriet-m-dickinson",
    ],
    isNew: true,
  },
  {
    id: "src-belmont-dispatch-1890-samuel-green",
    title: 'Belmont Dispatch, 19 Aug 1890: "A Fiendish Attempt"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Belmont%20NY%20Dispatch/Belmont%20NY%20Weekly%20Dispatch%201889-1913/Belmont%20NY%20Weekly%20Dispatch%201889-1913%20-%200216.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      '"On Monday morning the attention of Samuel Green who lives on Beach Hill, town of Willing, was called by his wife to a peculiar looking article … a dynamite cartridge filled with three pounds of the fearful explosive."',
    detail:
      "Copied from the Wellsville Democrat. The cartridge's cap went off but the charge did not. It shows Samuel with a wife in August 1890, after the 1888 death date the Yorks Corners listing gives Ruth: either he had remarried or the listing's year is wrong.",
    personIds: ["samuel-green", "ruth-eudy"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1927-windsor",
    title:
      "New York State Marriage Index 1927: Eunice Dickinson and William E. Windsor",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1927/page/n396",
    branch: "green-kieff",
    recordType: "marriage-index",
    usedFor:
      '"Dickinson, Eunice, 15 Jun, W. Union, 13310" and "Windsor, William E., 15 Jun, W. Union, 13310".',
    detail:
      "Indexed under her maiden name. The certificate (no. 13310 of 1927) should name her parents.",
    personIds: ["eunice-f-dickinson"],
    isNew: true,
  },
  {
    id: "src-ny-death-index-1955-windsor",
    title: "New York State Death Index 1955: Eunice Windsor, Wellsville",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Death_Index_1955/page/n1762",
    branch: "green-kieff",
    recordType: "vital-index",
    usedFor:
      '"WINDSOR | EUNICE | WELLSVILL | 90 | … | 1 11 | 298": died 11 Jan 1955 at Wellsville, aged 90, certificate 298.',
    detail:
      "Earlier searches looked under Soundex W536; Windsor is W532. Likely her: the name, the town and an age within a year of her birth in mid-1864.",
    personIds: ["eunice-f-dickinson"],
    isNew: true,
  },
  {
    id: "src-1850-census-scio-greens",
    title:
      "1850 census, Town of Scio, Allegany Co. (ACHS transcription): Samuel and Ruth Green; Sabine Dickinson",
    domain: "alleganyhistory.org",
    url: "https://www.alleganyhistory.org/images/stories/Research/Research_Pdf/Census_Pdf/1850_Scio/1850_scio02.pdf",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      'Page 16, dwelling 113: "Green, Samuel, 25, Farmer, 300, NY; Green, Ruth, 26; Green, Emma, 5; Green, William R, 3; Green, Sarah S, 1". Page 7, dwelling 55: "Dickinson, Sabine, 37, Farmer", with Adelia, 35, and Isaac, 13.',
    detail:
      "A transcription; the image was not read. Willing was set off from Scio in 1851. Sabine and Adelia Dickinson are probably Isaac's parents: in 1865 Adelia, a widow of 49, lived in Willing with his younger brothers.",
    personIds: ["samuel-green", "ruth-eudy", "isaac-dickinson"],
    isNew: true,
  },
  {
    id: "src-canaseraga-times-1903-clarke-davis-wedding",
    title: "Canaseraga Times, 24 Apr 1903: the Clarke–Davis wedding",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201901-1903/Canaseraga%20NY%20Times%201901-1903%20-%200417.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      "\"—Married, at St. Mary's church, Wednesday morning, by Rev. Frank Meyer, Miss Kathryn H. Clarke and Mr. Harry Davis, both of Burns. The best man was M. H. Fitzgerald of Hornellsville and Mae Irene Clarke acted as bride's maid.\"",
    detail:
      "Wednesday 22 Apr 1903, St. Mary's Catholic church, Canaseraga. Mae Irene Clarke, the bridesmaid, was Kathryn's sister (Mrs. Dorr Swick); Kathryn's daughter Irene was evidently named for her.",
    personIds: ["kathryn-davis", "father-of-irene-davis"],
    isNew: true,
  },
  {
    id: "src-ny-marriage-index-1903-davis-clarke",
    title:
      "New York State Marriage Index 1903, pp. 169 and 227: Kathryn H. Clarke and Harry Davis",
    domain: "archive.org",
    url: "https://archive.org/details/New_York_State_Marriage_Index_1903/page/n171/mode/1up",
    branch: "dean",
    recordType: "marriage-index",
    usedFor:
      '"Clarke | Kathryn H. | 22 Apr | Canaseraga | 7091" and "Davis | Harry | 22 Apr | Canaseraga | 7091".',
    detail:
      "The same date, place and certificate number. Certificate 7091 of 1903 would name both sets of parents. Davis page: https://archive.org/details/New_York_State_Marriage_Index_1903/page/n230/mode/1up",
    personIds: ["kathryn-davis", "father-of-irene-davis"],
    isNew: true,
  },
  {
    id: "src-corning-leader-1923-davis-separation",
    title:
      "Corning Evening Leader, 23 May 1923, p. 10: Kathryn Davis granted a separation",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%2011/Corning%20NY%20Evening%20%20Leader/Corning%20NY%20Evening%20%20Leader%201923%20%20Grayscale/Corning%20NY%20Evening%20%20Leader%201923%20%20Grayscale%20-%201017.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"In supreme court in Hornell this morning, Kathryn Davis, of Hornell was granted a separation from her husband Harry Davis. They were married at Canaseraga in 1903 and have three children. Davis and his wife have not been living together since 1919 when Mrs. Davis alleged, he had left her. She was awarded $12.50 a week alimony and the custody of her three children."',
    detail:
      'The judgment in the suit begun in October 1922. It ties Kathryn Davis of Hornell, her husband Harry Davis and the 1903 Canaseraga marriage together, and explains why Kathryn was "married" with no husband at home in 1930.',
    personIds: [
      "kathryn-davis",
      "father-of-irene-davis",
      "kathryn-irene-davis",
      "leo-a-davis",
      "merlin-j-davis",
    ],
    isNew: true,
  },
  {
    id: "src-wayland-register-1930-elizabeth-clark",
    title: 'Wayland Register, 22 May 1930, p. 1: "Mrs. Elizabeth Clark"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Wayland%20NY%20Register/Wayland%20NY%20Register%201928-1931/Wayland%20NY%20Register%201928-1931%20-%200634.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Mrs. Elizabeth Clark died at her home, 203 East Naples street, Tuesday evening, May 20th, after several months\' illness. She was born in Queens county, Ireland, January 1, 1848. Immigrating to this country at the age of fourteen, she has always lived in New York state. … Mrs. Clark was the mother of twelve children, nine of whom are living. They are James Clark and Mrs. Kathryn Davis of Hornell, Elizabeth Clark and Mrs. Mary Hargrove of Rochester, Mrs. Anna Welch of Buffalo, Michael Clark of Canaseraga, Mrs. Burt Wallace and Mrs. Dorr Swick of Wayland and Francis Clark at home."',
    detail:
      "She died on 20 May 1930 at 203 East Naples St., Wayland, and was buried at St. Ann's Cemetery, Hornell. Queens County is today's County Laois.",
    personIds: ["kathryn-davis", "elizabeth-cleary"],
    isNew: true,
  },
  {
    id: "src-hornell-tribune-1931-viola-davis",
    title:
      'Evening Tribune-Times, Hornell, 28 Sep 1931, p. 5: "Mrs. Viola Davis, 76, Is Claimed by Death"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspaper%205/Hornell%20NY%20Evening%20Tribune%20Times/Hornell%20NY%20Evening%20Tribune%20Times%201931/Hornell%20NY%20Evening%20Tribune%20Times%201931%2001343_2.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Mrs. Viola Peterson Davis, 76 years old, mother of Ira Davis of Fremont, died there Sunday after a long period of ill health. … Her sons, Ira of Fremont and Harry of Lansing, Mich., six grandchildren; two great grandchildren and a sister, Mrs. Del F[a]ssett of Canaseraga, survive."',
    detail:
      "She died on Sunday 27 Sep 1931 at her son Ira's home at Fremont and was buried at Stephens Mills. Harry was living at Lansing, Michigan.",
    personIds: ["viola-peterson", "father-of-irene-davis"],
    isNew: true,
  },
  {
    id: "src-canaseraga-times-davis-clark-burns",
    title: "Canaseraga Times, 1899–1909: the Clarks and Davises of Burns",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201901-1903/Canaseraga%20NY%20Times%201901-1903%20-%200073.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '30 Aug 1901: "Mr. and Mrs. Moses Davis and Harry Davis attended the Davis re-union last week at Glenwood." 27 May 1904: "Mr. and Mrs. Harry Davis have moved to Hornellsville." About 1907–09: "Mr. and Mrs. Harry Davis of Hornell are visiting her sister, Mrs. B. E. Wallace." 17 Nov 1899: "the residence of Mrs. Michael Clark, of Burns, was entirely destroyed by fire".',
    detail:
      "Moses Davis and his son Harry lived in the town of Burns (Allegany Co.) in 1901, as did the widowed Mrs. Michael Clark. Files: 1904 https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201903-1905/Canaseraga%20NY%20Times%201903-1905%20-%200234.pdf; 1907–09 https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201907-1909/Canaseraga%20NY%20Times%201907-1909%20sp%20-%200803.pdf; 1899 https://fultonhistory.com/Newspapers%2021/Canaseraga%20NY%20Times/Canaseraga%20NY%20Times%201899-1901/Canaseraga%20NY%20Times%201899-1901%20-%200117.pdf",
    personIds: [
      "moses-a-davis",
      "father-of-irene-davis",
      "kathryn-davis",
      "elizabeth-cleary",
      "michael-clarke",
    ],
    isNew: true,
  },
  {
    id: "src-steuben-advocate-1907-viola-peterson",
    title:
      'Steuben Farmers\' Advocate, 25 Sep 1907, Howard column: "formerly Miss Viola Peterson, of this place"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Bath%20NY%20Stuben%20Advocate/Bath%20NY%20Farmers%20Advocate%201907-1909/Bath%20NY%20Farmers%20Advocate%201907-1909%20-%200171.pdf",
    branch: "dean",
    recordType: "newspaper",
    usedFor:
      '"Mr. and Mrs. Moses Davis, of Hornell, was shaking hands with quite a few of his old friends here Saturday. Mrs. Davis was formerly Miss Viola Peterson, of this place but she has not been here for a number of years."',
    detail:
      "Viola grew up in the town of Howard, Steuben Co., where her parents should be found in the 1855–75 censuses.",
    personIds: ["viola-peterson", "moses-a-davis"],
    isNew: true,
  },
  {
    id: "src-swick-obituary-1975",
    title:
      'Genesee Country Express, Dansville, 31 Jul 1975, p. 4: "Mrs. Dorr W. Swick"',
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Dansville%20NY%20Genesee%20County%20Express/Dansville%20NY%20Genesee%20County%20Express%201975/Dansville%20NY%20Genesee%20County%20Express%201975%20-%200509.pdf",
    branch: "dean",
    recordType: "obituary",
    usedFor:
      '"Mrs. Dorr (May) Swick, formerly of 7 Water St., in Wayland, died Friday (July 25, 1975) … She was 89. … a sister, Mrs. Kathryn Davis of Hornell".',
    detail:
      "Kathryn's sister Mae Irene, her 1903 bridesmaid. Kathryn was alive in July 1975.",
    personIds: ["kathryn-davis"],
    isNew: true,
  },
  {
    id: "src-findagrave-clarke-st-anns",
    title:
      "Find a Grave: Michael and Elizabeth (Cleary) Clarke, St. Ann's Cemetery, Hornell",
    domain: "findagrave.com",
    url: "https://www.findagrave.com/memorial/218609171/elizabeth-clarke",
    branch: "dean",
    recordType: "cemetery",
    usedFor:
      'Headstone: "CLARKE / MICHAEL / 1840 – 1894 / ELIZABETH / CLEARY / 1848 – 1930".',
    detail:
      "A modern marker; it does not say husband or wife. The State death index has a Michael Clark who died at Burns on 6 Nov 1894 (cert. 44604). The contributor's photograph is not reproduced.",
    personIds: ["michael-clarke", "elizabeth-cleary"],
    isNew: true,
  },
  {
    id: "src-census-west-union-mcgill",
    title:
      "1870, 1880 and 1900 censuses, West Union, Steuben Co.: William and Mary A. McGill",
    domain: "archive.org",
    url: "https://archive.org/details/12thcensusofpopu1164unit/page/n630/mode/1up",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      '1900 (ED 114, sheet 6A, 13 Jun 1900): "McGill William | Head | … | Nov | 1831 | 68 | Wd | Ireland … 1855 | 45 | Na | Farmer", with William Jr. (Oct 1866) and Rose (Apr 1869). 1880 (ED 199, p. 15): "McGill Wm, 47 … Farmer, Ireland"; Mary, 47, wife, born Ireland, cannot write; John, 20; James, 18; William, 16; Rosetta, 12. 1870 (pp. 20–21): William, 35, farmer, real estate $800; "Mary A.", 34; John, James, William, Rosetta and a girl born in April.',
    detail:
      "The 1900 census shows James J. McGill's father alive and widowed six years after the 1894 Hornellsville death once suggested for him, so that death was someone else's. 1880: https://archive.org/details/10thcensus0934unit/page/n469/mode/1up; 1870: https://archive.org/details/populationschedu1096unit/page/n516/mode/1up",
    personIds: ["william-mcgill", "mary-a-mcgill", "james-j-mcgill"],
    isNew: true,
  },
  {
    id: "src-1880-census-west-union-hamilton-kieff",
    title:
      "1880 census, West Union, ED 199: the Hamiltons and the widowed Mary Kieff",
    domain: "archive.org",
    url: "https://archive.org/details/10thcensus0934unit/page/n475/mode/1up",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      'p. 21: "Hamilton Denis, 55, Head … Farmer, Ireland"; Margaret, 55, wife, Ireland; Catherine, 19; Rosanna, 16; Francis, 14 (all born New York). p. 5: "Kieff Mary, 70, Head … [widowed] … Ireland", with "John D, 46, Son", farmer, born New York; next door "Kieffe Michael, 37", with Mary, 32, and their children.',
    detail:
      "Rose Anne Hamilton, 16, with her parents and her sister and brother. Mary (Dunne) O'Keeffe was a widow by 8 Jun 1880, a month after Dennis's death, and had an elder son John D. at home, so Michael was not the only son. Mary Kieff's page: https://archive.org/details/10thcensus0934unit/page/n459/mode/1up",
    personIds: [
      "dennis-hamilton",
      "margaret-mckendry",
      "rose-anne-hamilton",
      "mary-dunne",
      "dennis-okeeffe",
      "michael-okieff",
    ],
    isNew: true,
  },
  {
    id: "src-1860-census-eldred-mcauliffe",
    title:
      "1860 census, Eldred Township, McKean Co., Pa., p. 87: Michael and Bridget McAuliff",
    domain: "archive.org",
    url: "https://archive.org/details/populationschedu1138unix/page/n99/mode/1up",
    branch: "green-kieff",
    recordType: "census",
    usedFor:
      'Dwelling 672: "Michael McAuliff, 40, Farmer, 1,000, 500, Ireland"; Bridget, 35, Ireland; Thos. 16, Michael 14, Mary 11, Catherine 9, Jane 7, Rosanna 4, John 3, Eliza 1 and Ellen 17, all born Pa. Two doors away: Michael Doyle, 25, and "Helen", 21, born N.Y.',
    detail:
      "Mary, 11, is Mary C. McAuliffe, later Michael O'Kieff's wife. Helen (Ellen) Doyle, two doors away, was Dennis O'Keeffe's daughter: probably how the two families met. Post office Port Allegany.",
    personIds: ["michael-mcauliffe", "bridget-regan", "mary-c-mcauliffe"],
    isNew: true,
  },
  {
    id: "src-mcgill-mcauliffe-newspapers-1887-1900",
    title:
      "Canisteo Times, Steuben Advocate and Allegany County News, 1887–1900: the McGills and Mrs. McAuliff",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2023/Canisteo%20NY%20Times/Canisteo%20NY%20Times%201886-1888/Canisteo%20NY%20Times%201886-1888%20-%200414.pdf",
    branch: "green-kieff",
    recordType: "newspaper",
    usedFor:
      'Canisteo Times, 29 Dec 1887: "West Union.—Mr. Harden to Mary A. McGill, 10 acres, $344.13." Steuben Advocate, 18 Jul 1892: "J. J. McGill of Rexville, has opened a restaurant in Hornellsville." Allegany County News, about Mar 1900: "J. J. McGill from Rexville has rented the farm of Clark White on West Main street". Allegany County News, about late Aug 1900: "Mrs. Michael McAuliff who resides with her daughter, Mrs. John Ryan of Coudersport, fell down stairs at their residence early last Tuesday morning, and suffered a bad fracture of both arms and her right leg. Dr. O. T. Ellison relieved her sufferings as much as possible but it is doubtful if she recovers as she is 78 years of age."',
    detail:
      "Mrs. Michael McAuliff is Bridget (Regan) McAuliffe, who died on 7 Sep 1900 at Coudersport; her daughter Mrs. John Ryan was Mary C. (McAuliffe) O'Kieff's sister. Files: 1892 https://fultonhistory.com/Newspapers%2023/Bath%20NY%20Stuben%20Advocate/Bath%20NY%20Stuben%20Advocate%201892-1894/Bath%20NY%20Stuben%20Advocate%201892-1894%20-%200105.pdf; Mar 1900 https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201897-1900/Whitesville%20NY%20News%201897-1900%20-%200498.pdf; Aug 1900 https://fultonhistory.com/Newspapers%2021/Whitesville%20NY%20News/Whitesville%20NY%20News%201900-1902/Whitesville%20NY%20News%201900-1902%20-%200078.pdf",
    personIds: [
      "mary-a-mcgill",
      "james-j-mcgill",
      "bridget-regan",
      "michael-mcauliffe",
    ],
    isNew: true,
  },
  {
    id: "src-accadia-1851-donato-birth",
    title: "Accadia births 1851, act no. 37: Donato Maulucci",
    domain: "antenati.cultura.gov.it",
    url: "https://antenati.cultura.gov.it/ark:/12657/an_ua347539/LmqovWa",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      '3 Mar 1851: "è comparso Michele Maulucci di anni trentaquattro, di professione pastore … ed ha dichiarato che lo stesso è nato da lui, e da Maria Danza sua moglie legittima, d\'anni trentotto", and named the boy Donato. Margin, in a later hand: "Addì 6 gennaio 96 il controscritto si coniugò con Zannella Rosa".',
    detail:
      'Archivio di Stato di Avellino, Stato civile della restaurazione, Accadia, 1851, image 39. Baptised the same day. The margin note ties this birth to Donato\'s 1896 marriage to Rosa Zannella, so he was born on 3 Mar 1851, son of Michele Maulucci, a shepherd, and Maria Danza. Earlier readings of the 1896 act gave "Lanza"; this clerk writes Lanza with a different L.',
    personIds: [
      "donato-tony-maulucci",
      "michele-maulucci",
      "maria-danza",
      "rose-maulucci",
    ],
    isNew: true,
  },
  {
    id: "src-accadia-1875-donato-maria-teresa-marriage",
    title:
      "Accadia marriages 1875, act no. 41: Donato Maulucci and Maria Teresa Marinaccio",
    domain: "antenati.cultura.gov.it",
    url: "https://antenati.cultura.gov.it/ark:/12657/an_ua36024979/wXOdOm1",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      '6 Nov 1875: "Donato Maulucci, di anni ventiquattro, pastore, nato in Accadia … figlio di Michele … e di Maria Danza" and "Maria Teresa Marinaccio, di anni venti, giornaliera, nata in Accadia … figlia di Giuseppe … e di Concetta Paoletta".',
    detail:
      "Archivio di Stato di Foggia, Registro 42, image 24. Banns on 22 and 29 Aug 1875; all four parents were living and consented. The same parents as Donato's 1851 birth act and Maria Teresa's 1893 death act.",
    personIds: [
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
      "michele-maulucci",
      "maria-danza",
      "giuseppe-marinaccio",
      "concetta-paoletta",
    ],
    isNew: true,
  },
  {
    id: "src-accadia-1877-1878-maulucci-births",
    title:
      "Accadia births 1877 (act 38) and 1878 (act 178): Maria and Michele Maulucci",
    domain: "antenati.cultura.gov.it",
    url: "https://antenati.cultura.gov.it/ark:/12657/an_ua36024949/LN4qyMJ",
    branch: "maulucci-pelosi",
    recordType: "church",
    usedFor:
      '1878, act 178: "è comparso Donato Maulucci, di anni ventisette, vaccaro … nella casa posta in via Palazzo al numero ventisette, da Maria Teresa Marinaccio sua moglie, di anni ventitre … è nato" a boy, Michele, on 16 Oct 1878. 1877, act 38: a girl, Maria, born 16 Feb 1877 to Donato, pastore, and Maria Teresa Marinaccio, 22.',
    detail:
      "Paul's full brother Michael (the \"Michael\" of the Buffalo notices, Likely) and an elder sister Maria, who is never named in Buffalo and probably died young. A witness to Michael's birth was Giuseppe Marinaccio, 60, Likely Maria Teresa's father. 1877 act: https://antenati.cultura.gov.it/ark:/12657/an_ua36024948/5xk32jO",
    personIds: [
      "donato-tony-maulucci",
      "maria-teresa-marinaccio",
      "paul-maulucci",
      "giuseppe-marinaccio",
    ],
    isNew: true,
  },
  {
    id: "src-wwii-draft-card-john-cislo",
    title:
      "WWII draft registration (Fourth Registration, 1942): John Cislo, Buffalo",
    domain: "catalog.archives.gov",
    url: "https://catalog.archives.gov/id/260476290",
    branch: "cislo",
    recordType: "military",
    usedFor:
      '"JOHN CISLO … 195 Orlando St. Bf Erie N.Y. … AGE IN YEARS 53 … DATE OF BIRTH 4 24 1888 … PLACE OF BIRTH Mielec Poland … Stella wife same address … Lackawanna Steel Co."',
    detail:
      "Serial U-2394, Local Board 59, Erie Co., registered April 1942 (National Archives, RG 147). The card names his wife Stella, so it is our John. Mielec was a district town in Austrian Galicia, now in Podkarpackie, Poland: the first record found that names the Cislo family's home.",
    personIds: ["john-cislo", "stella-zacharyasz"],
    isNew: true,
  },
  {
    id: "src-1940-census-buffalo-cislo",
    title:
      "1940 census, Buffalo, ED 64-130, sheet 5B: John and Stanislawa Cislo, 100–104 Fillmore Ave.",
    domain: "catalog.archives.gov",
    url: "https://catalog.archives.gov/id/133545646",
    branch: "cislo",
    recordType: "census",
    usedFor:
      '"Cislo, John | head | M | W | 50 | M | … | 7 | Poland | Na" and "Stanislawa | wife | F | W | 49 | M | … | 2 | Poland | Na", in the same house as in 1935, rent $13.',
    detail:
      "Both born in Poland and naturalized. Stella's birthplace is Poland here and in the 1950 census's first entry, corrected there to N.Y.; her brother Stanley was born in Buffalo in 1896 and her brother Walter in Poland about 1900, so the family went back and forth. The children's lines are not shown.",
    personIds: ["john-cislo", "stella-zacharyasz"],
    isNew: true,
  },
  {
    id: "src-buffalo-courier-1920-zacharyasz-cislo-deed",
    title:
      "Buffalo Courier, 8 Jun 1920: Michael Zacharyasz to John Cislo, Lovejoy St.",
    domain: "fultonhistory.com",
    url: "https://fultonhistory.com/Newspapers%2021/Buffalo%20NY%20Courier/Buffalo%20Ny%20Courier%201920/Buffalo%20Ny%20Courier%201920%20-%204345.pdf",
    branch: "cislo",
    recordType: "newspaper",
    usedFor:
      'Deeds: "Michael Zacharyasz to John Cislo, Lovejoy, south side, 100 ft. of Hilton, 33x100." Mortgages: "John Cislo to Michael Zacnaryasz, Lovejoy, e. of Hilton, $2.30" (the amount is cut off in print).',
    detail:
      "John bought a lot on the south side of Lovejoy St., east of Hilton St., from his father-in-law and gave him a mortgage back; it was discharged in 1926, when the Cislos bought at Fillmore Ave.",
    personIds: ["john-cislo", "michael-zacharyasz"],
    isNew: true,
  },
  {
    id: "src-zacharyasz-buffalo-1896-1902",
    title:
      "Buffalo, 1896–1902: Michael Zachariasz's early years (1942 draft card of Stanley M. Zacharyasz; Buffalo Review, 18 Jun 1902)",
    domain: "catalog.archives.gov",
    url: "https://catalog.archives.gov/id/260305120",
    branch: "cislo",
    recordType: "military",
    usedFor:
      'Stanley M. Zacharyasz, 1942: "DATE OF BIRTH Nov. 2 - 1896 | PLACE OF BIRTH BUFFALO N.Y." Buffalo Review, 18 Jun 1902, Discharge of Mortgages: "Mary H. Foster to Michael Zachariasz. May 1902."',
    detail:
      "Stella's brother was born in Buffalo in 1896, so Michael was in Buffalo by then, six years before his first directory entry, and owned property by 1902. The Mary Zacharyasz who died in 1926, aged 26, was Stanley's first wife, not Stella's mother. 1902 page: https://fultonhistory.com/Newspaper%2024/Buffalo%20NY%20Review/Buffalo%20NY%20Review1902/Buffalo%20NY%20Review%201902%2008540.pdf",
    personIds: ["michael-zacharyasz", "stella-zacharyasz"],
    isNew: true,
  },
]
