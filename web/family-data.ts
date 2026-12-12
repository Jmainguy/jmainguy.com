import importedFamily from './family-imports.json';

export type FamilyPerson = {
  name: string;
  facts: string[];
  siblings?: string[];
  relatives?: { id: string; relationship: string }[];
  portrait?: { url: string; caption: string };
  birthOrder?: number;
  knownChildCounts?: Record<string, number>;
  notes?: string[];
  source?: { label: string; url: string };
  sources?: { label: string; url: string }[];
  parents: string[];
  spouses: string[];
  children: string[];
};

export const family: Record<string, FamilyPerson> = {
  "william-anstruther-maingy": {
    "name": "William Anstruther Maingy",
    "facts": [
      "Born 1807 in Guernsey",
      "Married Helen McLeod on March 22, 1830, in New South Wales.",
      "Died 1886 in Canada"
    ],
    "parents": [],
    "spouses": [
      "helen-mcleod"
    ],
    "children": [
      "william-mcleod-mainguy",
      "euphemia-mary-maingy",
      "martha-lefeuvre-mainguy",
      "isabella-georgina-mainguy",
      "helenus-gilbert-mainguy",
      "lefeuvre-anstruther-mainguy",
      "philip-anstruther-wynder-mainguy",
      "robert-george-mainguy",
      "helen-minnie-mainguy",
      "herbert-claude-mainguy",
      "charles-edward-small-mainguy",
      "peter-sydney-mainguy"
    ],
    "notes": [
      "The New South Wales Colonial Secretary’s 1830 index lists William A. Maingy as a clerk. The reference is letter 30/7306 in bundle 4/2083.",
      "E. Deas Thomson’s June 1830 reference describes William’s year as a copying clerk in Sydney. In April 1833 Sir Charles Flint explained that the post had been abolished. A Downing Street introduction recommended William as a settler in Upper Canada.",
      "A July 1833 Guernsey letter recommends his brother Robert Alexander, a mining and civil engineer. That November William wrote from Brantford seeking work collecting bridge tolls. By 1848 the Montréal register listed William on the Legislative Council staff.",
      "The Sydney Gazette announced their March 22, 1830 marriage by special licence. It identifies the minister as John McGarvie of the Scots’ Church at Portland Head. The exact wedding venue is uncertain.",
      "A Sydney Supreme Court notice names Henry Douglass as the creditor seeking William’s examination for alleged insolvency. The December 13, 1830 order was issued two weeks before his daughter Euphemia was born. The Sydney Gazette printed notices in January and February 1831. The outcome remains unknown."
    ],
    "sources": [
      {
        "label": "Colonial Secretary’s letters received, William A. Maingy, letter 30/7306",
        "url": "https://mhnsw.au/indexes/colonial-secretary/colonial-secretary-letters-received-1826-1896/"
      },
      {
        "label": "Thomson’s Sydney employment reference",
        "url": "https://heritage.canadiana.ca/view/oocihm.lac_reel_c6878/1024"
      },
      {
        "label": "Flint’s account of the abolition of the post",
        "url": "https://heritage.canadiana.ca/view/oocihm.lac_reel_c6878/1022"
      },
      {
        "label": "Introduction to Upper Canada",
        "url": "https://heritage.canadiana.ca/view/oocihm.lac_reel_c6878/1018"
      },
      {
        "label": "Letter recommending Robert",
        "url": "https://heritage.canadiana.ca/view/oocihm.lac_reel_c6879/1326"
      },
      {
        "label": "William’s Brantford application",
        "url": "https://heritage.canadiana.ca/view/oocihm.lac_reel_c6880/1395"
      },
      {
        "label": "Montréal pocket almanac and general register for 1848",
        "url": "https://upload.wikimedia.org/wikipedia/commons/0/03/The_Montreal_pocket_almanac_and_general_register%2C_for_1848_%28microform%29_-_being_bissextile_or_leap_year_%28IA_cihm_40884%29.pdf#page=34"
      },
      {
        "label": "Sydney Gazette, March 25, 1830, p. 3",
        "url": "https://trove.nla.gov.au/newspaper/article/2194774"
      },
      {
        "label": "Sydney Gazette, January 18, 1831, court notice",
        "url": "https://trove.nla.gov.au/newspaper/article/2198527"
      },
      {
        "label": "Sydney Gazette, February 3, 1831, notice to creditors",
        "url": "https://trove.nla.gov.au/newspaper/article/2198851"
      }
    ]
  },
  "helen-mcleod": {
    "name": "Helen McLeod",
    "facts": [
      "Born 1813 in Glasgow (family chart). Her census age supports the approximate year. Her birthplace awaits independent confirmation.",
      "Married William Anstruther Maingy on March 22, 1830, in New South Wales.",
      "The family chart places her death in Ottawa in 1892. An independent death record remains unverified."
    ],
    "parents": [
      "gilbert-mcleod",
      "catherine-mcleod-sydney"
    ],
    "spouses": [
      "william-anstruther-maingy"
    ],
    "children": [
      "william-mcleod-mainguy",
      "euphemia-mary-maingy",
      "martha-lefeuvre-mainguy",
      "isabella-georgina-mainguy",
      "helenus-gilbert-mainguy",
      "lefeuvre-anstruther-mainguy",
      "philip-anstruther-wynder-mainguy",
      "robert-george-mainguy",
      "helen-minnie-mainguy",
      "herbert-claude-mainguy",
      "charles-edward-small-mainguy",
      "peter-sydney-mainguy"
    ],
    "notes": [
      "The New South Wales land correspondence index identifies Helen under her married name Maingy, gives her maiden name as McLeod and names her husband William Anstruther Maingy. Two entries point to the same file, item 2/7912, reel 1155. Its date range, 1830–1852, describes the correspondence.",
      "In November 1828, Catherine McLeod, 40, and her daughter, recorded as Ellen, 15, lived on Prince Street in Sydney. The census gives the Mary Anne and 1822 as the ship and year of arrival for both.",
      "Governor Darling promised 320 acres at Mulbring as Helen’s marriage portion on April 17, 1830. The 1839 notice lists trustees for Helen. It does not establish that she lived on the land.",
      "The Sydney Gazette announced their March 22, 1830 marriage by special licence. It identifies the minister as John McGarvie of the Scots’ Church at Portland Head. The exact wedding venue is uncertain.",
      "The Ancaster baptismal register names Helen and William as Robert George’s parents in 1838. The 1891–92 Ottawa directory lists an Ann Maingy, widow of William A., at 133 Frank Street with Martha and Helenus Maingy. The directory leaves Ann’s identity unresolved."
    ],
    "sources": [
      {
        "label": "Colonial Secretary’s land correspondence index, Helen Maingy, item 2/7912",
        "url": "https://mhnsw.au/indexes/land/colonial-secretarys-letters-re-land/"
      },
      {
        "label": "1828 New South Wales census, McLeod entries and arrival details",
        "url": "https://sydlivmus.flowpaper.com/1828CensusLentoPop4of6NRS1272SZ981/#page=156"
      },
      {
        "label": "Facing census page, Prince Street address",
        "url": "https://sydlivmus.flowpaper.com/1828CensusLentoPop4of6NRS1272SZ981/#page=157"
      },
      {
        "label": "1839 Government Gazette, p. 91, entry 37",
        "url": "https://trove.nla.gov.au/newspaper/article/230382578/12580813"
      },
      {
        "label": "Sydney Gazette, March 25, 1830, p. 3",
        "url": "https://trove.nla.gov.au/newspaper/article/2194774"
      },
      {
        "label": "Rev. John Miller’s Ancaster register, baptism of Robert George Maingy",
        "url": "https://ontariohistoricalsociety.ca/wp-content/uploads/2020/02/Ontario-History-1904-v5.pdf#page=177"
      },
      {
        "label": "1891–92 Ottawa directory, Maingy household entries",
        "url": "https://www.lowertownottawa.ca/documents/Ottawacitydirectory1891.pdf#page=381"
      }
    ]
  },
  "william-mcleod-mainguy": {
    "name": "William McLeod Mainguy",
    "facts": [
      "Born 1843 in Ottawa",
      "Died 1904 in Ottawa"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [
      "laura-jane-neville"
    ],
    "children": [
      "philip-neville-mainguy",
      "william-anstruther-mainguy"
    ]
  },
  "laura-jane-neville": {
    "name": "Laura Jane Neville",
    "facts": [
      "Born 1844 in Bowmanville",
      "Married 1870",
      "Died 1938 in Montreal, Que,"
    ],
    "parents": [],
    "spouses": [
      "william-mcleod-mainguy"
    ],
    "children": [
      "philip-neville-mainguy",
      "william-anstruther-mainguy"
    ]
  },
  "euphemia-mary-maingy": {
    "name": "Euphemia Catherine Mary Maingy",
    "facts": [
      "Born December 27, 1830, in Sydney, New South Wales. Baptized March 1, 1831.",
      "Died 1895 in Canada"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [
      "charles-pope"
    ],
    "children": [
      "charles-pope-2",
      "norman-pope",
      "helen-pope"
    ],
    "notes": [
      "The Scots Kirk baptism entry gives all three of her given names and records her father William’s occupation as clerk."
    ],
    "sources": [
      {
        "label": "Scots Kirk baptisms, vol. 45, entry 168",
        "url": "https://fellowshipfirstfleeters.org.au/cjsmee_database/sks_b_4.htm"
      }
    ]
  },
  "charles-pope": {
    "name": "Charles Pope",
    "facts": [
      "Born 1834 in Ottawa, Ont.",
      "Died 1869"
    ],
    "parents": [],
    "spouses": [
      "euphemia-mary-maingy"
    ],
    "children": [
      "charles-pope-2",
      "norman-pope",
      "helen-pope"
    ]
  },
  "martha-lefeuvre-mainguy": {
    "name": "Martha Lefeuvre Mainguy",
    "facts": [
      "Born 1832",
      "Died 1916"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The 1851 household return in York records Martha’s birthplace as England. The 1871 and 1911 censuses give Guernsey. In 1911 she was living in Deschênes Village, Quebec. That return gives September 1832 as her birth month and 1833 as her immigration year. Her ship and traveling companions remain unknown.",
      "The 1891–92 Ottawa directory lists Miss Martha Maingy at 133 Frank Street, the address it also gives for her brother Helenus and for Ann Maingy."
    ],
    "sources": [
      {
        "label": "1851 York household, p. 316",
        "url": "https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=23291411"
      },
      {
        "label": "1871 Russell district census",
        "url": "https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=41258318"
      },
      {
        "label": "1911 Hull South census, family 240",
        "url": "https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=16492585"
      },
      {
        "label": "1891–92 Ottawa directory, alphabetical entries",
        "url": "https://www.lowertownottawa.ca/documents/Ottawacitydirectory1891.pdf#page=381"
      }
    ]
  },
  "isabella-georgina-mainguy": {
    "name": "Isabella Georgina Mainguy",
    "facts": [
      "Born 1836 in Canada",
      "Died 1837"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [],
    "children": []
  },
  "helenus-gilbert-mainguy": {
    "name": "Helenus Gilbert Mainguy",
    "facts": [
      "Born 1840",
      "Died 1911"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [
      "margaret-murray"
    ],
    "children": [
      "george-mainguy"
    ],
    "notes": [
      "The 1891–92 Ottawa directory lists Helenus at 133 Frank Street as a clerk in the Department of Indian Affairs. The street listing gives his name as H. G. McLeod Maingy, and the alphabetical index also files him under McLeod-Maingy."
    ],
    "sources": [
      {
        "label": "1891–92 Ottawa directory, McLeod-Maingy entry",
        "url": "https://www.lowertownottawa.ca/documents/Ottawacitydirectory1891.pdf#page=375"
      },
      {
        "label": "1891–92 Ottawa directory, Frank Street",
        "url": "https://www.lowertownottawa.ca/documents/Ottawacitydirectory1891.pdf#page=115"
      }
    ]
  },
  "margaret-murray": {
    "name": "Margaret Murray",
    "facts": [],
    "parents": [],
    "spouses": [
      "helenus-gilbert-mainguy"
    ],
    "children": [
      "george-mainguy"
    ]
  },
  "lefeuvre-anstruther-mainguy": {
    "name": "Lefeuvre Anstruther Mainguy",
    "facts": [
      "Born 1847",
      "Married Anna Maria Layton on June 1, 1880 in Ottawa",
      "Died 1920"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [
      "anne-layton"
    ],
    "children": [
      "nora-eileen-mainguy",
      "guy-wilson-james-mainguy",
      "roy-le-feuvre-mainguy",
      "david-anstruther-mainguy",
      "john-gregory-mainguy"
    ],
    "sources": [
      {
        "label": "Daily Sun, June 5, 1880",
        "url": "https://archives2.gnb.ca/Search/NewspaperVitalStats/Details.aspx?culture=en-CA&guid=e61fabc7-0758-4f62-9537-4c91251a3ecd&r=1&ni=164562"
      },
      {
        "label": "Two Layton sisters married two Mainguy brothers",
        "url": "/logbook/two-layton-sisters/"
      }
    ]
  },
  "anne-layton": {
    "name": "Ann Maria Layton",
    "facts": [
      "Born about 1858 in New Brunswick",
      "Married LeFeuvre Anstruther Maingy on June 1, 1880 in Ottawa",
      "Died May 26, 1934 in Toronto"
    ],
    "parents": [
      "j.-g.-g.-layton",
      "ann-maria-pine"
    ],
    "spouses": [
      "lefeuvre-anstruther-mainguy"
    ],
    "children": [
      "nora-eileen-mainguy",
      "guy-wilson-james-mainguy",
      "roy-le-feuvre-mainguy",
      "david-anstruther-mainguy",
      "john-gregory-mainguy"
    ],
    "notes": [
      "Also recorded as Anne and Anna Maria. Her older sister Louise married her husband’s brother Philip."
    ],
    "sources": [
      {
        "label": "Two Layton sisters married two Mainguy brothers",
        "url": "/logbook/two-layton-sisters/"
      },
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      },
      {
        "label": "Daily Sun, June 5, 1880",
        "url": "https://archives2.gnb.ca/Search/NewspaperVitalStats/Details.aspx?culture=en-CA&guid=e61fabc7-0758-4f62-9537-4c91251a3ecd&r=1&ni=164562"
      },
      {
        "label": "Ann Maria Maingy’s death index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JKDV-JH1"
      }
    ]
  },
  "philip-anstruther-wynder-mainguy": {
    "name": "Philip Anstruther Winder Wellington Mainguy",
    "facts": [
      "Born 1849 in Montreal, Quebec",
      "Married Maria Louise Layton on May 6, 1874 in Ottawa",
      "Died October 13, 1929 in Vineland, New Jersey"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [
      "louise-layton"
    ],
    "children": [
      "clifford-mainguy",
      "frederick-mainguy",
      "gertrude-mainguy",
      "herbert-layton-mainguy",
      "helen-mcleod-mainguy"
    ],
    "notes": [
      "The 1891–92 Ottawa directory lists Philip on Creighton Street as a railway mail clerk. The 1903 civil service list gives his first appointment as October 25, 1871, his appointment as a second-class clerk as June 1, 1883, and his annual salary in 1903 as $800.",
      "Also recorded as Maingy and with Wynder for Winder. His will names Clifford, Gertrude and Herbert. Gertrude was his executor."
    ],
    "sources": [
      {
        "label": "1891–92 Ottawa directory, railway mail clerk",
        "url": "https://www.lowertownottawa.ca/documents/Ottawacitydirectory1891.pdf#page=381"
      },
      {
        "label": "1903 Canadian civil service list, printed page 147",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Report_of_the_Board_of_Civil_Service_Examiners%2C_for_the_year_ended_31st_December%2C_1903._%28IA_1904v38i12p31_0221%29.pdf#page=155"
      },
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      },
      {
        "label": "Ottawa marriage register, May 6, 1874",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y39L-DDR"
      },
      {
        "label": "Philip’s will, October 7, 1929",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSTW-4VH3"
      },
      {
        "label": "Estate inventory, Schedule B",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSTW-4P2T"
      },
      {
        "label": "Vineland Daily Journal, October 14, 1929",
        "url": "https://www.findagrave.com/memorial/207495156/philip_anstruther_w_w-mainguy/photo#view-photo=232944280"
      }
    ],
    "relatives": [
      {
        "id": "infant-mainguy-1886",
        "relationship": "Probable son"
      }
    ]
  },
  "louise-layton": {
    "name": "Maria Louise Layton",
    "facts": [
      "Born about 1851 in Richibucto, New Brunswick",
      "Married Philip Anstruther Maingy on May 6, 1874 at Bishop’s Chapel, Ottawa",
      "Died April 3, 1913, aged 62"
    ],
    "parents": [
      "j.-g.-g.-layton",
      "ann-maria-pine"
    ],
    "spouses": [
      "philip-anstruther-wynder-mainguy"
    ],
    "children": [
      "clifford-mainguy",
      "frederick-mainguy",
      "gertrude-mainguy",
      "herbert-layton-mainguy",
      "helen-mcleod-mainguy"
    ],
    "notes": [
      "The Ottawa Free Press marriage notice calls her Louisa, eldest daughter of J. G. G. Layton."
    ],
    "sources": [
      {
        "label": "Ottawa Free Press marriage notices, 1874 (transcription)",
        "url": "https://web.ncf.ca/es568/timesott.htm"
      },
      {
        "label": "Two Layton sisters married two Mainguy brothers",
        "url": "/logbook/two-layton-sisters/"
      },
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      },
      {
        "label": "Ottawa marriage register, May 6, 1874",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y39L-DDR"
      },
      {
        "label": "Beechwood family monument, Section 37, Lot 34 SE",
        "url": "https://www.familysearch.org/memories/memory/242061280"
      },
      {
        "label": "Dorchester census, 1851",
        "url": "https://data2.archives.ca/e/e092/e002294926.jpg"
      },
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      }
    ],
    "relatives": [
      {
        "id": "infant-mainguy-1886",
        "relationship": "Probable son"
      }
    ]
  },
  "robert-george-mainguy": {
    "name": "Robert George Mainguy",
    "facts": [
      "Born April 19, 1838. Baptized May 9, 1838, at his father’s house in Upper Canada."
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [
      "hale"
    ],
    "children": [],
    "notes": [
      "The Rev. John Miller recorded the child as Robert George Maingy and named his parents William and Helen."
    ],
    "sources": [
      {
        "label": "Rev. John Miller’s Ancaster register, baptism of Robert George Maingy",
        "url": "https://ontariohistoricalsociety.ca/wp-content/uploads/2020/02/Ontario-History-1904-v5.pdf#page=177"
      }
    ]
  },
  "hale": {
    "name": "Hale",
    "facts": [],
    "parents": [],
    "spouses": [
      "robert-george-mainguy"
    ],
    "children": []
  },
  "helen-minnie-mainguy": {
    "name": "Helen Minnie Mainguy",
    "facts": [
      "Born 1851"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [],
    "children": []
  },
  "herbert-claude-mainguy": {
    "name": "Herbert Claude Mainguy",
    "facts": [
      "Born 1853",
      "Died 1853"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [],
    "children": []
  },
  "charles-edward-small-mainguy": {
    "name": "Charles Edward Small Mainguy",
    "facts": [
      "Born 1843",
      "Died 1843"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [],
    "children": []
  },
  "peter-sydney-mainguy": {
    "name": "Peter Sydney Mainguy",
    "facts": [
      "Born 1844",
      "Died 1844"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [],
    "children": []
  },
  "phyllis-checkley": {
    "name": "Phyllis Checkley",
    "facts": [
      "Born 1882 in Ottawa, Ont.",
      "Married 1904",
      "Died 1911 in Cincinatti, USA"
    ],
    "parents": [],
    "spouses": [
      "philip-neville-mainguy"
    ],
    "children": [
      "william-francis-mainguy",
      "donald-neville-mainguy"
    ]
  },
  "philip-neville-mainguy": {
    "name": "Philip Neville Mainguy",
    "facts": [
      "Born 1881 in Ottawa, Ont.",
      "Died 1958 in Montreal, Que,"
    ],
    "parents": [
      "william-mcleod-mainguy",
      "laura-jane-neville"
    ],
    "spouses": [
      "phyllis-checkley"
    ],
    "children": [
      "william-francis-mainguy",
      "donald-neville-mainguy"
    ]
  },
  "jessie-mai-spalding": {
    "name": "Jessie Mai Spalding",
    "facts": [
      "Born 1882 in Brampton, Ont",
      "Married 1914",
      "Died 1976 in Montreal, Que,"
    ],
    "parents": [],
    "spouses": [
      "william-anstruther-mainguy"
    ],
    "children": [
      "robert-edgeworth-mainguy",
      "philip-spalding-mainguy"
    ]
  },
  "william-anstruther-mainguy": {
    "name": "William Anstruther Mainguy",
    "facts": [
      "Born 1874",
      "Died 1889 in Ottawa"
    ],
    "parents": [
      "william-mcleod-mainguy",
      "laura-jane-neville"
    ],
    "spouses": [
      "jessie-mai-spalding"
    ],
    "children": [
      "robert-edgeworth-mainguy",
      "philip-spalding-mainguy"
    ]
  },
  "charles-pope-2": {
    "name": "Charles Pope",
    "facts": [
      "Born 1858 in Toronto",
      "Died 1934"
    ],
    "parents": [
      "euphemia-mary-maingy",
      "charles-pope"
    ],
    "spouses": [
      "audry-simpson"
    ],
    "children": [
      "charles-pope-3",
      "cecil-pope"
    ]
  },
  "audry-simpson": {
    "name": "Audry Simpson",
    "facts": [
      "Born 1881 in Preston",
      "Died 1951"
    ],
    "parents": [],
    "spouses": [
      "charles-pope-2"
    ],
    "children": [
      "charles-pope-3",
      "cecil-pope"
    ]
  },
  "norman-pope": {
    "name": "Norman Pope",
    "facts": [
      "Born 1862"
    ],
    "parents": [
      "euphemia-mary-maingy",
      "charles-pope"
    ],
    "spouses": [],
    "children": []
  },
  "helen-pope": {
    "name": "Helen Pope",
    "facts": [
      "Born 1860"
    ],
    "parents": [
      "euphemia-mary-maingy",
      "charles-pope"
    ],
    "spouses": [
      "e-y-steele"
    ],
    "children": [
      "clarence-e-y-steele"
    ]
  },
  "e-y-steele": {
    "name": "E. Y. Steele",
    "facts": [
      "Born 1881",
      "Died 1951"
    ],
    "parents": [],
    "spouses": [
      "helen-pope"
    ],
    "children": [
      "clarence-e-y-steele"
    ]
  },
  "george-mainguy": {
    "name": "George Mainguy",
    "facts": [
      "Born 1872"
    ],
    "parents": [
      "helenus-gilbert-mainguy",
      "margaret-murray"
    ],
    "spouses": [],
    "children": [
      "maggie-mainguy"
    ]
  },
  "nora-eileen-mainguy": {
    "name": "Nora Eileen Mainguy",
    "facts": [
      "Born 1893"
    ],
    "parents": [
      "lefeuvre-anstruther-mainguy",
      "anne-layton"
    ],
    "spouses": [
      "vivian-morcom-bray"
    ],
    "children": [
      "harry-layton-bray",
      "lorna-bray",
      "phyllis-bray"
    ]
  },
  "vivian-morcom-bray": {
    "name": "Vivian Morcom Bray",
    "facts": [
      "Born 1887",
      "Married 1920",
      "Died 1975"
    ],
    "parents": [],
    "spouses": [
      "nora-eileen-mainguy"
    ],
    "children": [
      "harry-layton-bray",
      "lorna-bray",
      "phyllis-bray"
    ]
  },
  "guy-wilson-james-mainguy": {
    "name": "Guy Wilson James Mainguy",
    "facts": [
      "Born 1882"
    ],
    "parents": [
      "lefeuvre-anstruther-mainguy",
      "anne-layton"
    ],
    "spouses": [
      "marie-prendergast"
    ],
    "children": []
  },
  "marie-prendergast": {
    "name": "Marie Prendergast",
    "facts": [
      "Married in England"
    ],
    "parents": [],
    "spouses": [
      "guy-wilson-james-mainguy"
    ],
    "children": []
  },
  "roy-le-feuvre-mainguy": {
    "name": "Roy Le Feuvre Mainguy",
    "facts": [
      "Born 1885",
      "Died 1896"
    ],
    "parents": [
      "lefeuvre-anstruther-mainguy",
      "anne-layton"
    ],
    "spouses": [],
    "children": []
  },
  "david-anstruther-mainguy": {
    "name": "David Anstruther Mainguy",
    "facts": [
      "Born 1888",
      "Died 1888"
    ],
    "parents": [
      "lefeuvre-anstruther-mainguy",
      "anne-layton"
    ],
    "spouses": [],
    "children": []
  },
  "john-gregory-mainguy": {
    "name": "John Gregory Mainguy",
    "facts": [
      "Born 1888",
      "Died 1888"
    ],
    "parents": [
      "lefeuvre-anstruther-mainguy",
      "anne-layton"
    ],
    "spouses": [],
    "children": []
  },
  "clifford-mainguy": {
    "name": "Clifford Hamilton Mainguy",
    "facts": [
      "Born August 28, 1884 in New Edinburgh, Ontario",
      "Married Mary Beatrice Loney on January 8, 1908 in Maxville, Ontario",
      "Died 1952"
    ],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [
      "mary-beatrice-loney"
    ],
    "children": [
      "betty-mainguy",
      "roy-mainguy",
      "gladys-mainguy",
      "margaret-mainguy-1916"
    ],
    "notes": [
      "Clifford worked at the Bank of Ottawa before his marriage. The family lived in Elbow, Saskatchewan, in 1912 and Ottawa by 1916. After the Vineland crossing he appears in Ottawa as a manufacturers’ agent in 1923 and a biscuit salesman in 1931."
    ],
    "sources": [
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      },
      {
        "label": "Birth registration 003650",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y3SH-ZHY"
      },
      {
        "label": "Maxville marriage return, entry 019766",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y391-ZFB"
      },
      {
        "label": "Bank of Ottawa staff, 1907",
        "url": "https://archive.org/details/opl-1907-OttawaCityDirectory/page/n34/mode/1up"
      },
      {
        "label": "Rouses Point, June 1, 1922, lines 23–27",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-99DS-WLCK"
      },
      {
        "label": "Ottawa census, 1931, lines 7–11",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-GQ53-DSV8"
      },
      {
        "label": "Beechwood family monument, Section 37, Lot 34 SE",
        "url": "https://www.familysearch.org/memories/memory/242061280"
      }
    ]
  },
  "frederick-mainguy": {
    "name": "Frederick Anstruther Layton Maingy",
    "facts": [
      "Born March 27, 1875 in Ontario",
      "Died September 6, 1879 in Quebec City",
      "Buried at Mount Hermon Cemetery"
    ],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Carleton birth register, entry 002560",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y3S4-DHR"
      },
      {
        "label": "Mount Hermon register, indexed as Maingey",
        "url": "https://www2.banq.qc.ca/archives/genealogie_histoire_familiale/ressources/bd/recherche.html?id=HERMON_20170823&2=Maingey"
      },
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      }
    ]
  },
  "gertrude-mainguy": {
    "name": "Gertrude Louisa Andrews Mainguy",
    "facts": [
      "Born July 9, 1878 in Quebec",
      "Married John Joseph Stott on September 27, 1922 in Vineland, New Jersey",
      "Died October 16, 1952",
      "Buried at Princeton Cemetery, New Jersey"
    ],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [
      "john-joseph-stott"
    ],
    "children": [],
    "notes": [
      "The eastern Canada family chart names Gertrude and Herbert as children of Philip Mainguy and Louise Layton. Ottawa directories place Gertrude L. A. and Herbert in Kingsmere in 1912 and at apartment 16, MacKenzie Apartments, in 1913. The 1914 directory lists their father Philip at apartment 16 as well. This strongly identifies the Finance clerk as Herbert’s older sister and Gwendoline’s sister-in-law.",
      "The 1918 federal roster lists Gertrude L. Mainguy as a Finance Department clerk and dates her entry into temporary service to July 4, 1901. In the years before Herbert and Gwendoline married, their Railway and Swamp Lands Branch was in the Blackburn Building. Finance was in the East Block on Parliament Hill.",
      "Gertrude reported no children on her 1941 petition. The two Stott brothers named in family notices were born long before her marriage. They were probably her stepsons."
    ],
    "sources": [
      {
        "label": "Eastern Canada Mainguy family chart",
        "url": "http://mainguy.ca/mainguy_website_new/guy_E_Canada/w.a.%20maingy%208%20gen.pdf"
      },
      {
        "label": "1912 Ottawa directory, Kingsmere listings",
        "url": "https://archive.org/details/ottawadirec191200midiuoft/mode/2up?q=Kingsmere"
      },
      {
        "label": "1913 Ottawa directory, Mainguy entries",
        "url": "https://archive.org/details/ottawadirec191300midiuoft/mode/2up?q=Mainguy"
      },
      {
        "label": "1914 Ottawa directory, MacKenzie Apartments",
        "url": "https://archive.org/details/ottawadirec191400midiuoft/mode/2up?q=Mainguy"
      },
      {
        "label": "1918 civil service roster, printed page 118",
        "url": "https://archive.org/details/1919v54i9p30_1445/page/118/mode/1up"
      },
      {
        "label": "1914 Ottawa directory, departmental listings",
        "url": "https://archive.org/details/ottawadirec191400midiuoft/mode/2up?q=%22Swamp%22"
      },
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      },
      {
        "label": "Rouses Point, March 9, 1922, lines 8–9",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-99D9-HTBX"
      },
      {
        "label": "Philip’s will, October 7, 1929",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSTW-4VH3"
      },
      {
        "label": "Gertrude’s signed naturalization petition",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSLX-3SGJ-H"
      },
      {
        "label": "Princeton Cemetery, Gertrude and John Stott",
        "url": "https://www.findagrave.com/memorial/60572338/gertrude-louisa-stott#view-photo=34742144"
      },
      {
        "label": "Trenton Evening Times obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q535-XX9X"
      }
    ],
    "relatives": [
      {
        "id": "john-arthur-stott",
        "relationship": "Probable stepson"
      },
      {
        "id": "joseph-harold-stott",
        "relationship": "Probable stepson"
      }
    ]
  },
  "herbert-layton-mainguy": {
    "name": "Herbert Layton Mainguy",
    "sources": [
      {
        "label": "Florida death certificate, state file 11774",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6WLS-JW3"
      },
      {
        "label": "Herbert and Gwendoline, with the family’s deeds, censuses and military records",
        "url": "/logbook/herbert-and-gwendoline-mainguy/"
      },
      {
        "label": "Herbert’s Canadian military service file",
        "url": "https://central.bac-lac.gc.ca/.item/?id=B5854-S044&app=PfFww&op=pdf"
      },
      {
        "label": "Anglican Diocese of Ottawa Archives, custodian of the parish registers",
        "url": "https://ottawa.anglican.ca/resources/archives"
      },
      {
        "label": "Evergreen Cemetery, Herbert L. Mainguy",
        "url": "https://www.learnwebskills.com/browardcem/evergreenmtop.htm"
      },
      {
        "label": "Baltimore County deed, WPC 613, p. 93",
        "url": "/records/mainguy/1925-janssen-maingay-purchase-wpc613-93.pdf"
      },
      {
        "label": "Baltimore County deed, WPC 630, p. 164",
        "url": "/records/mainguy/1926-maingay-janssen-deed-wpc630-164.pdf"
      },
      {
        "label": "1930 census, Sparrows Point, sheet 7A",
        "url": "/records/mainguy/1930-us-census-sparrows-point-sheet-7A.pdf"
      },
      {
        "label": "1920 Ottawa directory, image 567",
        "url": "https://archive.org/details/opl-1920-OttawaCityDirectory/page/n567/mode/1up"
      },
      {
        "label": "1914 Ottawa directory, departmental listings",
        "url": "https://archive.org/details/ottawadirec191400midiuoft/mode/2up?q=%22Swamp%22"
      },
      {
        "label": "Miami Daily News, July 13, 1936, “Broward Highway Death Is Queried”",
        "url": "https://21stbattalion.ca/photosmn/mainguy_hl-obit.jpg"
      },
      {
        "label": "1921 Ottawa household",
        "url": "/records/mainguy/1921-canada-census-ottawa-mainguy.jpg"
      },
      {
        "label": "Rouses Point border manifest, front",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-front.pdf"
      },
      {
        "label": "Rouses Point border manifest, reverse",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-back.pdf"
      },
      {
        "label": "Herbert’s railway landing entry, December 27, 1921",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-89D9-43DP"
      },
      {
        "label": "21st Battalion chronology, discharge address and British War Medal",
        "url": "https://21stbattalion.ca/tributemn/mainguy_hl.html"
      },
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      },
      {
        "label": "Two Layton sisters married two Mainguy brothers",
        "url": "/logbook/two-layton-sisters/"
      },
      {
        "label": "Ottawa census, 1901, lines 34–39",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSS1-L7C4-W"
      },
      {
        "label": "Philip’s will, October 7, 1929",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSTW-4VH3"
      }
    ],
    "facts": [
      "Born October 14, 1888 in Ottawa, Ontario",
      "Married Gwendoline Lillian Rosina Robins on August 2, 1915, at 138 Lewis Street, Ottawa.",
      "Died July 9, 1936 in Fort Lauderdale, Florida"
    ],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [
      "gwendolyn-louise-robins"
    ],
    "children": [
      "constance-louise-mainguy",
      "robert-samuel-anstruther-mainguy",
      "phyllis-maude-mainguy",
      "dorothy-louise-mainguy",
      "holden-leonard-mainguy",
      "john-herbert-layton-mainguy",
      "william-anstruther-mainguy-2",
      "florence-gwen-mainguy"
    ],
    "notes": [
      "Herbert enlisted in November 1914. His commission in the 8th Canadian Mounted Rifles took effect three days after his marriage to Gwendoline in Ottawa. The 1921 census records him as a draughtsman. The 1930 census places him at the Sparrows Point steel plant as a stationary engineer, and the 1935 Florida census records him as a bookkeeper.",
      "The Anglican Diocese of Ottawa archivist located Herbert’s 1888 baptism at Saint George’s under Maingy. The 1915 marriage entry at the same church uses Mainguy (Parish Register 81, page 136).",
      "Herbert was buried at Evergreen Cemetery in Fort Lauderdale on July 11, 1936, two days after his death.",
      "Recorded as Maingay, Herbert and Gwendoline bought Lot 8A in Chesapeake Terrace in March 1925 and sold it back to George and Elizabeth Janssen in February 1926. Their 1930 census address was a rented home at 1221 Forest Road, Sparrows Point.",
      "The 1920 Ottawa directory lists Herbert at 22 Euclid Avenue, working as a clerk in the Department of the Interior’s Water Power Branch.",
      "In Ottawa, Herbert and Gwendoline worked in the Railway and Swamp Lands Branch, listed at the Blackburn Building. Herbert’s sister Gertrude worked in Finance, listed at the East Block on Parliament Hill.",
      "Herbert’s July 1936 death notice names Gwendoline as his widow and lists six surviving children: Robert, Constance, Phyllis, Dorothy, Holden and Layton. The family chart also records William Anstruther and Florence Gwen, whose reported births and deaths in 1932 await independent confirmation.",
      "Herbert crossed at Rouses Point on the Rutland Railway on December 27, 1921. The manifest lists him with Gwendoline, their children Constance and Robert, and Gwendoline’s sister Maud, all bound for Vineland, New Jersey. The January 1922 stamp was added later.",
      "Nora Mainguy witnessed the marriage and gave her address as 382 Elgin Street, Ottawa. Her signature establishes her presence at the wedding. Her relationship to Herbert is unresolved.",
      "The 21st Battalion chronology gives apartment 12, Westminster Apartments, as Herbert’s proposed home on discharge in February 1917. It says his British War Medal was later sent to 201 Waverley Street, where the 1921 census lists the family.",
      "Helen was probably his twin. The 1901 census gives both children the same birthday. His father left him a silver watch and a bedroom clock."
    ]
  },
  "gwendolyn-louise-robins": {
    "name": "Gwendoline Lillian Rosina Robins",
    "facts": [
      "Born May 10, 1895, in Cadoxton, Glamorgan. Federal civil service sorter in Ottawa.",
      "Birth registered in Cardiff, Wales, June quarter 1895 (11a, page 469).",
      "Arrived at Quebec aboard the Virginian on May 8, 1909.",
      "Married Herbert Layton Mainguy on August 2, 1915, at 138 Lewis Street, Ottawa."
    ],
    "parents": [
      "samuel-john-robins",
      "louisa-martha-attwood"
    ],
    "spouses": [
      "herbert-layton-mainguy"
    ],
    "children": [
      "constance-louise-mainguy",
      "robert-samuel-anstruther-mainguy",
      "phyllis-maude-mainguy",
      "dorothy-louise-mainguy",
      "holden-leonard-mainguy",
      "john-herbert-layton-mainguy",
      "william-anstruther-mainguy-2",
      "florence-gwen-mainguy"
    ],
    "sources": [
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "Ottawa City Directory, 1915",
        "url": "https://archive.org/details/ottawadirec191500midiuoft"
      },
      {
        "label": "Gwendoline’s family profile",
        "url": "https://ancestors.familysearch.org/en/LTHH-429/gwendolyn-lillian-rosina-robins-1895-1974"
      },
      {
        "label": "1915 civil service roster, page 34",
        "url": "/records/mainguy/1915-civil-service-list-page-34.pdf"
      },
      {
        "label": "Signed Ottawa marriage registration",
        "url": "/records/mainguy/1915-ottawa-marriage-registration-002752.pdf"
      },
      {
        "label": "1921 Ottawa household",
        "url": "/records/mainguy/1921-canada-census-ottawa-mainguy.jpg"
      },
      {
        "label": "1930 Sparrows Point census, children",
        "url": "/records/mainguy/1930-us-census-sparrows-point-sheet-7B.pdf"
      },
      {
        "label": "Original census page, lines 9–13",
        "url": "https://1950census.archives.gov/iiif/2/1950census%2F43290879-Florida%2F43290879-Florida-223031%2F43290879-Florida-223031-0007.jpg/full/full/0/default.jpg"
      },
      {
        "label": "Herbert and Gwendoline, with the family’s deeds, censuses and military records",
        "url": "/logbook/herbert-and-gwendoline-mainguy/"
      },
      {
        "label": "Rouses Point border manifest, front",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-front.pdf"
      },
      {
        "label": "Rouses Point border manifest, reverse",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-back.pdf"
      },
      {
        "label": "Baltimore County deed, WPC 613, p. 93",
        "url": "/records/mainguy/1925-janssen-maingay-purchase-wpc613-93.pdf"
      },
      {
        "label": "Baltimore County deed, WPC 630, p. 164",
        "url": "/records/mainguy/1926-maingay-janssen-deed-wpc630-164.pdf"
      },
      {
        "label": "1930 census, Sparrows Point, sheet 7A",
        "url": "/records/mainguy/1930-us-census-sparrows-point-sheet-7A.pdf"
      },
      {
        "label": "1917 Ottawa directory",
        "url": "https://archive.org/details/opl-1917-OttawaCityDirectory"
      },
      {
        "label": "1918 Ottawa directory",
        "url": "https://archive.org/details/opl-1918-OttawaCityDirectory"
      },
      {
        "label": "1950 callback sheet, lines 20–23",
        "url": "https://1950census.archives.gov/iiif/2/1950census%2F43290879-Florida%2F43290879-Florida-223031%2F43290879-Florida-223031-0016.jpg/full/full/0/default.jpg"
      },
      {
        "label": "1914 Ottawa directory, departmental listings",
        "url": "https://archive.org/details/ottawadirec191400midiuoft/mode/2up?q=%22Swamp%22"
      },
      {
        "label": "1911 Brockville household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QV9R-PBHT"
      },
      {
        "label": "1914 Ottawa directory, printed p. 768, left column",
        "url": "https://archive.org/details/ottawadirec191400midiuoft/page/768/mode/1up"
      },
      {
        "label": "View the directory page naming Gwendoline and Samuel at 138 Lewis",
        "url": "/records/robins/ottawa-1914-page-768.jpg"
      },
      {
        "label": "1915 Ottawa directory, printed p. 771, right column",
        "url": "https://archive.org/details/ottawadirec191500midiuoft/page/771/mode/1up"
      },
      {
        "label": "View the 1915 directory page for Gwendoline and Samuel",
        "url": "/records/robins/ottawa-1915-page-771.jpg"
      },
      {
        "label": "Virginian passenger index, Robins, G.L., age 13, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/#:~:text=Robins%2C%20G.L."
      },
      {
        "label": "Miami Daily News, July 13, 1936, “Broward Highway Death Is Queried”",
        "url": "https://21stbattalion.ca/photosmn/mainguy_hl-obit.jpg"
      }
    ],
    "notes": [
      "The 1950 census records her as Gwendolyn Harriss, a South Wales-born widow at 349 SE 1st Street in Oakland Park. Her daughter Dorothy and son-in-law William Hasenauer lived with her. Herbert and Alice Mainguy formed a separate household at the same address.",
      "In 1921 Gwendoline and Herbert lived at 201 Waverley in Ottawa with Constance, Robert and Gwendoline’s sister Maud. All five headed for Vineland, New Jersey. Herbert’s railway entry gives December 27, 1921 at Rouses Point. The family manifest carries a January 1922 stamp.",
      "Recorded as Maingay, Herbert and Gwendoline bought Lot 8A in Chesapeake Terrace in March 1925 and sold it back to George and Elizabeth Janssen in February 1926. Their 1930 census address was a rented home at 1221 Forest Road, Sparrows Point.",
      "The 1917 and 1918 Ottawa directories list Gwendoline L. R. Robins, clerk, with her father Samuel at the Westminster Apartments. The 1918 entry gives apartment 12, 150 Metcalfe Street.",
      "Her sister Maud’s household appears on a callback sheet at 402 SE 1st Street, near Gwendoline’s home at 349 on the same street.",
      "In Ottawa, Herbert and Gwendoline worked in the Railway and Swamp Lands Branch, listed at the Blackburn Building. Herbert’s sister Gertrude worked in Finance, listed at the East Block on Parliament Hill.",
      "The 1911 census lists Gwendoline, age sixteen, with her parents, Ralph and Maud in Brockville, before she entered temporary federal employment in Ottawa on August 9, 1912. The 1915 civil service list dates her appointment as a sorter to November 1, 1913, and gives her annual salary as $550.",
      "The 1914 and 1915 Ottawa directories list Gwendoline at 138 Lewis Street with her father Samuel. Both editions place her in the railway lands branch of the Department of the Interior.",
      "The passenger index records “Robins, G.L.” at age 13 on the Virginian’s May 8, 1909 arrival at Quebec. All five family entries refer to film T-4760, manifest page 010-00J.",
      "Herbert’s July 1936 death notice names Gwendoline as his widow and lists six surviving children: Robert, Constance, Phyllis, Dorothy, Holden and Layton. The family chart also records William Anstruther and Florence Gwen, whose reported births and deaths in 1932 await independent confirmation.",
      "Nora Mainguy witnessed the marriage and gave her address as 382 Elgin Street, Ottawa. Her signature establishes her presence at the wedding. Her relationship to Herbert is unresolved."
    ]
  },
  "helen-mcleod-mainguy": {
    "name": "Helen McLeod Mainguy",
    "facts": [
      "Born October 14, 1888 according to the 1901 census",
      "Died January 1929 in Vineland, New Jersey",
      "Buried at Beechwood Cemetery, Ottawa"
    ],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Probably Herbert’s twin. Helen lived with Gertrude at 352 Elgin Street in Ottawa and traveled with her to Vineland. The funeral notice gives January 12, the newspaper index January 11. Her funeral was announced for January 15 at Clifford’s home."
    ],
    "sources": [
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      },
      {
        "label": "Ottawa census, 1901, lines 34–39",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSS1-L7C4-W"
      },
      {
        "label": "1911 Wright census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QVB8-L8BT"
      },
      {
        "label": "Rouses Point, March 9, 1922, lines 8–9",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-99D9-HTBX"
      },
      {
        "label": "Family funeral notice",
        "url": "https://www.findagrave.com/memorial/203703395/helen-mcleod/photo#view-photo=288748868"
      },
      {
        "label": "Trenton newspaper index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q535-1FQ3"
      },
      {
        "label": "Beechwood family monument, Section 37, Lot 34 SE",
        "url": "https://www.familysearch.org/memories/memory/242061280"
      }
    ]
  },
  "william-francis-mainguy": {
    "name": "William Francis Mainguy",
    "facts": [
      "Born 1905 in Minneapolis, Minn., USA",
      "Died 1999 in Ottawa"
    ],
    "parents": [
      "phyllis-checkley",
      "philip-neville-mainguy"
    ],
    "spouses": [
      "dorothy-ethel-neeve"
    ],
    "children": [
      "william-neville-kilbourn-mainguy",
      "joan-patricia-anne-mainguy"
    ]
  },
  "dorothy-ethel-neeve": {
    "name": "Dorothy Ethel Neeve",
    "facts": [
      "Born 1902 in Montreal, Que.",
      "Married 1929 in Montreal, Que,",
      "Died 1994 in Ottawa, Ont."
    ],
    "parents": [],
    "spouses": [
      "william-francis-mainguy"
    ],
    "children": [
      "william-neville-kilbourn-mainguy",
      "joan-patricia-anne-mainguy"
    ]
  },
  "donald-neville-mainguy": {
    "name": "Donald Neville Mainguy",
    "facts": [
      "Born 03 Nov 1911",
      "Died 05 Aug 1993 in Austin, Texas"
    ],
    "parents": [
      "phyllis-checkley",
      "philip-neville-mainguy"
    ],
    "spouses": [
      "myong-lan-baek"
    ],
    "children": [
      "william-michael-mainguy"
    ]
  },
  "robert-edgeworth-mainguy": {
    "name": "Robert Edgeworth Mainguy",
    "facts": [
      "Born 1919",
      "Died 1966 in Montreal, Que,"
    ],
    "parents": [
      "jessie-mai-spalding",
      "william-anstruther-mainguy"
    ],
    "spouses": [
      "caroline-ella-mackenzie"
    ],
    "children": [
      "george-r-kirby-mainguy",
      "philip-n-ross-mainguy",
      "carolyn-elizabeth-mainguy"
    ]
  },
  "caroline-ella-mackenzie": {
    "name": "Caroline \"Ella\" Mackenzie",
    "facts": [
      "Born 1922",
      "Married 1943"
    ],
    "parents": [],
    "spouses": [
      "robert-edgeworth-mainguy"
    ],
    "children": [
      "george-r-kirby-mainguy",
      "philip-n-ross-mainguy",
      "carolyn-elizabeth-mainguy"
    ]
  },
  "philip-spalding-mainguy": {
    "name": "Philip Spalding Mainguy",
    "facts": [
      "Born 1921",
      "Died 1944"
    ],
    "parents": [
      "jessie-mai-spalding",
      "william-anstruther-mainguy"
    ],
    "spouses": [],
    "children": []
  },
  "charles-pope-3": {
    "name": "Charles Pope",
    "facts": [
      "Born 1911"
    ],
    "parents": [
      "charles-pope-2",
      "audry-simpson"
    ],
    "spouses": [
      "ruth-mackenzie"
    ],
    "children": [
      "charles-alex-pope"
    ]
  },
  "ruth-mackenzie": {
    "name": "Ruth Mackenzie",
    "facts": [
      "Born 1918 in India"
    ],
    "parents": [],
    "spouses": [
      "charles-pope-3"
    ],
    "children": [
      "charles-alex-pope"
    ]
  },
  "cecil-pope": {
    "name": "Cecil Pope",
    "facts": [
      "Born 1915"
    ],
    "parents": [
      "charles-pope-2",
      "audry-simpson"
    ],
    "spouses": [],
    "children": []
  },
  "clarence-e-y-steele": {
    "name": "Clarence E. Y. Steele",
    "facts": [],
    "parents": [
      "helen-pope",
      "e-y-steele"
    ],
    "spouses": [],
    "children": [
      "eric-steele"
    ]
  },
  "maggie-mainguy": {
    "name": "Maggie Mainguy",
    "facts": [],
    "parents": [
      "george-mainguy"
    ],
    "spouses": [],
    "children": []
  },
  "harry-layton-bray": {
    "name": "Harry Layton Bray",
    "facts": [
      "Born 1921",
      "Died 2003"
    ],
    "parents": [
      "nora-eileen-mainguy",
      "vivian-morcom-bray"
    ],
    "spouses": [
      "mary-kathleen-darling"
    ],
    "children": [
      "jamie-bray"
    ]
  },
  "mary-kathleen-darling": {
    "name": "Mary Kathleen Darling",
    "facts": [],
    "parents": [],
    "spouses": [
      "harry-layton-bray"
    ],
    "children": [
      "jamie-bray"
    ]
  },
  "lorna-bray": {
    "name": "Lorna Bray",
    "facts": [],
    "parents": [
      "nora-eileen-mainguy",
      "vivian-morcom-bray"
    ],
    "spouses": [],
    "children": []
  },
  "phyllis-bray": {
    "name": "Phyllis Bray",
    "facts": [],
    "parents": [
      "nora-eileen-mainguy",
      "vivian-morcom-bray"
    ],
    "spouses": [],
    "children": []
  },
  "betty-mainguy": {
    "name": "Betty Mainguy Cole",
    "facts": [
      "Born about 1920 if identified correctly"
    ],
    "parents": [
      "clifford-mainguy",
      "mary-beatrice-loney"
    ],
    "spouses": [
      "j-cole"
    ],
    "children": [
      "robert-cole",
      "susan-cole"
    ],
    "notes": [
      "Probably Gertrude Elizabeth Mainguy, the daughter listed with Roy and Gladys. The family chart calls her Betty. The shared burial lot and Cole notices support the match. Betty was still living in May 2011."
    ],
    "sources": [
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      },
      {
        "label": "Ottawa census, 1931, lines 7–11",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-GQ53-DSV8"
      },
      {
        "label": "Rouses Point, June 1, 1922, lines 23–27",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-99DS-WLCK"
      },
      {
        "label": "Jack E. Cole’s obituary",
        "url": "https://www.mesaieux.com/genealogy/jack_cole"
      },
      {
        "label": "Robert Cole’s obituary",
        "url": "https://www.legacy.com/us/obituaries/legacyremembers/robert-cole-obituary?id=45588974"
      },
      {
        "label": "Frederick Cole’s 2011 notice",
        "url": "https://blairandson.com/tribute/details/3683/Frederick-Cole/obituary.html"
      }
    ]
  },
  "j-cole": {
    "name": "Jack Edward Cole",
    "facts": [
      "Born November 2, 1913",
      "Died August 25, 2008"
    ],
    "parents": [],
    "spouses": [
      "betty-mainguy"
    ],
    "children": [
      "robert-cole",
      "susan-cole"
    ],
    "sources": [
      {
        "label": "Jack E. Cole’s obituary",
        "url": "https://www.mesaieux.com/genealogy/jack_cole"
      },
      {
        "label": "Robert Cole’s obituary",
        "url": "https://www.legacy.com/us/obituaries/legacyremembers/robert-cole-obituary?id=45588974"
      },
      {
        "label": "Beechwood Cemetery",
        "url": "https://beechwood.cemsites.com/grave/1600391/"
      }
    ]
  },
  "roy-mainguy": {
    "name": "Roy Layton Mainguy",
    "facts": [
      "Born August 5, 1912 in Elbow, Saskatchewan",
      "Died 1963",
      "Buried at Beechwood Cemetery, Ottawa"
    ],
    "parents": [
      "clifford-mainguy",
      "mary-beatrice-loney"
    ],
    "spouses": [
      "norma-mainguy"
    ],
    "children": [],
    "notes": [
      "At age 22, Roy named his uncle Herbert in Fort Lauderdale as the person he intended to visit."
    ],
    "sources": [
      {
        "label": "Two watches, two clocks and the Mainguys of Vineland",
        "url": "/logbook/the-mainguys-of-vineland/"
      },
      {
        "label": "Saskatchewan birth index, registration 4397",
        "url": "https://www.ehealthsask.ca/residents/birth-marriage-death-certificates/genealogy"
      },
      {
        "label": "Glengarry News, August 16, 1912",
        "url": "https://www.glengarrycountyarchives.ca/Glengarry_pdf/The-Glengarry-News/1911-1920/1912/Aug/08-16-1912.pdf#page=4"
      },
      {
        "label": "Rouses Point, June 1, 1922, lines 23–27",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-99DS-WLCK"
      },
      {
        "label": "Ottawa census, 1931, lines 7–11",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-GQ53-DSV8"
      },
      {
        "label": "Detroit entry card, March 27, 1935",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-G5MV-9NV"
      },
      {
        "label": "Roy and Norma’s gravestone",
        "url": "https://www.findagrave.com/memorial/207495165/norma-mainguy#view-photo=200033475"
      }
    ],
    "relatives": [
      {
        "id": "patricia-ann-richardson",
        "relationship": "Reported daughter"
      }
    ]
  },
  "gladys-mainguy": {
    "name": "Gladys Irene Mainguy",
    "facts": [
      "Born April 4, 1922 in Ontario",
      "Died January 18, 2007",
      "Buried at Beechwood Cemetery, Section 37, Lot 34 SE"
    ],
    "parents": [
      "clifford-mainguy",
      "mary-beatrice-loney"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Eight weeks old when her family crossed at Rouses Point."
    ],
    "sources": [
      {
        "label": "Rouses Point, June 1, 1922, lines 23–27",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-99DS-WLCK"
      },
      {
        "label": "Ottawa census, 1931, lines 7–11",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-GQ53-DSV8"
      },
      {
        "label": "Beechwood Cemetery",
        "url": "https://beechwood.cemsites.com/grave/1593860/"
      },
      {
        "label": "Memorial index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:CKQ6-853Z"
      }
    ]
  },
  "constance-louise-mainguy": {
    "name": "Constance Louise Mainguy",
    "facts": [
      "Born 1917 in Toronto"
    ],
    "parents": [
      "herbert-layton-mainguy",
      "gwendolyn-louise-robins"
    ],
    "spouses": [
      "julian-wimberly"
    ],
    "children": [
      "harry-layton-wimberly"
    ],
    "sources": [
      {
        "label": "1921 Ottawa household",
        "url": "/records/mainguy/1921-canada-census-ottawa-mainguy.jpg"
      },
      {
        "label": "Rouses Point border manifest, front",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-front.pdf"
      },
      {
        "label": "Rouses Point border manifest, reverse",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-back.pdf"
      },
      {
        "label": "Herbert’s railway landing entry, December 27, 1921",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-89D9-43DP"
      },
      {
        "label": "Miami Daily News, July 13, 1936, “Broward Highway Death Is Queried”",
        "url": "https://21stbattalion.ca/photosmn/mainguy_hl-obit.jpg"
      }
    ],
    "notes": [
      "The 1921 census places Constance and Robert with their parents and their aunt Maud at 201 Waverley in Ottawa. The border manifest lists the five together on their way to Vineland, New Jersey. Their father’s landing entry dates the crossing at Rouses Point to December 27, 1921."
    ]
  },
  "julian-wimberly": {
    "name": "Julian Wimberly",
    "facts": [
      "Born 1910 in Wellborn. Fla.",
      "Married 1936",
      "Died 1981"
    ],
    "parents": [],
    "spouses": [
      "constance-louise-mainguy"
    ],
    "children": [
      "harry-layton-wimberly"
    ]
  },
  "robert-samuel-anstruther-mainguy": {
    "name": "Robert Samuel Anstruther Mainguy",
    "facts": [
      "Born December 16, 1918 in Toronto",
      "Died December 15, 1993"
    ],
    "notes": [
      "Arrived in Oakland Park in 1933 and began working at Tarpon Electric at age 15.",
      "Served in the U.S. Army Signal Corps in Europe during World War II and received the Bronze Star for his participation in the D-Day invasion.",
      "Founded R.S. Mainguy Electric after returning to Oakland Park in 1945 and owned the company until 1985.",
      "Lauderdale Memorial Park lists Robert S. Mainguy in section 41, Circle 2. Both dates match his birth and death dates.",
      "Southern Bell listed Robert at 400 SW 2nd Street in August 1951. His March 1961 advertisement gave 699 NE 21st Street as the address of his electrical business.",
      "The 1921 census places Constance and Robert with their parents and their aunt Maud at 201 Waverley in Ottawa. The border manifest lists the five together on their way to Vineland, New Jersey. Their father’s landing entry dates the crossing at Rouses Point to December 27, 1921."
    ],
    "source": {
      "label": "Sun-Sentinel profile",
      "url": "https://www.sun-sentinel.com/1993/12/19/robert-mainguy-60-year/"
    },
    "parents": [
      "herbert-layton-mainguy",
      "gwendolyn-louise-robins"
    ],
    "spouses": [
      "willa-belle-delegal"
    ],
    "children": [
      "linda-mainguy",
      "brenda-mainguy",
      "susan-mainguy"
    ],
    "sources": [
      {
        "label": "Lauderdale Memorial Park cemetery transcription, M surnames",
        "url": "https://www.learnwebskills.com/browardcem/lauderdalem.htm"
      },
      {
        "label": "Southern Bell directories, Library of Congress",
        "url": "https://www.loc.gov/item/usteledirec06906/"
      },
      {
        "label": "The Voice, March 31, 1961, p. 24",
        "url": "/records/mainguy/voice-1961-03-31-page-24.pdf"
      },
      {
        "label": "1921 Ottawa household",
        "url": "/records/mainguy/1921-canada-census-ottawa-mainguy.jpg"
      },
      {
        "label": "Rouses Point border manifest, front",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-front.pdf"
      },
      {
        "label": "Rouses Point border manifest, reverse",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-back.pdf"
      },
      {
        "label": "Herbert’s railway landing entry, December 27, 1921",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-89D9-43DP"
      },
      {
        "label": "Miami Daily News, July 13, 1936, “Broward Highway Death Is Queried”",
        "url": "https://21stbattalion.ca/photosmn/mainguy_hl-obit.jpg"
      }
    ]
  },
  "willa-belle-delegal": {
    "name": "Willa Belle Delegal",
    "facts": [
      "Born 1924 in Oakland Park, Fla",
      "Married 1945"
    ],
    "parents": [],
    "spouses": [
      "robert-samuel-anstruther-mainguy"
    ],
    "children": [
      "linda-mainguy",
      "brenda-mainguy",
      "susan-mainguy"
    ],
    "notes": [
      "The cemetery transcription lists Willa D. Mainguy in the same section and circle as Robert, with dates June 24, 1923 and May 21, 2001. The birth year differs from the family chart’s 1924."
    ],
    "sources": [
      {
        "label": "Lauderdale Memorial Park cemetery transcription, M surnames",
        "url": "https://www.learnwebskills.com/browardcem/lauderdalem.htm"
      }
    ]
  },
  "phyllis-maude-mainguy": {
    "name": "Phyllis Maude Mainguy",
    "facts": [
      "Born 1922 in Vineland, N.J."
    ],
    "parents": [
      "herbert-layton-mainguy",
      "gwendolyn-louise-robins"
    ],
    "spouses": [
      "richard-christian"
    ],
    "children": [
      "herbert-christian",
      "richard-christian-2",
      "gwendolyn-christian",
      "holden-christian",
      "robert-christian",
      "raymond-christian"
    ],
    "sources": [
      {
        "label": "Miami Daily News, July 13, 1936, “Broward Highway Death Is Queried”",
        "url": "https://21stbattalion.ca/photosmn/mainguy_hl-obit.jpg"
      }
    ]
  },
  "richard-christian": {
    "name": "Richard Christian",
    "facts": [
      "Born 1921 in Deerfield Beach, Fla.",
      "Married 1940",
      "Died 1970 in Ft. Lauderdale, Fla."
    ],
    "parents": [],
    "spouses": [
      "phyllis-maude-mainguy"
    ],
    "children": [
      "herbert-christian",
      "richard-christian-2",
      "gwendolyn-christian",
      "holden-christian",
      "robert-christian",
      "raymond-christian"
    ]
  },
  "dorothy-louise-mainguy": {
    "name": "Dorothy Louise Mainguy",
    "facts": [
      "Born 1924 in Vineland, N.J."
    ],
    "parents": [
      "herbert-layton-mainguy",
      "gwendolyn-louise-robins"
    ],
    "spouses": [
      "william-hasenauer"
    ],
    "children": [
      "michael-hasenauer",
      "daniel-hasenauer",
      "timothy-hasenauer",
      "amy-hasenauer"
    ],
    "notes": [
      "Southern Bell listed Dorothy on East Pine Street in Oakland Park in its August 1947 and December 1948 directories."
    ],
    "sources": [
      {
        "label": "Southern Bell directories, Library of Congress",
        "url": "https://www.loc.gov/item/usteledirec06906/"
      },
      {
        "label": "Miami Daily News, July 13, 1936, “Broward Highway Death Is Queried”",
        "url": "https://21stbattalion.ca/photosmn/mainguy_hl-obit.jpg"
      }
    ]
  },
  "william-hasenauer": {
    "name": "William Hasenauer",
    "facts": [
      "Married 1947"
    ],
    "parents": [],
    "spouses": [
      "dorothy-louise-mainguy"
    ],
    "children": [
      "michael-hasenauer",
      "daniel-hasenauer",
      "timothy-hasenauer",
      "amy-hasenauer"
    ]
  },
  "holden-leonard-mainguy": {
    "name": "Holden Leonard Mainguy",
    "facts": [
      "Born 1928 in Sparrows Point, Maryland",
      "Died 1995 in Oakland Park, Florida"
    ],
    "parents": [
      "herbert-layton-mainguy",
      "gwendolyn-louise-robins"
    ],
    "spouses": [
      "hazel"
    ],
    "children": [
      "david-holden-mainguy",
      "robert-mainguy",
      "hazel-yvonne-mainguy"
    ],
    "notes": [
      "Lauderdale Memorial Park lists Holden L. Mainguy in section 34, Circle 2, with dates April 28, 1928 and February 1, 1995.",
      "Florida’s July 24, 1974 filing for Cypress Electric Co. lists Holden as president, director and registered agent and Hazel as secretary and director."
    ],
    "sources": [
      {
        "label": "Lauderdale Memorial Park cemetery transcription, M surnames",
        "url": "https://www.learnwebskills.com/browardcem/lauderdalem.htm"
      },
      {
        "label": "Florida Division of Corporations, document 455993 (transcription)",
        "url": "/records/mainguy/cypress-electric-455993.txt"
      },
      {
        "label": "Miami Daily News, July 13, 1936, “Broward Highway Death Is Queried”",
        "url": "https://21stbattalion.ca/photosmn/mainguy_hl-obit.jpg"
      }
    ]
  },
  "hazel": {
    "name": "Hazel Clanton",
    "facts": [
      "Born March 20, 1929 in Hahira, Georgia",
      "Married 1949",
      "Died May 9, 2022 in Oakland Park, Florida"
    ],
    "parents": [
      "henry-vasco-clanton",
      "thelma-clanton"
    ],
    "spouses": [
      "holden-leonard-mainguy"
    ],
    "children": [
      "david-holden-mainguy",
      "robert-mainguy",
      "hazel-yvonne-mainguy"
    ],
    "notes": [
      "At eleven Hazel lived with her parents and brothers on Boyett Road near Hahira. In 1948 and 1949 she and her father shared a Fort Lauderdale address.",
      "Florida’s July 24, 1974 filing for Cypress Electric Co. lists Holden as president, director and registered agent and Hazel as secretary and director.",
      "The August 1948 Fort Lauderdale telephone directory lists H. V. and Hazel at 93 Dr Kennedy Homes. By the December 1948 edition, both are listed at 920 SW 17th Street. The August 1949 edition repeats that address. Thelma does not appear in these entries."
    ],
    "sources": [
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Fort Lauderdale telephone directory, August 1948",
        "url": "https://www.loc.gov/resource/gdcmassbookdig.usteledirec06906/?sp=224"
      },
      {
        "label": "Fort Lauderdale telephone directory, August 1949",
        "url": "https://www.loc.gov/resource/gdcmassbookdig.usteledirec06906/?sp=469"
      },
      {
        "label": "Hazel Clanton Mainguy, Sun-Sentinel obituary",
        "url": "https://www.legacy.com/us/obituaries/sunsentinel/name/hazel-mainguy-obituary?id=34754034"
      },
      {
        "label": "Florida Division of Corporations, document 455993 (transcription)",
        "url": "/records/mainguy/cypress-electric-455993.txt"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      },
      {
        "label": "Fort Lauderdale telephone directories, searchable edition text",
        "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/usteledirec06906/usteledirec06906.text.txt"
      }
    ]
  },
  "john-herbert-layton-mainguy": {
    "name": "John Herbert Layton Mainguy",
    "facts": [
      "Born 1929 in Sparrows Point, Maryland",
      "Died 1999 in Fla."
    ],
    "parents": [
      "herbert-layton-mainguy",
      "gwendolyn-louise-robins"
    ],
    "spouses": [
      "alice-garner"
    ],
    "children": [
      "herbert-wayne-mainguy",
      "barbara-darienne-mainguy",
      "nancy-kirk-mainguy",
      "sandra-mccartney-mainguy"
    ],
    "notes": [
      "Layton served as a volunteer fire lieutenant and received a temporary appointment as constable in 1952. A 1979 state ethics opinion identifies him as Oakland Park’s mayor."
    ],
    "sources": [
      {
        "label": "Ruth Brenner’s Oakland Park history, p. 10",
        "url": "/records/mainguy/oakland-park-history-page-10.pdf"
      },
      {
        "label": "Florida State Archives, constable appointment",
        "url": "https://floridamemory.com/items/show/346876"
      },
      {
        "label": "Florida Commission on Ethics, opinion 79-46",
        "url": "https://www.ethics.state.fl.us/Documents/Opinions/79/CEO%2079-046.htm"
      },
      {
        "label": "Miami Daily News, July 13, 1936, “Broward Highway Death Is Queried”",
        "url": "https://21stbattalion.ca/photosmn/mainguy_hl-obit.jpg"
      }
    ]
  },
  "alice-garner": {
    "name": "Alice Garner",
    "facts": [
      "Born 1930 in Pampano Beach, Fla",
      "Married 1950"
    ],
    "parents": [],
    "spouses": [
      "john-herbert-layton-mainguy"
    ],
    "children": [
      "herbert-wayne-mainguy",
      "barbara-darienne-mainguy",
      "nancy-kirk-mainguy",
      "sandra-mccartney-mainguy"
    ]
  },
  "william-anstruther-mainguy-2": {
    "name": "William Anstruther Mainguy",
    "notes": [
      "The family tree records this child. An independent birth or death record has yet to be verified."
    ],
    "facts": [
      "Born and died in 1932, according to the family chart. Both dates await independent confirmation."
    ],
    "parents": [
      "herbert-layton-mainguy",
      "gwendolyn-louise-robins"
    ],
    "spouses": [],
    "children": []
  },
  "florence-gwen-mainguy": {
    "name": "Florence Gwen Mainguy",
    "notes": [
      "The family tree records this child. An independent birth or death record has yet to be verified."
    ],
    "facts": [
      "Born and died in 1932, according to the family chart. Both dates await independent confirmation."
    ],
    "parents": [
      "herbert-layton-mainguy",
      "gwendolyn-louise-robins"
    ],
    "spouses": [],
    "children": []
  },
  "sylvia-arlene-johnson": {
    "name": "Sylvia Arlene Johnson",
    "facts": [
      "Born 1934",
      "Married 1958 in Montreal, Que,"
    ],
    "parents": [],
    "spouses": [
      "william-neville-kilbourn-mainguy"
    ],
    "children": [
      "peter-william-mainguy",
      "robert-thomas-mainguy",
      "david-gregory-mainguy"
    ]
  },
  "william-neville-kilbourn-mainguy": {
    "name": "William Neville Kilbourn Mainguy",
    "facts": [
      "Born 1933 in Montreal, Quebec"
    ],
    "parents": [
      "william-francis-mainguy",
      "dorothy-ethel-neeve"
    ],
    "spouses": [
      "sylvia-arlene-johnson"
    ],
    "children": [
      "peter-william-mainguy",
      "robert-thomas-mainguy",
      "david-gregory-mainguy"
    ]
  },
  "myong-lan-baek": {
    "name": "Myong Lan Baek",
    "facts": [
      "Born in Pusan, S. Korea",
      "Married 1982 in Brussels, Belgium"
    ],
    "parents": [],
    "spouses": [
      "donald-neville-mainguy"
    ],
    "children": [
      "william-michael-mainguy"
    ]
  },
  "joan-patricia-anne-mainguy": {
    "name": "Joan Patricia Anne Mainguy",
    "facts": [
      "Born 1939"
    ],
    "parents": [
      "william-francis-mainguy",
      "dorothy-ethel-neeve"
    ],
    "spouses": [
      "henk-westra"
    ],
    "children": [
      "fredrik-westra"
    ]
  },
  "henk-westra": {
    "name": "Henk Westra",
    "facts": [
      "Born 1935",
      "Married 1972 in Montreal, Que,"
    ],
    "parents": [],
    "spouses": [
      "joan-patricia-anne-mainguy"
    ],
    "children": [
      "fredrik-westra"
    ]
  },
  "debra-anne-scholes": {
    "name": "Debra Anne Scholes",
    "facts": [],
    "parents": [],
    "spouses": [
      "george-r-kirby-mainguy"
    ],
    "children": [
      "morgan-mainguy"
    ]
  },
  "george-r-kirby-mainguy": {
    "name": "George R. Kirby Mainguy",
    "facts": [
      "Born 1947"
    ],
    "parents": [
      "robert-edgeworth-mainguy",
      "caroline-ella-mackenzie"
    ],
    "spouses": [
      "debra-anne-scholes",
      "kathryn-small"
    ],
    "children": [
      "morgan-mainguy",
      "christian-mainguy",
      "merideth-mainguy"
    ]
  },
  "kathryn-small": {
    "name": "Kathryn Small",
    "facts": [
      "Married 1968"
    ],
    "parents": [],
    "spouses": [
      "george-r-kirby-mainguy"
    ],
    "children": [
      "christian-mainguy",
      "merideth-mainguy"
    ]
  },
  "philip-n-ross-mainguy": {
    "name": "Philip N. Ross Mainguy",
    "facts": [
      "Born 1948",
      "Died 1974"
    ],
    "parents": [
      "robert-edgeworth-mainguy",
      "caroline-ella-mackenzie"
    ],
    "spouses": [],
    "children": []
  },
  "carolyn-elizabeth-mainguy": {
    "name": "Carolyn Elizabeth Mainguy",
    "facts": [
      "Born 1950"
    ],
    "parents": [
      "robert-edgeworth-mainguy",
      "caroline-ella-mackenzie"
    ],
    "spouses": [
      "michael-campbell"
    ],
    "children": [
      "julie-emma-campbell",
      "jeffrey-robert-campbell",
      "allison-elizabeth-campbell"
    ]
  },
  "michael-campbell": {
    "name": "Michael Campbell",
    "facts": [
      "Born 1947",
      "Married 1971"
    ],
    "parents": [],
    "spouses": [
      "carolyn-elizabeth-mainguy"
    ],
    "children": [
      "julie-emma-campbell",
      "jeffrey-robert-campbell",
      "allison-elizabeth-campbell"
    ]
  },
  "charles-alex-pope": {
    "name": "Charles Alex Pope",
    "facts": [
      "Born 1946 in Winnipeg"
    ],
    "parents": [
      "charles-pope-3",
      "ruth-mackenzie"
    ],
    "spouses": [],
    "children": []
  },
  "eric-steele": {
    "name": "Eric Steele",
    "facts": [],
    "parents": [
      "clarence-e-y-steele"
    ],
    "spouses": [],
    "children": []
  },
  "jamie-bray": {
    "name": "Jamie Bray",
    "facts": [],
    "parents": [
      "harry-layton-bray",
      "mary-kathleen-darling"
    ],
    "spouses": [
      "elisabeth-elias"
    ],
    "children": []
  },
  "robert-cole": {
    "name": "Robert Cole",
    "facts": [
      "Born October 31, 1958",
      "Died February 28, 2009 in Jamaica"
    ],
    "parents": [
      "betty-mainguy",
      "j-cole"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Bob worked in banking and later in Ottawa real estate. His son was also his business partner."
    ],
    "sources": [
      {
        "label": "Robert Cole’s obituary",
        "url": "https://www.legacy.com/us/obituaries/legacyremembers/robert-cole-obituary?id=45588974"
      },
      {
        "label": "Beechwood Cemetery",
        "url": "https://beechwood.cemsites.com/grave/1589654/"
      }
    ]
  },
  "harry-layton-wimberly": {
    "name": "Harry Layton Wimberly",
    "facts": [],
    "parents": [
      "constance-louise-mainguy",
      "julian-wimberly"
    ],
    "spouses": [],
    "children": []
  },
  "linda-mainguy": {
    "name": "Linda Mainguy",
    "facts": [
      "Born 1950 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "robert-samuel-anstruther-mainguy",
      "willa-belle-delegal"
    ],
    "spouses": [
      "michael-trent"
    ],
    "children": []
  },
  "herbert-christian": {
    "name": "Herbert Christian",
    "facts": [
      "Born 1940"
    ],
    "parents": [
      "phyllis-maude-mainguy",
      "richard-christian"
    ],
    "spouses": [],
    "children": []
  },
  "michael-hasenauer": {
    "name": "Michael Hasenauer",
    "facts": [
      "Born 1953"
    ],
    "parents": [
      "dorothy-louise-mainguy",
      "william-hasenauer"
    ],
    "spouses": [],
    "children": []
  },
  "david-holden-mainguy": {
    "name": "David Holden Mainguy",
    "facts": [
      "Born 1953 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "holden-leonard-mainguy",
      "hazel"
    ],
    "spouses": [
      "terry-creel"
    ],
    "children": [
      "bradley-mainguy",
      "timothy-mainguy",
      "lauren-mainguy",
      "jonathan-mainguy",
      "michael-mainguy",
      "elizabeth-mainguy",
      "marshall-mainguy",
      "david-paul-mainguy",
      "margaret-mainguy",
      "benjamin-mainguy"
    ],
    "notes": [
      "Attended Florida State University, according to Jonathan Mainguy."
    ]
  },
  "terry-creel": {
    "name": "Terri Creel",
    "facts": [
      "Born 1955 in Florida",
      "Married 1977"
    ],
    "parents": [
      "claude-ray-creel",
      "dorothy-nan-johnson"
    ],
    "spouses": [
      "david-holden-mainguy"
    ],
    "children": [
      "bradley-mainguy",
      "timothy-mainguy",
      "lauren-mainguy",
      "jonathan-mainguy",
      "michael-mainguy",
      "elizabeth-mainguy",
      "marshall-mainguy",
      "david-paul-mainguy",
      "margaret-mainguy",
      "benjamin-mainguy"
    ],
    "sources": [
      {
        "label": "Claude Ray Creel’s obituary",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      },
      {
        "label": "Claude Ray Creel obituary, Northwest Florida Daily News",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      }
    ],
    "birthOrder": 3,
    "notes": [
      "Attended Florida State University, according to Jonathan Mainguy."
    ]
  },
  "robert-mainguy": {
    "name": "Robert Mainguy",
    "facts": [
      "Born 1959 in Fort Lauderdale, Florida"
    ],
    "parents": [
      "holden-leonard-mainguy",
      "hazel"
    ],
    "spouses": [
      "susan-burton"
    ],
    "children": [
      "amanda-mainguy",
      "emily-mainguy",
      "christopher-mainguy"
    ]
  },
  "susan-burton": {
    "name": "Susan Burton",
    "facts": [
      "Born 1958",
      "Married 1985"
    ],
    "parents": [],
    "spouses": [
      "robert-mainguy"
    ],
    "children": [
      "amanda-mainguy",
      "emily-mainguy",
      "christopher-mainguy"
    ]
  },
  "hazel-yvonne-mainguy": {
    "name": "Hazel Yvonne Mainguy",
    "facts": [
      "Born 1950 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "holden-leonard-mainguy",
      "hazel"
    ],
    "spouses": [
      "russell-w-lammer"
    ],
    "children": [
      "matthew-russell-lammer",
      "rebecca-yvonne-lammer"
    ]
  },
  "russell-w-lammer": {
    "name": "Russell W. Lammer",
    "facts": [
      "Born 1950 in New Haven, CT",
      "Married 04 Dec 1971 in Ft. Lauderdale, Fla"
    ],
    "parents": [],
    "spouses": [
      "hazel-yvonne-mainguy"
    ],
    "children": [
      "matthew-russell-lammer",
      "rebecca-yvonne-lammer"
    ]
  },
  "herbert-wayne-mainguy": {
    "name": "Herbert Wayne Mainguy",
    "facts": [
      "Born 1950 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "john-herbert-layton-mainguy",
      "alice-garner"
    ],
    "spouses": [
      "barbara-berry"
    ],
    "children": [
      "dianne-forte-mainguy",
      "brittaney-mainguy"
    ]
  },
  "barbara-berry": {
    "name": "Barbara Berry",
    "facts": [
      "Born in Ohio",
      "Married 1976"
    ],
    "parents": [],
    "spouses": [
      "herbert-wayne-mainguy"
    ],
    "children": [
      "dianne-forte-mainguy",
      "brittaney-mainguy"
    ]
  },
  "barbara-darienne-mainguy": {
    "name": "Barbara Darienne Mainguy",
    "facts": [
      "Born 1952 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "john-herbert-layton-mainguy",
      "alice-garner"
    ],
    "spouses": [
      "eric-crosier"
    ],
    "children": [
      "cameron-fisher-crosier",
      "courtney-fisher-crosier"
    ]
  },
  "eric-crosier": {
    "name": "Eric Crosier",
    "facts": [
      "Born 1962 in Tampa",
      "Married 1995"
    ],
    "parents": [],
    "spouses": [
      "barbara-darienne-mainguy"
    ],
    "children": [
      "cameron-fisher-crosier",
      "courtney-fisher-crosier"
    ]
  },
  "nancy-kirk-mainguy": {
    "name": "Nancy Kirk Mainguy",
    "facts": [
      "Born 1959 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "john-herbert-layton-mainguy",
      "alice-garner"
    ],
    "spouses": [
      "russell-kirk"
    ],
    "children": [
      "matthew-kirk",
      "andrew-kirk"
    ]
  },
  "russell-kirk": {
    "name": "Russell Kirk",
    "facts": [
      "Born 1959 in Oscala, Fla",
      "Married 1982"
    ],
    "parents": [],
    "spouses": [
      "nancy-kirk-mainguy"
    ],
    "children": [
      "matthew-kirk",
      "andrew-kirk"
    ]
  },
  "sandra-mccartney-mainguy": {
    "name": "Sandra Mccartney Mainguy",
    "facts": [
      "Born 1964 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "john-herbert-layton-mainguy",
      "alice-garner"
    ],
    "spouses": [
      "clive-mccartney"
    ],
    "children": []
  },
  "clive-mccartney": {
    "name": "Clive Mccartney",
    "facts": [
      "Born 1962 in London, England",
      "Married 1995"
    ],
    "parents": [],
    "spouses": [
      "sandra-mccartney-mainguy"
    ],
    "children": []
  },
  "peter-william-mainguy": {
    "name": "Peter William Mainguy",
    "facts": [
      "Born 1961 in Montreal, Que,"
    ],
    "parents": [
      "sylvia-arlene-johnson",
      "william-neville-kilbourn-mainguy"
    ],
    "spouses": [
      "karen-anne-day"
    ],
    "children": [
      "skye-kyra-mainguy"
    ]
  },
  "karen-anne-day": {
    "name": "Karen Anne Day",
    "facts": [
      "Born 1963",
      "Married 1989 in Brussels, Belgium"
    ],
    "parents": [],
    "spouses": [
      "peter-william-mainguy"
    ],
    "children": [
      "skye-kyra-mainguy"
    ]
  },
  "robert-thomas-mainguy": {
    "name": "Robert Thomas Mainguy",
    "facts": [
      "Born 1963 in Montreal, Que,"
    ],
    "parents": [
      "sylvia-arlene-johnson",
      "william-neville-kilbourn-mainguy"
    ],
    "spouses": [
      "simone-de-graag"
    ],
    "children": [
      "thomas-sean-igor-mainguy",
      "solenne-martina-yulia-mainguy"
    ]
  },
  "simone-de-graag": {
    "name": "Simone De Graag",
    "facts": [
      "Born 1962",
      "Married 1990 in Netherlands"
    ],
    "parents": [],
    "spouses": [
      "robert-thomas-mainguy"
    ],
    "children": [
      "thomas-sean-igor-mainguy",
      "solenne-martina-yulia-mainguy"
    ]
  },
  "david-gregory-mainguy": {
    "name": "David Gregory Mainguy",
    "facts": [
      "Born 1965 in Montreal, Que,"
    ],
    "parents": [
      "sylvia-arlene-johnson",
      "william-neville-kilbourn-mainguy"
    ],
    "spouses": [
      "sarah-byfield"
    ],
    "children": [
      "luc-tigran-mainguy",
      "nicholas-tavit-mainguy"
    ]
  },
  "sarah-byfield": {
    "name": "Sarah Byfield",
    "facts": [
      "Born 1966",
      "Married 1988 in USA"
    ],
    "parents": [],
    "spouses": [
      "david-gregory-mainguy"
    ],
    "children": [
      "luc-tigran-mainguy",
      "nicholas-tavit-mainguy"
    ]
  },
  "william-michael-mainguy": {
    "name": "William Michael Mainguy",
    "facts": [
      "Born 1984 in Brussels, Belgium"
    ],
    "parents": [
      "donald-neville-mainguy",
      "myong-lan-baek"
    ],
    "spouses": [],
    "children": []
  },
  "fredrik-westra": {
    "name": "Fredrik Westra",
    "facts": [
      "Born 1975"
    ],
    "parents": [
      "joan-patricia-anne-mainguy",
      "henk-westra"
    ],
    "spouses": [],
    "children": [
      "test-westra"
    ]
  },
  "morgan-mainguy": {
    "name": "Morgan Mainguy",
    "facts": [
      "Born 1985"
    ],
    "parents": [
      "debra-anne-scholes",
      "george-r-kirby-mainguy"
    ],
    "spouses": [],
    "children": []
  },
  "christian-mainguy": {
    "name": "Christian Mainguy",
    "facts": [
      "Born 1971"
    ],
    "parents": [
      "george-r-kirby-mainguy",
      "kathryn-small"
    ],
    "spouses": [],
    "children": []
  },
  "julie-emma-campbell": {
    "name": "Julie Emma Campbell",
    "facts": [
      "Born 1972"
    ],
    "parents": [
      "carolyn-elizabeth-mainguy",
      "michael-campbell"
    ],
    "spouses": [
      "brett-david-massey"
    ],
    "children": [
      "jordan-alex-massey",
      "dylan-campbell-massey"
    ]
  },
  "brett-david-massey": {
    "name": "Brett David Massey",
    "facts": [
      "Married 17 Jun 2000"
    ],
    "parents": [],
    "spouses": [
      "julie-emma-campbell"
    ],
    "children": [
      "jordan-alex-massey",
      "dylan-campbell-massey"
    ]
  },
  "jeffrey-robert-campbell": {
    "name": "Jeffrey Robert Campbell",
    "facts": [
      "Born 1974"
    ],
    "parents": [
      "carolyn-elizabeth-mainguy",
      "michael-campbell"
    ],
    "spouses": [],
    "children": []
  },
  "allison-elizabeth-campbell": {
    "name": "Allison Elizabeth Campbell",
    "facts": [
      "Born 1980"
    ],
    "parents": [
      "carolyn-elizabeth-mainguy",
      "michael-campbell"
    ],
    "spouses": [],
    "children": []
  },
  "elisabeth-elias": {
    "name": "Elisabeth Elias",
    "facts": [
      "Married 1981"
    ],
    "parents": [],
    "spouses": [
      "jamie-bray"
    ],
    "children": []
  },
  "susan-cole": {
    "name": "Susan Cole",
    "facts": [],
    "parents": [
      "betty-mainguy",
      "j-cole"
    ],
    "spouses": [
      "pat-allen"
    ],
    "children": []
  },
  "michael-trent": {
    "name": "Michael Trent",
    "facts": [
      "Married 1969"
    ],
    "parents": [],
    "spouses": [
      "linda-mainguy"
    ],
    "children": []
  },
  "richard-christian-2": {
    "name": "Richard Christian",
    "facts": [
      "Born 1942"
    ],
    "parents": [
      "phyllis-maude-mainguy",
      "richard-christian"
    ],
    "spouses": [],
    "children": []
  },
  "daniel-hasenauer": {
    "name": "Daniel Hasenauer",
    "facts": [
      "Born 1956"
    ],
    "parents": [
      "dorothy-louise-mainguy",
      "william-hasenauer"
    ],
    "spouses": [],
    "children": []
  },
  "bradley-mainguy": {
    "name": "Bradley Mainguy",
    "facts": [
      "Born 1981 in Winston-Salem, North Carolina"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "amanda-mainguy": {
    "name": "Amanda Mainguy",
    "facts": [
      "Born 1990"
    ],
    "parents": [
      "robert-mainguy",
      "susan-burton"
    ],
    "spouses": [],
    "children": []
  },
  "matthew-russell-lammer": {
    "name": "Matthew Russell Lammer",
    "facts": [
      "Born 1974 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "hazel-yvonne-mainguy",
      "russell-w-lammer"
    ],
    "spouses": [
      "christine-sylvia-chiavari"
    ],
    "children": []
  },
  "dianne-forte-mainguy": {
    "name": "Dianne Forte Mainguy",
    "facts": [
      "Born 1968"
    ],
    "parents": [
      "herbert-wayne-mainguy",
      "barbara-berry"
    ],
    "spouses": [
      "robert-forte"
    ],
    "children": []
  },
  "cameron-fisher-crosier": {
    "name": "Cameron Fisher Crosier",
    "facts": [
      "Born 1984"
    ],
    "parents": [
      "barbara-darienne-mainguy",
      "eric-crosier"
    ],
    "spouses": [],
    "children": []
  },
  "matthew-kirk": {
    "name": "Matthew Kirk",
    "facts": [
      "Born 1985"
    ],
    "parents": [
      "nancy-kirk-mainguy",
      "russell-kirk"
    ],
    "spouses": [],
    "children": []
  },
  "skye-kyra-mainguy": {
    "name": "Skye Kyra Mainguy",
    "facts": [
      "Born 1992"
    ],
    "parents": [
      "peter-william-mainguy",
      "karen-anne-day"
    ],
    "spouses": [],
    "children": []
  },
  "thomas-sean-igor-mainguy": {
    "name": "Thomas Sean Igor Mainguy",
    "facts": [
      "Born 1995"
    ],
    "parents": [
      "robert-thomas-mainguy",
      "simone-de-graag"
    ],
    "spouses": [],
    "children": []
  },
  "luc-tigran-mainguy": {
    "name": "Luc Tigran Mainguy",
    "facts": [
      "Born 1997"
    ],
    "parents": [
      "david-gregory-mainguy",
      "sarah-byfield"
    ],
    "spouses": [],
    "children": []
  },
  "test-westra": {
    "name": "Test Westra",
    "facts": [],
    "parents": [
      "fredrik-westra"
    ],
    "spouses": [],
    "children": []
  },
  "merideth-mainguy": {
    "name": "Merideth Mainguy",
    "facts": [
      "Born 1974"
    ],
    "parents": [
      "george-r-kirby-mainguy",
      "kathryn-small"
    ],
    "spouses": [],
    "children": []
  },
  "jordan-alex-massey": {
    "name": "Jordan Alex Massey",
    "facts": [
      "Born 29 Jun 2001"
    ],
    "parents": [
      "julie-emma-campbell",
      "brett-david-massey"
    ],
    "spouses": [],
    "children": []
  },
  "pat-allen": {
    "name": "Pat Allen",
    "facts": [],
    "parents": [],
    "spouses": [
      "susan-cole"
    ],
    "children": []
  },
  "brenda-mainguy": {
    "name": "Brenda Mainguy",
    "facts": [
      "Born 1952 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "robert-samuel-anstruther-mainguy",
      "willa-belle-delegal"
    ],
    "spouses": [
      "tripp-binford"
    ],
    "children": []
  },
  "gwendolyn-christian": {
    "name": "Gwendolyn Christian",
    "facts": [
      "Born 1945"
    ],
    "parents": [
      "phyllis-maude-mainguy",
      "richard-christian"
    ],
    "spouses": [],
    "children": []
  },
  "timothy-hasenauer": {
    "name": "Timothy Hasenauer",
    "facts": [
      "Born 1957"
    ],
    "parents": [
      "dorothy-louise-mainguy",
      "william-hasenauer"
    ],
    "spouses": [],
    "children": []
  },
  "timothy-mainguy": {
    "name": "Timothy Mainguy",
    "facts": [
      "Born 1981 in Winston-Salem, North Carolina"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "emily-mainguy": {
    "name": "Emily Mainguy",
    "facts": [
      "Born 1996"
    ],
    "parents": [
      "robert-mainguy",
      "susan-burton"
    ],
    "spouses": [],
    "children": []
  },
  "christine-sylvia-chiavari": {
    "name": "Christine Sylvia Chiavari",
    "facts": [
      "Married 01 Jun 2002"
    ],
    "parents": [],
    "spouses": [
      "matthew-russell-lammer"
    ],
    "children": []
  },
  "robert-forte": {
    "name": "Robert Forte",
    "facts": [
      "Born 1951 in New York"
    ],
    "parents": [],
    "spouses": [
      "dianne-forte-mainguy"
    ],
    "children": []
  },
  "courtney-fisher-crosier": {
    "name": "Courtney Fisher Crosier",
    "facts": [
      "Born 1986"
    ],
    "parents": [
      "barbara-darienne-mainguy",
      "eric-crosier"
    ],
    "spouses": [],
    "children": []
  },
  "andrew-kirk": {
    "name": "Andrew Kirk",
    "facts": [
      "Born 1989"
    ],
    "parents": [
      "nancy-kirk-mainguy",
      "russell-kirk"
    ],
    "spouses": [],
    "children": []
  },
  "solenne-martina-yulia-mainguy": {
    "name": "Solenne Martina Yulia Mainguy",
    "facts": [
      "Born 1996"
    ],
    "parents": [
      "robert-thomas-mainguy",
      "simone-de-graag"
    ],
    "spouses": [],
    "children": []
  },
  "nicholas-tavit-mainguy": {
    "name": "Nicholas Tavit Mainguy",
    "facts": [
      "Born 2000"
    ],
    "parents": [
      "david-gregory-mainguy",
      "sarah-byfield"
    ],
    "spouses": [],
    "children": []
  },
  "dylan-campbell-massey": {
    "name": "Dylan Campbell Massey",
    "facts": [
      "Born 2003"
    ],
    "parents": [
      "julie-emma-campbell",
      "brett-david-massey"
    ],
    "spouses": [],
    "children": []
  },
  "tripp-binford": {
    "name": "Tripp Binford",
    "facts": [
      "Born 1950",
      "Married 1972"
    ],
    "parents": [],
    "spouses": [
      "brenda-mainguy"
    ],
    "children": []
  },
  "holden-christian": {
    "name": "Holden Christian",
    "facts": [
      "Born 1948"
    ],
    "parents": [
      "phyllis-maude-mainguy",
      "richard-christian"
    ],
    "spouses": [],
    "children": []
  },
  "amy-hasenauer": {
    "name": "Amy Hasenauer",
    "facts": [
      "Born 1963"
    ],
    "parents": [
      "dorothy-louise-mainguy",
      "william-hasenauer"
    ],
    "spouses": [],
    "children": []
  },
  "lauren-mainguy": {
    "name": "Lauren Mainguy",
    "facts": [
      "Born 1984 in Winston-Salem, North Carolina"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "christopher-mainguy": {
    "name": "Christopher Mainguy",
    "facts": [
      "Born 1997"
    ],
    "parents": [
      "robert-mainguy",
      "susan-burton"
    ],
    "spouses": [],
    "children": []
  },
  "rebecca-yvonne-lammer": {
    "name": "Rebecca Yvonne Lammer",
    "facts": [
      "Born 1980 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "hazel-yvonne-mainguy",
      "russell-w-lammer"
    ],
    "spouses": [],
    "children": []
  },
  "brittaney-mainguy": {
    "name": "Brittaney Mainguy",
    "facts": [
      "Born 1991"
    ],
    "parents": [
      "herbert-wayne-mainguy",
      "barbara-berry"
    ],
    "spouses": [],
    "children": []
  },
  "susan-mainguy": {
    "name": "Susan Mainguy",
    "facts": [
      "Born 1956 in Ft. Lauderdale, Fla."
    ],
    "parents": [
      "robert-samuel-anstruther-mainguy",
      "willa-belle-delegal"
    ],
    "spouses": [
      "ed-long"
    ],
    "children": []
  },
  "robert-christian": {
    "name": "Robert Christian",
    "facts": [
      "Born 1943"
    ],
    "parents": [
      "phyllis-maude-mainguy",
      "richard-christian"
    ],
    "spouses": [],
    "children": []
  },
  "jonathan-mainguy": {
    "name": "Jonathan Seth Mainguy",
    "facts": [
      "Born November 15, 1985 in Winston-Salem, North Carolina"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [
      "leah-williams"
    ],
    "children": [
      "seth-mainguy",
      "cora-cora-beth-elizabeth-mainguy",
      "deacon-ray-mainguy",
      "ezekiel-jay-mainguy"
    ],
    "notes": [
      "Jonathan and Leah met at Liberty University. Their birth dates and university connection were supplied by Jonathan."
    ]
  },
  "ed-long": {
    "name": "Ed Long",
    "facts": [
      "Married 1982 in Georgia"
    ],
    "parents": [],
    "spouses": [
      "susan-mainguy"
    ],
    "children": []
  },
  "raymond-christian": {
    "name": "Raymond Christian",
    "facts": [
      "Born 1949"
    ],
    "parents": [
      "phyllis-maude-mainguy",
      "richard-christian"
    ],
    "spouses": [],
    "children": []
  },
  "michael-mainguy": {
    "name": "Michael Mainguy",
    "facts": [
      "Born 1988 in Delray Beach, Florida"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "elizabeth-mainguy": {
    "name": "Elizabeth Mainguy",
    "facts": [
      "Born 1990 in Plantation, Florida"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "marshall-mainguy": {
    "name": "Marshall Mainguy",
    "facts": [
      "Born 1992 in Plantation, Florida"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "david-paul-mainguy": {
    "name": "David Paul Mainguy",
    "facts": [
      "Born 1993 in Plantation, Florida"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "margaret-mainguy": {
    "name": "Margaret Mainguy",
    "facts": [
      "Born 1994 in Plantation, Florida"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "benjamin-mainguy": {
    "name": "Benjamin Mainguy",
    "facts": [
      "Born 1996 in Plantation, Florida"
    ],
    "parents": [
      "david-holden-mainguy",
      "terry-creel"
    ],
    "spouses": [],
    "children": []
  },
  "leah-williams": {
    "name": "Leah Elizabeth Williams Mainguy",
    "facts": [
      "Born January 26, 1987 in Philadelphia, Pennsylvania"
    ],
    "parents": [
      "dallas-williams-jr",
      "deborah-williams"
    ],
    "spouses": [
      "jonathan-mainguy"
    ],
    "children": [
      "seth-mainguy",
      "cora-cora-beth-elizabeth-mainguy",
      "deacon-ray-mainguy",
      "ezekiel-jay-mainguy"
    ],
    "sources": [
      {
        "label": "Nehemiah’s thesis dedication",
        "url": "https://trace.tennessee.edu/server/api/core/bitstreams/6e4818a1-3a45-44cc-bee1-a3ef51a5f52b/content#page=3"
      }
    ],
    "notes": [
      "Jonathan and Leah met at Liberty University. Their birth dates and university connection were supplied by Jonathan."
    ]
  },
  "george-lockman": {
    "name": "George Lockman",
    "facts": [],
    "notes": [
      "In March 1914 Herbert named George as his father and said George was born in Philadelphia and had died by then."
    ],
    "sources": [
      {
        "label": "Herbert’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-66B7-PLX"
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "herbert-lockman",
      "lydia-lockman",
      "edward-lockman",
      "william-lockman"
    ]
  },
  "martha-winters": {
    "name": "Martha Winters",
    "facts": [],
    "notes": [
      "In 1910 Martha was recorded as a widow, age 41, born in Pennsylvania. Lydia, Edward and Georgana lived with her in Philadelphia. In March 1914 her son Herbert said Martha was born in New Jersey and still lived in Philadelphia. Her birthplace remains uncertain."
    ],
    "sources": [
      {
        "label": "Martha’s household, 1910 Philadelphia census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MG85-88Y"
      },
      {
        "label": "Herbert’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-66B7-PLX"
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "herbert-lockman",
      "lydia-lockman",
      "edward-lockman",
      "william-lockman",
      "georgana-lockman"
    ]
  },
  "herbert-lockman": {
    "name": "Herbert Lockman",
    "facts": [
      "Born April 26, 1887 in Philadelphia",
      "Worked as a porter"
    ],
    "sources": [
      {
        "label": "Herbert’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-66B7-PLX"
      },
      {
        "label": "Philadelphia household, 1910",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MGZG-BHL"
      },
      {
        "label": "Philadelphia household, 1910",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MGZG-BHP"
      },
      {
        "label": "1940 Philadelphia census, 2310 North Camac Street, lines 47–49",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-1383/m-t0627-03731-00426.jpg"
      },
      {
        "label": "Herbert Lockman’s signed 1942 draft registration",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-DZWZ-64"
      },
      {
        "label": "1940 Philadelphia census, sheet 9B",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G9MT-B6MK"
      }
    ],
    "parents": [
      "george-lockman",
      "martha-winters"
    ],
    "spouses": [
      "nannie-lewis"
    ],
    "children": [
      "jennie-lockman",
      "bertha-lockman",
      "herbert-lockman-jr",
      "martha-lockman"
    ],
    "notes": [
      "The 1910 census records Blanche as Herbert’s wife. On his 1914 marriage application to Nannie Lewis, Herbert reported no prior marriage. The records agree on Herbert and Blanche’s household, while their civil marriage remains unresolved.",
      "Herbert, Nannie and Herbert’s granddaughter Vivian lived at 2310 North Camac Street in 1940. Herbert’s 1942 draft card still gives that address and names Nannie as his contact.",
      "Herbert reported monthly rent of $20 for the North Camac Street house in the 1940 census.",
      "The 1940 census gave Herbert’s occupation as porter in a rug factory. He was seeking work when the census was taken and reported no paid work in 1939.",
      "On his 1914 marriage application Herbert described himself as a porter. He said his father George had been born in Philadelphia and had died, and his mother Martha Winters had been born in New Jersey and was living in Philadelphia."
    ]
  },
  "blanche-little": {
    "name": "Blanche Little",
    "facts": [
      "Born about 1887 in Pennsylvania according to the 1910 census."
    ],
    "sources": [
      {
        "label": "Philadelphia household, 1910",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MGZG-BHL"
      },
      {
        "label": "Bertha’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-R73"
      },
      {
        "label": "Pennsylvania 1913 death index, p. 279",
        "url": "https://www.phmc.state.pa.us/bah/dam/rg/di/r11_090_DeathIndexes/Death_1913/D-13%20K-L.pdf#page=279"
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "jennie-lockman",
      "bertha-lockman",
      "herbert-lockman-jr",
      "martha-lockman"
    ],
    "notes": [
      "The Philadelphia death index records Blanche Lockman on February 20, 1913 (certificate 21528). Her daughter Bertha later named her as Blanche Little."
    ]
  },
  "jennie-lockman": {
    "name": "Jennie Lockman",
    "facts": [],
    "sources": [
      {
        "label": "Philadelphia household, 1910",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MGZG-BHL"
      },
      {
        "label": "Vivian’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9Y-9HFQ"
      },
      {
        "label": "Herbert Lockman’s signed parental consent, August 16, 1923",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-GQ8"
      },
      {
        "label": "1920 Philadelphia household, Herbert, Jennie and Bertha",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MFT4-YZP"
      }
    ],
    "parents": [
      "herbert-lockman",
      "blanche-little"
    ],
    "spouses": [],
    "children": [
      "vivian-charlotte-lockman",
      "clifton-lockman"
    ],
    "notes": [
      "The 1910 and 1920 Philadelphia censuses place Jennie and her sister Bertha in Herbert Lockman’s household. Vivian’s Social Security record identifies Jennie as her mother."
    ]
  },
  "bertha-lockman": {
    "name": "Bertha Lockman",
    "facts": [
      "Born July 10, 1904 in Philadelphia according to her signed marriage application.",
      "Married Howard Smith on August 18, 1923 in Philadelphia."
    ],
    "sources": [
      {
        "label": "Bertha’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-R73"
      },
      {
        "label": "Herbert Lockman’s signed parental consent, August 16, 1923",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-GQ8"
      },
      {
        "label": "Signed marriage return, Philadelphia license 483280, image 413",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-RWV"
      }
    ],
    "parents": [
      "herbert-lockman",
      "blanche-little"
    ],
    "spouses": [
      "howard-smith-philadelphia"
    ],
    "children": [],
    "notes": [
      "Herbert Lockman signed the consent for his nineteen-year-old daughter on August 16. Bertha named her mother as Blanche Little. Two days later the minister, T. J. Goodall, signed the marriage return.",
      "On the 1923 application Bertha described her work as housework and her father’s occupation as helper. She gave Philadelphia as the birthplace of both parents."
    ]
  },
  "herbert-lockman-jr": {
    "name": "Herbert Lockman Jr.",
    "facts": [],
    "sources": [
      {
        "label": "Philadelphia household, 1910",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MGZG-BHL"
      }
    ],
    "parents": [
      "herbert-lockman",
      "blanche-little"
    ],
    "spouses": [],
    "children": []
  },
  "martha-lockman": {
    "name": "Martha Lockman",
    "facts": [
      "Died in infancy on December 2, 1912, in Philadelphia."
    ],
    "sources": [
      {
        "label": "Martha’s death record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JDRH-NB7"
      },
      {
        "label": "1910 household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MGZG-BHP"
      }
    ],
    "parents": [
      "herbert-lockman",
      "blanche-little"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Philadelphia death certificate index entry 26531 names Herbert and Blanche as her parents and gives December 5 as the burial date. The cemetery is indexed as Merion.",
      "Martha’s 1912 death entry gives the family address as rear 1431 Bainbridge Street in Ward 30, indexed as Baimbridge. The 1910 census had recorded her parents and siblings in Ward 36."
    ]
  },
  "william-bass": {
    "name": "William Bass",
    "facts": [],
    "sources": [
      {
        "label": "Vivian’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9Y-9HFQ"
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "vivian-charlotte-lockman"
    ]
  },
  "vivian-charlotte-lockman": {
    "name": "Vivian Charlotte Lockman",
    "facts": [
      "Born July 10, 1925. Social Security gives Philadelphia and the 1930 census gives New York.",
      "Married Dallas Williams in Philadelphia in 1949 (license 868079)",
      "Lived at 3323 West Cumberland Street in Strawberry Mansion",
      "Died September 30, 2004."
    ],
    "sources": [
      {
        "label": "Vivian’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9Y-9HFQ"
      },
      {
        "label": "Philadelphia marriage index, 1949",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6QNQ-M2L"
      },
      {
        "label": "Brooklyn household, 1930",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RZD-6QM"
      },
      {
        "label": "Photograph of Vivian Williams embracing her son Ronald Lockman at the San Francisco Presidio, November 1967",
        "url": "https://www.gettyimages.co.uk/detail/news-photo/emotional-moment-san-francisco-pvt-ronald-lockmans-face-is-news-photo/515099174"
      },
      {
        "label": "Lockman Defense Committee flyer announcing the November 12 rally and November 13 court-martial",
        "url": "https://www.crmvet.org/docs/671112_gi_draft_presidio.pdf"
      },
      {
        "label": "Film of Vivian with Ronald, 1967",
        "url": "https://diva.sfsu.edu/collections/sfbatv/bundles/241909"
      },
      {
        "label": "1950 Philadelphia census, ED 51-1375, sheet 7, household 80, lines 17–24 and supplemental questions for line 18",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "2006 Philadelphia deed, instrument 51374599",
        "url": "https://epayss.phila-records.com/web/document/DOCC51374599?search=DOCSEARCH1076S2"
      },
      {
        "label": "1949 manuscript groom index, Williams (Lockman) Dalles",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6Q47-8YL"
      },
      {
        "label": "Contemporary Guardian report, p. 8",
        "url": "https://digicoll.lib.berkeley.edu/record/206855/files/cubanc_16_1_01281278ta.pdf#page=8"
      },
      {
        "label": "Berkeley Barb, November 17, 1967, p. 5",
        "url": "https://s3.us-west-1.wasabisys.com/luminist/PR/BB_1967_11_17.pdf#page=5"
      },
      {
        "label": "Presidio rally handbill",
        "url": "https://www.crmvet.org/docs/671112_gi_draft_presidio.pdf"
      },
      {
        "label": "Cedar Rapids Gazette, May 18, 1968, p. 7",
        "url": "https://www.weather.gov/media/arx/May_15_1968/newspaper/cedarrapidsgazette/05181968page7.pdf"
      },
      {
        "label": "KPIX catalog, Vietnam Commencement, May 17, 1968",
        "url": "https://library.sfsu.edu/bata-db/vietnam-commencement"
      },
      {
        "label": "August 1967 Philadelphia telephone directory, Library of Congress",
        "url": "https://www.loc.gov/item/usteledirec08183/"
      },
      {
        "label": "1940 Philadelphia census, 2310 North Camac Street, lines 47–49",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-1383/m-t0627-03731-00426.jpg"
      },
      {
        "label": "Philadelphia property assessment for the Cumberland Street rowhouse",
        "url": "https://phl.carto.com/api/v2/sql?q=select%20location,building_code_description,frontage,year_built,year_built_estimate,number_of_bedrooms,total_livable_area%20from%20opa_properties_public%20where%20location=%273323%20W%20CUMBERLAND%20ST%27"
      },
      {
        "label": "Philadelphia recording index, mortgage and lender releases",
        "url": "https://phl.carto.com/api/v2/sql?q=SELECT%20document_id%2Cdocument_type%2Crecording_date%2Cgrantors%2Cgrantees%20FROM%20rtt_summary%20WHERE%20document_id%20IN%20%2850071032%2C50075334%2C51374601%2C51381493%29%20ORDER%20BY%20recording_date"
      },
      {
        "label": "July 1958 Philadelphia telephone directory, image 319",
        "url": "https://www.loc.gov/resource/gdcmassbookdig.usteledirec08129/?sp=319"
      },
      {
        "label": "1964 Philadelphia directory, Vivian C. Williams",
        "url": "https://www.loc.gov/resource/gdcmassbookdig.usteledirec08108/?sp=313"
      },
      {
        "label": "1965 Philadelphia directory, Vivian C. Williams",
        "url": "https://www.loc.gov/resource/gdcmassbookdig.usteledirec08112/?sp=314"
      },
      {
        "label": "1963 directory searchable text",
        "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/usteledirec08104/usteledirec08104.text.txt"
      },
      {
        "label": "1964",
        "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/usteledirec08108/usteledirec08108.text.txt"
      }
    ],
    "parents": [
      "william-bass",
      "jennie-lockman"
    ],
    "spouses": [
      "dallas-williams-sr"
    ],
    "children": [
      "walter-thomas-lockman",
      "ronald-lockman",
      "herbert-vivians-son",
      "dallas-williams-jr",
      "dennis-williams-son",
      "jennifer-williams-buttram",
      "verhonda-williams",
      "ann-graham-williams"
    ],
    "notes": [
      "The Philadelphia deed traces Vivian and Dallas’s joint ownership to November 8, 1957. Dallas’s 2006 deed identifies him as her surviving husband.",
      "Philadelphia’s 1949 bride and groom indexes pair Vivian Lockman with Dalles Williams under license 868079. In the 1950 census Vivian reported keeping house and living at the same North 13th Street address a year earlier. She had attended twelfth grade and reported that she had not completed it.",
      "The Guardian records Vivian speaking at the September 1967 Women Strike for Peace rally in Washington in support of her son Ronald.",
      "The Berkeley Barb quoted Vivian speaking outside the Presidio on November 12, 1967. The Lockman Defense Committee’s handbill announced that rally.",
      "In May 1968 Vivian accepted a certificate honoring Ronald at a Berkeley rally. The Cedar Rapids Gazette identified her by name in its report the next day.",
      "The August 1967 Philadelphia directory lists Dallas Williams and Ronald Williams at the family’s 3323 West Cumberland Street address with the same telephone number. The Dallas listing gives no generational suffix.",
      "In 1930 four-year-old Vivian lived in Brooklyn with Jennie and Clifton Lockman in Thomas Spenser’s household. The census describes Jennie as a housekeeper. Vivian’s Social Security record names her father as William Bass and also identifies her as Vivian Charlotte Bass.",
      "Her grandfather Herbert gave the information for the 1940 Philadelphia census. He identified Vivian, fourteen, as his granddaughter. She was attending school, had completed seventh grade and had lived at 2310 North Camac Street in both 1935 and 1940.",
      "In the supplemental questions on line 18, Vivian reported that both her parents were born in the United States. The form recorded their countries of birth.",
      "Dallas and Vivian’s Cumberland Street home was a two-story masonry rowhouse. Philadelphia estimates that it was built in 1915. The July 1958 directory lists “Williams Dalles Mrs” at the house, probably Vivian under her husband’s name.",
      "Philadelphia recorded a mortgage in both spouses’ names on April 26, 2000. The February 2006 entries bearing Vivian’s name record lenders releasing claims after her death.",
      "Vivian applied for Social Security in September 1943. The record lists Philadelphia as her residence and gives Vivian Charlotte Bass as another name, without dating her use of that surname.",
      "A photograph and KTVU news footage show Vivian embracing her son Ronald after his San Francisco court-martial on November 13, 1967. The photograph’s caption identifies his fiancée Lynette Polk at left.",
      "The August 1964 and 1965 Philadelphia telephone directories list her as Vivian C. Williams at 3323 West Cumberland Street. Dallas appears at the same address and telephone number in 1965.",
      "The family identifies Walter, Ronald and Herbert as Vivian’s sons from an earlier relationship. They lived with Vivian and Dallas in the 1950 census. Their biological father remains unidentified. The family identifies Dallas Jr. as the eldest child of Vivian and Dallas together.",
      "The 1963 and 1964 directories list Ronald Williams and Walter L. Williams at the Cumberland Street house with the same telephone number. The directory leaves Walter’s relationship to Ronald unstated.",
      "On the 1950 census Vivian reported no paid work or personal income in 1949. The enumerator left the household income fields blank.",
      "The 1950 census asked Vivian and her one-year-old son Dennis where they had lived one year earlier. Both answers place them at 1931 North 13th Street in Philadelphia by April 1949."
    ]
  },
  "clifton-lockman": {
    "name": "Clifton Lockman",
    "facts": [
      "Born February 10, 1924"
    ],
    "sources": [
      {
        "label": "Brooklyn household, 1930",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RZD-6QM"
      },
      {
        "label": "Clifton’s draft card",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS7T-P7KV-Q"
      }
    ],
    "parents": [
      "jennie-lockman"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "In 1930 six-year-old Clifton lived with Jennie and Vivian Lockman in Brooklyn. The census recorded relationships to the household head, Thomas Spenser. The identification of Jennie as Clifton’s mother is inferred from the family grouping. His father remains unidentified.",
      "On June 30, 1942, eighteen-year-old Clifton registered for the draft at 2310 North Camac Street. He named Mrs. Nannie Lockman at the same address and reported working at Acme Wire Company, 2151 North Warnock Street."
    ]
  },
  "edward-williams": {
    "name": "Edward Williams",
    "facts": [
      "The 1900 census gives December 1858. His age of 73 at death in July 1930 implies about 1857.",
      "The 1910 Greenwood County census lists Edward with a son Dennis. Other children link this household to the farmer recorded as Ned Williams in 1900."
    ],
    "sources": [
      {
        "label": "1910 Greenwood census, lines 66–74",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9T8Y-978"
      },
      {
        "label": "1920 Greenwood census, sheet 9A, lines 1–3",
        "url": "https://archive.org/details/14thcensusofpopu1694unit/page/n110/mode/1up"
      },
      {
        "label": "Dennis and Elizabeth’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-N6"
      },
      {
        "label": "1910 Greenwood census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:M56X-6L3"
      },
      {
        "label": "Ned Williams’s death certificate",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6XL7-2NV"
      },
      {
        "label": "1900 Greenwood census",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      },
      {
        "label": "1880 Cooper Township census, lines 48–50",
        "url": "https://archive.org/details/populationsc18801228unit/page/n263/mode/1up"
      },
      {
        "label": "1900 original",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-XX6Q-7BB"
      }
    ],
    "parents": [
      "joe-williams-saluda",
      "malinda-mother-of-ned"
    ],
    "spouses": [
      "mariah-williams"
    ],
    "children": [
      "jack-williams-cooper",
      "dennis-williams-sr-parent",
      "wiley-williams",
      "joseph-williams",
      "malinda-williams",
      "mary-williams",
      "ned-williams-jr",
      "bennie-williams",
      "mike-williams",
      "john-h-williams",
      "vanderbilt-williams",
      "inez-williams",
      "lucinda-wilson-greenwood",
      "vanmelle-williams",
      "lafayette-williams-greenwood"
    ],
    "notes": [
      "In 1910 Edward’s wife was recorded as Annie B. Both reported thirty years of marriage. John H., Edward Jr., Vanderbilt, Inez, Benjamin and Michael correspond to children in the 1900 household of Ned and Maria. The 1910 entry also names Dennis, age six. Several children’s ages differ between records. Whether Annie B. and Maria were the same woman remains uncertain.",
      "In 1920 Ned rented a home in Greenwood Township. The census lists his wife Mariah, age 60, and Lafayette, age 18, as Ned’s son. Lafayette worked as a farm laborer. His age fits Dennis’s reported birth year, but no record reviewed connects the two given names. Lafayette’s mother and his relationship to Dennis remain unresolved.",
      "Ned’s 1930 death certificate names Joe Williams and Malinda as his parents and gives Saluda, South Carolina, as their birthplace.",
      "Ned died July 11, 1930, in Greenwood Township. His death certificate describes him as a married farmer, names his wife Mariah and gives his birthplace as Saluda.",
      "In June 1900 Ned rented the farm listed as number 172 in the Greenwood Township schedule. His eldest son at home, Wiley, aged nineteen, worked as a farm laborer.",
      "The children shown here include Lucinda and Vanmelle under the names on their death certificates. Either may also appear under a different name in the census, so the number of entries is not a verified count of distinct children.",
      "In the 1880 Cooper Township census, Ned was listed as a field hand. The schedule gives South Carolina as the birthplace of both spouses and all four of their parents.",
      "On January 14, 1920, the Greenwood enumerator entered “no” for both reading and writing on Ned’s census line.",
      "The 1900 census records 12 children born to Maria and 10 living. In 1910 the entry for Annie B. appears to read 17 born and 10 living. That census lists Edward as a farmer and Annie as a laborer on the home farm. The differing names leave her identification with Maria unresolved."
    ]
  },
  "lucinda-wilson-greenwood": {
    "name": "Lucinda Wilson",
    "facts": [
      "Born about 1888 in the area later recorded as Greenwood County, South Carolina.",
      "Died July 18, 1928 in Greenwood, South Carolina."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1928 Greenwood death certificate 12646",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6GVS-XH3"
      }
    ],
    "notes": [
      "Her death certificate names Ned and Mariah Williams as her parents. It gives her occupation as domestic and her burial place as Mt. Tabor Church. Her identity among the children listed in earlier censuses remains unresolved.",
      "Jim Wilson of North Greenwood supplied the personal information on her death certificate. It describes Lucinda as married and leaves Jim’s relationship to her unspecified. Biggs & Thackston handled the funeral. The certificate gives no burial date."
    ]
  },
  "vanmelle-williams": {
    "name": "Vanmelle Williams",
    "facts": [
      "Born November 16, 1897 in South Carolina.",
      "Died May 23, 1917 in Greenwood Township."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1917 Greenwood death certificate 8780",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-XHR9-R7P"
      }
    ],
    "notes": [
      "His father Ned named Maria Martin as his mother. The certificate describes Vanmelle as a married farm laborer and records burial at Mt. Zion on May 25. His wife’s name and the proposed identification with Vanderbilt Williams remain unresolved."
    ]
  },
  "lafayette-williams-greenwood": {
    "name": "Lafayette Williams",
    "facts": [
      "Born about 1901 in South Carolina, according to the 1920 census."
    ],
    "parents": [
      "edward-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1920 Greenwood Township census, sheet 9A, lines 1–3",
        "url": "https://archive.org/details/14thcensusofpopu1694unit/page/n110/mode/1up"
      }
    ],
    "notes": [
      "In January 1920 Lafayette, eighteen, worked as a farm laborer and lived with Ned and Mariah Williams. The census identifies him as Ned’s son and Mariah as Ned’s wife. It leaves Lafayette’s mother unnamed.",
      "Dennis Williams was born around the same time. Their names have not been found together in a record, and whether these entries represent one man or two remains unresolved.",
      "On January 14, 1920, the Greenwood enumerator entered “no” for both reading and writing on Lafayette’s census line. His school attendance entry also reads “no” for the period since September 1, 1919."
    ]
  },
  "jack-williams-cooper": {
    "name": "Jack Williams",
    "facts": [
      "Born about 1879 in South Carolina, according to the 1880 census."
    ],
    "parents": [
      "edward-williams"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "On line 50 of the Cooper Township census, one-year-old Jack is listed as Ned Williams’s son. Ned’s wife Mariah appears on the preceding line. The names and ages support identifying this household with the later Greenwood family. Jack’s mother and his later whereabouts remain unconfirmed."
    ],
    "sources": [
      {
        "label": "1880 Cooper Township census, lines 48–50",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9YBZ-WGG"
      },
      {
        "label": "Jack Williams’s census index entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:M6SC-534"
      }
    ]
  },
  "mariah-williams": {
    "name": "Mariah",
    "facts": [
      "The 1900 census gives November 1864. Her reported ages in 1880 and 1920 point to an earlier birth.",
      "Dennis’s marriage application indexes his mother’s surname as Markin. Ned Williams named Maria Martin as Vanmelle’s mother on the 1917 Greenwood death certificate."
    ],
    "sources": [
      {
        "label": "Dennis and Elizabeth’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-N6"
      },
      {
        "label": "Vanmelle Williams’s death certificate",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-XHR9-R7P"
      },
      {
        "label": "1900 Greenwood census",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      },
      {
        "label": "Greenwood death certificate, July 1930",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6XL7-2NV"
      },
      {
        "label": "Lucinda Wilson’s 1928 Greenwood death certificate",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6GVS-XH3"
      },
      {
        "label": "1880 Cooper Township census, lines 48–50",
        "url": "https://archive.org/details/populationsc18801228unit/page/n263/mode/1up"
      },
      {
        "label": "1920 Greenwood census, sheet 9A, lines 1–3",
        "url": "https://archive.org/details/14thcensusofpopu1694unit/page/n110/mode/1up"
      }
    ],
    "parents": [],
    "spouses": [
      "edward-williams"
    ],
    "children": [
      "dennis-williams-sr-parent",
      "wiley-williams",
      "joseph-williams",
      "malinda-williams",
      "mary-williams",
      "ned-williams-jr",
      "bennie-williams",
      "mike-williams",
      "john-h-williams",
      "vanderbilt-williams",
      "inez-williams",
      "lucinda-wilson-greenwood",
      "vanmelle-williams"
    ],
    "notes": [
      "Ned Williams’s 1930 Greenwood death certificate identifies Mariah as his wife.",
      "In the 1900 Greenwood census, Maria reported twelve children born and ten living. Ten children appear in the household. Later Greenwood death certificates name Vanmelle Williams and Lucinda Wilson as children of Ned and Maria or Mariah. Neither appears under that name in the 1900 household. Their identities among the children listed there remain unresolved.",
      "Ned supplied the information for Vanmelle’s 1917 death certificate. It describes his son as a married farm laborer, born November 16, 1897, who died May 23, 1917. The burial entry gives Mt. Zion, May 25. Lucinda Wilson’s 1928 certificate names Ned and Mariah as her parents, lists her occupation as domestic and gives her burial place as Mt. Tabor Church. Neither certificate gives a street address for the burial place.",
      "The 1900 Greenwood schedule records both of Maria’s parents as born in South Carolina. It leaves their names and birthplaces within the state unknown.",
      "The children shown here include Lucinda and Vanmelle under the names on their death certificates. Either may also appear under a different name in the census, so the number of entries is not a verified count of distinct children.",
      "In the 1880 Cooper Township census, the enumerator described Mariah’s occupation as “keeping house.” The schedule gives South Carolina as the birthplace of both spouses and all four of their parents.",
      "On January 14, 1920, the Greenwood enumerator entered “no” for both reading and writing on Mariah’s census line."
    ]
  },
  "dennis-williams-sr-parent": {
    "name": "Dennis Williams",
    "facts": [
      "Born November 11, 1901 in Greenwood County, South Carolina according to his draft card. His signed marriage application gives December 11, 1901.",
      "Registered for the draft on February 16, 1942."
    ],
    "notes": [
      "Dennis and Elizabeth Gaskin signed their Philadelphia marriage application on February 7, 1924. Dennis named his parents as Edward and Mariah and described Edward as a farmer in South Carolina. The index reads Mariah’s maiden surname as Markin. The handwriting is also consistent with Martin.",
      "Dennis’s 1942 draft card gives his home as 1907 West Page Street in Philadelphia. He worked for Crucible Steel at Union Avenue and the Pennsylvania Railroad in Lansdowne. Dallas Williams later gave the same address and named the same contact, Elizabeth Williams.",
      "In 1950 Dennis and Elizabeth lived in Monroe Township, Gloucester County, New Jersey. The census location appears to read “off Blue Bell.” The enumerator recorded a home on three or more acres and marked “no” in the farm column. Will and Fannie Dudley were the next household enumerated. Ownership of the Williams home remains unknown.",
      "When Dennis registered in 1942, his employer, Crucible Steel Casting Company in Lansdowne, was producing naval castings on three shifts. The 1910 directory places the company at the intersection Dennis later gave on his draft card. A photograph taken in 1905 shows the crossing and the factory beside it. Dennis’s own job and shift in 1942 remain unknown.",
      "In April 1950 Dennis reported working 40 hours the previous week as a laborer in an iron ore foundry. The enumerator corrected the relationship of the youngest child, recorded as Debrah, to daughter.",
      "Philadelphia marriage license 492151 includes the minister’s completed return for Dennis and Elizabeth. The index dates their marriage to February 7, 1924. The minister’s signature appears to read S. A. McCants.",
      "Dennis described himself as a laborer on the marriage application and gave South Carolina as the residence of both his parents."
    ],
    "sources": [
      {
        "label": "Dallas Williams’s 1942 draft card",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSHW-HG1Y"
      },
      {
        "label": "Philadelphia marriage return for Dennis and Elizabeth",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-DC"
      },
      {
        "label": "Dennis’s draft card",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSHW-F38F-N"
      },
      {
        "label": "Dennis and Elizabeth’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-N6"
      },
      {
        "label": "1950 Monroe Township census, sheet 20, Williams and Dudley households, lines 22–29",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_Jersey/43290879-New_Jersey-161324/43290879-New_Jersey-161324-0021.jpg"
      },
      {
        "label": "Union Avenue railroad crossing, photographed February 7, 1905",
        "url": "https://www.mediahistoricarchives.org/classic/items/show/3856"
      },
      {
        "label": "1910 Lansdowne directory, printed p. 19",
        "url": "https://delawarecountyhistory.com/lansdowneborough/documents/DirectoryofLansdowneEastLansdowneandVicinity1910.pdf#page=20"
      },
      {
        "label": "U.S. Tax Court findings on Crucible Steel’s 1942 operations",
        "url": "https://openjurist.org/9/tc/523/crucible-steel-casting-co-v-secretary-of-navy-4706632"
      }
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [
      "elizabeth-gaskin"
    ],
    "children": [
      "dallas-williams-sr",
      "anna-belle-williams",
      "phillip-williams",
      "ramona-williams",
      "carl-benny-williams",
      "angeline-williams",
      "deborah-williams-aunt"
    ]
  },
  "alexander-gaskin": {
    "name": "Alexander Gaskin",
    "facts": [
      "Farmed rented land in the Evans district of Columbia County, Georgia, in 1910."
    ],
    "sources": [
      {
        "label": "Dennis and Elizabeth’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-N6"
      },
      {
        "label": "Alfonzo’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6989-VG2"
      },
      {
        "label": "1910 census, Evans district",
        "url": "https://archive.org/details/13thcensus1910po181unit/page/n592/mode/1up"
      }
    ],
    "parents": [],
    "spouses": [
      "philis-gaskin"
    ],
    "children": [
      "elizabeth-gaskin",
      "alfonzo-gaskin",
      "sarah-gaskin",
      "susana-gaskin-1910"
    ],
    "notes": [
      "The children appear here in the order recorded together in the 1910 Evans census. Alphonso was six, Elizabeth five and Susana three. Later records disagree about Alfonzo’s and Elizabeth’s birth dates, so their exact ages remain uncertain.",
      "The 1910 Evans census records Alexander and Philis in their first marriage, married seven years. Their children at home were Alphonso, six, Elizabeth, five, and Susana, three. Alfonzo’s 1922 application and Elizabeth’s 1924 application both describe their father as deceased.",
      "Susana’s census entry and Sarah’s marriage application may refer to the same daughter. Their separate profiles preserve both names while that identification remains open.",
      "In the 1910 Evans district census, Alexander and Philis were each recorded as born in South Carolina. The same schedule gives South Carolina as the birthplace of each of their parents.",
      "Alfonzo’s 1922 marriage application gives South Carolina as the birthplace of both parents. On Elizabeth’s 1924 application the father’s birthplace appears to read Florida and the mother’s entry repeats it. Both children placed their mother’s residence in Florida when they applied.",
      "The 1910 census listed two farmers in this household. Alexander operated rented farm 132 on his own account. His lodger, Abbie Settler, operated rented farm 133.",
      "On line 15 of the Evans census, the enumerator recorded that Alexander spoke English and entered “no” for both reading and writing."
    ]
  },
  "philis-gaskin": {
    "name": "Philis Gaskin",
    "facts": [
      "Her given name also appears as Filertine. Her maiden surname is unknown."
    ],
    "sources": [
      {
        "label": "Alfonzo’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6989-VG2"
      },
      {
        "label": "Dennis and Elizabeth’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-N6"
      },
      {
        "label": "Evans household, sheet 10A, lines 15–19",
        "url": "https://archive.org/details/13thcensus1910po181unit/page/n592/mode/1up"
      }
    ],
    "parents": [],
    "spouses": [
      "alexander-gaskin"
    ],
    "children": [
      "elizabeth-gaskin",
      "alfonzo-gaskin",
      "susana-gaskin-1910"
    ],
    "notes": [
      "The children appear here in the order recorded together in the 1910 Evans census. Alphonso was six, Elizabeth five and Susana three. Later records disagree about Alfonzo’s and Elizabeth’s birth dates, so their exact ages remain uncertain.",
      "In Evans, Georgia, in 1910, Philis reported three children born and three living. The three at home were Alphonso, Elizabeth and Susana. The evidence leaves open whether Susana and the later Philadelphia bride Sarah were the same daughter.",
      "In their Philadelphia marriage applications two years apart, Alfonzo and Elizabeth both reported that their mother lived in Florida.",
      "In the 1910 Evans district census, Alexander and Philis were each recorded as born in South Carolina. The same schedule gives South Carolina as the birthplace of each of their parents.",
      "Alfonzo’s 1922 marriage application gives South Carolina as the birthplace of both parents. On Elizabeth’s 1924 application the father’s birthplace appears to read Florida and the mother’s entry repeats it. Both children placed their mother’s residence in Florida when they applied.",
      "On line 16 of the 1910 Evans census, the enumerator recorded that Philis spoke English and entered “no” for both reading and writing. The occupation column reads “None.”"
    ]
  },
  "elizabeth-gaskin": {
    "birthOrder": 2,
    "name": "Elizabeth Gaskin",
    "facts": [
      "Born April 27, 1902 in Florida according to her signed marriage application. The 1910 census reports South Carolina.",
      "Worked as a laundress in Philadelphia in 1924"
    ],
    "sources": [
      {
        "label": "1930 Philadelphia census, sheet 3B, household 74 begins on line 98",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RCZ-78B"
      },
      {
        "label": "1930 Philadelphia census, sheet 4A, household 74 continued",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RCZ-78R"
      },
      {
        "label": "1940 Philadelphia census, Elizabeth on line 58",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-998/m-t0627-03718-00592.jpg"
      },
      {
        "label": "1910 Evans census, Elizabeth with Alexander and Philis",
        "url": "https://archive.org/details/13thcensus1910po181unit/page/n592/mode/1up"
      },
      {
        "label": "Dennis and Elizabeth’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-N6"
      },
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      },
      {
        "label": "1950 Monroe Township census, sheet 20, Williams household",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_Jersey/43290879-New_Jersey-161324/43290879-New_Jersey-161324-0021.jpg"
      },
      {
        "label": "1910 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MLKC-2KB"
      },
      {
        "label": "Alfonzo’s application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6989-VG2"
      }
    ],
    "parents": [
      "alexander-gaskin",
      "philis-gaskin"
    ],
    "spouses": [
      "dennis-williams-sr-parent"
    ],
    "children": [
      "dallas-williams-sr",
      "anna-belle-williams",
      "phillip-williams",
      "ramona-williams",
      "carl-benny-williams",
      "angeline-williams",
      "deborah-williams-aunt"
    ],
    "notes": [
      "The 1930 census index includes an infant under the name Edmore Williams in the John Edwards household. The entry leaves the infant’s relationship to Elizabeth unresolved.",
      "In 1940 Elizabeth headed the household at 1907 Page Street in Philadelphia. She reported monthly rent of $25. Her six children at home were Dallas, Anna Belle, Phillip, Ramona, Carl and Angeline.",
      "In 1930, five-year-old Dallas lived with Dennis and Elizabeth Williams at 1223 West Oxford Street in Philadelphia. Their census household spans two sheets. John Edwards was the head, and Phylis Gaskin, a 43-year-old widow, was listed as his cousin. The census leaves Phylis’s relationship to Elizabeth unspecified.",
      "When Elizabeth and Dennis applied for their marriage license on February 7, 1924, she lived at 1842 North 9th Street in Philadelphia. She gave Florida as her birthplace. In the 1940 Philadelphia census, a circled X beside Elizabeth’s name on line 58 identifies her as the household informant. That return gives South Carolina as her birthplace. Her birth state remains uncertain.",
      "Elizabeth told the 1950 census enumerator that she had lived in the same Monroe Township house a year earlier, placing her there by April 1949.",
      "In 1950 Dennis and Elizabeth lived in Monroe Township, Gloucester County, New Jersey. The census location appears to read “off Blue Bell.” The enumerator recorded a home on three or more acres and marked “no” in the farm column. Will and Fannie Dudley were the next household enumerated. Ownership of the Williams home remains unknown.",
      "In 1940 Elizabeth reported that she and the six children then at home had lived elsewhere in Philadelphia in 1935. The 1940 census gives fifth grade as her highest grade completed. The 1950 census gives eighth grade. The reason for the difference is unknown.",
      "John Edwards, who headed the household in 1930, was a 52-year-old widower. His line on sheet 3B gives South Carolina as his birthplace and the birthplace of both parents.",
      "Elizabeth was keeping house during the April 1950 census reference week. Her answers about 1949 show 26 weeks and a wage entry alongside marked “None” boxes. The corrections leave her exact earnings uncertain.",
      "The 1910 census places Elizabeth’s childhood household in Columbia County, Georgia. Her brother Alfonzo lived in Philadelphia by November 1922, and Elizabeth signed her marriage application there in February 1924. Both gave Florida as their mother’s residence."
    ]
  },
  "alfonzo-gaskin": {
    "birthOrder": 1,
    "name": "Alfonzo Gaskin",
    "facts": [
      "His draft card gives February 22, 1903 in Greenwood, South Carolina. His marriage application appears to give June 26, 1900."
    ],
    "sources": [
      {
        "label": "Alfonzo’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6989-VG2"
      },
      {
        "label": "Draft registration",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSHF-S9BY-5"
      }
    ],
    "parents": [
      "alexander-gaskin",
      "philis-gaskin"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "On November 6, 1922, Alfonzo and Clairnell Owens applied to marry in Philadelphia. A cabinetmaker living at 2360 North Van Pelt Street, he named his parents as Alek and Philis. He reported his father deceased and his mother living in Florida.",
      "In 1942 he registered as Alfonso at 2318 Olive Street in Philadelphia. He named Clara Gaskin at the same address and Halpern & Sons as his employer. The card gives Greenwood, South Carolina, in a field that accepts either a town or a county."
    ]
  },
  "dallas-williams-sr": {
    "name": "Dallas Williams Sr.",
    "facts": [
      "Born July 29, 1924 in Philadelphia",
      "Signed his draft card as Dalles Williams while attending Benjamin Franklin High School",
      "An Army enlistment filed under Dalles Williams in Philadelphia on May 15, 1943 matches his birth year and birthplace."
    ],
    "sources": [
      {
        "label": "1930 Philadelphia census, sheet 3B, household 74 begins on line 98",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RCZ-78B"
      },
      {
        "label": "1930 Philadelphia census, sheet 4A, household 74 continued",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RCZ-78R"
      },
      {
        "label": "Dalles’s signed draft card",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSHW-HG1Y"
      },
      {
        "label": "Philadelphia marriage index, 1949",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6QNQ-M2L"
      },
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      },
      {
        "label": "1950 Philadelphia census, ED 51-1375, sheet 7, household 80, lines 17–24",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "National Archives Army enlistment file",
        "url": "https://catalog.archives.gov/id/1263923"
      },
      {
        "label": "2011 Philadelphia deed, instrument 52322765",
        "url": "https://epayss.phila-records.com/web/document/DOCC52322765?search=DOCSEARCH1076S2"
      },
      {
        "label": "1940 Philadelphia census, sheet 10B, lines 58–64",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-998/m-t0627-03718-00592.jpg"
      },
      {
        "label": "Philadelphia property assessment for the Cumberland Street rowhouse",
        "url": "https://phl.carto.com/api/v2/sql?q=select%20location,building_code_description,frontage,year_built,year_built_estimate,number_of_bedrooms,total_livable_area%20from%20opa_properties_public%20where%20location=%273323%20W%20CUMBERLAND%20ST%27"
      },
      {
        "label": "Philadelphia recording index, mortgage and lender releases",
        "url": "https://phl.carto.com/api/v2/sql?q=SELECT%20document_id%2Cdocument_type%2Crecording_date%2Cgrantors%2Cgrantees%20FROM%20rtt_summary%20WHERE%20document_id%20IN%20%2850071032%2C50075334%2C51374601%2C51381493%29%20ORDER%20BY%20recording_date"
      },
      {
        "label": "July 1958 Philadelphia telephone directory, image 319",
        "url": "https://www.loc.gov/resource/gdcmassbookdig.usteledirec08129/?sp=319"
      },
      {
        "label": "Gussie’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9R-29ZX"
      },
      {
        "label": "1920 Greenwood census, Christine and Joshua’s family",
        "url": "https://www.familysearch.org/ark:/61903/1:1:M6C5-NYD"
      },
      {
        "label": "1961 directory text",
        "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/usteledirec08096/usteledirec08096.text.txt"
      },
      {
        "label": "1962 directory text",
        "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/usteledirec08102/usteledirec08102.text.txt"
      },
      {
        "label": "School history and building image",
        "url": "https://centralhs.philasd.org/about-central-high-school/about-us/"
      },
      {
        "label": "Alumni archive, page 5",
        "url": "https://www.philasd.org/centralhs/wp-content/uploads/sites/235/2017/11/AACHS_Fall_2017-_Journal.pdf#page=5"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [
      "vivian-charlotte-lockman"
    ],
    "children": [
      "dallas-williams-jr",
      "dennis-williams-son",
      "jennifer-williams-buttram",
      "verhonda-williams",
      "ann-graham-williams"
    ],
    "notes": [
      "In 1930, five-year-old Dallas lived with Dennis and Elizabeth Williams at 1223 West Oxford Street in Philadelphia. Their census household spans two sheets. John Edwards was the head, and Phylis Gaskin, a 43-year-old widow, was listed as his cousin. The census leaves Phylis’s relationship to Elizabeth unspecified.",
      "A 2011 deed identifies Dallas Oakley as his grandson and records Dallas Sr. appearing before the notary on February 26. The 2006 transfer had been to himself as Vivian’s surviving husband.",
      "The 1950 census gives his trade as presser in a coat factory. During the week covered by the employment questions he was looking for work.",
      "The 1940 census records school attendance at the time of the count and eighth grade as the highest grade completed. The family lived at 1907 Page Street in Philadelphia.",
      "Dallas and Vivian’s Cumberland Street home was a two-story masonry rowhouse. Philadelphia estimates that it was built in 1915. The July 1958 directory lists “Williams Dalles Mrs” at the house, probably Vivian under her husband’s name.",
      "Philadelphia recorded a mortgage in both spouses’ names on April 26, 2000. The February 2006 entries bearing Vivian’s name record lenders releasing claims after her death.",
      "His signed draft card and the Philadelphia enlistment both use the spelling Dalles Williams. The Army lists the recruit as a private, serial number 33781026, with two years of high school. His spelling, birth year and birthplace make this a strong match. The enlistment gives no battalion, and no service record examined so far identifies his tank unit.",
      "The family identifies Walter, Ronald and Herbert as Vivian’s sons from an earlier relationship. They lived with Vivian and Dallas in the 1950 census. Their biological father remains unidentified. The family identifies Dallas Jr. as the eldest child of Vivian and Dallas together.",
      "Gussie Matthis Anderson may have been Dallas’s paternal half-sister. Her Social Security record names Dennis Williams as her father. Her maternal uncle Joshua lived in the same Philadelphia dwelling as Dallas’s family in 1930. No record examined identifies Gussie’s father by an address or age that would establish he was Dallas’s father.",
      "The 1961 Philadelphia directory lists Dallas Williams at 3323 West Cumberland Street. In 1962 Ronald Williams appears there with the same telephone number. Both directories also list a Dallas Williams on North Hirst Street. Neither uses a generational suffix at the Cumberland address.",
      "When Dallas attended Benjamin Franklin High School, it occupied the former Central High School building at Broad and Green streets. Central’s illustrated school history includes a photograph of that building."
    ],
    "relatives": [
      {
        "id": "walter-thomas-lockman",
        "relationship": "Stepson"
      },
      {
        "id": "ronald-lockman",
        "relationship": "Stepson"
      },
      {
        "id": "herbert-vivians-son",
        "relationship": "Stepson"
      }
    ]
  },
  "anna-belle-williams": {
    "name": "Anna Belle Williams",
    "facts": [
      "Born October 6, 1925 in Philadelphia.",
      "Died December 1993."
    ],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      },
      {
        "label": "Social Security application and claims record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K38-D4TY"
      },
      {
        "label": "1940 Philadelphia census, sheet 10B, lines 58–64",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-998/m-t0627-03718-00592.jpg"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Anna Belle applied for Social Security in June 1942 at age sixteen. Her record gives Philadelphia as her birthplace and residence and names her parents as Dennis Williams and Elizabeth Gashin.",
      "The 1940 census records school attendance at the time of the count and seventh grade as the highest grade completed. The family lived at 1907 Page Street in Philadelphia.",
      "Anna Belle applied for Social Security in June 1942 at age sixteen while living in Philadelphia. The entry lists Anna Belle Williams and Anna B Williams. The index title uses Anna Gaillari, a surname whose connection to her remains unresolved."
    ]
  },
  "phillip-williams": {
    "name": "Phillip Williams",
    "facts": [
      "Born June 1, 1928.",
      "Died January 10, 2004."
    ],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      },
      {
        "label": "Social Security application and claims record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K3C-B5WJ"
      },
      {
        "label": "1940 Philadelphia census, sheet 10B, lines 58–64",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-998/m-t0627-03718-00592.jpg"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Phillip’s Social Security record names his parents as Dennis Williams and Elizabeth Gaston. In the 1940 Philadelphia census he appears as Philip in Elizabeth’s household with his brother Dallas.",
      "The 1940 census records school attendance at the time of the count and fifth grade as the highest grade completed. The family lived at 1907 Page Street in Philadelphia."
    ]
  },
  "ramona-williams": {
    "name": "Ramona Williams",
    "facts": [
      "Born about 1930 in Pennsylvania, based on the 1940 census."
    ],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      },
      {
        "label": "Gloucester County deed book 1242, page 1125; access easement, book 2596, page 62",
        "url": "https://i2e.uslandrecords.com/NJ/Gloucester/"
      },
      {
        "label": "1950 Monroe Township census, lines 22–29",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_Jersey/43290879-New_Jersey-161324/43290879-New_Jersey-161324-0021.jpg"
      },
      {
        "label": "1972 deed from Fannie Dudley, book 1242, page 1125",
        "url": "/records/hargrove/1972-dudley-deed.pdf"
      },
      {
        "label": "1995 access agreement, book 2596, page 62 (first three pages)",
        "url": "/records/hargrove/1995-access-easement.pdf"
      },
      {
        "label": "1940 Philadelphia census, sheet 10B, lines 58–64",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-998/m-t0627-03718-00592.jpg"
      },
      {
        "label": "Adjoining tract, Gloucester County deed book 1242, page 1129 (first two pages)",
        "url": "/records/hargrove/1972-adjoining-tract.pdf"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [
      "frederick-hargrove"
    ],
    "children": [],
    "notes": [
      "The family identifies Ramona Williams as Ramona Hargrove. The 1950 census places daughter Remona in Dennis and Elizabeth’s household beside Will and Fannie Dudley. In July 1972 Fannie, by then widowed, conveyed 9.22 acres to Frederick Hargrove and his wife Ramona for a stated $1. The 1995 Arbours agreement granted access over adjoining land. A county index search through December 1, 2026 found no subsequent sale of their tract.",
      "The 1940 census records school attendance at the time of the count and fourth grade as the highest grade completed. The family lived at 1907 Page Street in Philadelphia.",
      "Recorded as Remona in 1950, she was twenty and looking for work in Monroe Township.",
      "Frederick and Ramona’s 9.22 acres came from the northeastern part of the Dudleys’ tract. The 1995 access agreement identifies the Hargrove property as block 11001, lot 13, and Fannie Dudley’s adjoining property as lot 14.",
      "The deed recorded immediately after the Hargroves’ purchase describes the 13.21 acres Fannie Dudley retained to the west. It distinguishes her parcel from the 9.22 acres conveyed to Frederick and Ramona."
    ]
  },
  "carl-benny-williams": {
    "name": "Carl Benny Williams",
    "facts": [
      "Born June 28, 1931.",
      "Died January 11, 1999, in Camden, New Jersey."
    ],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      },
      {
        "label": "Social Security application and claims record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9L-FVMB"
      },
      {
        "label": "New Jersey death index, 1999, scan 172, state file 19990000585",
        "url": "https://archive.org/details/NJ_Death_Index_1999_T-Z/page/n171/mode/1up"
      },
      {
        "label": "1940 Philadelphia census, sheet 10B, lines 58–64",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-998/m-t0627-03718-00592.jpg"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Carl’s Social Security record names his parents as Dennies Williams and Elizabeth Gaskin. His birth and death dates match New Jersey death-index entry 19990000585, which records Camden City.",
      "The 1940 census records school attendance at the time of the count and third grade as the highest grade completed. The family lived at 1907 Page Street in Philadelphia."
    ]
  },
  "angeline-williams": {
    "name": "Angeline Williams",
    "facts": [
      "Born about 1934 in Pennsylvania, based on the 1940 census."
    ],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      },
      {
        "label": "1940 Philadelphia census, sheet 10B, lines 58–64",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-998/m-t0627-03718-00592.jpg"
      },
      {
        "label": "1950 Monroe Township census, sheet 20, Williams household",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_Jersey/43290879-New_Jersey-161324/43290879-New_Jersey-161324-0021.jpg"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The 1940 census records school attendance at the time of the count and first grade as the highest grade completed. The family lived at 1907 Page Street in Philadelphia.",
      "The 1950 census calls her Angiline. At sixteen she was looking for work in Monroe Township, where she lived with her parents."
    ]
  },
  "deborah-williams-aunt": {
    "name": "Deborah Williams",
    "facts": [
      "Born about 1948–49 in Pennsylvania, based on her age in the 1950 census."
    ],
    "sources": [
      {
        "label": "Gloucester County household, 1950",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6F95-4LPK"
      },
      {
        "label": "1950 Monroe Township census, sheet 20, Williams household",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_Jersey/43290879-New_Jersey-161324/43290879-New_Jersey-161324-0021.jpg"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The April 10, 1950 census names Deborah as Dennis’s daughter in Monroe Township, New Jersey. She was one year old and born in Pennsylvania."
    ]
  },
  "dallas-williams-jr": {
    "name": "Dallas Williams Jr.",
    "facts": [
      "Born January 17, 1948, according to the family. The 1950 census records his age as two and his birthplace as Pennsylvania."
    ],
    "sources": [
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      },
      {
        "label": "1950 Philadelphia census, ED 51-1375, sheet 7, household 80, lines 17–24",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "U.S. Labor Department annual reports, filing number 501498",
        "url": "https://olmsapps.dol.gov/olpdr/#Union%20Reports/Yearly%20Data%20Download/"
      },
      {
        "label": "United States Mint agreement, Article 1, Philadelphia bargaining local (PDF page 11)",
        "url": "https://www.afge.org/globalassets/documents/cbas/c157-mint-contract-sep-29-2010.pdf#page=11"
      },
      {
        "label": "AFGE Local 1023 constitution filed in 1979, pages 2 and 6",
        "url": "https://olmsapps.dol.gov/query/orgReport.do?rptId=47794&rptForm=attachment"
      }
    ],
    "parents": [
      "dallas-williams-sr",
      "vivian-charlotte-lockman"
    ],
    "spouses": [
      "deborah-williams"
    ],
    "children": [
      "dallas-williams-son-of-jr",
      "nehemiah-joel-williams",
      "jeremiah-joshua-williams",
      "leah-williams"
    ],
    "notes": [
      "Philadelphia Mint Local 1023 named Dallas Williams as second vice president in its 2001, 2002, 2003 and 2004 federal filings. The reports omit the generational suffix. The family identifies the Mint employee as Dallas Jr.",
      "The 1950 census places Dallas Jr. with Dallas and Vivian at 1931 North 13th Street in Philadelphia. His sister Verhonda’s funeral notice later named him as Dallas Williams II.",
      "The family identifies his Mint occupation as machinist. The federal reports record his union office. Under filing number 501498, the four LM-3 report identifiers are 134617 (2001), 182839 (2002), 215131 (2003) and 240811 (2004).",
      "The family also remembers Dallas working for a furniture manufacturer and studying the Bible in preparation for ministry. The employer, school and dates remain unidentified, and ordination has yet to be documented.",
      "The four annual filings document his appearances as an officer. The records leave his exact term dates open. Local 1023’s 1979 constitution assigned the second vice president the chair when both the president and first vice president were absent.",
      "The same filings reported 231 union members in 2001, 210 in 2002 and 181 in both 2003 and 2004."
    ]
  },
  "dallas-williams-son-of-jr": {
    "name": "Dallas Oakley",
    "facts": [],
    "parents": [
      "dallas-williams-jr"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The February 26, 2011 Philadelphia deed names the recipient Dallas Oakley and explicitly identifies him as Dallas Sr.’s grandson. The family identifies Dallas Jr. as his father. The city records a February 26, 2016 sale under Oakley for $5,000."
    ],
    "sources": [
      {
        "label": "2011 Philadelphia deed, instrument 52322765",
        "url": "https://epayss.phila-records.com/web/document/DOCC52322765?search=DOCSEARCH1076S2"
      },
      {
        "label": "Philadelphia transfer summary, 2016 sale",
        "url": "https://phl.carto.com/api/v2/sql?q=select%20document_date,grantors,grantees,total_consideration%20from%20rtt_summary%20where%20document_id%3D53030348"
      }
    ]
  },
  "verhonda-williams": {
    "name": "Verhonda Vivian Williams",
    "facts": [
      "Born May 7, 1953, in Philadelphia.",
      "Died September 19, 2026, in Philadelphia."
    ],
    "sources": [
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      }
    ],
    "parents": [
      "dallas-williams-sr",
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [
      "walter-williams-son-of-verhonda"
    ],
    "notes": [
      "Known as V.V., Verhonda earned a bachelor’s degree and worked as a payroll supervisor at Independence Blue Cross. Her funeral notice names her son Walter Williams and identifies Dallas and Vivian as her parents.",
      "Her homegoing service was scheduled for September 28 at Deliverance Evangelistic Church in Philadelphia, followed by interment at Rolling Green Memorial Park in West Chester."
    ]
  },
  "walter-thomas-lockman": {
    "name": "Walter Thomas Lockman",
    "facts": [
      "Born about 1943 in Pennsylvania according to the 1950 census.",
      "Walter’s Social Security entry names Dallas Williams."
    ],
    "sources": [
      {
        "label": "Walter’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9P-YS5D"
      },
      {
        "label": "1950 Philadelphia census, ED 51-1375, sheet 7, household 80, lines 17–24",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "November 1967 newsletter reproduced in Senate hearings, printed page 320",
        "url": "https://www.govinfo.gov/content/pkg/CHRG-91shrg46540p3/pdf/CHRG-91shrg46540p3.pdf#page=106"
      }
    ],
    "parents": [
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "A November 1967 newsletter reported that Ronald’s brother Walter spoke at a New York rally supporting Ronald.",
      "Walter’s Social Security record names Vivian C. Lockman and Dallas Williams. The family identifies Dallas as Walter’s stepfather."
    ],
    "relatives": [
      {
        "id": "dallas-williams-sr",
        "relationship": "Stepfather"
      }
    ]
  },
  "herbert-vivians-son": {
    "name": "Herbert",
    "facts": [
      "Born about 1946 in Pennsylvania according to the 1950 census.",
      "Listed at age four in Vivian’s 1950 household."
    ],
    "parents": [
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1950 Philadelphia census, ED 51-1375, sheet 7, household 80, lines 17–24",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      }
    ],
    "relatives": [
      {
        "id": "dallas-williams-sr",
        "relationship": "Stepfather"
      }
    ]
  },
  "dennis-williams-son": {
    "name": "Dennis Williams",
    "facts": [
      "Born about 1949 in Pennsylvania according to the 1950 census."
    ],
    "parents": [
      "dallas-williams-sr",
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1950 Philadelphia census, ED 51-1375, sheet 7, household 80, lines 17–24",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      }
    ],
    "notes": [
      "The 1950 census asked Vivian and her one-year-old son Dennis where they had lived one year earlier. Both answers place them at 1931 North 13th Street in Philadelphia by April 1949."
    ]
  },
  "jennifer-williams-buttram": {
    "name": "Jennifer E. Williams-Buttram",
    "facts": [
      "Born in March 1950 in Pennsylvania according to the 1950 census."
    ],
    "parents": [
      "dallas-williams-sr",
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1950 Philadelphia census, ED 51-1375, sheet 7, household 80, lines 17–24",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      }
    ]
  },
  "ann-graham-williams": {
    "name": "Ann Graham-Williams",
    "facts": [],
    "parents": [
      "dallas-williams-sr",
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      }
    ]
  },
  "ronald-lockman": {
    "name": "Ronald Lockman",
    "facts": [
      "Born about 1945 in Pennsylvania according to the 1950 census."
    ],
    "sources": [
      {
        "label": "Photograph of Vivian Williams embracing her son Ronald Lockman at the San Francisco Presidio, November 1967",
        "url": "https://www.gettyimages.co.uk/detail/news-photo/emotional-moment-san-francisco-pvt-ronald-lockmans-face-is-news-photo/515099174"
      },
      {
        "label": "Lockman Defense Committee flyer announcing the November 12 rally and November 13 court-martial",
        "url": "https://www.crmvet.org/docs/671112_gi_draft_presidio.pdf"
      },
      {
        "label": "Film of Vivian with Ronald, 1967",
        "url": "https://diva.sfsu.edu/collections/sfbatv/bundles/241909"
      },
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      },
      {
        "label": "1950 Philadelphia census, ED 51-1375, sheet 7, household 80, lines 17–24",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "November 1967 newsletter reproduced in Senate hearings, printed page 320",
        "url": "https://www.govinfo.gov/content/pkg/CHRG-91shrg46540p3/pdf/CHRG-91shrg46540p3.pdf#page=106"
      },
      {
        "label": "NYU photograph collection, frame 38",
        "url": "https://sites.dlib.nyu.edu/viewer/photos/tamwag_photos223_001_cuid38616/38"
      },
      {
        "label": "NYU photograph collection, frame 40",
        "url": "https://sites.dlib.nyu.edu/viewer/photos/tamwag_photos223_001_cuid38616/40"
      },
      {
        "label": "The Militant, October 2, 1967, p. 5",
        "url": "https://www.marxists.org/history/etol/newspape/themilitant/1967/v31n35-oct-02-1967-mil.pdf#page=5"
      },
      {
        "label": "Cedar Rapids Gazette, May 18, 1968, p. 7",
        "url": "https://www.weather.gov/media/arx/May_15_1968/newspaper/cedarrapidsgazette/05181968page7.pdf"
      },
      {
        "label": "KPIX catalog, Vietnam Commencement, May 17, 1968",
        "url": "https://library.sfsu.edu/bata-db/vietnam-commencement"
      },
      {
        "label": "Columbia University, original pamphlet cover",
        "url": "https://online-exhibitions.library.columbia.edu/exhibits/show/global-revolutions/item/11687"
      },
      {
        "label": "NYU, pamphlet collection, box 118, folder 1",
        "url": "https://findingaids.library.nyu.edu/tamwag/pe_043/contents/aspace_ref2812/#:~:text=Lockman%2C%20Pvt."
      },
      {
        "label": "Contemporary article",
        "url": "https://content.time.com/time/subscriber/article/0,33009,844148,00.html"
      },
      {
        "label": "Yale finding aid, rally entry",
        "url": "https://ead-pdfs-new.library.yale.edu/1292.pdf#page=34"
      }
    ],
    "parents": [
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "A November 1967 newsletter reported that Ronald’s brother Walter spoke at a New York rally supporting Ronald.",
      "Photographs from the September 1967 convention at Columbia University show Ronald wearing his Philadelphia name badge and speaking at the microphone.",
      "The October 2, 1967 Militant described Ronald as a founding member of the national Du Bois Clubs, active in Philadelphia, and reported his election as honorary chairman.",
      "In May 1968 Vivian accepted a certificate honoring Ronald at a Berkeley rally. The Cedar Rapids Gazette identified her by name in its report the next day.",
      "In October 1967 the W.E.B. Du Bois Clubs of America published Ronald’s pamphlet My Fight Is in the Ghettos of Philadelphia – Not in Vietnam! Columbia University digitized its cover. NYU holds two copies.",
      "Ronald told TIME that he was born and raised in Philadelphia. The November 1967 article gave his age as 23, placing his birth around 1943–44. The age in the 1950 household census points to about 1945.",
      "Yale’s Leon F. Litwack collection lists two items from the defense campaign. Resist the War & the Draft announced the November 12 San Francisco rally where Vivian spoke. Meet Ron Lockman included a reproduced photograph of Ronald."
    ],
    "relatives": [
      {
        "id": "dallas-williams-sr",
        "relationship": "Stepfather"
      }
    ]
  },
  "deborah-williams": {
    "name": "Deborah Williams",
    "birthOrder": 1,
    "facts": [
      "Born about 1957 in Florida as Deborah Horne, according to her family."
    ],
    "sources": [
      {
        "label": "Westside Gazette, June 19, 1975, Plantation High commencement",
        "url": "https://digitalarchives.broward.org/digital/collection/westside/id/123"
      },
      {
        "label": "Nehemiah’s thesis dedication",
        "url": "https://trace.tennessee.edu/server/api/core/bitstreams/6e4818a1-3a45-44cc-bee1-a3ef51a5f52b/content#page=3"
      },
      {
        "label": "Judgment, findings 3–5",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/8182/600"
      },
      {
        "label": "Plantation High School yearbook listings",
        "url": "https://plantationhighschoolalumni.com/yearbooks.html"
      },
      {
        "label": "1986 Broward deed, book 14033, page 193",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/14033/193"
      },
      {
        "label": "1950 Broward census, household 330 and supplemental line 12",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Florida/43290879-Florida-234524/43290879-Florida-234524-0030.jpg"
      },
      {
        "label": "Louise Horne obituary transcription",
        "url": "https://www.mesaieux.com/genealogy/louise_horne"
      },
      {
        "label": "Plantation High School, 1975 yearbook, viewer image 253",
        "url": "https://www.myheritage.com/research/record-10568-34539330/plantation-high-school"
      },
      {
        "label": "View the 1950 Broward census, household 330, lines 11–16",
        "url": "/records/horne/1950-broward-household.jpg"
      },
      {
        "label": "1972 Plantation High yearbook, Trebleaires chorus, viewer image 283, photo B",
        "url": "https://www.myheritage.com/research/record-10568-34536147/plantation-high-school"
      },
      {
        "label": "1973 Plantation High yearbook, sophomore portrait, printed page 180, viewer image 184",
        "url": "https://www.myheritage.com/research/record-10568-34537204/plantation-high-school"
      },
      {
        "label": "1974 Plantation High yearbook, junior portrait, viewer image 207",
        "url": "https://www.myheritage.com/research/record-10568-34538126/plantation-high-school"
      }
    ],
    "parents": [
      "charlie-jones-broward",
      "corene-folston-horne"
    ],
    "spouses": [
      "dallas-williams-jr"
    ],
    "children": [
      "nehemiah-joel-williams",
      "jeremiah-joshua-williams",
      "leah-williams"
    ],
    "notes": [
      "The family identifies Charlie Jones as her father. The Broward judgment records that he and Corene had three children and leaves their names unstated.",
      "The 1972 Plantation High yearbook names Deborah Horne in the caption for the Trebleaires chorus (image 283, photo B). Jonathan identifies her as third from the left in the second row from the bottom. The caption lists singers alphabetically.",
      "The 1973 sophomore roster shows Deborah fourth in her row on printed page 180. In the 1974 junior roster her name is printed Debra Horne. Shirley Horman and Bev Howe flank her in both portraits.",
      "Her family identifies Laura and Bernie as her siblings and identifies Bernie as Rufus B. Horne, whose name appears on the 1986 Larkdale deed. That deed does not specify his parents.",
      "The family remembers two brothers named Charles. The older brother fits Charles R. Horne Jr., who appears with Julia Mae and Rosevelt in the 1950 household of Charles R. Horne and Corene. The census identifies all three as children of Charles R. Horne without naming their mother. Her younger brother was Charlie Jones. The family also recalls that another younger sibling used Jones.",
      "Louise’s 2004 obituary counted seven surviving sisters and four surviving brothers. It leaves their names and shared parents unspecified. That count describes Louise’s siblings.",
      "Plantation High’s 1975 yearbook lists Deborah Horne and Rufus Horne on the Graduation Committee. Deborah’s entry also lists Powder Puff. The Westside Gazette reported that her class held commencement on June 4, 1975, at Dania Jai-Alai.",
      "Jonathan confirms that Julia Mae and Rosevelt were children of Corene and Charles R. Horne, making them Deborah’s maternal half-siblings.",
      "The 1975 yearbook caption on viewer image 311 names Debra Horne among three seniors in Powder Puff photo A on image 310. The family has questioned the resemblance. Her position in the photograph remains uncertain.",
      "The family places her marriage to Dallas Williams Jr. in Philadelphia. The date and license number are unverified. Philadelphia license 868079 belongs to Dallas’s parents, Dallas Williams and Vivian Lockman.",
      "The family identifies Deborah as Dallas Williams Jr.’s third wife. The marriage application that could confirm the number of prior marriages has yet to be located.",
      "Deborah recalled being about eight when her father died in July 1966. Her family estimates that she was born in 1957. Her exact birth date remains unverified."
    ],
    "siblings": [
      "rufus-b-horne",
      "charles-younger-brother-of-deborah",
      "charles-r-horne-jr"
    ]
  },
  "nehemiah-joel-williams": {
    "name": "Nehemiah Joel Williams",
    "facts": [
      "Born in Philadelphia, Pennsylvania"
    ],
    "sources": [
      {
        "label": "Nehemiah’s thesis dedication",
        "url": "https://trace.tennessee.edu/server/api/core/bitstreams/6e4818a1-3a45-44cc-bee1-a3ef51a5f52b/content#page=3"
      },
      {
        "label": "Nehemiah’s thesis, biographical note on printed page 113",
        "url": "https://trace.tennessee.edu/server/api/core/bitstreams/6e4818a1-3a45-44cc-bee1-a3ef51a5f52b/content#page=130"
      }
    ],
    "parents": [
      "dallas-williams-jr",
      "deborah-williams"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Nehemiah grew up in Sicklerville, New Jersey, where he spent evenings watching the night sky. He earned bachelor’s degrees in biblical studies at Philadelphia Biblical University and mechanical engineering at Temple University. At the University of Tennessee Space Institute, he studied rocket propulsion for single-stage-to-orbit vehicles."
    ]
  },
  "jeremiah-joshua-williams": {
    "name": "Jeremiah Joshua Williams",
    "facts": [],
    "sources": [
      {
        "label": "Nehemiah’s thesis dedication",
        "url": "https://trace.tennessee.edu/server/api/core/bitstreams/6e4818a1-3a45-44cc-bee1-a3ef51a5f52b/content#page=3"
      }
    ],
    "parents": [
      "dallas-williams-jr",
      "deborah-williams"
    ],
    "spouses": [],
    "children": []
  },
  "seth-mainguy": {
    "name": "Seth Holden Mainguy",
    "facts": [
      "Born August 20, 2014 in Raleigh, North Carolina",
      "Died April 23, 2016 at home in Garner, North Carolina"
    ],
    "parents": [
      "jonathan-mainguy",
      "leah-williams"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "His father, Jonathan Seth Mainguy, says Seth’s first name comes from Jonathan’s middle name. Holden honors Seth’s great-grandfather Holden Leonard Mainguy."
    ]
  },
  "cora-cora-beth-elizabeth-mainguy": {
    "name": "Cora \"Cora Beth\" Elizabeth Mainguy",
    "facts": [
      "Born April 4, 2017 in Raleigh, North Carolina"
    ],
    "parents": [
      "jonathan-mainguy",
      "leah-williams"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Family account from Jonathan Mainguy: Named for Leah’s grandmother Corene Folston Horne, who went by Cora."
    ]
  },
  "deacon-ray-mainguy": {
    "name": "Deacon Ray Mainguy",
    "facts": [
      "Born August 24, 2019 in Raleigh, North Carolina"
    ],
    "parents": [
      "jonathan-mainguy",
      "leah-williams"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Family account from Jonathan Mainguy: His middle name honors Claude Ray Creel."
    ]
  },
  "ezekiel-jay-mainguy": {
    "name": "Ezekiel Jay Mainguy",
    "facts": [
      "Born December 23, 2022 in Raleigh, North Carolina"
    ],
    "parents": [
      "jonathan-mainguy",
      "leah-williams"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Family account from Jonathan Mainguy: His middle name honors his great-uncle Mark Jay Creel."
    ]
  },
  "j.-g.-g.-layton": {
    "name": "John Gregory Graham Layton",
    "facts": [
      "Born about 1818 in England",
      "Married Ann Maria Pine on March 26, 1844 in Richibucto, New Brunswick",
      "Died May 23, 1888, aged 70",
      "Buried at Beechwood Cemetery, Ottawa"
    ],
    "parents": [],
    "spouses": [
      "ann-maria-pine"
    ],
    "children": [
      "louise-layton",
      "john-g-layton",
      "emily-layton",
      "rosina-layton",
      "anne-layton",
      "james-rufus-layton",
      "albert-layton",
      "davis-layton"
    ],
    "sources": [
      {
        "label": "Ottawa Free Press marriage notices, 1874 (transcription)",
        "url": "https://web.ncf.ca/es568/timesott.htm"
      },
      {
        "label": "Two Layton sisters married two Mainguy brothers",
        "url": "/logbook/two-layton-sisters/"
      },
      {
        "label": "New Brunswick Courier, April 13, 1844",
        "url": "https://archives2.gnb.ca/Search/NewspaperVitalStats/Details.aspx?culture=en-CA&guid=1771c7b7-27dd-47af-b94a-23f3bfba769a&r=1&ni=164573"
      },
      {
        "label": "Dorchester census, 1851",
        "url": "https://data2.archives.ca/e/e092/e002294926.jpg"
      },
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      },
      {
        "label": "Ottawa marriage register, May 6, 1874",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y39L-DDR"
      },
      {
        "label": "Ann Maria Maingy’s death index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JKDV-JH1"
      },
      {
        "label": "Beechwood monument, Section 35, Lot 9",
        "url": "https://www.findagrave.com/memorial/218867521/anne_maria-layton#view-photo=240065834"
      },
      {
        "label": "Carshalton marriage, July 20, 1878",
        "url": "https://www.familysearch.org/ark:/61903/1:1:N2ZX-YJR"
      },
      {
        "label": "Ottawa census, 1881",
        "url": "https://data2.archives.ca/e/e327/e008169676.jpg"
      }
    ],
    "notes": [
      "Farmer in Dorchester, land surveyor in Chatham and civil servant in Ottawa. The English marriage record and Ottawa household strongly suggest a second marriage to Mary Emma Fisher in 1878."
    ],
    "relatives": [
      {
        "id": "mary-emma-fisher",
        "relationship": "Probable second wife"
      },
      {
        "id": "gregory-charles-john-layton",
        "relationship": "Probable father"
      },
      {
        "id": "william-layton",
        "relationship": "Probable son"
      },
      {
        "id": "charles-layton",
        "relationship": "Probable son"
      }
    ]
  },
  "charles-william-clanton": {
    "name": "Charles William Clanton",
    "facts": [],
    "parents": [],
    "spouses": [
      "hannah-christian-etheridge"
    ],
    "children": [
      "samuel-bernard-clanton-sr.",
      "daniel-sidney-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton’s genealogy, entry 31 (printed p. 52)",
        "url": "https://www.scribd.com/embeds/49367079/content?start_page=54&view_mode=scroll"
      },
      {
        "label": "Bryan County court abstracts, June 1800",
        "url": "https://www.obcgs.com/wp-content/uploads/2023/02/Abstracts-of-Court-Records-of-Bryan-Co.-GA-1929.pdf"
      },
      {
        "label": "Bryan County jury list",
        "url": "https://genealogytrails.com/geo/bryan/jury-list.htm"
      },
      {
        "label": "Columbia County estate notice, March 1812",
        "url": "https://newspaperarchive.com/augusta-chronicle-mar-13-1812-p-8/"
      }
    ],
    "notes": [
      "In June 1800, Bryan County appointed Charles Clanton, Emanuel Harvey and Robert Partin to lay out a road from Bryan’s Cowpen Ferry to Partin’s Big Gap on the Bryan–Bulloch county line.",
      "A Bryan County jury list names Charles Clanton in 1797. The 1812 Columbia County estate notice names Charles Clayton and connects his executors to the Doggett family. The Columbia estate cannot verify the Bryan County man’s children."
    ]
  },
  "hannah-christian-etheridge": {
    "name": "Hannah Christian Etheridge",
    "facts": [
      "Born about 1774 (family history)"
    ],
    "parents": [],
    "spouses": [
      "charles-william-clanton"
    ],
    "children": [
      "samuel-bernard-clanton-sr.",
      "daniel-sidney-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy gives 1877 as her death year, which would put her age near 103. A death record has yet to confirm that year.",
      "Buddy Clanton’s family history identifies her parents as James Etheridge Jr. and Mary Williams and gives her birthplace as Currituck, North Carolina. These details come from the compiled genealogy and still need independent confirmation."
    ]
  },
  "samuel-bernard-clanton-sr.": {
    "name": "Samuel Bernard Clanton Sr.",
    "facts": [
      "Born in 1799 in Georgia",
      "Died in 1860 in Irwin County, Georgia"
    ],
    "parents": [
      "charles-william-clanton",
      "hannah-christian-etheridge"
    ],
    "spouses": [
      "nancy-alexander"
    ],
    "children": [
      "artimeus-j.-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Berrien County deed abstracts, Book A, page 20",
        "url": "https://docs.google.com/spreadsheets/d/13OWcff4fktWPnhLeEwF0HxJwvX1Of9cUHjs5D-6ySgA/edit"
      },
      {
        "label": "Berrien County deed index, row 18",
        "url": "https://docs.google.com/spreadsheets/d/13OWcff4fktWPnhLeEwF0HxJwvX1Of9cUHjs5D-6ySgA/edit#gid=0&range=A18:L18"
      }
    ],
    "notes": [
      "Buddy places Samuel in Houston County in 1830. A deed abstract records Samuel B. Clanton of Irwin County selling land to Wiley Tyson in 1846.",
      "The index records Samuel B. Clanton selling District 10, Land Lot 8, to Wiley Tyson for $50 on March 28, 1846. It gives no acreage. The seller’s identification as Samuel Bernard rests on initials and locality."
    ]
  },
  "daniel-sidney-clanton": {
    "name": "Daniel Sidney Clanton",
    "facts": [
      "Born about 1790 in Georgia",
      "Died by January 2, 1837, when the court appointed an administrator for his estate"
    ],
    "parents": [
      "charles-william-clanton",
      "hannah-christian-etheridge"
    ],
    "spouses": [],
    "children": [
      "samuel-ervin-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "samuel-ervin-clanton": {
    "name": "Samuel Ervin Clanton",
    "facts": [
      "Born April 10, 1819 in Bulloch County, Georgia",
      "Died July 11, 1864 in Savannah, Georgia"
    ],
    "parents": [
      "daniel-sidney-clanton"
    ],
    "spouses": [],
    "children": [
      "john-thomas-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "john-thomas-clanton": {
    "name": "John Thomas Clanton",
    "facts": [
      "Born February 20, 1864 in Brooks County, Georgia",
      "Died January 9, 1951 in Quitman, Georgia"
    ],
    "parents": [
      "samuel-ervin-clanton"
    ],
    "spouses": [],
    "children": [
      "leslie-watkins-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "leslie-watkins-clanton": {
    "name": "Leslie Watkins Clanton",
    "facts": [
      "Born July 5, 1894 in Brooks County, Georgia",
      "Died February 23, 1974 in Albany, Georgia"
    ],
    "parents": [
      "john-thomas-clanton"
    ],
    "spouses": [],
    "children": [
      "leslie-buford-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "leslie-buford-clanton": {
    "name": "Leslie Buford Clanton",
    "facts": [
      "Born November 17, 1926 in Quitman, Georgia",
      "Died August 7, 2018 (Gornto family genealogy)"
    ],
    "parents": [
      "leslie-watkins-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Gornto family genealogy",
        "url": "https://chazzcreations.com/watersbarrondeloachfugategorntotownsend_connections/gornto_family_connections"
      }
    ],
    "notes": [
      "Known as Buddy. His published pedigree (entry 666) makes him a fourth cousin of Hazel Clanton Mainguy."
    ]
  },
  "nancy-alexander": {
    "name": "Nancy Alexander",
    "facts": [
      "Born about 1802 in Georgia",
      "Died April 22, 1896 in Madison County, Florida"
    ],
    "parents": [],
    "spouses": [
      "samuel-bernard-clanton-sr."
    ],
    "children": [
      "artimeus-j.-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "james-adams-clanton": {
    "name": "James Adams Clanton",
    "facts": [
      "Born about 1850, based on age 10 in the 1860 census."
    ],
    "parents": [
      "artimeus-j.-clanton",
      "mary-ann-mcleod"
    ],
    "spouses": [],
    "children": [],
    "birthOrder": 2,
    "sources": [
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      },
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "The 1860 Madison County census records James A., age 10, in household 601 with Arthur and Mary Ann. Buddy Clanton’s family history identifies them as the parents."
    ]
  },
  "susan-clanton": {
    "name": "Susan Clanton",
    "facts": [
      "Born about 1852, based on age 8 in the 1860 census."
    ],
    "parents": [
      "artimeus-j.-clanton",
      "mary-ann-mcleod"
    ],
    "spouses": [],
    "children": [],
    "birthOrder": 3,
    "sources": [
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      },
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "The 1860 Madison County census records Susan, age 8, in household 601 with Arthur and Mary Ann. Buddy Clanton’s family history identifies them as the parents."
    ]
  },
  "mary-clanton-child-of-artimeus": {
    "name": "Mary Clanton",
    "facts": [
      "Born about 1854, based on age 6 in the 1860 census."
    ],
    "parents": [
      "artimeus-j.-clanton",
      "mary-ann-mcleod"
    ],
    "spouses": [],
    "children": [],
    "birthOrder": 4,
    "sources": [
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      },
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "The 1860 Madison County census records Mary, age 6, in household 601 with Arthur and Mary Ann. Buddy Clanton’s family history identifies them as the parents."
    ]
  },
  "john-franklin-clanton": {
    "name": "John Franklin Clanton",
    "facts": [
      "Born about 1856, based on age 4 in the 1860 census."
    ],
    "parents": [
      "artimeus-j.-clanton",
      "mary-ann-mcleod"
    ],
    "spouses": [],
    "children": [],
    "birthOrder": 5,
    "sources": [
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      },
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "The 1860 Madison County census records John, age 4, in household 601 with Arthur and Mary Ann. Buddy Clanton’s family history identifies them as the parents."
    ]
  },
  "ellen-clanton": {
    "name": "Ellen Clanton",
    "facts": [
      "Born about 1857, based on age 3 in the 1860 census."
    ],
    "parents": [
      "artimeus-j.-clanton",
      "mary-ann-mcleod"
    ],
    "spouses": [],
    "children": [],
    "birthOrder": 6,
    "sources": [
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      },
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "The 1860 Madison County census records Ellen, age 3, in household 601 with Arthur and Mary Ann. Buddy Clanton’s family history identifies them as the parents."
    ]
  },
  "samuel-p-clanton": {
    "name": "Samuel P. Clanton",
    "facts": [
      "Born about 1859, based on age 1 in the 1860 census."
    ],
    "parents": [
      "artimeus-j.-clanton",
      "mary-ann-mcleod"
    ],
    "spouses": [],
    "children": [],
    "birthOrder": 7,
    "sources": [
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      },
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "The 1860 Madison County census records Samuel, age 1, in household 601 with Arthur and Mary Ann. Buddy Clanton’s family history identifies them as the parents."
    ]
  },
  "artimeus-j.-clanton": {
    "name": "Artimeus J. Clanton",
    "facts": [
      "Born about 1821 in Georgia",
      "Died before 1900 (family history)"
    ],
    "parents": [
      "samuel-bernard-clanton-sr.",
      "nancy-alexander"
    ],
    "spouses": [
      "mary-ann-mcleod"
    ],
    "children": [
      "henry-harmon-clanton",
      "james-adams-clanton",
      "susan-clanton",
      "mary-clanton-child-of-artimeus",
      "john-franklin-clanton",
      "ellen-clanton",
      "samuel-p-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      }
    ],
    "notes": [
      "Also recorded as Arthur or Artemis. The family history transcribes federal patent 13145 for 80.31 acres in Madison County, Florida, dated December 1, 1857. The description places the tract in the north half of the southwest quarter of section 14, township 1 north, range 10 east.",
      "Buddy Clanton’s family history lists ten children for Artimeus and Mary Ann: Henry Harmon, Mary, John Franklin, Susan, Ellen, James Adams, Samuel P., Daniel, Ida and George Washington. Seven of these children appear together in Arthur and Mary Ann’s 1860 Madison County household. The relationships come from the family history. The census records household membership and supplies the relative ages used here. Daniel, Ida and George Washington are reported as born after that census."
    ]
  },
  "mary-ann-mcleod": {
    "name": "Mary Ann McLeod",
    "facts": [
      "Born in the 1820s in South Carolina"
    ],
    "parents": [],
    "spouses": [
      "artimeus-j.-clanton"
    ],
    "children": [
      "henry-harmon-clanton",
      "james-adams-clanton",
      "susan-clanton",
      "mary-clanton-child-of-artimeus",
      "john-franklin-clanton",
      "ellen-clanton",
      "samuel-p-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      }
    ],
    "notes": [
      "Buddy gives April 1827 but also reports age 35 in the 1860 census.",
      "Buddy Clanton’s family history lists ten children for Artimeus and Mary Ann: Henry Harmon, Mary, John Franklin, Susan, Ellen, James Adams, Samuel P., Daniel, Ida and George Washington. Seven of these children appear together in Arthur and Mary Ann’s 1860 Madison County household. The relationships come from the family history. The census records household membership and supplies the relative ages used here. Daniel, Ida and George Washington are reported as born after that census."
    ]
  },
  "johnny-clanton": {
    "name": "Johnny Clanton",
    "facts": [
      "Died in childhood, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "annie-brantley"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Annie Brantley in family 234."
    ]
  },
  "talley-clanton": {
    "name": "Talley Clanton",
    "facts": [
      "Died in childhood, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "annie-brantley"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Annie Brantley in family 234."
    ]
  },
  "thomas-jefferson-clanton": {
    "name": "Thomas Jefferson Clanton",
    "facts": [
      "Born in 1874, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "annie-brantley"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Annie Brantley in family 234."
    ]
  },
  "mary-virginia-clanton": {
    "name": "Mary Virginia Clanton",
    "facts": [
      "Born in 1876, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "annie-brantley"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Annie Brantley in family 234."
    ]
  },
  "georgia-ann-clanton": {
    "name": "Georgia Ann Clanton",
    "facts": [
      "Born in 1879, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "annie-brantley"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Annie Brantley in family 234."
    ]
  },
  "essie-clanton": {
    "name": "Essie Clanton",
    "facts": [
      "Born in 1891, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "ella-kelly"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Ella Kelly in family 234."
    ]
  },
  "allene-clanton": {
    "name": "Allene Clanton",
    "facts": [
      "Born in 1892, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "ella-kelly"
    ],
    "spouses": [
      "belton-johnson"
    ],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Berrien County marriage index",
        "url": "https://www.georgiaprobaterecords.com/Marriage/SearchMarriages.aspx"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Ella Kelly in family 234.",
      "The Berrien County marriage index identifies the groom as B.S. Johnson. The family history gives his first name as Belton.",
      "Buddy Clanton reports that Allene and Belton were buried in Fort Lauderdale. The cemetery is unidentified."
    ]
  },
  "perry-leland-clanton": {
    "name": "Perry Leland Clanton",
    "facts": [
      "Born in 1894, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "ella-kelly"
    ],
    "spouses": [
      "hattie-e-coppage"
    ],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Berrien County marriage index",
        "url": "https://vault.georgiaarchives.org/digital/collection/countyfilm/id/190075"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Ella Kelly in family 234.",
      "The county index lists the groom as Leland Clanton."
    ]
  },
  "ora-belle-clanton": {
    "name": "Ora Belle Clanton",
    "facts": [
      "Born in 1901, according to the Clanton family history."
    ],
    "parents": [
      "henry-harmon-clanton",
      "ella-kelly"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy Clanton lists this child under Henry Harmon Clanton and Ella Kelly in family 234."
    ]
  },
  "belton-johnson": {
    "name": "Belton Johnson",
    "facts": [
      "Married Allene Clanton on December 26, 1909 in Berrien County, Georgia."
    ],
    "parents": [],
    "spouses": [
      "allene-clanton"
    ],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Berrien County marriage index",
        "url": "https://www.georgiaprobaterecords.com/Marriage/SearchMarriages.aspx"
      }
    ],
    "notes": [
      "Buddy Clanton reports a Fort Lauderdale burial for Belton and Allene, without naming a cemetery."
    ]
  },
  "hattie-e-coppage": {
    "name": "Hattie E. Coppage",
    "facts": [
      "Married Perry Leland Clanton on June 25, 1916 in Berrien County, Georgia."
    ],
    "parents": [],
    "spouses": [
      "perry-leland-clanton"
    ],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Berrien County marriage index",
        "url": "https://vault.georgiaarchives.org/digital/collection/countyfilm/id/190075"
      }
    ]
  },
  "henry-harmon-clanton": {
    "name": "Henry Harmon Clanton",
    "facts": [
      "Born about 1852 in Georgia",
      "Died in 1922 in Hahira, Georgia, according to the family history"
    ],
    "parents": [
      "artimeus-j.-clanton",
      "mary-ann-mcleod"
    ],
    "spouses": [
      "annie-brantley",
      "ella-kelly"
    ],
    "children": [
      "paul-mathew-clanton",
      "henry-vasco-clanton",
      "bura-jones-clanton",
      "dewey-clanton",
      "johnny-clanton",
      "talley-clanton",
      "thomas-jefferson-clanton",
      "mary-virginia-clanton",
      "georgia-ann-clanton",
      "essie-clanton",
      "allene-clanton",
      "perry-leland-clanton",
      "ora-belle-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1860 Madison County census transcription, household 601, lines 24–32",
        "url": "https://www.us-census.org/pub/usgenweb/census/fl/madison/1860/pg00216.txt#:~:text=CLANTON%20%20%20%20%20%20%20%20Arthur"
      }
    ],
    "notes": [
      "The 1860 Madison County census records Henry H., age 12, in household 601 with Arthur and Mary Ann. Buddy Clanton’s family history identifies them as the parents."
    ],
    "birthOrder": 1
  },
  "ella-kelly": {
    "name": "Ella Kelly",
    "facts": [
      "Born in 1868",
      "Died in 1942"
    ],
    "parents": [],
    "spouses": [
      "henry-harmon-clanton"
    ],
    "children": [
      "henry-vasco-clanton",
      "bura-jones-clanton",
      "dewey-clanton",
      "essie-clanton",
      "allene-clanton",
      "perry-leland-clanton",
      "ora-belle-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "annie-brantley": {
    "name": "Annie Brantley",
    "facts": [
      "Born about 1854"
    ],
    "parents": [],
    "spouses": [
      "henry-harmon-clanton"
    ],
    "children": [
      "paul-mathew-clanton",
      "johnny-clanton",
      "talley-clanton",
      "thomas-jefferson-clanton",
      "mary-virginia-clanton",
      "georgia-ann-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "paul-mathew-clanton": {
    "name": "Paul Mathew Clanton",
    "facts": [
      "Born June 26, 1884 in Berrien County, Georgia",
      "Died July 5, 1963 in Hahira, Georgia"
    ],
    "parents": [
      "henry-harmon-clanton",
      "annie-brantley"
    ],
    "spouses": [
      "pauline-harris-clanton"
    ],
    "children": [
      "eugene-ernest-clanton",
      "vonnie-harris-clanton",
      "mary-lorene-clanton",
      "doris-ann-clanton",
      "paul-m-clanton-jr",
      "ila-clanton",
      "jack-melvin-clanton",
      "inez-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "The 1940 census lists his sharecropping household immediately before that of his half-brother Vasco."
    ]
  },
  "henry-vasco-clanton": {
    "name": "Henry Vasco Clanton",
    "facts": [
      "Born about 1897 in Georgia"
    ],
    "parents": [
      "henry-harmon-clanton",
      "ella-kelly"
    ],
    "spouses": [
      "thelma-clanton"
    ],
    "children": [
      "hazel",
      "billie-clanton",
      "donald-hill-clanton",
      "shirley-clanton",
      "patricia-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Fort Lauderdale telephone directory, August 1948",
        "url": "https://www.loc.gov/resource/gdcmassbookdig.usteledirec06906/?sp=224"
      },
      {
        "label": "Fort Lauderdale telephone directory, August 1949",
        "url": "https://www.loc.gov/resource/gdcmassbookdig.usteledirec06906/?sp=469"
      },
      {
        "label": "Hollywood Sun-Tattler, October 8, 1964, p. 9-A",
        "url": "https://digitalarchives.broward.org/digital/collection/p16146coll7/id/37292"
      },
      {
        "label": "View the service-award photograph and caption on page 9-A",
        "url": "/records/clanton/1964-port-service-awards.pdf"
      },
      {
        "label": "Georgia Probate Records marriage index, select Berrien and search Johnson with Clanton",
        "url": "https://www.georgiaprobaterecords.com/Marriage/SearchMarriages.aspx"
      },
      {
        "label": "Berrien County marriage book, C index, entry for page 34",
        "url": "https://vault.georgiaarchives.org/digital/collection/countyfilm/id/190075"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      },
      {
        "label": "Fort Lauderdale telephone directories, searchable edition text",
        "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/usteledirec06906/usteledirec06906.text.txt"
      }
    ],
    "notes": [
      "Recorded as H. Vascoe Clanton in 1940. His reported age was 43. Buddy’s genealogy gives 1898 as his birth year.",
      "On April 8, 1940, Thelma reported that Vasco sharecropped near Hahira. The family rented its Boyett Road home for $2 a month. The owner of the fields is unknown.",
      "A 1964 service-award photograph identifies Henry V. Clanton, a Broward County Port Authority maintenance employee, as the first man on the left in the front row. Jonathan Mainguy identified the employee as his relative Henry Vasco Clanton. His father remembered that Vasco worked at the port.",
      "The Clanton genealogy identifies Allene Clanton as Vasco’s sister. The Berrien marriage register independently records her marriage to B.S. Johnson on December 26, 1909. That entry gives no parents or siblings.",
      "Family research identifies Leland Clanton as Vasco’s brother. Berrien County recorded Leland’s marriage to Hattie E. Coppage on June 25, 1916. The marriage index establishes the couple; it gives no sibling relationship.",
      "The August 1948 Fort Lauderdale telephone directory lists H. V. and Hazel at 93 Dr Kennedy Homes. By the December 1948 edition, both are listed at 920 SW 17th Street. The August 1949 edition repeats that address. Thelma does not appear in these entries."
    ]
  },
  "bura-jones-clanton": {
    "name": "Bura Jones Clanton",
    "facts": [
      "Born May 3, 1903",
      "Died in February 1982 in Cook County, Georgia"
    ],
    "parents": [
      "henry-harmon-clanton",
      "ella-kelly"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "dewey-clanton": {
    "name": "Dewey Clanton",
    "facts": [
      "Born July 13, 1905",
      "Died in February 1986"
    ],
    "parents": [
      "henry-harmon-clanton",
      "ella-kelly"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "thelma-clanton": {
    "name": "Thelma Clanton",
    "facts": [
      "Born about 1903–04 in Georgia, based on the age she gave in 1940."
    ],
    "parents": [],
    "spouses": [
      "henry-vasco-clanton"
    ],
    "children": [
      "hazel",
      "billie-clanton",
      "donald-hill-clanton",
      "shirley-clanton",
      "patricia-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "New River household, 1910",
        "url": "https://archive.org/details/13thcensus1910po172unit/page/n802/mode/1up"
      },
      {
        "label": "1930 Cecil household",
        "url": "https://archive.org/details/georgiacensus00reel349/page/n338/mode/1up"
      },
      {
        "label": "Mary Brady Odom obituary",
        "url": "https://www.legacy.com/us/obituaries/name/mary-odom-obituary?id=58404384"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "Buddy’s genealogy spells her maiden surname Livington. The marriage date and maiden spelling await confirmation.",
      "Thelma gave her age as 36 and her birthplace as Georgia in the 1940 census. A possible match in the 1910 New River household is Telma, daughter of William D. and Rebecca Livingston.",
      "If the New River identification is correct, her siblings included Henry C., Audrey and Hillman. Henry’s later household also identifies John C. and Ruth as siblings.",
      "Thelma supplied the family’s 1940 census answers on Boyett Road. She reported living on a Lowndes County farm in 1935 and completing one year of high school. In 1940 the family rented their house for two dollars a month. Vasco worked as a sharecropper. Billie, Hazel and Hill were at home.",
      "The circled X beside Thelma on line 22 identifies her as the person who answered the census questions. She reported housework in 1940 and zero weeks of paid work in 1939.",
      "The Clanton family history reports a Fort Lauderdale burial. Her cemetery and grave have yet to be identified.",
      "The obituary of Mary Brady Odom identifies her mother as Ruth Livingston Brady. This establishes the Livingston spelling in Ruth’s family. The proposed identification of Ruth as Thelma’s sister still depends on linking the New River schoolgirl to the married Thelma."
    ]
  },
  "billie-clanton": {
    "name": "Billie Clanton",
    "facts": [
      "Born about 1925–26 in Georgia (1940 census)"
    ],
    "parents": [
      "henry-vasco-clanton",
      "thelma-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "Also called Billy. The 1940 census records him as 14.",
      "Entry 411 of Buddy Clanton’s family history pairs Billy Clanton with Audrey Austin. No independent marriage record has been identified."
    ]
  },
  "donald-hill-clanton": {
    "name": "Donald Hill Clanton",
    "facts": [
      "Born about 1935–36 in Georgia (1940 census)"
    ],
    "parents": [
      "henry-vasco-clanton",
      "thelma-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "Listed as Hill, age four, in the 1940 household."
    ]
  },
  "shirley-clanton": {
    "name": "Shirley Clanton",
    "facts": [],
    "parents": [
      "henry-vasco-clanton",
      "thelma-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ]
  },
  "patricia-clanton": {
    "name": "Patricia Clanton",
    "facts": [],
    "parents": [
      "henry-vasco-clanton",
      "thelma-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "The family history says Patricia died in infancy."
    ]
  },
  "samuel-john-robins": {
    "name": "Rev. Samuel John Robins",
    "facts": [
      "Birth registered in Cardiff in 1871 (11a, page 257), mother’s maiden surname Perkins.",
      "Private secretary to the superintendent general of the Department of Indian Affairs in Ottawa in 1915."
    ],
    "parents": [
      "john-robins-dock-clerk",
      "margaret-perkins"
    ],
    "spouses": [
      "louisa-martha-attwood"
    ],
    "children": [
      "gwendolyn-louise-robins",
      "ralph-gladstone-robins",
      "maud-louise-robins"
    ],
    "sources": [
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "England and Wales marriage index",
        "url": "https://www.freebmd.org.uk/cgi/search.pl"
      },
      {
        "label": "Ottawa City Directory, 1915",
        "url": "https://archive.org/details/ottawadirec191500midiuoft"
      },
      {
        "label": "Samuel John’s baptism",
        "url": "https://www.familysearch.org/ark:/61903/1:1:FM92-YTL"
      },
      {
        "label": "1915 civil service roster, page 262",
        "url": "/records/mainguy/1915-civil-service-list-page-262.pdf"
      },
      {
        "label": "Captioned portrait",
        "url": "/records/mainguy/rev-samuel-john-robins.jpg"
      },
      {
        "label": "Scapegoat Hill church history",
        "url": "/records/mainguy/scapegoat-hill-baptists-of-yorkshire.pdf"
      },
      {
        "label": "Samuel Howe’s 1905 probate entry",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/0ede8144-105a-4deb-bc76-28c378b641d3/file:content/002206_robertson_1905.pdf"
      },
      {
        "label": "Morrisburg Leader, March 30, 1911, front page",
        "url": "https://archive.sdgcounties.ca/uploads/r/dundas-county-archives/b/4/3/b43b2b2c9c476f13dd258199e0f22021d60cb1a10ba15f8016d7c8ab9cea4293/1911-03-30.pdf#page=1"
      },
      {
        "label": "1913 Ottawa directory, department listing",
        "url": "https://archive.org/details/ottawadirec191300midiuoft/mode/2up?q=%22S.+J.+Robins%22"
      },
      {
        "label": "Civil Service List of Canada, printed p. 262",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/The_Civil_Service_List_of_Canada_for_1915._%28IA_1916v51i25p30_1213%29.pdf#page=270"
      },
      {
        "label": "1917 Ottawa directory",
        "url": "https://archive.org/details/opl-1917-OttawaCityDirectory"
      },
      {
        "label": "1918 Ottawa directory",
        "url": "https://archive.org/details/opl-1918-OttawaCityDirectory"
      },
      {
        "label": "Vernon’s 1911 Brockville directory, First Baptist Church",
        "url": "https://archive.org/details/vernonbrockville00vernuoft/mode/2up?q=%22First+Baptist+Church%22"
      },
      {
        "label": "Brockville Museum walking guide, stop 18",
        "url": "https://brockvillemuseum.com/wp-content/uploads/2023/09/65ea58_8cea3c8e26d7430c98b244a17b71790a.pdf#page=2"
      },
      {
        "label": "1911 Brockville household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QV9R-PBHT"
      },
      {
        "label": "1913 Ottawa directory, Samuel at Westminster Apartments, p. 720",
        "url": "https://archive.org/details/ottawadirec191300midiuoft/page/720/mode/1up"
      },
      {
        "label": "1914 Ottawa street directory, 138 Lewis Street, p. 110",
        "url": "https://archive.org/details/ottawadirec191400midiuoft/page/110/mode/1up"
      },
      {
        "label": "1914 Ottawa directory, printed p. 768, left column",
        "url": "https://archive.org/details/ottawadirec191400midiuoft/page/768/mode/1up"
      },
      {
        "label": "View the directory page naming Gwendoline and Samuel at 138 Lewis",
        "url": "/records/robins/ottawa-1914-page-768.jpg"
      },
      {
        "label": "1915 Ottawa directory, printed p. 771, right column",
        "url": "https://archive.org/details/ottawadirec191500midiuoft/page/771/mode/1up"
      },
      {
        "label": "View the 1915 directory page for Gwendoline and Samuel",
        "url": "/records/robins/ottawa-1915-page-771.jpg"
      },
      {
        "label": "Virginian passenger index, Robins, S.J., age 39, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/#:~:text=Robins%2C%20S.J."
      },
      {
        "label": "City of Brockville, history and photographs of Victoria Hall",
        "url": "https://brockville.com/city-services/cultural-services/heritage/city-hall-history/"
      },
      {
        "label": "Ottawa’s East Block in 1913, Library of Congress photograph",
        "url": "https://www.loc.gov/item/2019630060/"
      },
      {
        "label": "1913 directory, cabinet listing",
        "url": "https://archive.org/details/ottawadirec191300midiuoft/mode/2up?q=%22William+James+Roche%22"
      },
      {
        "label": "1918 roster, printed p. 134",
        "url": "https://archive.org/details/1919v54i9p30_1445/page/134/mode/1up"
      },
      {
        "label": "1916 roster, printed p. 420",
        "url": "https://archive.org/details/1917v52i19p30_1294/page/420/mode/1up"
      },
      {
        "label": "1914 departmental staff return, printed p. 162",
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Report_of_the_Department_of_Indian_Affairs_for_the_year_ended_31st_March%2C_1914._%28IA_1915v50i23p27_1133%29.pdf#page=194"
      },
      {
        "label": "Toronto directory, 1931, alphabetical entry",
        "url": "https://archive.org/details/torontocitydirectory1931/page/n1353/mode/1up"
      },
      {
        "label": "Toronto directory, 1931, Castle View Avenue",
        "url": "https://archive.org/details/torontocitydirectory1931/page/n1861/mode/1up"
      }
    ],
    "notes": [
      "On September 10, 1898, Samuel laid a foundation stone for the new Baptist chapel at Scapegoat Hill on behalf of his congregation. He left for Birchcliffe before the chapel opened. The church history includes his portrait.",
      "The Morrisburg Leader of March 30, 1911 reported that Samuel resigned his Brockville Baptist pastorate after a disagreement in the congregation. Many parishioners attended his service on March 26, 1911, at Victoria Hall, now Brockville City Hall at 1 King Street West. Several Sunday school teachers resigned, and pupils left with them. The newspaper did not identify the issue in dispute.",
      "The 1913 Ottawa directory identifies Samuel as private secretary to William James Roche, superintendent general of Indian Affairs. The federal roster dates Samuel’s appointment to January 28, 1913.",
      "The 1917 and 1918 Ottawa directories list Gwendoline L. R. Robins, clerk, with her father Samuel at the Westminster Apartments. The 1918 entry gives apartment 12, 150 Metcalfe Street.",
      "The 1911 Brockville directory names Samuel as pastor of First Baptist Church at Court House Square and Pine Street and lists his home at 124 Pine Street. The church building, at 5 Pine Street, dates to 1878–1879.",
      "The 1911 census index places Samuel on line 10 of household 42 in Brockville with Louisa and their three children. It gives his birthplace as Wales and his immigration year as 1909.",
      "In 1913 the Ottawa directory lists Samuel lodging at 9 Westminster Apartments while working as private secretary to the superintendent general of Indian Affairs. In 1914 both the street and alphabetical directories place him at 138 Lewis Street, where Gwendoline also appears. The 1915 directory repeats their shared address.",
      "The passenger index records “Robins, S.J.” at age 39 on the Virginian’s May 8, 1909 arrival at Quebec. All five family entries refer to film T-4760, manifest page 010-00J.",
      "The 1913 directory places the Department of Indian Affairs in Ottawa’s Eastern Block, where Samuel served as William James Roche’s private secretary. Herbert’s sister Gertrude worked for Finance in the same building. Samuel’s recorded annual salary rose from $1,650 in April 1914 to $1,700 in 1915, $1,750 in 1916 and $1,850 in 1918.",
      "A possible later record appears in Toronto. The 1931 directory lists Major S. J. Robins at 23 Castle View Avenue and names Samuel J. Robins as managing director of the Hotel Association of Ontario. His name and rank fit Gwendoline’s father. The Toronto entries give no family relationship that establishes the identification."
    ],
    "portrait": {
      "url": "/records/mainguy/rev-samuel-john-robins.jpg",
      "caption": "Rev. Samuel John Robins, as pictured in the 1921 chapel history."
    }
  },
  "louisa-martha-attwood": {
    "name": "Louisa Martha Attwood",
    "facts": [
      "Birth registered in Clifton in 1867 (6a, page 143), mother’s maiden surname Boyer.",
      "Baptized March 31, 1867 at St Philip and Jacob, Bristol.",
      "Died April 18, 1921 in Ottawa.",
      "Buried April 20, 1921 at Beechwood Cemetery."
    ],
    "parents": [
      "aaron-purnell-attwood",
      "sarah-ann-boyer"
    ],
    "spouses": [
      "samuel-john-robins"
    ],
    "children": [
      "gwendolyn-louise-robins",
      "ralph-gladstone-robins",
      "maud-louise-robins"
    ],
    "sources": [
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "England and Wales marriage index",
        "url": "https://www.freebmd.org.uk/cgi/search.pl"
      },
      {
        "label": "Louisa’s baptism",
        "url": "https://www.familysearch.org/ark:/61903/1:1:XT31-SNR"
      },
      {
        "label": "1891 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:4K94-RT2"
      },
      {
        "label": "Ottawa death registration 10175",
        "url": "https://www.familysearch.org/ark:/61903/1:1:J6VJ-XF7"
      },
      {
        "label": "Minnedosa passenger entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:2HG6-7NV"
      },
      {
        "label": "1911 Brockville household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QV9R-PBHT"
      },
      {
        "label": "Victoria Daily Times shipping column, June 28",
        "url": "https://archive.org/details/victoriadailytimes19200628/mode/2up?q=Minnedosa"
      },
      {
        "label": "Canadian vessel index for 1920, item 7098",
        "url": "https://www.bac-lac.gc.ca/eng/discover/immigration/immigration-records/passenger-lists/passenger-lists-1865-1922/Pages/list.aspx?Year=1920"
      },
      {
        "label": "Minnedosa voyage 15 cover, Library and Archives Canada, T-16189, image 92",
        "url": "https://heritage.canadiana.ca/view/oocihm.lac_reel_t16189/92"
      },
      {
        "label": "Cabin passenger index, Louisa Robins, first row, image 152",
        "url": "https://heritage.canadiana.ca/view/oocihm.lac_reel_t16189/152"
      },
      {
        "label": "View the passenger index image",
        "url": "/records/mainguy/minnedosa-1920-louisa-robins-index.jpg"
      },
      {
        "label": "Virginian passenger index, Robins, Mrs, age 41, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/#:~:text=Robins%2C%20Mrs"
      }
    ],
    "notes": [
      "The baptism names both parents. Her birth registration supplies Boyer as her mother’s maiden surname.",
      "Ontario death registration 10175 records her under the spelling Louisa Martha Robbins.",
      "The May 8, 1909 Virginian passenger index places Mrs. Robins, 41, on the same manifest page as S. J., G. L., Ralph and M. L. Robins (film T-4760, page 010-00J). The five appear together by name in Brockville in 1911. These records strongly identify the passenger as Louisa, despite the one-year difference from her registered age.",
      "The Minnedosa reached Quebec from Liverpool on June 27, 1920. Her father Aaron had died in Bristol on March 14. Her eastbound sailing, travelling companions and reason for the visit remain unverified.",
      "The cabin passenger index lists Louisa Robins, age 52, with Montreal, Quebec, as her destination and ticket number 341. The first two columns point to manifest page 5, line 17. The index records her destination at booking. It gives no onward itinerary."
    ]
  },
  "ralph-gladstone-robins": {
    "name": "Ralph Gladstone Robins",
    "facts": [
      "Birth registered in Huddersfield, September quarter 1898 (9a, page 371). Mother’s maiden surname Attwood."
    ],
    "parents": [
      "samuel-john-robins",
      "louisa-martha-attwood"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "Ottawa city directory, Robins listings",
        "url": "https://archive.org/details/opl-1922-OttawaCityDirectory/page/n744/mode/1up"
      },
      {
        "label": "1921 Ottawa directory",
        "url": "https://archive.org/details/opl-1921-OttawaCityDirectory"
      },
      {
        "label": "1922 Ottawa directory, Ralph Robins",
        "url": "https://archive.org/details/opl-1922-OttawaCityDirectory/mode/2up?q=Robins+Ralph"
      },
      {
        "label": "1922 Ottawa street listing",
        "url": "https://archive.org/details/opl-1922-OttawaCityDirectory/page/n74/mode/1up"
      },
      {
        "label": "1923 Ottawa street directory, p. 74",
        "url": "https://archive.org/details/opl-1923-OttawaCityDirectory/page/n79/mode/1up"
      },
      {
        "label": "1920 alphabetical directory, Ralph G. Robins",
        "url": "https://archive.org/details/opl-1920-OttawaCityDirectory/page/n719/mode/1up"
      },
      {
        "label": "1920 street directory, Vimy Apartments",
        "url": "https://archive.org/details/opl-1920-OttawaCityDirectory/page/n69/mode/1up"
      },
      {
        "label": "1927 directory, Ralph W. Robins, printed page 599",
        "url": "https://archive.org/details/opl-1927-OttawaCityDirectory/page/n590/mode/1up"
      },
      {
        "label": "1911 Brockville household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QV9R-PBHT"
      },
      {
        "label": "Virginian passenger index, Robins, Ralph, age 10, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/#:~:text=Robins%2C%20Ralph"
      },
      {
        "label": "Library and Archives Canada, First World War personnel catalogue, item 600407",
        "url": "https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=pffww&IdNumber=600407&ST=STAH"
      },
      {
        "label": "1915 Ottawa directory, printed p. 771, right column",
        "url": "https://archive.org/details/ottawadirec191500midiuoft/page/771/mode/1up"
      }
    ],
    "notes": [
      "In 1920 Ralph G. Robins lived in apartment 6 of the Vimy Apartments, 244 Charlotte Street, Ottawa. In 1921 he was listed in apartment 2 at 219 Waverley. Both directories identify him as a clerk in the Department of Soldiers’ Civil Re-establishment.",
      "The 1922 directory lists Ralph as a clerk at 50½ Carling Avenue. The 1923 street directory marks the apartment vacant. His next address remains unknown. A 1927 listing for a Finance Department clerk at 128 Pretoria Avenue gives the name Ralph W. Robins. The different middle initial leaves that identification open.",
      "The 1911 Brockville census index lists Ralph, age thirteen, with his parents and sisters. Its Welsh birthplace conflicts with his Huddersfield birth registration.",
      "The passenger index records “Robins, Ralph” at age 10 on the Virginian’s May 8, 1909 arrival at Quebec. All five family entries refer to film T-4760, manifest page 010-00J.",
      "Earlier family research cites an enlistment paper that reportedly names Ralph’s mother Louise at 138 Lewis Street in Ottawa. The 1915 city directory independently places his father Samuel and sister Gwendoline there. The original enlistment paper still needs verification, and Ralph’s unit and service history remain open."
    ]
  },
  "maud-louise-robins": {
    "name": "Maud Louise Robins",
    "facts": [
      "Birth registered in Todmorden, June quarter 1902 (9a, page 223). Mother’s maiden surname Attwood."
    ],
    "parents": [
      "samuel-john-robins",
      "louisa-martha-attwood"
    ],
    "spouses": [
      "charles-t-morrison"
    ],
    "children": [
      "william-j-darch"
    ],
    "sources": [
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "1950 callback sheet, lines 20–23",
        "url": "https://1950census.archives.gov/iiif/2/1950census%2F43290879-Florida%2F43290879-Florida-223031%2F43290879-Florida-223031-0016.jpg/full/full/0/default.jpg"
      },
      {
        "label": "Darch family compilation",
        "url": "https://www.dickglover.co.uk/e5094.html#p2881"
      },
      {
        "label": "Original New Jersey marriage index, bottom of page",
        "url": "https://archive.org/details/NJ_Marriage_Index_Brides_1920-1929_P-S/page/n296/mode/1up"
      },
      {
        "label": "Original state birth index, reel 77, image 17, lower part of page",
        "url": "https://archive.org/details/New_Jersey_Geographic_Birth_Index_-_reel_77_-_1925-1929/page/n17/mode/1up"
      },
      {
        "label": "Maud Robins, border entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:X2PL-JZ9"
      },
      {
        "label": "1921 Ottawa household",
        "url": "/records/mainguy/1921-canada-census-ottawa-mainguy.jpg"
      },
      {
        "label": "Rouses Point border manifest, front",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-front.pdf"
      },
      {
        "label": "Rouses Point border manifest, reverse",
        "url": "/records/mainguy/1922-rouses-point-border-manifest-back.pdf"
      },
      {
        "label": "Herbert’s railway landing entry, December 27, 1921",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-89D9-43DP"
      },
      {
        "label": "1911 Brockville household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QV9R-PBHT"
      },
      {
        "label": "Virginian passenger index, Robins, M.L, age 6, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/#:~:text=Robins%2C%20M.L"
      }
    ],
    "notes": [
      "In 1921 Maud lived at 201 Waverley in Ottawa with her sister Gwendoline, Herbert and their children Constance and Robert. All five appear together on the Rouses Point manifest for Vineland, New Jersey. Maud, nineteen, gave Hebden Bridge as her birthplace, paid her own fare and carried $75. Herbert’s landing entry dates the Rutland Railway crossing to December 27, 1921.",
      "In 1950 Charles T. Morrison and his English-born wife Maud L. lived at 402 SE 1st Street in Oakland Park with his stepson William Darch and William’s wife Roxie. Age, birthplace and proximity to Gwendoline strongly support identifying Maud as her sister. A New Jersey birth index lists William Darch on June 19, 1925. George William Darch remains a probable earlier husband.",
      "Gwendoline’s household was at 349 SE 1st Street and Maud’s was at 402. Both addresses are on the same street. The census gives no distance between the houses.",
      "The 1911 Brockville census index lists Maud, age nine, with her parents, Gwendoline and Ralph. Its Welsh birthplace conflicts with her English birth registration.",
      "The passenger index records “Robins, M.L” at age 6 on the Virginian’s May 8, 1909 arrival at Quebec. All five family entries refer to film T-4760, manifest page 010-00J."
    ]
  },
  "claude-ray-creel": {
    "name": "Claude Ray Creel",
    "facts": [
      "Born in Ovett, Mississippi, in 1926. Grew up on a farm near Richton.",
      "Died December 30, 2007."
    ],
    "parents": [
      "benjamin-alva-creel",
      "mahala-elizabeth-morris"
    ],
    "spouses": [
      "dorothy-nan-johnson"
    ],
    "children": [
      "terry-creel",
      "karen-creel",
      "frances-creel",
      "mark-jay-creel"
    ],
    "sources": [
      {
        "label": "Claude Ray Creel’s obituary",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      },
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1930 federal census, roll 1151, image 426",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      },
      {
        "label": "1930 census image, Jones County, sheet 1B, family 18",
        "url": "/records/creel/1930-alva-mahala-household.jpg"
      }
    ],
    "notes": [
      "His obituary reports Army combat service in the Philippines, where he was wounded, and a move to Fort Walton Beach in 1950 for civilian work at Eglin Air Force Base. It names his wife Dorothy, daughter Terri and sisters Grace and Doris, and identifies his Moose lodge as 2193."
    ]
  },
  "dorothy-nan-johnson": {
    "name": "Dorothy Nan Johnson",
    "facts": [
      "Identified with her mother Nancy in a Johnson family photograph."
    ],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [
      "claude-ray-creel"
    ],
    "children": [
      "terry-creel",
      "karen-creel",
      "frances-creel",
      "mark-jay-creel"
    ],
    "sources": [
      {
        "label": "Johnson family photograph, Perry County",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Claude Ray Creel’s obituary",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      },
      {
        "label": "Fred Johnson’s Naval Academy memorial, including the Biloxi Daily Herald funeral report, August 10, 1934, p. 5",
        "url": "https://usnamemorialhall.org/honorees/lt-joseph-f-johnson-usn/"
      }
    ],
    "notes": [
      "Brett Johnson’s caption identifies Dorothy at the far left of the front row. John Henry Stewart Johnson sits between her and her mother, Nancy Kittrell Johnson. The contributor expressed uncertainty about the people in the back row.",
      "Dorothy’s daughter Terri identifies four of her uncles who attended the U.S. Naval Academy at Annapolis: Fred (Joseph Frederick Johnson), Jim (James Everett Johnson), Cecil Vernon Johnson and John Henry Stewart Johnson. At Fred’s funeral in 1934, the Biloxi Daily Herald identified Jim and Stewart as ensigns and Cecil as a midshipman."
    ]
  },
  "benjamin-alva-creel": {
    "name": "Benjamin Alva Creel",
    "facts": [
      "Born April 17, 1893 in Blodgett, Mississippi according to his compiled family profile. 1893–1980. Recorded as Ben in 1900 and Alva in 1910 in the Jones County household of Charles and Hattie Creel."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [
      "mahala-elizabeth-morris"
    ],
    "children": [
      "claude-ray-creel",
      "alma-ree-creel",
      "grace-creel",
      "doris-creel",
      "william-s-creel",
      "george-edward-creel",
      "elma-creel",
      "james-roscoe-creel"
    ],
    "sources": [
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1900 U.S. census, Jones County, Beat 4, lines 82–86",
        "url": "/records/mainguy/creel-1900-jones-census.jpg"
      },
      {
        "label": "1910 U.S. census, Jones County, Beat 4, lines 65–70",
        "url": "/records/mainguy/creel-1910-jones-census.jpg"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      },
      {
        "label": "1930 federal census, roll 1151, image 426",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      },
      {
        "label": "1930 census image, Jones County, sheet 1B, family 18",
        "url": "/records/creel/1930-alva-mahala-household.jpg"
      }
    ],
    "notes": [
      "The 1900 Jones County household includes Ben A., Vannie M. and Retta A. The enumerator recorded four children born to Hattie and three living. The 1910 household lists Alva, Retta, Elbert and Edward.",
      "On January 13, 1920, Charley and Hattie were enumerated with six children in Beat 4 Southeast. Elbert and Edward appear again, followed by David, Austin, Artis and Jesse. The next household is Benjamin and Mahala with William, Alma and George.",
      "In the 1930 Jones County census, Alva B. Creel was 37 and Mahala was 38. Their household includes daughters Alma Ree and Grace. Claude Ray appears as a son on line 85.",
      "The 1900 census records his birth as April 1892. The compiled family profile gives April 17, 1893."
    ]
  },
  "mahala-elizabeth-morris": {
    "name": "Mahala Elizabeth Morris",
    "facts": [
      "1891–1972"
    ],
    "parents": [],
    "spouses": [
      "benjamin-alva-creel"
    ],
    "children": [
      "claude-ray-creel",
      "alma-ree-creel",
      "grace-creel",
      "doris-creel",
      "william-s-creel",
      "george-edward-creel",
      "elma-creel",
      "james-roscoe-creel"
    ],
    "sources": [
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1930 federal census, roll 1151, image 426",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      },
      {
        "label": "1930 census image, Jones County, sheet 1B, family 18",
        "url": "/records/creel/1930-alva-mahala-household.jpg"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      }
    ],
    "notes": [
      "In the 1930 Jones County census, Alva B. Creel was 37 and Mahala was 38. Their household includes daughters Alma Ree and Grace. Claude Ray appears as a son on line 85."
    ]
  },
  "charles-everett-creel": {
    "name": "Charles Everett Creel",
    "facts": [
      "Ovett Cemetery gives February 9, 1868 to September 2, 1922. The 1900 census gives January 1872, while his 1910 age supports 1868.",
      "Married about 1891, estimated from nine years of marriage in the 1900 census and nineteen in 1910."
    ],
    "parents": [],
    "spouses": [
      "hattie-melinda-bonner"
    ],
    "children": [
      "benjamin-alva-creel",
      "vennie-m-creel",
      "retta-a-creel",
      "elbert-creel",
      "edward-creel-jones",
      "david-percy-creel",
      "austin-lee-creel",
      "artis-tencel-creel",
      "jessie-pauline-creel"
    ],
    "sources": [
      {
        "label": "Ovett Cemetery transcription",
        "url": "https://genealogytrails.com/miss/jones/cemeteries/ovett.html"
      },
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "Mississippi state enumeration, Jones County, scan 226",
        "url": "https://da.mdah.ms.gov/series/sos/jones/100/1880/detail/40930"
      },
      {
        "label": "Jones County school enumeration, Erata, 1885",
        "url": "/records/creel/1885-erata-school-enumeration.jpg"
      },
      {
        "label": "Jones County census, Charles and Hattie with Ben, 1900",
        "url": "/records/creel/1900-creel-household.jpg"
      },
      {
        "label": "Jones County census, Charley and Hattie with Alva, 1910",
        "url": "/records/creel/1910-creel-household.jpg"
      },
      {
        "label": "Mississippi death index, 1922",
        "url": "/records/creel/1922-death-index.jpg"
      },
      {
        "label": "1900 U.S. census, Jones County, Beat 4, lines 82–86",
        "url": "/records/mainguy/creel-1900-jones-census.jpg"
      },
      {
        "label": "1910 U.S. census, Jones County, Beat 4, lines 65–70",
        "url": "/records/mainguy/creel-1910-jones-census.jpg"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      },
      {
        "label": "1880 federal census, C. E. Creel in the Smith household",
        "url": "/records/creel/1880-smith-household.jpg"
      },
      {
        "label": "1880 state return, C. E. Creel’s entry",
        "url": "/records/creel/1880-creel-state-return.jpg"
      },
      {
        "label": "1880 state return, the three Smith children",
        "url": "/records/creel/1880-smith-state-return.jpg"
      }
    ],
    "notes": [
      "The 1880 Mississippi state enumeration calls twelve-year-old C. E. Creel an orphan and field hand. The federal census lists him as a hired boy with W. J. Smith. Neither record names his parents.",
      "The 1885 Erata school enumeration lists C. E. Creel, seventeen, with a guardian indicated but unnamed. Alexander Creel appears on the next line in a list grouped by surname initial. Their relationship remains unknown.",
      "In 1900 and 1910 Charles’s household reported both his parents born in Mississippi. The schedules place his son Ben, later recorded as Alva, with Charles and Hattie. Isaac and Catharine Creel lived near Charles’s future employer in 1870, but no record reviewed identifies them as his parents.",
      "Mississippi’s 1922 death index records him as Charlie E. Creel, certificate 14841.",
      "The 1900 Jones County household includes Ben A., Vannie M. and Retta A. The enumerator recorded four children born to Hattie and three living. The 1910 household lists Alva, Retta, Elbert and Edward.",
      "On January 13, 1920, Charley and Hattie were enumerated with six children in Beat 4 Southeast. Elbert and Edward appear again, followed by David, Austin, Artis and Jesse. The next household is Benjamin and Mahala with William, Alma and George.",
      "The boy’s initials, Mississippi birthplace and ages in 1880 and 1885 fit Charles’s age of 42 in 1910. The 1900 census gives a later birth year, so the childhood identification is probable. The state enumerator named W. J. Smith as parent for three Smith girls and marked C. E. Creel as an orphan. Smith’s household therefore supplies evidence of employment, while Charles’s parents remain unidentified."
    ]
  },
  "hattie-melinda-bonner": {
    "name": "Hattie Melinda Bonner",
    "facts": [
      "December 10, 1878 to May 12, 1922. Buried in Ovett Cemetery.",
      "Married about 1891, estimated from nine years of marriage in the 1900 census and nineteen in 1910."
    ],
    "parents": [],
    "spouses": [
      "charles-everett-creel"
    ],
    "children": [
      "benjamin-alva-creel",
      "vennie-m-creel",
      "retta-a-creel",
      "elbert-creel",
      "edward-creel-jones",
      "david-percy-creel",
      "austin-lee-creel",
      "artis-tencel-creel",
      "jessie-pauline-creel"
    ],
    "sources": [
      {
        "label": "Ovett Cemetery transcription",
        "url": "https://genealogytrails.com/miss/jones/cemeteries/ovett.html"
      },
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1900 U.S. census, Jones County, Beat 4, lines 82–86",
        "url": "/records/mainguy/creel-1900-jones-census.jpg"
      },
      {
        "label": "1910 U.S. census, Jones County, Beat 4, lines 65–70",
        "url": "/records/mainguy/creel-1910-jones-census.jpg"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      }
    ],
    "notes": [
      "Hattie’s birthplace differs across three Jones County census returns. In 1900 the enumerator recorded Mississippi for Hattie and both her parents. In 1910 the enumerator recorded Alabama for all three, and listed Alabama as the mother’s birthplace for each of the four children at home. In 1920 Hattie’s entry again gives Mississippi. Her birthplace remains unresolved.",
      "The 1900 Jones County household includes Ben A., Vannie M. and Retta A. The enumerator recorded four children born to Hattie and three living. The 1910 household lists Alva, Retta, Elbert and Edward.",
      "On January 13, 1920, Charley and Hattie were enumerated with six children in Beat 4 Southeast. Elbert and Edward appear again, followed by David, Austin, Artis and Jesse. The next household is Benjamin and Mahala with William, Alma and George.",
      "One of Hattie’s children had died by the 1900 census. That return names her three living children, Ben, Vannie and Retta. Six younger children appear in later returns. Together these records account for at least ten children born to Hattie. The 1900 count gives neither the deceased child’s name nor the father’s identity."
    ],
    "knownChildCounts": {
      "": 1
    }
  },
  "joseph-etheridge-johnson": {
    "name": "Joseph Etheridge Johnson",
    "facts": [
      "April 16, 1871 to February 13, 1951. Buried at Sunset Cemetery in Richton."
    ],
    "parents": [],
    "spouses": [
      "nancy-kittrell"
    ],
    "children": [
      "dorothy-nan-johnson",
      "john-henry-stewart-johnson",
      "cecil-vernon-johnson",
      "stanton-whittier-johnson",
      "albert-lloyd-johnson",
      "joseph-frederick-johnson",
      "ruby-opal-johnson",
      "marion-guy-johnson",
      "james-everett-johnson",
      "gladys-estelle-johnson"
    ],
    "sources": [
      {
        "label": "Sunset Cemetery, Richton",
        "url": "https://genealogytrails.com/miss/perry/cemeteries/sunset.htm"
      },
      {
        "label": "Johnson family photograph, Perry County",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Scott County census, 1880, household 204",
        "url": "https://archive.org/details/10thcensus0663unit/page/n583/mode/1up"
      },
      {
        "label": "Contributed Joseph Johnson family profile",
        "url": "https://www.werelate.org/wiki/Person%3AJoseph_Johnson_%2890%29"
      },
      {
        "label": "1910 census, Richton, lines 57–62",
        "url": "https://archive.org/details/13thcensus1910po747unit/page/n1138/mode/1up"
      },
      {
        "label": "View the Richton household on the original schedule",
        "url": "/records/johnson/1910-richton.jpg"
      },
      {
        "label": "1880 Scott County, William and Nettie Johnson’s household",
        "url": "/records/johnson/1880-scott-county.jpg"
      }
    ],
    "notes": [
      "A contributed genealogy names William Henry Johnson and Julia Annette Moreman as Joseph’s parents. The 1880 Scott County census records farmer William H. Johnson and his wife Nettie, both born in Georgia, with six Alabama-born children. The nine-year-old boy’s name appears as John E. The record leaves Joseph’s parentage and birthplace unresolved.",
      "In 1910 Joseph, 39, taught public school in Richton. Nancy and four children lived with him."
    ]
  },
  "nancy-kittrell": {
    "name": "Nancy Kittrell",
    "facts": [
      "January 30, 1884 to July 15, 1957. Her father’s death notice calls her Mrs. Joe Johnson."
    ],
    "parents": [
      "jonathan-kittrell",
      "catherine-breland"
    ],
    "spouses": [
      "joseph-etheridge-johnson"
    ],
    "children": [
      "dorothy-nan-johnson",
      "john-henry-stewart-johnson",
      "cecil-vernon-johnson",
      "stanton-whittier-johnson",
      "albert-lloyd-johnson",
      "joseph-frederick-johnson",
      "ruby-opal-johnson",
      "marion-guy-johnson",
      "james-everett-johnson",
      "gladys-estelle-johnson"
    ],
    "sources": [
      {
        "label": "Sunset Cemetery, Richton",
        "url": "https://genealogytrails.com/miss/perry/cemeteries/sunset.htm"
      },
      {
        "label": "Greene County Herald, October 18, 1912",
        "url": "https://www.loc.gov/resource/sn87065327/1912-10-18/ed-1/?sp=4"
      },
      {
        "label": "Johnson family photograph, Perry County",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "1910 census, Richton, lines 57–62",
        "url": "https://archive.org/details/13thcensus1910po747unit/page/n1138/mode/1up"
      },
      {
        "label": "View the Richton household on the original schedule",
        "url": "/records/johnson/1910-richton.jpg"
      }
    ],
    "notes": [
      "Brett Johnson identifies Dorothy and four brothers in the front row. He tentatively identifies Bernard Wentworth, Marion Guy and William Clifford in the back row. The caption describes only some of Nancy’s children.",
      "In 1910 Nancy, 26, reported ten years of marriage and four children born, all living. Joseph F., Gladys, Ruby and Stewart appear on the next four lines."
    ]
  },
  "jonathan-kittrell": {
    "name": "Jonathan Kittrell",
    "facts": [
      "Born December 5, 1842.",
      "Died October 13, 1912.",
      "Served as Greene County sheriff and as a Mississippi state representative."
    ],
    "parents": [],
    "spouses": [
      "catherine-breland",
      "avera-wife-of-jonathan-kittrell"
    ],
    "children": [
      "nancy-kittrell",
      "charles-l-kittrell",
      "mrs-syl-turner-kittrell",
      "mrs-j-p-turner-kittrell"
    ],
    "sources": [
      {
        "label": "Greene County Herald, October 18, 1912",
        "url": "https://www.loc.gov/resource/sn87065327/1912-10-18/ed-1/?sp=4"
      },
      {
        "label": "Greene County Herald, November 1, 1912",
        "url": "https://www.loc.gov/resource/sn87065327/1912-11-01/ed-1/?sp=5"
      },
      {
        "label": "1850 census, Greene County",
        "url": "https://archive.org/details/populationschedu0372unix/page/n70/mode/1up"
      },
      {
        "label": "Continuation of the Kittrell household, including Jonathan",
        "url": "https://archive.org/details/populationschedu0372unix/page/n71/mode/1up"
      },
      {
        "label": "Mutual Rights Cemetery, Greene County (MSGenWeb)",
        "url": "https://msgw.org/greene/cemetery/mutrite.htm"
      },
      {
        "label": "Mutual Rights Cemetery, Greene County (Genealogy Trails)",
        "url": "https://www.genealogytrails.com/miss/greene/cemeteries/mutualrights.html"
      },
      {
        "label": "Greene County Herald, October 18, 1912, death notice on page 4",
        "url": "/records/kittrell/1912-10-18.jpg"
      },
      {
        "label": "Greene County Herald, November 1, 1912, funeral account on page 5",
        "url": "/records/kittrell/1912-11-01.jpg"
      },
      {
        "label": "1850 Greene County, start of household 26",
        "url": "/records/kittrell/1850-household-26.jpg"
      },
      {
        "label": "1850 Greene County, continuation naming Jonathan",
        "url": "/records/kittrell/1850-household-26-continued.jpg"
      }
    ],
    "notes": [
      "In 1850 seven-year-old Jonathan lived with Rubin Kittrell, born in South Carolina, and Mary, born in Georgia.",
      "The 1850 schedule continues household 26 on a second page. William, 10, Jonathan, 7, Elizabeth, 5, and Mary, 2, were all born in Mississippi. The schedule records household membership without specifying relationships.",
      "The Mutual Rights Cemetery transcriptions in Greene County give the birth and death dates.",
      "The minister who preached Jonathan’s funeral reported eight children with Catherine Breland and three with his second wife, Miss Avera. The earlier death notice names C. L. Kittrell and three married daughters, then mentions one surviving child of the second marriage. The two accounts differ on how many children of the first marriage survived."
    ],
    "knownChildCounts": {
      "catherine-breland": 8,
      "avera-wife-of-jonathan-kittrell": 3
    }
  },
  "catherine-breland": {
    "name": "Matilda Catherine Breland",
    "facts": [
      "Born January 30, 1847.",
      "Died October 8, 1900.",
      "Jonathan Kittrell’s funeral account names his first wife as Catherine Breland."
    ],
    "parents": [],
    "spouses": [
      "jonathan-kittrell"
    ],
    "children": [
      "nancy-kittrell",
      "charles-l-kittrell",
      "mrs-syl-turner-kittrell",
      "mrs-j-p-turner-kittrell"
    ],
    "sources": [
      {
        "label": "Greene County Herald, November 1, 1912",
        "url": "https://www.loc.gov/resource/sn87065327/1912-11-01/ed-1/?sp=5"
      },
      {
        "label": "1850 census, Greene County",
        "url": "https://archive.org/details/populationschedu0372unix/page/n78/mode/1up"
      },
      {
        "label": "Mutual Rights Cemetery, Greene County (MSGenWeb)",
        "url": "https://msgw.org/greene/cemetery/mutrite.htm"
      },
      {
        "label": "Mutual Rights Cemetery, Greene County (Genealogy Trails)",
        "url": "https://www.genealogytrails.com/miss/greene/cemeteries/mutualrights.html"
      },
      {
        "label": "Greene County Herald, October 18, 1912, death notice on page 4",
        "url": "/records/kittrell/1912-10-18.jpg"
      },
      {
        "label": "Greene County Herald, November 1, 1912, funeral account on page 5",
        "url": "/records/kittrell/1912-11-01.jpg"
      },
      {
        "label": "1850 Greene County, Catherine with Samuel and Annis Breland",
        "url": "/records/kittrell/1850-breland.jpg"
      }
    ],
    "notes": [
      "In 1850 three-year-old Catherine lived with Samuel and Annis Breland in Greene County, Mississippi.",
      "The Greene County schedule lists Samuel, 33, born in South Carolina, and Annis, born in Mississippi. Elizabeth Breland, 58, born in South Carolina, lived in the next household. These entries leave their kinship unstated.",
      "The Mutual Rights Cemetery transcriptions in Greene County give the birth and death dates."
    ],
    "knownChildCounts": {
      "jonathan-kittrell": 8
    }
  },
  "james-robins-baker": {
    "name": "James Robins",
    "facts": [
      "Born about 1812–13 in South Petherton, Somerset. Baker on Butt Lane in 1841 and confectioner on Cornhill in 1851. Later worked at Cardiff Custom House.",
      "Died December 10, 1873 at the Cardiff Custom House."
    ],
    "parents": [],
    "spouses": [
      "elizabeth-wale"
    ],
    "children": [
      "martha-robins",
      "mary-robins",
      "samuel-howe-robins",
      "elizabeth-robins",
      "john-robins-dock-clerk",
      "james-robins-son",
      "george-howe-robins",
      "susan-robins"
    ],
    "sources": [
      {
        "label": "1835 Robins–Wale marriage",
        "url": "https://www.freereg.org.uk/search_records/68522e85865574058aeab808"
      },
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      },
      {
        "label": "James’s 1874 probate entry",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/6fc5dfb0-0b82-443f-830a-ba727e2a32a0/file:content/003998_robins_1874.pdf"
      },
      {
        "label": "Martha and Sarah Robins, 1841, dwelling 757",
        "url": "https://www.freecen.org.uk/search_records/62cbc025f493fd10796b1ebc"
      },
      {
        "label": "John Robins and Martha How marriage, Martock, entry 634",
        "url": "https://www.freereg.org.uk/search_records/6851980f865574058ab705a0"
      },
      {
        "label": "1871 census, East Wharf Custom House",
        "url": "https://www.freecen.org.uk/search_records/66db9a07b18f7c4a25cf8bc0/james-robins-1871-glamorgan-morgannwg-cardiff-1813-"
      },
      {
        "label": "Cadw, Cardiff Old Custom House, listed building 14064",
        "url": "https://cadwpublic-api.azurewebsites.net/reports/listedbuilding/FullReport?id=14064&lang=en"
      },
      {
        "label": "GRO birth index, William James Bowen, Cardiff, September quarter 1857, 11a/243",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "1841 South Street, James Robins the shoemaker",
        "url": "https://www.freecen.org.uk/search_records/62cbc02bf493fd10796b20f3"
      },
      {
        "label": "1841 South Street, Mary, William and Grenilda Robins",
        "url": "https://www.freecen.org.uk/search_records/62cbc02bf493fd10796b20f8"
      },
      {
        "label": "Old Meeting House baptism register transcription, 1808 and 1811 entries for James Robins",
        "url": "https://www.southpethertoninformation.org.uk/wp-content/uploads/2022/03/Old-Meeting-Baptisms1801_1819.pdf"
      },
      {
        "label": "South Petherton burial, March 6, 1807, James son of John and Martha",
        "url": "https://www.freereg.org.uk/search_records/68522ca4865574058aea382d"
      },
      {
        "label": "South Petherton burial, May 5, 1809, James son of James and Mary",
        "url": "https://www.freereg.org.uk/search_records/68522ca9865574058aea39c4"
      },
      {
        "label": "1841 census, James the baker on Butt Lane with Elizabeth",
        "url": "https://www.freecen.org.uk/search_records/62cbc025f493fd10796b1ec0"
      },
      {
        "label": "Chilthorne Domer baptism, August 2, 1812",
        "url": "https://www.freereg.org.uk/search_records/68504c51865574058a43a22f"
      },
      {
        "label": "1861 East Coker census, smith and wheelwright",
        "url": "https://www.freecen.org.uk/search_records/5904a15be9379091b196f091"
      },
      {
        "label": "1871 East Coker census, separate Robbins household",
        "url": "https://www.freecen.org.uk/search_records/5904b5bfe9379091b1b48571"
      }
    ],
    "notes": [
      "His son Samuel proved the will at Llandaff on January 27, 1874.",
      "In 1841 the enumerator recorded Martha Robins, aged 70, immediately before James the baker and his family on Butt Lane. John Robins of South Petherton had married Martha How in Martock in 1794. Their son James, baptized in 1806, was buried in 1807. No record found identifies the baker as another son of this couple. The recurring name Howe and the nearby household leave a possible family connection open.",
      "In 1871 James and Elizabeth lived at the Old Custom House on East Canal Wharf in Cardiff. James later died there. The probate calendar describes him as deputy shipping master.",
      "The 1871 census lists William J. Bowen, thirteen, born in Cardiff, as James’s grandson in their Custom House household. A matching Cardiff birth registration names him William James Bowen and gives his mother’s maiden surname as Robins.",
      "James and Mary Robins had a son James baptized in 1808. The parish buried a child of that name with those parents in May 1809. The chapel records another James baptized to James and Mary in September 1811. In 1841 another James, a shoemaker aged 30, lived on South Street two dwellings from Mary, William and Grenilda Robins. William was also a shoemaker. Their ages, occupations and addresses make the South Street man a stronger match for the baptism than the baker on Butt Lane. No record yet identifies a sibling of the baker.",
      "James gave ages of 28 in 1841, 38 in 1851 and 58 in 1871. If all three were exact, he was born between June 7, 1812, and March 30, 1813. His age at death was reported as 60 in the civil index and 61 on the family memorial. Both readings place his birth later than the September 1811 baptism.",
      "An August 1812 baptism at Chilthorne Domer names William and Mary Robbins as parents. A smith and wheelwright in East Coker gave Chilthorne as his birthplace in two censuses. In 1871 he was living with his wife Mary while James the former baker was in Cardiff with Elizabeth. The baptism fits the East Coker man better."
    ],
    "relatives": [
      {
        "id": "william-james-bowen",
        "relationship": "Grandson"
      }
    ]
  },
  "elizabeth-wale": {
    "name": "Elizabeth Wale",
    "facts": [
      "Married James Robins in South Petherton in 1835. Later housekeeper at Cardiff Custom House."
    ],
    "parents": [],
    "spouses": [
      "james-robins-baker"
    ],
    "children": [
      "martha-robins",
      "mary-robins",
      "samuel-howe-robins",
      "elizabeth-robins",
      "john-robins-dock-clerk",
      "james-robins-son",
      "george-howe-robins",
      "susan-robins"
    ],
    "sources": [
      {
        "label": "1835 Robins–Wale marriage",
        "url": "https://www.freereg.org.uk/search_records/68522e85865574058aeab808"
      },
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      },
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "Cathays Cemetery memorial transcription",
        "url": "https://cathayscemetery.coffeecup.com/inscriptions_mnk.html"
      },
      {
        "label": "1871 census, East Wharf Custom House",
        "url": "https://www.freecen.org.uk/search_records/66db9a07b18f7c4a25cf8bc0/james-robins-1871-glamorgan-morgannwg-cardiff-1813-"
      },
      {
        "label": "Cadw, Cardiff Old Custom House, listed building 14064",
        "url": "https://cadwpublic-api.azurewebsites.net/reports/listedbuilding/FullReport?id=14064&lang=en"
      },
      {
        "label": "South Petherton marriage register transcription, January 1830",
        "url": "https://www.southpethertoninformation.org.uk/marriages-1812-1837/"
      },
      {
        "label": "Roundwell Street Chapel baptisms, 1809 entry for Elizabeth, daughter of John and Anna Wale",
        "url": "https://www.southpethertoninformation.org.uk/baptisms/"
      }
    ],
    "notes": [
      "The Cathays Cemetery memorial records her death on April 25, 1879, aged 72.",
      "In 1871 James and Elizabeth lived at the Old Custom House on East Canal Wharf in Cardiff. James later died there. The probate calendar describes him as deputy shipping master.",
      "An Elizabeth Wale witnessed Fanny Wale’s marriage to Samuel Hallett at South Petherton on January 28, 1830. The entry leaves open whether the witness was James’s future wife and whether the women were sisters.",
      "The 1871 census lists William J. Bowen, thirteen, born in Cardiff, as James’s grandson in their Custom House household. A matching Cardiff birth registration names him William James Bowen and gives his mother’s maiden surname as Robins.",
      "A Roundwell Street Chapel transcription in South Petherton names an Elizabeth born January 12, 1809 and baptized February 5, daughter of John and Anna Wale. Her age and birthplace fit the later Cardiff housekeeper. The 1835 marriage gives no parents, so the identity of the bride with this child remains open."
    ],
    "relatives": [
      {
        "id": "william-james-bowen",
        "relationship": "Grandson"
      }
    ]
  },
  "william-james-bowen": {
    "name": "William James Bowen",
    "facts": [
      "Birth registered in Cardiff in the September quarter of 1857."
    ],
    "parents": [],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1871 census, East Wharf Custom House",
        "url": "https://www.freecen.org.uk/search_records/66db9a07b18f7c4a25cf8bc0/james-robins-1871-glamorgan-morgannwg-cardiff-1813-"
      },
      {
        "label": "GRO birth index, William James Bowen, Cardiff, September quarter 1857, 11a/243",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      }
    ],
    "notes": [
      "In the 1871 census, thirteen-year-old William lived at the East Wharf Custom House with James and Elizabeth Robins. The enumerator described him as James’s grandson. William’s birth index gives Robins as his mother’s maiden surname. Martha Robins is his probable mother. The index does not give her first name."
    ],
    "relatives": [
      {
        "id": "james-robins-baker",
        "relationship": "Grandfather"
      },
      {
        "id": "elizabeth-wale",
        "relationship": "Grandmother"
      }
    ]
  },
  "martha-robins": {
    "name": "Martha Robins",
    "facts": [
      "Born about 1835 in South Petherton, Somerset, from the census and baptism records.",
      "Baptized September 2, 1835 in South Petherton."
    ],
    "parents": [
      "james-robins-baker",
      "elizabeth-wale"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      },
      {
        "label": "Parish baptism transcription, date and father, PDF page 25",
        "url": "https://www.southpethertoninformation.org.uk/wp-content/uploads/2022/03/Baptisms-1813-1842.pdf#page=25"
      },
      {
        "label": "Same entry, mother and father’s occupation, PDF page 58",
        "url": "https://www.southpethertoninformation.org.uk/wp-content/uploads/2022/03/Baptisms-1813-1842.pdf#page=58"
      },
      {
        "label": "1841 census, Butt Lane household",
        "url": "https://www.freecen.org.uk/search_records/62cbc025f493fd10796b1ec0/james-robins-1841-somerset-south-petherton-1813-"
      },
      {
        "label": "1871 census, East Wharf Custom House",
        "url": "https://www.freecen.org.uk/search_records/66db9a07b18f7c4a25cf8bc0/james-robins-1871-glamorgan-morgannwg-cardiff-1813-"
      },
      {
        "label": "GRO birth index, William James Bowen, Cardiff, September quarter 1857, 11a/243",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "Cardiff marriage index, June quarter 1855, volume 11a, page 338",
        "url": "https://www.freebmd.org.uk/cgi/search.pl?vol=11a&pgno=338&type=Marriages&start=1855&sq=2&end=1855&eq=2"
      }
    ],
    "notes": [
      "The parish transcription names James and Elizabeth Robins as her parents and describes James as a baker. The 1841 census records her at age 5 in their Butt Lane household.",
      "Martha Robins and John Bowen appear on the same Cardiff marriage-index page in 1855. In 1871 her parents had a grandson, William J. Bowen, living with them. His birth index gives Robins as his mother’s maiden surname. These records point to Martha as his probable mother, but neither index names her as his parent."
    ],
    "birthOrder": 1
  },
  "mary-robins": {
    "name": "Mary Robins",
    "facts": [
      "Born about 1837 in South Petherton, Somerset, from the census and baptism records.",
      "Baptized August 6, 1837 in South Petherton."
    ],
    "parents": [
      "james-robins-baker",
      "elizabeth-wale"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      },
      {
        "label": "Parish baptism transcription, date and father, PDF page 27",
        "url": "https://www.southpethertoninformation.org.uk/wp-content/uploads/2022/03/Baptisms-1813-1842.pdf#page=27"
      },
      {
        "label": "Same entry, mother and father’s occupation, PDF page 60",
        "url": "https://www.southpethertoninformation.org.uk/wp-content/uploads/2022/03/Baptisms-1813-1842.pdf#page=60"
      },
      {
        "label": "1841 census, Butt Lane household",
        "url": "https://www.freecen.org.uk/search_records/62cbc025f493fd10796b1ec0/james-robins-1841-somerset-south-petherton-1813-"
      }
    ],
    "notes": [
      "The parish transcription names James and Elizabeth Robins as her parents and describes James as a baker. The 1841 census records her at age 4 in their Butt Lane household."
    ],
    "birthOrder": 2
  },
  "samuel-howe-robins": {
    "name": "Samuel Howe Robins",
    "facts": [
      "Born in 1839. Died February 21, 1905, in Swansea."
    ],
    "parents": [
      "james-robins-baker",
      "elizabeth-wale"
    ],
    "spouses": [
      "jane-watkin-robins"
    ],
    "children": [],
    "sources": [
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      },
      {
        "label": "James’s 1874 probate entry",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/6fc5dfb0-0b82-443f-830a-ba727e2a32a0/file:content/003998_robins_1874.pdf"
      },
      {
        "label": "Samuel Howe’s 1905 probate entry",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/0ede8144-105a-4deb-bc76-28c378b641d3/file:content/002206_robertson_1905.pdf"
      },
      {
        "label": "1871 Cardiff household at 7 Stuart Street",
        "url": "https://www.freecen.org.uk/search_records/6aaf4aeaf7568aee1a41ccdd"
      }
    ],
    "notes": [
      "Samuel was a licensed shipping agent in Cardiff. In 1871 he and Jane lived at 7 Stuart Street. His father James’s probate entry identifies the shipping agent at that address as his son.",
      "Samuel’s own probate entry gives his address as 14 Adelaide Street, Swansea. On March 8, 1905, the London registry granted probate to the Reverend Samuel John Robins, Baptist minister. The family identification of the minister as his nephew draws on the Somerset census and birth registrations. The grant names both men but gives no relationship."
    ],
    "birthOrder": 3
  },
  "elizabeth-robins": {
    "name": "Elizabeth Robins",
    "facts": [
      "Born about 1842 in South Petherton, Somerset, based on age 9 in the 1851 census."
    ],
    "parents": [
      "james-robins-baker",
      "elizabeth-wale"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      }
    ],
    "birthOrder": 4
  },
  "james-robins-son": {
    "name": "James Robins",
    "facts": [
      "Born about 1846 in South Petherton, Somerset, based on age 5 in the 1851 census."
    ],
    "parents": [
      "james-robins-baker",
      "elizabeth-wale"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      }
    ],
    "birthOrder": 6
  },
  "george-howe-robins": {
    "name": "George Howe Robins",
    "facts": [
      "Birth and death registered in Yeovil in early 1849. Died in infancy. Mother’s maiden surname recorded as Wale."
    ],
    "parents": [
      "james-robins-baker",
      "elizabeth-wale"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      }
    ],
    "notes": [
      "The March 1849 quarter includes both George’s Yeovil birth registration (volume 10, page 617) and his death registration at age zero (volume 10, page 415). He died before the 1851 household census."
    ],
    "birthOrder": 7
  },
  "susan-robins": {
    "name": "Susan Robins",
    "facts": [
      "Born about 1850 in South Petherton, Somerset, based on age 1 in the 1851 census."
    ],
    "parents": [
      "james-robins-baker",
      "elizabeth-wale"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      },
      {
        "label": "GRO birth index, Yeovil, March quarter 1850, 10/583",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "Friends of Cathays Cemetery, section M–N/K memorials",
        "url": "https://cathayscemetery.coffeecup.com/inscriptions_mnk.html"
      },
      {
        "label": "Cardiff death index, September quarter 1869, volume 11a, page 128",
        "url": "https://www.freebmd.org.uk/cgi/search.pl?vol=11a&pgno=128&type=Deaths&start=1869&sq=3&end=1869&eq=3"
      }
    ],
    "birthOrder": 8,
    "notes": [
      "The March 1850 Yeovil birth index gives Wale as Susan’s mother’s maiden surname (volume 10, page 583). A separate 1849 entry for a Susan Robins gives Cole.",
      "James and Elizabeth’s memorial in Cathays Cemetery also names Susan Robins, who died August 24, 1869. The Cardiff death index gives her age as 19, consistent with the 1850 birth. The published memorial transcription gives 29 and leaves her relationship unstated. The identification with their daughter is probable."
    ]
  },
  "john-robins-dock-clerk": {
    "name": "John Robins",
    "facts": [
      "Born in South Petherton. Dock office clerk in Penarth in 1871."
    ],
    "parents": [
      "james-robins-baker",
      "elizabeth-wale"
    ],
    "spouses": [
      "margaret-perkins"
    ],
    "children": [
      "mary-elizabeth-robins",
      "jennett-robins",
      "samuel-john-robins"
    ],
    "sources": [
      {
        "label": "1851 South Petherton census, Cornhill",
        "url": "https://www.freecen.org.uk/search_records/68c93ee6b18f7cd839209806"
      },
      {
        "label": "1871 Penarth census, John Street",
        "url": "https://www.freecen.org.uk/search_records/67be5766b18f7c58367bd576"
      },
      {
        "label": "James’s 1874 probate entry",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/6fc5dfb0-0b82-443f-830a-ba727e2a32a0/file:content/003998_robins_1874.pdf"
      },
      {
        "label": "Samuel Howe’s 1905 probate entry",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/0ede8144-105a-4deb-bc76-28c378b641d3/file:content/002206_robertson_1905.pdf"
      },
      {
        "label": "Samuel John’s baptism",
        "url": "https://www.familysearch.org/ark:/61903/1:1:FM92-YTL"
      }
    ],
    "notes": [
      "The age, birthplace and family probate records strongly identify the dock clerk with James and Elizabeth’s son on Cornhill. The 1866 Cardiff marriage index omits the groom’s father."
    ],
    "birthOrder": 5
  },
  "margaret-perkins": {
    "name": "Margaret Perkins",
    "facts": [
      "Born in Llanblethian, Glamorgan. Lived in Penarth in 1871."
    ],
    "parents": [],
    "spouses": [
      "john-robins-dock-clerk"
    ],
    "children": [
      "mary-elizabeth-robins",
      "jennett-robins",
      "samuel-john-robins"
    ],
    "sources": [
      {
        "label": "1871 Penarth census, John Street",
        "url": "https://www.freecen.org.uk/search_records/67be5766b18f7c58367bd576"
      },
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "Samuel John’s baptism",
        "url": "https://www.familysearch.org/ark:/61903/1:1:FM92-YTL"
      }
    ],
    "notes": [
      "A Margaret Perkins was registered in Bridgend and Cowbridge in the March quarter of 1846 (volume 26, page 346), with Rees as her mother’s maiden surname. The date and district fit John Robins’s wife, but the records reviewed do not identify her as that child."
    ]
  },
  "mary-elizabeth-robins": {
    "name": "Mary Elizabeth Robins",
    "facts": [
      "Birth registered in 1867. Aged four in the 1871 census."
    ],
    "parents": [
      "john-robins-dock-clerk",
      "margaret-perkins"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Cardiff birth index, March quarter 1867, volume 11a, page 243",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "1871 Penarth census, John Street",
        "url": "https://www.freecen.org.uk/search_records/67be5766b18f7c58367bd576"
      }
    ],
    "notes": [
      "The birth index gives Perkins as her mother’s maiden surname. The 1871 census places her with her parents, John and Margaret, on John Street in Penarth."
    ]
  },
  "jennett-robins": {
    "name": "Jennett Robins",
    "facts": [
      "Birth registered in 1868. Named Janet in the 1871 census, aged two."
    ],
    "parents": [
      "john-robins-dock-clerk",
      "margaret-perkins"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Cardiff birth index, December quarter 1868, volume 11a, page 233",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "1871 Penarth census, John Street",
        "url": "https://www.freecen.org.uk/search_records/67be5766b18f7c58367bd576"
      }
    ],
    "notes": [
      "The birth index gives Perkins as her mother’s maiden surname. The 1871 census places her with her parents, John and Margaret, on John Street in Penarth."
    ]
  },
  "wiley-williams": {
    "name": "Wiley Williams",
    "facts": [
      "Born January 1881 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ],
    "notes": [
      "In June 1900 Wiley worked as a farm laborer and lived with his parents on their rented farm in Greenwood Township."
    ]
  },
  "joseph-williams": {
    "name": "Joseph Williams",
    "facts": [
      "Born February 1883 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ]
  },
  "malinda-williams": {
    "name": "Malinda Williams",
    "facts": [
      "Born October 1884 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ]
  },
  "mary-williams": {
    "name": "Mary Williams",
    "facts": [
      "Born January 1887 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ]
  },
  "ned-williams-jr": {
    "name": "Ned Williams Jr.",
    "facts": [
      "Born April 1889 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ]
  },
  "bennie-williams": {
    "name": "Bennie Williams",
    "facts": [
      "Born July 1890 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ]
  },
  "mike-williams": {
    "name": "Mike Williams",
    "facts": [
      "Born June 1892 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ]
  },
  "john-h-williams": {
    "name": "John H. Williams",
    "facts": [
      "Born April 1895 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ]
  },
  "vanderbilt-williams": {
    "name": "Vanderbilt Williams",
    "facts": [
      "Born October 1896 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      },
      {
        "label": "Greenwood marriage application, March 23, 1917",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C91X-KQXH-Z"
      },
      {
        "label": "Greenwood marriage return, March 25, 1917",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C91X-KQ6T-H"
      },
      {
        "label": "Vanmelle Williams’s death certificate",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-XHR9-R7P"
      }
    ],
    "notes": [
      "The 1900 census gives October 1896 as Vanderbilt’s birth month. A Greenwood marriage return records a Vanderbilt Williams marrying Fannie Bishop on March 25, 1917. The license gives his age as 22 and omits his parents. Two months later Ned reported the death of his married son Vanmelle, aged 19. Neither document identifies the census child as the groom or as Vanmelle."
    ]
  },
  "inez-williams": {
    "name": "Inez Williams",
    "facts": [
      "Born September 1899 in South Carolina according to the 1900 census."
    ],
    "parents": [
      "edward-williams",
      "mariah-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 Greenwood census, lines 59–70",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ]
  },
  "lydia-lockman": {
    "name": "Lydia Lockman",
    "facts": [
      "Philadelphia marriage record with William Brown, dated November 16, 1925."
    ],
    "parents": [
      "george-lockman",
      "martha-winters"
    ],
    "spouses": [
      "william-brown-lydia"
    ],
    "children": [],
    "sources": [
      {
        "label": "Philadelphia marriage entry for Lydia Lockman and William Brown",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q2ZM-9YCK"
      }
    ]
  },
  "edward-lockman": {
    "name": "Edward Lockman",
    "facts": [
      "Philadelphia marriage record with Beatrice Harris, dated September 15, 1926."
    ],
    "parents": [
      "george-lockman",
      "martha-winters"
    ],
    "spouses": [
      "beatrice-harris"
    ],
    "children": [],
    "sources": [
      {
        "label": "Philadelphia marriage entry for Edward Lockman and Beatrice Harris",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q2ZM-WMSC"
      }
    ]
  },
  "william-lockman": {
    "name": "William Lockman",
    "facts": [
      "Philadelphia marriage record with Christine Tilghman, dated May 27, 1938."
    ],
    "parents": [
      "george-lockman",
      "martha-winters"
    ],
    "spouses": [
      "christine-tilghman"
    ],
    "children": [],
    "sources": [
      {
        "label": "Philadelphia marriage entry for William Lockman and Christine Tilghman",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q28P-TXPB"
      }
    ]
  },
  "georgana-lockman": {
    "name": "Georgana Lockman",
    "facts": [
      "Born about 1900, based on age ten in 1910."
    ],
    "parents": [
      "martha-winters"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1910 Philadelphia census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MG85-881"
      },
      {
        "label": "Edward Smith’s marriage entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q28P-7TQJ"
      },
      {
        "label": "Helen Smith’s Social Security entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9R-B92Z"
      },
      {
        "label": "Gertrude Smith’s Social Security entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K95-5MZR"
      },
      {
        "label": "Lydia Smith’s Social Security entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9J-XG9T"
      },
      {
        "label": "Emma Smith’s Social Security entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K38-DVJ3"
      }
    ],
    "notes": [
      "The 1910 census places ten-year-old Georgana with her mother Martha and siblings Lydia and Edward. Her father is unidentified.",
      "A marriage entry for Edward Smith and Social Security entries for Helen Catherine, Gertrude Viola, Lydia Cecelia and Emma Elizabeth Smith identify their parents as John Smith and Georgianna Lockman, with spelling variants. Whether their mother was the Georgana in Martha’s 1910 household is unresolved."
    ]
  },
  "alma-ree-creel": {
    "name": "Alma Ree Creel",
    "facts": [
      "Born January 10, 1918 according to her compiled family profile."
    ],
    "parents": [
      "benjamin-alva-creel",
      "mahala-elizabeth-morris"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Benjamin Alva Creel family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1930 Jones County census, family 18",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      },
      {
        "label": "Alma Ree Creel family profile",
        "url": "https://ancestors.familysearch.org/en/LTHC-33J"
      },
      {
        "label": "1930 census image, Jones County, sheet 1B, family 18",
        "url": "/records/creel/1930-alva-mahala-household.jpg"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      }
    ]
  },
  "grace-creel": {
    "name": "Grace Creel",
    "facts": [
      "Born 1924 according to the compiled family profile."
    ],
    "parents": [
      "benjamin-alva-creel",
      "mahala-elizabeth-morris"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Benjamin Alva Creel family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1930 Jones County census, family 18",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      },
      {
        "label": "Claude Ray Creel obituary",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      },
      {
        "label": "1930 census image, Jones County, sheet 1B, family 18",
        "url": "/records/creel/1930-alva-mahala-household.jpg"
      }
    ]
  },
  "doris-creel": {
    "name": "Doris Creel",
    "facts": [
      "Born 1932 according to the compiled family profile."
    ],
    "parents": [
      "benjamin-alva-creel",
      "mahala-elizabeth-morris"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Benjamin Alva Creel family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "Claude Ray Creel obituary",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      }
    ]
  },
  "rose-mother-of-sarah-gaskin": {
    "name": "Rose (mother of Sarah Gaskin)",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [
      "sarah-gaskin"
    ],
    "sources": [
      {
        "label": "Sarah’s signed Philadelphia marriage application, August 10, 1925",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-D1P9-WSP"
      }
    ],
    "notes": [
      "Sarah named Rose as her mother and said she lived in Florida. The handwriting in the maiden-surname field is uncertain. Whether Rose and Philis, who lived with Alexander in the 1910 census, were the same woman remains unresolved."
    ]
  },
  "sarah-gaskin": {
    "name": "Sarah Gaskin",
    "facts": [
      "Born February 3, 1904, in Philadelphia according to her signed marriage application."
    ],
    "parents": [
      "alexander-gaskin",
      "rose-mother-of-sarah-gaskin"
    ],
    "spouses": [
      "joshua-matthis"
    ],
    "children": [
      "eugenia-barbra-mathis",
      "joyce-patrica-brand"
    ],
    "sources": [
      {
        "label": "1925 Philadelphia marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-D1P9-WSP"
      },
      {
        "label": "1930 Philadelphia census, dwelling 56",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RCZ-78R"
      },
      {
        "label": "Delaware marriage certificate, Wilmington, May 8, 1946",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6PY9-Y53"
      }
    ],
    "notes": [
      "Sarah named Alexander as her deceased father and Rose as her mother in Florida. Her given name, age and reported birthplace differ from the 1910 entry for Susana. In 1930 Joshua and Susie’s family occupied the same Philadelphia dwelling as Elizabeth’s family, with separate household numbers.",
      "Joyce’s 1946 marriage certificate gives Florida as her mother’s birthplace. Sarah’s own 1925 application gives Philadelphia, while the 1930 census gives South Carolina."
    ]
  },
  "william-s-creel": {
    "name": "William S. Creel",
    "facts": [
      "Born 1915 according to the compiled family profile."
    ],
    "parents": [
      "benjamin-alva-creel",
      "mahala-elizabeth-morris"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Benjamin Alva Creel family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1930 Jones County census, family 18",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      }
    ]
  },
  "george-edward-creel": {
    "name": "George Edward Creel",
    "facts": [
      "Born 1919 according to the compiled family profile."
    ],
    "parents": [
      "benjamin-alva-creel",
      "mahala-elizabeth-morris"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Benjamin Alva Creel family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1930 Jones County census, family 18",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      }
    ]
  },
  "elma-creel": {
    "name": "Elma Creel",
    "facts": [
      "Born 1919 according to the compiled family profile."
    ],
    "parents": [
      "benjamin-alva-creel",
      "mahala-elizabeth-morris"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Benjamin Alva Creel family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1930 Jones County census, family 18",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      }
    ],
    "notes": [
      "The daughter between George and Grace in the 1930 household was recorded as eight, suggesting birth about 1922."
    ]
  },
  "james-roscoe-creel": {
    "name": "James Roscoe Creel",
    "facts": [
      "Born 1928 according to the compiled family profile."
    ],
    "parents": [
      "benjamin-alva-creel",
      "mahala-elizabeth-morris"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Benjamin Alva Creel family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      },
      {
        "label": "1930 Jones County census, family 18",
        "url": "https://archive.org/details/15thcensus1151unit/page/n426/mode/1up"
      }
    ]
  },
  "aaron-purnell-attwood": {
    "name": "Aaron Purnell Attwood",
    "facts": [
      "Born in Clutton district in 1842. Baptized March 5, 1843. Later a Bristol insurance agent. Died March 14, 1920."
    ],
    "parents": [
      "john-attwood-clutton",
      "martha-hopkins"
    ],
    "spouses": [
      "sarah-ann-boyer"
    ],
    "children": [
      "louisa-martha-attwood",
      "rosa-attwood",
      "elizabeth-attwood-bristol",
      "frank-stanley-attwood"
    ],
    "sources": [
      {
        "label": "Quebec vessel index, item 7098",
        "url": "https://www.bac-lac.gc.ca/eng/discover/immigration/immigration-records/passenger-lists/passenger-lists-1865-1922/Pages/list.aspx?Year=1920"
      },
      {
        "label": "Louisa’s passenger entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:2HG6-7NV"
      },
      {
        "label": "Original probate calendar, right column",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/93aa0413-93bb-4ca1-99b8-7e9a5c21bb68/file:content/000085_attenborough_1920.pdf"
      },
      {
        "label": "1861 census transcription",
        "url": "https://www.freecen.org.uk/search_records/5904a443e9379091b19bafb3/aaron-attwood-1861-somerset-kilmersdon-1844-"
      }
    ],
    "notes": [
      "In 1861 a seventeen-year-old Aaron Attwood, born in Clutton, boarded in Writhlington and worked as a coal miner.",
      "Aaron retired from insurance work and lived at 1 Daisy Road, Robertson Road, Bristol. His widow Sarah Ann received probate on March 31, 1920. His effects were valued at £270."
    ]
  },
  "sarah-ann-boyer": {
    "name": "Sarah Ann Boyer",
    "facts": [
      "Born in Wiltshire. Died July 13, 1939. Her son Frank Stanley, a railway clerk, received probate."
    ],
    "parents": [],
    "spouses": [
      "aaron-purnell-attwood"
    ],
    "children": [
      "louisa-martha-attwood",
      "rosa-attwood",
      "elizabeth-attwood-bristol",
      "frank-stanley-attwood"
    ],
    "sources": [
      {
        "label": "Original probate calendar, right column",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/61cd0122-1ee5-434c-a96c-6325d2db40a3/file:content/000139_attwood_1939.pdf"
      },
      {
        "label": "Bristol death index",
        "url": "https://www.freebmd.org.uk/cgi/information.pl?r=179213180:4899"
      },
      {
        "label": "1901 household transcription",
        "url": "https://www.freecen.org.uk/search_records/678dd3dcb18f7c451e467851/aaron-atwood-1901-gloucestershire-bristol-1843-"
      },
      {
        "label": "GRO historical birth index, Bradford Union, 1845",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "Wiltshire local birth index, BOANW/3/266 and BOASE/3/335",
        "url": "https://www.wiltshirebmd.org.uk/birthsearch.php"
      },
      {
        "label": "1891 Monmouthshire census, Aaron and Sarah Ann’s household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:4K94-RT2"
      },
      {
        "label": "1891 census, Sarah Ann and Henry Bollen in Blaenavon",
        "url": "https://www.freecen.org.uk/search_records/6b06046b566cf6767f04ba24/sarah-ann-bollen-1891-monmouthshire-sir-fynwy-llanover-1845-"
      }
    ],
    "notes": [
      "Sarah Ann lived at 702 Stapleton Road, Bristol. Her son Frank Stanley received probate on August 9, 1939. Her effects amounted to £46 10s.",
      "In the 1901 census Sarah gave Bradford, Wiltshire, as her birthplace. She lived on Daisy Road in Bristol with Aaron, an insurance agent, and their son Frank, born in Lydney.",
      "Two girls named Sarah Ann Bowyer were registered in Bradford Union in 1845. The March-quarter entry gives the mother’s maiden surname as Sims (volume 8, page 282), and the June-quarter entry gives Silk (volume 8, page 277). In 1891 Aaron Attwood’s wife and Henry Bollen’s wife were recorded in separate households. The records leave open which birth belongs to Gwendoline’s grandmother."
    ]
  },
  "john-attwood-clutton": {
    "name": "John Attwood",
    "facts": [
      "Collier at Aaron’s baptism in 1843, labourer at Moses’s baptism in 1845, and schoolmaster in Clutton in 1851."
    ],
    "parents": [],
    "spouses": [
      "martha-hopkins"
    ],
    "children": [
      "aaron-purnell-attwood",
      "moses-purnell-attwood",
      "martha-attwood",
      "elizabeth-attwood-clutton"
    ],
    "sources": [
      {
        "label": "Aaron's baptism transcription",
        "url": "https://www.freereg.org.uk/search_records/604261daf493fd7629db82ff/aaron-purnell-atwood-baptism-somerset-clutton-1843-03-05"
      },
      {
        "label": "Moses's baptism transcription",
        "url": "https://www.freereg.org.uk/search_records/604261ddf493fd7629db84f1/moses-purnell-atwood-baptism-somerset-clutton-1845-04-06"
      },
      {
        "label": "Parish burial transcription",
        "url": "https://www.freereg.org.uk/search_records/68506091865574058a4b1721/john-atwood-burial-somerset-clutton-1855-01-28"
      }
    ],
    "notes": [
      "Clutton’s register records the burial of John Atwood, 39, on January 28, 1855. The surname, age, village and his wife’s subsequent remarriage as a widow strongly identify him as Aaron’s father. His parents remain unknown."
    ]
  },
  "martha-hopkins": {
    "name": "Martha Hopkins",
    "facts": [
      "Born in Glamorgan. Married Francis Hillier in 1857 as a widow."
    ],
    "parents": [
      "david-hopkins"
    ],
    "spouses": [
      "john-attwood-clutton",
      "francis-hillier"
    ],
    "children": [
      "aaron-purnell-attwood",
      "moses-purnell-attwood",
      "martha-attwood"
    ],
    "sources": [
      {
        "label": "Clutton parish marriage transcription, entry 114",
        "url": "https://www.freereg.org.uk/search_records/68506102865574058a4b36de/francis-hillier-martha-atwood-marriage-somerset-clutton-1857-01-20"
      }
    ]
  },
  "david-hopkins": {
    "name": "David Hopkins",
    "facts": [
      "Named as Martha’s father and described as a farmer at her second marriage."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "martha-hopkins"
    ],
    "sources": [
      {
        "label": "Clutton parish marriage transcription, entry 114",
        "url": "https://www.freereg.org.uk/search_records/68506102865574058a4b36de/francis-hillier-martha-atwood-marriage-somerset-clutton-1857-01-20"
      }
    ]
  },
  "francis-hillier": {
    "name": "Francis Hillier",
    "facts": [
      "Widowed labourer of Clutton when he married Martha in 1857."
    ],
    "parents": [],
    "spouses": [
      "martha-hopkins"
    ],
    "children": [],
    "sources": [
      {
        "label": "Clutton parish marriage transcription, entry 114",
        "url": "https://www.freereg.org.uk/search_records/68506102865574058a4b36de/francis-hillier-martha-atwood-marriage-somerset-clutton-1857-01-20"
      }
    ]
  },
  "moses-purnell-attwood": {
    "name": "Moses Purnell Attwood",
    "facts": [
      "Born about 1845, based on his age of six in the 1851 Clutton census. Baptized April 6, 1845 in Clutton."
    ],
    "parents": [
      "john-attwood-clutton",
      "martha-hopkins"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Aaron's baptism transcription",
        "url": "https://www.freereg.org.uk/search_records/604261daf493fd7629db82ff/aaron-purnell-atwood-baptism-somerset-clutton-1843-03-05"
      },
      {
        "label": "Moses's baptism transcription",
        "url": "https://www.freereg.org.uk/search_records/604261ddf493fd7629db84f1/moses-purnell-atwood-baptism-somerset-clutton-1845-04-06"
      },
      {
        "label": "1861 Warminster census, Pound Street, schedule 28",
        "url": "https://www.freecen.org.uk/search_records/65e8c78ef493fd12cc9bb1c5/moses-p-attwood-1861-wiltshire-warminster-1846-"
      }
    ],
    "notes": [
      "In 1861 Moses worked as an errand boy and boarded with George and Martha Jones on Pound Street in Warminster."
    ]
  },
  "martha-attwood": {
    "name": "Martha Attwood",
    "facts": [
      "Birth registered in Pontypool in 1839. The birth index gives Hopkins as her mother’s maiden name."
    ],
    "parents": [
      "john-attwood-clutton",
      "martha-hopkins"
    ],
    "spouses": [
      "george-n-jones-warminster"
    ],
    "children": [
      "frank-nathaniel-jones"
    ],
    "sources": [
      {
        "label": "GRO historic birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "FreeBMD birth index",
        "url": "https://www.freebmd.org.uk/cgi/search.pl"
      },
      {
        "label": "1851 household",
        "url": "https://www.freecen.org.uk/search_records/697c8627b18f7c1f725fe5e3/aaron-attwood-1851-somerset-clutton-1843-"
      },
      {
        "label": "1861 Warminster census, Pound Street, schedule 28",
        "url": "https://www.freecen.org.uk/search_records/65e8c78ef493fd12cc9bb1c5/moses-p-attwood-1861-wiltshire-warminster-1846-"
      },
      {
        "label": "Bath birth index, Frank Nathaniel Jones, Clutton, CLU/12/116",
        "url": "https://www.bathbmd.org.uk/birthsearch.php"
      }
    ],
    "notes": [
      "The 1861 census records Martha J. Jones with her husband George and infant son Frank. Frank’s birth index gives Attwood as his mother’s maiden surname. Her age, the Clutton connection and Moses P. Attwood boarding with the family strongly support identifying her as Moses’s sister."
    ]
  },
  "elizabeth-attwood-clutton": {
    "name": "Elizabeth Attwood",
    "facts": [
      "Born about 1837, based on her age of fourteen in the 1851 Clutton census."
    ],
    "parents": [
      "john-attwood-clutton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1851 census transcription, HO 107/1939, page 45, schedule 156",
        "url": "https://www.freecen.org.uk/search_records/697c8627b18f7c1f725fe5e3/aaron-attwood-1851-somerset-clutton-1843-"
      },
      {
        "label": "1861 census transcription",
        "url": "https://www.freecen.org.uk/search_records/5904a443e9379091b19bafb3/aaron-attwood-1861-somerset-kilmersdon-1844-"
      }
    ],
    "notes": [
      "In the 1851 Clutton census Elizabeth was fourteen and a dressmaker. The transcribed birthplace for Elizabeth and her younger sister Martha reads Trefelin or Trefellyn. Its county is uncertain."
    ]
  },
  "rosa-attwood": {
    "name": "Rosa Attwood",
    "facts": [],
    "parents": [
      "aaron-purnell-attwood",
      "sarah-ann-boyer"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1891 Monmouthshire census, Aaron and Sarah Ann’s household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:4K94-RT2"
      },
      {
        "label": "Gloucestershire marriage index, 1895, register 18, entry 56",
        "url": "https://ww3.gloucestershire.gov.uk/grsi/MarriageSearch.aspx"
      }
    ],
    "notes": [
      "The 1891 census lists Rosa, Elizabeth, Frank and Louisa in the household of Aaron and Sarah Ann Attwood.",
      "A Gloucestershire marriage index pairs a Rosa Attwood with Thomas Henry Reece in 1895. The entry omits the bride’s age and father, leaving her identity as Louisa’s sister unconfirmed."
    ]
  },
  "elizabeth-attwood-bristol": {
    "name": "Elizabeth Attwood",
    "facts": [],
    "parents": [
      "aaron-purnell-attwood",
      "sarah-ann-boyer"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1891 Monmouthshire census, Aaron and Sarah Ann’s household",
        "url": "https://www.familysearch.org/ark:/61903/1:1:4K94-RT2"
      }
    ],
    "notes": [
      "The 1891 census lists Rosa, Elizabeth, Frank and Louisa in the household of Aaron and Sarah Ann Attwood."
    ]
  },
  "frank-stanley-attwood": {
    "name": "Frank Stanley Attwood",
    "facts": [
      "Birth registered in Chepstow in the June quarter of 1888. Died December 3, 1952."
    ],
    "parents": [
      "aaron-purnell-attwood",
      "sarah-ann-boyer"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Gloucestershire birth index",
        "url": "https://ww3.gloucestershire.gov.uk/grsi/BirthSearch.aspx"
      },
      {
        "label": "1901 household transcription",
        "url": "https://www.freecen.org.uk/search_records/678dd3dcb18f7c451e467851/aaron-atwood-1901-gloucestershire-bristol-1843-"
      },
      {
        "label": "Sarah Ann Attwood’s probate, 1939",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/61cd0122-1ee5-434c-a96c-6325d2db40a3/file:content/000139_attwood_1939.pdf"
      },
      {
        "label": "Frank Stanley Attwood’s probate, 1953, printed page 246",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/7de88d9a-ec1c-47c5-87b6-cb416d129e0e/file:content/000247_attwell_1953.pdf"
      }
    ],
    "notes": [
      "The 1939 probate calendar names Frank, a railway clerk, in his mother’s grant. His own entry gives the same address, 702 Stapleton Road, Bristol. On February 2, 1953, Lloyds Bank received administration with his will."
    ]
  },
  "corene-folston-horne": {
    "name": "Corene Folston Horne",
    "facts": [
      "Born October 2, 1922. Died February 6, 1981 in Broward County."
    ],
    "parents": [
      "willie-mc-folson",
      "rosa-lewis-folsom"
    ],
    "spouses": [
      "charles-robert-horne"
    ],
    "children": [
      "deborah-williams",
      "louise-horne",
      "verdelle-deloras-horne",
      "julia-mae-horne",
      "rosevelt-horne",
      "laura-horne-cochran",
      "charles-r-horne-jr",
      "patricia-horne",
      "charles-younger-brother-of-deborah"
    ],
    "sources": [
      {
        "label": "FamilySearch death-index record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VVN5-SBQ"
      },
      {
        "label": "1950 Broward census, household 330 and supplemental line 12",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Florida/43290879-Florida-234524/43290879-Florida-234524-0030.jpg"
      },
      {
        "label": "View the 1950 Broward census, household 330, lines 11–16",
        "url": "/records/horne/1950-broward-household.jpg"
      },
      {
        "label": "1979 Broward judgment, Corene Horne v. Arpha Chatman",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/8182/600"
      },
      {
        "label": "June 1980 warranty deed, Broward book 8963, page 549",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/8963/549"
      },
      {
        "label": "December 1980 Broward deed, book 9292, page 99",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/9292/99"
      },
      {
        "label": "Broward order assessing costs, book 8229, page 87",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/8229/87"
      },
      {
        "label": "1930 Cochran census, Lee and Laura Gordon with Corene Folsom, lines 25–27",
        "url": "https://archive.org/download/georgiacensus00reel340/page/n76.jpg"
      },
      {
        "label": "1925 death certificate of Rosia Folsom",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/249102"
      },
      {
        "label": "1950 Cochran census, Laura Gordon and Laura Horne, lines 10–11",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Georgia/43290879-Georgia-088821/43290879-Georgia-088821-0037.jpg"
      },
      {
        "label": "1940 Cochran census, Sutton household, sheet 13B, lines 58–62",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/bleckley-county/ed/12-2A/m-t0627-00643-00056.jpg"
      }
    ],
    "notes": [
      "The family identifies Willie Mc Folson as Corene’s father. Willie named Rosa Lewis as the mother of their son Willie Bee, and Rosa’s death certificate names Willie as her husband. Corene’s paternity is inferred from these records and the Gordon household.",
      "The 1950 census identifies Georgia-born Corene as Charles’s wife. Her supplemental answers show she had lived in another house in Broward County a year earlier. The enumerator recorded Julia Mae, Charles R. Jr. and Rosevelt as children of Charles, the head of household. Their entries leave their mother unnamed.",
      "Jonathan confirms that Julia Mae and Rosevelt were children of Corene and Charles R. Horne, making them Deborah’s maternal half-siblings.",
      "Corene and Charlie Jones made the down payment on their Larkdale home on December 20, 1965. Corene continued paying the mortgage after Charlie died. In 1979 the court awarded her $2,000 plus costs, secured by a lien on the property. Arpha and Osceola Chatman conveyed the home to Corene on June 17, 1980.",
      "In December 1980, Corene conveyed her interest in the Larkdale home to Charles R. Horne Jr.",
      "Corene reported completing ninth grade. In the 1950 census reference week she worked twelve hours doing paid housework in a private home. For the preceding calendar year, her supplemental answers recorded no weeks of paid work and no personal income.",
      "On May 22, 1979, the court awarded Corene $356.50 in costs in addition to the $2,000 judgment concerning the Larkdale house.",
      "The family identifies Rosa Lewis Folson as Corene’s mother and Rosa’s brother George as Corene’s uncle. In 1930 eight-year-old Corene Folsom lived with Lee and Laura Gordon as a granddaughter of the household head. Rosa’s death certificate names her parents. Corene’s relationship to Rosa is reconstructed from the census, the Lewis and Folsom records, and family testimony.",
      "Florida death index entry 12600 gives her birth and death dates. The original death certificate has yet to be examined for her parents’ names.",
      "In 1940 Cora Fordson, 17, boarded with Riley and Rosa Sutton at 209 Jackson Street in Cochran and reported living in rural Twiggs County in 1935. The age and location fit Corene. Charles lived at 312 Ash Street when their census entries were taken."
    ],
    "knownChildCounts": {
      "charlie-jones-broward": 3
    },
    "relatives": [
      {
        "id": "george-lewis-broward",
        "relationship": "Maternal uncle"
      },
      {
        "id": "willie-lewis-cochran",
        "relationship": "Maternal uncle"
      }
    ]
  },
  "rosa-lewis-folsom": {
    "name": "Rosa Lewis Folson",
    "facts": [
      "Born May 22, 1904 according to her death certificate. Recorded as 16 in the 1920 Cochran census. Died May 22, 1925 in Bleckley County, Georgia."
    ],
    "parents": [
      "boston-lewis",
      "laura-franklin-lewis-gordon"
    ],
    "spouses": [
      "willie-mc-folson"
    ],
    "children": [
      "corene-folston-horne",
      "willie-bee-folson"
    ],
    "sources": [
      {
        "label": "1920 Cochran census, Boston and Laura Lewis with their children, lines 32–39",
        "url": "https://archive.org/download/14thcensusofpopu236unit/page/n999.jpg"
      },
      {
        "label": "1925 death certificate of Rosia Folsom",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/249102"
      },
      {
        "label": "1925 death certificate of Willie Bee Folson",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/239291"
      },
      {
        "label": "1930 Cochran census, Lee and Laura Gordon with Corene Folsom, lines 25–27",
        "url": "https://archive.org/download/georgiacensus00reel340/page/n76.jpg"
      }
    ],
    "notes": [
      "Listed as a public-school teacher in the 1920 census. Her husband Willie gave her name as Rosa Lewis on their son’s death certificate. Her own certificate records Rosia Folsom."
    ]
  },
  "john-henry-lewis-houston": {
    "name": "John Henry Lewis",
    "facts": [
      "Born in Houston County, Georgia, according to son Boston’s death certificate."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "boston-lewis"
    ],
    "sources": [
      {
        "label": "1922 death certificate of Boston Lewis",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/148107"
      }
    ],
    "notes": [
      "Willie Lewis of Cochran supplied the family information in 1922."
    ]
  },
  "mary-lewis-houston": {
    "name": "Mary Lewis",
    "facts": [
      "Born in Houston County, Georgia, according to son Boston’s death certificate."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "boston-lewis"
    ],
    "sources": [
      {
        "label": "1922 death certificate of Boston Lewis",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/148107"
      }
    ],
    "notes": [
      "Willie Lewis of Cochran supplied the family information in 1922."
    ]
  },
  "henry-lewis-pulaski": {
    "name": "Henry Lewis",
    "facts": [
      "Born about 1904 according to the 1910 Pulaski County census index (about age 6)."
    ],
    "parents": [
      "boston-lewis",
      "laura-franklin-lewis-gordon"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1910 Pulaski County census, district 386, sheet 6B, household 102, lines 94–98",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RV2-C2L"
      }
    ],
    "notes": [
      "His age implies birth about 1904. The Henry heading the next household in 1920 has no stated relationship to Boston."
    ]
  },
  "lucius-lewis-cochran": {
    "name": "Lucius Lewis",
    "facts": [
      "Born about 1902 based on his recorded age of 18 in the 1920 Cochran census. The 1910 Pulaski index puts Lucius at about 2."
    ],
    "parents": [
      "boston-lewis",
      "laura-franklin-lewis-gordon"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1910 Pulaski County census, district 386, sheet 6B, household 102, lines 94–98",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RV2-C2L"
      },
      {
        "label": "1920 Cochran census, Boston and Laura Lewis with their children, lines 32–39",
        "url": "https://archive.org/download/14thcensusofpopu236unit/page/n999.jpg"
      }
    ],
    "notes": [
      "The 1910 index implies birth about 1908. The two ages disagree."
    ]
  },
  "sallie-lewis-golden": {
    "name": "Sallie Lewis Golden",
    "facts": [
      "Born about 1906 based on her recorded age of 14 in the 1920 Cochran census. Died June 13, 1927 in Bleckley County, Georgia, aged 24 according to her death certificate."
    ],
    "parents": [
      "boston-lewis",
      "laura-franklin-lewis-gordon"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1920 Cochran census, Boston and Laura Lewis with their children, lines 32–39",
        "url": "https://archive.org/download/14thcensusofpopu236unit/page/n999.jpg"
      },
      {
        "label": "1927 Georgia death certificate of Sallie Golden",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/336366"
      }
    ],
    "notes": [
      "In 1920 Sallie was listed after Rosa, aged 14. Her death certificate gives age 24 and names Boston Lewis and Laura Higdon. Rosa’s certificate calls her mother Laura Franklin. The sisters’ birth order and Laura’s surname history remain uncertain."
    ]
  },
  "james-lewis-cochran": {
    "name": "James Lewis",
    "facts": [
      "Born about 1908 based on his recorded age of 12 in the 1920 Cochran census."
    ],
    "parents": [
      "boston-lewis",
      "laura-franklin-lewis-gordon"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1920 Cochran census, Boston and Laura Lewis with their children, lines 32–39",
        "url": "https://archive.org/download/14thcensusofpopu236unit/page/n999.jpg"
      }
    ],
    "notes": []
  },
  "jb-lewis-cochran": {
    "name": "J.B. Lewis",
    "facts": [],
    "parents": [
      "george-lewis-broward"
    ],
    "spouses": [],
    "children": [],
    "sources": [],
    "notes": [
      "Deborah Horne Williams identified J.B. as George Lewis’s son and remembered him attending school with her sisters Louise and Laura in Georgia. His full given names remain unknown."
    ]
  },
  "boston-lewis": {
    "name": "Boston Lewis",
    "facts": [
      "Born about 1872 in Houston County, Georgia. He was 48 in the 1920 census and 50 at his death in 1922.",
      "Died December 13, 1922 in Bleckley County, Georgia."
    ],
    "parents": [
      "john-henry-lewis-houston",
      "mary-lewis-houston"
    ],
    "spouses": [
      "laura-franklin-lewis-gordon"
    ],
    "children": [
      "henry-lewis-pulaski",
      "willie-lewis-cochran",
      "lucius-lewis-cochran",
      "rosa-lewis-folsom",
      "sallie-lewis-golden",
      "james-lewis-cochran",
      "george-lewis-broward"
    ],
    "sources": [
      {
        "label": "1920 Cochran census, Boston and Laura Lewis with their children, lines 32–39",
        "url": "https://archive.org/download/14thcensusofpopu236unit/page/n999.jpg"
      },
      {
        "label": "1922 death certificate of Boston Lewis",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/148107"
      },
      {
        "label": "1925 death certificate of Rosia Folsom",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/249102"
      },
      {
        "label": "1910 Pulaski County census, district 386, sheet 6B, household 102, lines 94–98",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RV2-C2L"
      },
      {
        "label": "1927 Georgia death certificate of Sallie Golden",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/336366"
      }
    ],
    "notes": [
      "The 1910 census lists Henry, Willie and Lucius. Laura reported five children born and three living. The 1920 household lists William, Lucius, Rosa, Sallie, James and George. The ages and Laura’s 1910 count conflict with later records. The names of the two children reported deceased and the complete birth order remain unknown."
    ]
  },
  "laura-franklin-lewis-gordon": {
    "name": "Laura Franklin Lewis Gordon",
    "facts": [
      "Born about 1876 based on the 1920 and 1930 censuses. Recorded as Laura Lewis, 44, in 1920, Laura Gordon, 54, in 1930, and Laura Gordon, 68, in 1950. The last age suggests birth about 1882."
    ],
    "parents": [],
    "spouses": [
      "boston-lewis",
      "lee-gordon-cochran"
    ],
    "children": [
      "henry-lewis-pulaski",
      "willie-lewis-cochran",
      "lucius-lewis-cochran",
      "rosa-lewis-folsom",
      "sallie-lewis-golden",
      "james-lewis-cochran",
      "george-lewis-broward"
    ],
    "sources": [
      {
        "label": "1920 Cochran census, Boston and Laura Lewis with their children, lines 32–39",
        "url": "https://archive.org/download/14thcensusofpopu236unit/page/n999.jpg"
      },
      {
        "label": "1922 death certificate of Boston Lewis",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/148107"
      },
      {
        "label": "1925 death certificate of Rosia Folsom",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/249102"
      },
      {
        "label": "1930 Cochran census, Lee and Laura Gordon with Corene Folsom, lines 25–27",
        "url": "https://archive.org/download/georgiacensus00reel340/page/n76.jpg"
      },
      {
        "label": "1950 Cochran census, Laura Gordon and Laura Horne, lines 10–11",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Georgia/43290879-Georgia-088821/43290879-Georgia-088821-0037.jpg"
      },
      {
        "label": "1910 Pulaski County census, district 386, sheet 6B, household 102, lines 94–98",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RV2-C2L"
      },
      {
        "label": "1927 Georgia death certificate of Sallie Golden",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/336366"
      },
      {
        "label": "1940 Bleckley County census, district 12-3, sheet 17B, line 65",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/bleckley-county/ed/12-3/m-t0627-00643-00130.jpg"
      }
    ],
    "notes": [
      "The family identifies Boston’s widow as Lee Gordon’s wife. The two census households and the Folsom grandchildren support this identification. The date of her marriage to Lee remains unknown. In 1950 Laura Gordon, 68, lived with seven-year-old Laura Horne, recorded as her granddaughter. The family reconstruction places one additional generation between them.",
      "The 1910 census lists Henry, Willie and Lucius. Laura reported five children born and three living. The 1920 household lists William, Lucius, Rosa, Sallie, James and George. The ages and Laura’s 1910 count conflict with later records. The names of the two children reported deceased and the complete birth order remain unknown.",
      "In 1940 a widow named Laura Lewis, 60, lived alone on Milledgeville Road. The county and name fit, but the age differs and no relative appears with her to establish identity."
    ]
  },
  "lee-gordon-cochran": {
    "name": "Lee Gordon",
    "facts": [
      "Born about 1877 based on age 53 in the 1930 census.",
      "Railroad laborer in Cochran in 1930."
    ],
    "parents": [],
    "spouses": [
      "laura-franklin-lewis-gordon"
    ],
    "children": [],
    "sources": [
      {
        "label": "1930 Cochran census, Lee and Laura Gordon with Corene Folsom, lines 25–27",
        "url": "https://archive.org/download/georgiacensus00reel340/page/n76.jpg"
      }
    ]
  },
  "willie-lewis-cochran": {
    "name": "William (Willie) Lewis",
    "facts": [
      "Born about 1901 based on his recorded age of 19 in the 1920 Cochran census. The 1910 Pulaski index puts Willie at about 4."
    ],
    "parents": [
      "boston-lewis",
      "laura-franklin-lewis-gordon"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1920 Cochran census, Boston and Laura Lewis with their children, lines 32–39",
        "url": "https://archive.org/download/14thcensusofpopu236unit/page/n999.jpg"
      },
      {
        "label": "1910 Pulaski County census, district 386, sheet 6B, household 102, lines 94–98",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RV2-C2L"
      }
    ],
    "notes": [
      "The family remembers an Uncle Billy or Bully. Willie is the brother whose census name fits that recollection."
    ],
    "relatives": [
      {
        "id": "corene-folston-horne",
        "relationship": "Niece"
      }
    ]
  },
  "willie-mc-folson": {
    "name": "Willie Mc Folson",
    "facts": [
      "Born in Pulaski County according to his son’s death certificate."
    ],
    "parents": [],
    "spouses": [
      "rosa-lewis-folsom"
    ],
    "children": [
      "corene-folston-horne",
      "willie-bee-folson"
    ],
    "notes": [
      "On Willie Bee’s death certificate, box 6 gives the child’s birth date as September 19, 1924. Boxes 10 and 11 name his father as Willie Mc Folson and give the father’s birthplace as Pulaski County, Georgia. The certificate gives no birth date for the father."
    ],
    "sources": [
      {
        "label": "1925 death certificate of Willie Bee Folson",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/239291"
      },
      {
        "label": "1925 death certificate of Rosia Folsom",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/249102"
      }
    ]
  },
  "willie-bee-folson": {
    "name": "Willie Bee Folson",
    "facts": [
      "Born September 19, 1924. Died April 1, 1925 in Bleckley County."
    ],
    "parents": [
      "willie-mc-folson",
      "rosa-lewis-folsom"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1925 death certificate of Willie Bee Folson",
        "url": "https://vault.georgiaarchives.org/digital/collection/gadeaths/id/239291"
      }
    ]
  },
  "laura-horne-cochran": {
    "name": "Laura Horne",
    "facts": [
      "Born about 1943 in Georgia based on the 1950 Cochran census, which records her as 7 in Laura Gordon’s household."
    ],
    "parents": [
      "charles-robert-horne",
      "corene-folston-horne"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1950 Cochran census, Laura Gordon and Laura Horne, lines 10–11",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Georgia/43290879-Georgia-088821/43290879-Georgia-088821-0037.jpg"
      }
    ],
    "notes": [
      "Deborah recalled that Laura and Louise stayed in separate Georgia households."
    ]
  },
  "addie-lee-yopp": {
    "name": "Addie Lee Yopp",
    "facts": [],
    "parents": [],
    "spouses": [
      "hansel-yopp"
    ],
    "children": [],
    "notes": [
      "The 1920 Cochran census lists Charles Horne, seven, as a ward in Hansel and Addie Lee’s household. The 1930 and 1940 censuses list him as a nephew. In 1950 the enumerator listed Charles’s daughter Louise as a niece in their home at 312 Ash Street.",
      "Charles identified Addie Lee as his aunt on his draft card. Her maiden name and the precise family connection remain unresolved.",
      "In 1930 Addie Lee took in laundry for private families in Cochran."
    ],
    "sources": [
      {
        "label": "1920 Cochran census, sheet 15B, lines 83–85",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GR6Z-LD"
      },
      {
        "label": "1930 Bleckley County census, sheet 5B",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GR4G-QSL"
      },
      {
        "label": "1940 Cochran census, sheet 3A, lines 10–12",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/bleckley-county/ed/12-2A/m-t0627-00643-00035.jpg"
      },
      {
        "label": "1950 Cochran census, sheet 13, lines 28–30",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Georgia/43290879-Georgia-088821/43290879-Georgia-088821-0014.jpg"
      },
      {
        "label": "Charles Horne’s draft card naming Addie Lee as his aunt",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-L9MN-HJPJ"
      },
      {
        "label": "1930 Cochran census, sheet 5B",
        "url": "https://archive.org/details/georgiacensus00reel340/page/n27/mode/1up"
      }
    ],
    "relatives": [
      {
        "id": "charles-robert-horne",
        "relationship": "Nephew"
      }
    ]
  },
  "hansel-yopp": {
    "name": "Hansel Yopp",
    "facts": [],
    "parents": [],
    "spouses": [
      "addie-lee-yopp"
    ],
    "children": [],
    "notes": [
      "The 1920 Cochran census lists Charles Horne, seven, as a ward in Hansel and Addie Lee’s household. The 1930 and 1940 censuses list him as a nephew. In 1950 the enumerator listed Charles’s daughter Louise as a niece in their home at 312 Ash Street.",
      "In 1930 Hansel worked for the railroad in Cochran."
    ],
    "sources": [
      {
        "label": "1920 Cochran census, sheet 15B, lines 83–85",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GR6Z-LD"
      },
      {
        "label": "1930 Bleckley County census, sheet 5B",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GR4G-QSL"
      },
      {
        "label": "1940 Cochran census, sheet 3A, lines 10–12",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/bleckley-county/ed/12-2A/m-t0627-00643-00035.jpg"
      },
      {
        "label": "1950 Cochran census, sheet 13, lines 28–30",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Georgia/43290879-Georgia-088821/43290879-Georgia-088821-0014.jpg"
      },
      {
        "label": "1930 Cochran census, sheet 5B",
        "url": "https://archive.org/details/georgiacensus00reel340/page/n27/mode/1up"
      }
    ]
  },
  "george-lewis-broward": {
    "name": "George Lewis",
    "facts": [
      "Born December 25, 1914 in Cochran, Georgia, according to his draft card. Recorded as 5 in the 1920 Cochran census and 35 in Broward County in 1950.",
      "Death probably occurred June 20, 1983 in Broward County. Florida certificate index 52256 matches his full birth date and county of residence."
    ],
    "parents": [
      "boston-lewis",
      "laura-franklin-lewis-gordon"
    ],
    "spouses": [],
    "children": [
      "jb-lewis-cochran"
    ],
    "notes": [
      "George gave his birth as December 25, 1914 in Cochran, Georgia, on his Oakland Park draft card. He named Mrs. Anna May Lewis as his contact. The card leaves her relationship blank.",
      "George lived with Charles and Corene Horne in 1950 and worked as a laborer in a junkyard. The census lists him as separated and as an uncle of the household head, Charles.",
      "The family identifies him as Rosa’s younger brother. George was five in the 1920 Cochran household and 35 in the 1950 Broward household."
    ],
    "sources": [
      {
        "label": "George Lewis, signed October 16, 1940 draft registration, Oakland Park",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSDB-ZD1X"
      },
      {
        "label": "1950 Broward census, sheet 29, lines 11–16",
        "url": "/records/horne/1950-broward-household.jpg"
      },
      {
        "label": "1920 Cochran census, Boston and Laura Lewis with their children, lines 32–39",
        "url": "https://archive.org/download/14thcensusofpopu236unit/page/n999.jpg"
      },
      {
        "label": "Florida death index, George Lewis, certificate 52256",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VVD9-VC5"
      }
    ],
    "relatives": [
      {
        "id": "charles-robert-horne",
        "relationship": "Head of household that listed George as his uncle"
      },
      {
        "id": "corene-folston-horne",
        "relationship": "Niece"
      }
    ]
  },
  "charles-robert-horne": {
    "name": "Charles Robert Horne",
    "facts": [
      "Born September 11, 1912. Died September 10, 1995."
    ],
    "parents": [
      "jessie-horne",
      "annie-m-yoee"
    ],
    "spouses": [
      "corene-folston-horne"
    ],
    "children": [
      "louise-horne",
      "verdelle-deloras-horne",
      "julia-mae-horne",
      "charles-r-horne-jr",
      "rosevelt-horne",
      "laura-horne-cochran",
      "patricia-horne"
    ],
    "sources": [
      {
        "label": "Social Security entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6KS2-CBNL"
      },
      {
        "label": "Draft card",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-L9MN-HJPJ"
      },
      {
        "label": "1950 Broward census, household 330 and supplemental line 12",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Florida/43290879-Florida-234524/43290879-Florida-234524-0030.jpg"
      },
      {
        "label": "1920 Cochran census, sheet 15B, lines 83–85",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GR6Z-LD"
      },
      {
        "label": "1930 Bleckley County census, sheet 5B",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GR4G-QSL"
      },
      {
        "label": "1940 Cochran census, sheet 3A, lines 10–12",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/bleckley-county/ed/12-2A/m-t0627-00643-00035.jpg"
      },
      {
        "label": "1950 Cochran census, sheet 13, lines 28–30",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Georgia/43290879-Georgia-088821/43290879-Georgia-088821-0014.jpg"
      },
      {
        "label": "1930 Cochran census, line 67",
        "url": "https://archive.org/details/georgiacensus00reel340/page/n27/mode/1up"
      }
    ],
    "notes": [
      "Charles worked as a service station helper in 1950. The enumerator listed George Lewis, 35, born in Georgia, as his uncle. Charles’s own draft registration named Addie Lee Yopp as his aunt in Cochran, Georgia.",
      "At seven Charles was recorded as a ward in the 1920 home of Hansel and Addie Lee Yopp. At seventeen and twenty-seven he was recorded as a nephew in their household. The census wording leaves the legal status of any guardianship open.",
      "In 1930, at seventeen, Charles worked as a helper in a Cochran barber shop. The census lists Georgia as the birthplace of Charles and both his parents."
    ],
    "relatives": [
      {
        "id": "addie-lee-yopp",
        "relationship": "Aunt"
      },
      {
        "id": "george-lewis-broward",
        "relationship": "Listed as uncle in the 1950 census"
      }
    ]
  },
  "charlie-jones-broward": {
    "name": "Charlie Jones",
    "facts": [
      "Born probably in Georgia. His daughter Arpha’s 1930 census entry gives Georgia as her father’s birthplace. His birth year remains unknown.",
      "Married Wordis Brown on June 23, 1925 in Fort Pierce, Florida.",
      "Died July 19, 1966, according to the Broward court judgment."
    ],
    "parents": [],
    "spouses": [
      "wordis-brown"
    ],
    "children": [
      "deborah-williams",
      "leola-arpha-jones",
      "charles-younger-brother-of-deborah",
      "gladys-daughter-of-charlie-jones"
    ],
    "sources": [
      {
        "label": "Marriage register",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C91S-TNRT"
      },
      {
        "label": "Arpha’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6KS5-VWN5"
      },
      {
        "label": "1930 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:SBYL-2ZM"
      },
      {
        "label": "Death entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VV86-P66"
      },
      {
        "label": "1979 Broward judgment, Corene Horne v. Arpha Chatman",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/8182/600"
      },
      {
        "label": "1930 Fort Pierce census, ED 56-2, sheet 10A, household 186",
        "url": "https://archive.org/download/15thcensus332unit/page/n559.jpg"
      },
      {
        "label": "1910 Calhoun County census, possible childhood household, line 37",
        "url": "https://archive.org/download/13thcensus1910po175unit/page/n721.jpg"
      },
      {
        "label": "1920 Calhoun County census, possible childhood household, line 87",
        "url": "https://archive.org/download/14thcensusofpopu239unit/page/n1036.jpg"
      },
      {
        "label": "Florida Supreme Court discussion of the separate marriage age affidavit",
        "url": "https://law.justia.com/cases/florida/supreme-court/1935/120-fla-836.html"
      }
    ],
    "knownChildCounts": {
      "corene-folston-horne": 3
    },
    "notes": [
      "A Broward judge found that Charlie and Corene made the down payment on their Larkdale home on December 20, 1965.",
      "Sam Johnson and Betty Summerlin witnessed the June 23, 1925 marriage of Charlie Jones and Wordis Brown in Fort Pierce. Summerlin also signed the filing as clerk.",
      "The Florida death index lists Charlie Jones in Broward County in July 1966 under certificate 33276. The July 19 date comes from the court judgment.",
      "The 1925 license and marriage return, page 268, establish the wedding date. The groom’s age has not been found. Florida required a separate signed age affidavit; a surviving copy for this couple has yet to be located. The 1979 court judgment places Charlie and Corene together from 1957 until his death.",
      "In Calhoun County, Georgia, Wheeler and Marguerite Jones had a son Charlie recorded as six in 1910 and thirteen in 1920. Wordis lived in the county in 1920. No record yet connects that boy to the groom in Fort Pierce."
    ]
  },
  "calgene-jones": {
    "name": "Calgene Jones",
    "facts": [
      "Born August 24, 1938 in Fort Pierce, Florida."
    ],
    "parents": [
      "arch-jones",
      "victoria-oneal"
    ],
    "spouses": [],
    "children": [
      "connie-barnes-truesdell"
    ],
    "sources": [
      {
        "label": "Calgene Jones obituary, October 7, 2022",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-B771-13CD-Y"
      }
    ],
    "siblings": [
      "ella-mcphee"
    ],
    "relatives": [
      {
        "id": "wordis-brown",
        "relationship": "Stepmother"
      }
    ]
  },
  "arch-jones": {
    "name": "Arch Jones",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [
      "calgene-jones"
    ],
    "sources": [
      {
        "label": "Calgene Jones obituary, October 7, 2022",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-B771-13CD-Y"
      }
    ]
  },
  "victoria-oneal": {
    "name": "Victoria Oneal",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [
      "calgene-jones"
    ],
    "sources": [
      {
        "label": "Calgene Jones obituary, October 7, 2022",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-B771-13CD-Y"
      }
    ]
  },
  "ella-mcphee": {
    "name": "Ella McPhee",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Calgene Jones obituary, October 7, 2022",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-B771-13CD-Y"
      }
    ],
    "siblings": [
      "calgene-jones"
    ]
  },
  "connie-barnes-truesdell": {
    "name": "Connie Barnes Truesdell",
    "facts": [],
    "parents": [
      "calgene-jones"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Calgene Jones obituary, October 7, 2022",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-B771-13CD-Y"
      }
    ]
  },
  "wordis-brown": {
    "name": "Wordis Brown",
    "facts": [
      "Born August 4, 1904.",
      "Married Charlie Jones on June 23, 1925 in Fort Pierce, Florida.",
      "Died November 20, 1985 in Hillsborough County, Florida."
    ],
    "parents": [],
    "spouses": [
      "charlie-jones-broward"
    ],
    "children": [
      "leola-arpha-jones"
    ],
    "sources": [
      {
        "label": "Marriage register",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C91S-TNRT"
      },
      {
        "label": "Arpha’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6KS5-VWN5"
      },
      {
        "label": "1930 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:SBYL-2ZM"
      },
      {
        "label": "Calgene Jones obituary, October 7, 2022",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-B771-13CD-Y"
      },
      {
        "label": "Florida death index, Wordis Jones",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VVWL-78Z"
      },
      {
        "label": "1920 Edison census, sheet 10B, lines 93–95",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRXM-S1V"
      }
    ],
    "notes": [
      "Sam Johnson and Betty Summerlin witnessed the June 23, 1925 marriage of Charlie Jones and Wordis Brown in Fort Pierce. Summerlin also signed the filing as clerk.",
      "Calgene Jones’s obituary identifies Wordis as the stepmother who raised her. It names Arch Jones and Victoria Oneal as Calgene’s parents.",
      "The 1930 Fort Pierce census places Wordis and her daughter Arpha in Joseph and Cora Taylor’s household. Ten years earlier Joe and Cora Taylor lived with fourteen-year-old Wortise Taylor in Edison, Georgia. The names and ages across both households strongly support identifying Wortise as Wordis Brown. Her biological relationship to Joe remains uncertain."
    ],
    "relatives": [
      {
        "id": "calgene-jones",
        "relationship": "Stepdaughter"
      }
    ]
  },
  "leola-arpha-jones": {
    "name": "Leola Arpha Jones",
    "facts": [
      "Born in Fort Pierce, Florida. Her Social Security application record gives September 23, 1927, and the death index gives September 24, 1927.",
      "Married Osceola Chatman by June 1980.",
      "Divorced in St. Lucie County on September 30, 1997.",
      "Died June 6, 1999."
    ],
    "parents": [
      "charlie-jones-broward",
      "wordis-brown"
    ],
    "spouses": [
      "osceola-chatman"
    ],
    "children": [],
    "sources": [
      {
        "label": "Her parents’ 1925 marriage register",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-C91S-TNRT"
      },
      {
        "label": "Social Security Death Index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JYDH-Y4H"
      },
      {
        "label": "Arpha’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6KS5-VWN5"
      },
      {
        "label": "1930 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:SBYL-2ZM"
      },
      {
        "label": "Florida divorce index, certificate 061459",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VKQD-PJB"
      },
      {
        "label": "1946 application and parental consent",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G94X-BZHS"
      },
      {
        "label": "1979 Broward judgment, Corene Horne v. Arpha Chatman",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/8182/600"
      },
      {
        "label": "June 1980 warranty deed, Broward book 8963, page 549",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/8963/549"
      }
    ],
    "notes": [
      "Social Security recorded her under the names Leola Arpha Jones, Arpha Bevel and Arpha Chatman. Her application record gives September 23, 1927, as her birthday. The death index gives September 24. Both give the same date of death.",
      "Leola and James Henry Vones applied to marry in Suwannee County on April 1, 1946. Wordis Jones signed the parental consent. The application does not certify that a wedding took place.",
      "A 1979 Broward judgment identified Arpha as the titleholder of the Larkdale home. On June 17, 1980, she and her husband, Osceola Chatman, signed a warranty deed conveying it to Corene Horne."
    ]
  },
  "osceola-chatman": {
    "name": "Osceola Chatman",
    "facts": [
      "Divorced in St. Lucie County on September 30, 1997."
    ],
    "parents": [],
    "spouses": [
      "leola-arpha-jones"
    ],
    "children": [],
    "sources": [
      {
        "label": "Original warranty deed, book 8963, page 549",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/8963/549"
      },
      {
        "label": "Florida divorce index, certificate 061459",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VKQD-PJB"
      }
    ],
    "notes": [
      "The June 17, 1980 warranty deed identifies Osceola and Arpha Chatman as husband and wife living in Dade County."
    ]
  },
  "jessie-horne": {
    "name": "Jessie Horne",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [
      "charles-robert-horne"
    ],
    "sources": [
      {
        "label": "Social Security entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6KS2-CBNL"
      },
      {
        "label": "Draft card",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-L9MN-HJPJ"
      }
    ]
  },
  "annie-m-yoee": {
    "name": "Annie M. Yoee",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [
      "charles-robert-horne"
    ],
    "sources": [
      {
        "label": "Social Security entry",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6KS2-CBNL"
      },
      {
        "label": "Draft card",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-L9MN-HJPJ"
      }
    ]
  },
  "louise-horne": {
    "name": "Louise Horne",
    "facts": [
      "Born January 18, 1941 in Cochran, Georgia.",
      "Died October 20, 2004."
    ],
    "parents": [
      "charles-robert-horne",
      "corene-folston-horne"
    ],
    "spouses": [],
    "children": [
      "anthony-freeman",
      "cynthia-baker",
      "mary-milligan",
      "martha-adams"
    ],
    "sources": [
      {
        "label": "Louise",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K36-M7GS"
      },
      {
        "label": "Verdelle",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6KS5-HKY5"
      },
      {
        "label": "South Florida Sun-Sentinel, October 28, 2004, obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QKRH-JT2L"
      },
      {
        "label": "Louise Horne’s obituary transcription",
        "url": "https://www.mesaieux.com/genealogy/louise_horne"
      },
      {
        "label": "Social Security death index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JTD7-6ML"
      },
      {
        "label": "1940 Cochran census, Yopp household",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/bleckley-county/ed/12-2A/m-t0627-00643-00035.jpg"
      },
      {
        "label": "1950 Cochran census, household 152, lines 28–30",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Georgia/43290879-Georgia-088821/43290879-Georgia-088821-0014.jpg"
      }
    ],
    "notes": [
      "Her Social Security record gives the surnames Lyons and Russ. The death index lists her last residence in Broward County, Florida (ZIP code 33310). Her Fort Lauderdale obituary names four surviving children, counts twelve grandchildren and reports seven surviving sisters and four surviving brothers. The children’s birth order remains unknown.",
      "In 1950 Louise lived with Hansel and Addie Lee Yopp at 312 Ash Street in Cochran, Georgia. Ten years earlier her father Charles had lived with them at the same address. His draft card identifies Addie Lee as his aunt. The 1950 census records Addie Lee working twenty hours as a self-employed laundress in the reference week."
    ]
  },
  "verdelle-deloras-horne": {
    "name": "Verdelle Deloras Horne",
    "facts": [
      "Born May 15, 1952 in Oakland Park, Florida.",
      "Died April 4, 1998 in Broward County, Florida."
    ],
    "parents": [
      "charles-robert-horne",
      "corene-folston-horne"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Louise",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K36-M7GS"
      },
      {
        "label": "Verdelle",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6KS5-HKY5"
      },
      {
        "label": "Florida death index, Verdelle Washington",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VV8C-V5T"
      }
    ],
    "notes": [
      "Her Social Security and Florida death records also identify her under the surname Washington."
    ]
  },
  "julia-mae-horne": {
    "name": "Julia Mae Horne",
    "facts": [
      "Born about 1944 in Georgia (age 6 in the 1950 census)."
    ],
    "parents": [
      "charles-robert-horne",
      "corene-folston-horne"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Original census, lines 11–16",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Florida/43290879-Florida-234524/43290879-Florida-234524-0030.jpg"
      },
      {
        "label": "View the 1950 Broward census, household 330, lines 11–16",
        "url": "/records/horne/1950-broward-household.jpg"
      }
    ],
    "notes": [
      "Jonathan identifies Corene as the mother of Julia Mae and Rosevelt. The 1950 census lists both as children of Charles R. Horne, with Corene listed as his wife."
    ]
  },
  "charles-r-horne-jr": {
    "name": "Charles R. Horne Jr.",
    "facts": [
      "Born in 1946 according to his Broward marriage licenses. The 1950 census gives Florida as his birthplace and his age as three.",
      "Divorced Lena Mae Horne in 1981.",
      "Married Pamela Janeiro Sneed in Broward County on December 14, 1987, and again on February 10, 1994."
    ],
    "parents": [
      "charles-robert-horne",
      "corene-folston-horne"
    ],
    "spouses": [
      "lena-mae-horne",
      "pamela-janeiro-sneed"
    ],
    "children": [],
    "sources": [
      {
        "label": "Original census, lines 11–16",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Florida/43290879-Florida-234524/43290879-Florida-234524-0030.jpg"
      },
      {
        "label": "1986 Broward deed, book 14033, page 193",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/14033/193"
      },
      {
        "label": "View the 1950 Broward census, household 330, lines 11–16",
        "url": "/records/horne/1950-broward-household.jpg"
      },
      {
        "label": "1981 final judgment, book 9905, page 914",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/9905/914"
      },
      {
        "label": "Certified recording, book 9932, page 359",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/9932/359"
      },
      {
        "label": "Broward marriage licenses 1987-003596 and 1994-001326",
        "url": "https://www.browardclerk.org/Web2/Marriage/LicenseSearch"
      },
      {
        "label": "1989 Florida divorce index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VK4L-D9K"
      },
      {
        "label": "December 1980 Broward deed, book 9292, page 99",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/9292/99"
      }
    ],
    "siblings": [
      "deborah-williams"
    ],
    "notes": [
      "Deborah’s family identifies Charles Jr. as her older brother named for Corene’s first husband. In the 1950 census he is the three-year-old Florida-born son of Charles R. Horne, the household head. Corene is listed as the head’s wife.",
      "The 1986 Larkdale deed names Charles R. Horne Jr. as grantor and Rufus B. Horne and Livia A. Horne as grantees.",
      "The licenses give his full name as Charles Robert Horne Jr. A December 15, 1989 divorce entry names Charles R. Horne and Pamela. The names and timing strongly support identifying them as this couple.",
      "In December 1980, Corene conveyed her interest in the Larkdale home to Charles R. Horne Jr."
    ]
  },
  "rosevelt-horne": {
    "name": "Rosevelt Horne",
    "facts": [
      "Born about 1948 in Florida (age 2 in the 1950 census)."
    ],
    "parents": [
      "charles-robert-horne",
      "corene-folston-horne"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Original census, lines 11–16",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Florida/43290879-Florida-234524/43290879-Florida-234524-0030.jpg"
      },
      {
        "label": "View the 1950 Broward census, household 330, lines 11–16",
        "url": "/records/horne/1950-broward-household.jpg"
      }
    ],
    "notes": [
      "Jonathan identifies Corene as the mother of Julia Mae and Rosevelt. The 1950 census lists both as children of Charles R. Horne, with Corene listed as his wife."
    ]
  },
  "gilbert-mcleod": {
    "name": "Gilbert McLeod",
    "facts": [
      "Glasgow printer and editor of The Spirit of the Union. Convicted of sedition in 1820 and transported aboard the Asia. Later a Sydney schoolmaster and under sheriff.",
      "Died May 1, 1828, aged 37, according to the indexed Sydney Gazette obituary."
    ],
    "parents": [],
    "spouses": [
      "catherine-mcleod-sydney"
    ],
    "children": [
      "helen-mcleod",
      "george-mcleod-sydney"
    ],
    "sources": [
      {
        "label": "1836 New South Wales Government Gazette, case 24, printed page 754",
        "url": "https://gazette.slv.vic.gov.au/images/1836/N/general/242.pdf#page=10"
      },
      {
        "label": "Examiner, 11 March 1821, “Case of Oppression”",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/The_Examiner_1821-03-11-_Iss_688_%28IA_sim_examiner-a-weekly-paper-on-politics-literature-music_1821-03-11_688%29.pdf#page=14"
      },
      {
        "label": "Mary Ann passengers",
        "url": "https://freesettlerorfelon.com/convict_ship_mary_anne_1822.htm"
      },
      {
        "label": "Asia voyage and muster reconstruction",
        "url": "https://www.freesettlerorfelon.com/convict_ship_asia_1820.htm"
      },
      {
        "label": "State Library newspaper holdings",
        "url": "https://www.sl.nsw.gov.au/research-and-collections/using-library/newspapers"
      },
      {
        "label": "Gilbert’s obituary issue, 2 May 1828",
        "url": "https://nla.gov.au/nla.news-issue53222"
      },
      {
        "label": "Helen’s wedding announcement issue, 25 March 1830",
        "url": "https://nla.gov.au/nla.news-issue52856"
      },
      {
        "label": "Issue metadata",
        "url": "https://doi.org/10.5281/zenodo.13761491"
      },
      {
        "label": "Gazette entries for 2 May 1828 and 25 March 1830",
        "url": "https://www.freesettlerorfelon.com/searchaction.php?firstname=&page=10&ship=&surname=mcleod"
      },
      {
        "label": "Muster heading for the Mary",
        "url": "https://www.freesettlerorfelon.com/searchaction.php?firstname=&page=1&ship=mary+1823"
      },
      {
        "label": "Governor Brisbane’s confirmation of the pardon",
        "url": "https://electricscotland.com/history/australia/historicalrecordsofaustralia11.pdf#page=184"
      },
      {
        "label": "M’Culloch’s printed letter home, National Library of Scotland",
        "url": "https://digital.nls.uk/74460112"
      },
      {
        "label": "New South Wales Government Gazette, October 25, 1837, p. 794, first grant",
        "url": "https://gazette.slv.vic.gov.au/images/1837/N/general/300.pdf#page=12"
      },
      {
        "label": "Henry Cockburn, Examination of the Trials for Sedition, vol. II, pp. 219–222",
        "url": "https://archive.org/details/anexaminationtr00cockgoog/page/219/mode/2up"
      },
      {
        "label": "The Examiner, November 7, 1819, Glasgow meeting report",
        "url": "https://upload.wikimedia.org/wikipedia/commons/e/ea/The_Examiner_1819-11-07-_Iss_619_%28IA_sim_examiner-a-weekly-paper-on-politics-literature-music_1819-11-07_619%29.pdf#page=7"
      },
      {
        "label": "Edinburgh Magazine, February 1820, printed page 178",
        "url": "/records/mcleod/1820-edinburgh-magazine-178.jpg"
      },
      {
        "label": "Edinburgh Magazine, February 1820, printed page 179",
        "url": "/records/mcleod/1820-edinburgh-magazine-179.jpg"
      },
      {
        "label": "Edinburgh Magazine, March 1820, printed page 281",
        "url": "/records/mcleod/1820-edinburgh-magazine-281.jpg"
      },
      {
        "label": "Edinburgh Magazine, March 1820, printed page 282",
        "url": "/records/mcleod/1820-edinburgh-magazine-282.jpg"
      },
      {
        "label": "Old Glasgow Exhibition catalogue, item 2674 (PDF page 429)",
        "url": "https://www.tradeshouselibrary.org/uploads/4/7/7/2/47723681/old_g_asgow_exhibition_1894.pdf#page=429"
      },
      {
        "label": "John Muir printing of M’Culloch’s letter, National Library of Scotland",
        "url": "https://digital.nls.uk/74460111"
      },
      {
        "label": "Glasgow report beneath Andrew White’s letter, National Library of Scotland",
        "url": "https://digital.nls.uk/74459948"
      },
      {
        "label": "View John Muir’s printing of the Sydney letter",
        "url": "/records/mcleod/1821-mcculloch-muir.jpg"
      },
      {
        "label": "View the second printing of the Sydney letter",
        "url": "/records/mcleod/1821-mcculloch-letter.jpg"
      },
      {
        "label": "View the reunion report below Andrew White’s letter",
        "url": "/records/mcleod/1822-reunion-report.jpg"
      },
      {
        "label": "NSW Colonial Secretary’s index, Gilbert Macleod, petitions no. 605",
        "url": "https://colsec.records.nsw.gov.au/m/F36c_mch-mcw-08.htm"
      },
      {
        "label": "Henry Cockburn on the verdict and recommendation, printed p. 212",
        "url": "https://archive.org/details/anexaminationtr00cockgoog/page/212/mode/1up"
      },
      {
        "label": "British transportation register transcription, HO 11/3, p. 380",
        "url": "https://www.hawkesbury.net.au/claimaconvict/convictDetails.php?convictId=99119"
      },
      {
        "label": "William Carse’s 127 Trongate imprint",
        "url": "/records/mcleod/carse-trongate-imprint.jpg"
      },
      {
        "label": "Carse’s Bonnymuir report, July 13, 1820",
        "url": "/records/mcleod/carse-bonnymuir.jpg"
      },
      {
        "label": "Scottish Book Trade Index, National Library of Scotland",
        "url": "https://data.nls.uk/data/metadata-collections/scottish-book-trade-index/"
      },
      {
        "label": "National Library of Scotland, two surviving issues of The Spirit of the Union",
        "url": "https://nls.alma.exlibrisgroup.com/view/sru/44NLS_INST?version=1.2&operation=searchRetrieve&query=alma.mms_id%3D99473193804341"
      },
      {
        "label": "House of Commons debate, February 14, 1821, column 673",
        "url": "https://api.parliament.uk/historic-hansard/commons/1821/feb/14/scotch-juries-bill"
      },
      {
        "label": "Crown Office investigation, AD14/20/174",
        "url": "https://www.scottishindexes.com/adentry.aspx?adid=820174"
      },
      {
        "label": "William Roach on the weekly’s circulation, printed pp. 315–316",
        "url": "https://theses.gla.ac.uk/1212/1/1970roachphd.pdf#page=342"
      },
      {
        "label": "Governor Macquarie’s journal, December 28, 1820",
        "url": "https://www.mq.edu.au/macquarie-archive/lema/1820/1820dec.html"
      },
      {
        "label": "Governor Macquarie’s journal, January 5, 1821",
        "url": "https://www.mq.edu.au/macquarie-archive/lema/1821/1821jan.html"
      },
      {
        "label": "St Philip’s, Sydney, burial entry 90263",
        "url": "https://fellowshipfirstfleeters.org.au/cjsmee_database/sps_d_4.htm#:~:text=undersherriff"
      },
      {
        "label": "Friend’s account, printed p. 158, right column",
        "url": "https://archive.org/details/sim_examiner-a-weekly-paper-on-politics-literature-music_1821-03-11_688/page/158/mode/1up"
      },
      {
        "label": "Cockburn on the two contempt cases and the unfinished report, pp. 207–208",
        "url": "https://archive.org/details/anexaminationtr00cockgoog/page/208/mode/2up"
      },
      {
        "label": "March 1820 magazine, printed p. 282, headings “Sedition” and “Newspaper Report of Trials”",
        "url": "https://archive.org/details/sim_edinburgh-magazine-and-literary-miscellany_the-edinburgh-magazine-a_1820-03_6/page/282/mode/1up"
      },
      {
        "label": "Edinburgh periodical bibliography, entry 151 and footnote, PDF p. 39",
        "url": "https://www.electricscotland.com/history/newspapers/notes/vol6.pdf#page=39"
      },
      {
        "label": "Cockburn’s description, p. 210",
        "url": "https://archive.org/details/anexaminationtr00cockgoog/page/210/mode/2up"
      },
      {
        "label": "Research article, printed p. 2",
        "url": "https://www.pure.ed.ac.uk/ws/portalfiles/portal/352281936/DavidsonAllinsonSLHSJ2020De_Provincialising1820TheWest.pdf#page=3"
      },
      {
        "label": "Read all five printed pages in the author’s edition",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/84/Poems_and_songs%2C_humorous_and_satirical_%28IA_poemssongshumoro00rodg%29.pdf#page=45"
      },
      {
        "label": "Read the four lines in the introductory note",
        "url": "https://en.wikisource.org/wiki/The_Book_of_Scottish_Song/Adown_winding_Nith"
      },
      {
        "label": "Biographical sketch, printed p. viii",
        "url": "https://deriv.nls.uk/dcn23/1275/8861/127588613.23.pdf#page=14"
      },
      {
        "label": "Cockburn, printed pp. 210–212",
        "url": "https://archive.org/details/anexaminationtr00cockgoog/page/211/mode/1up"
      }
    ],
    "notes": [
      "Gilbert received a royal free pardon in 1823. He worked for the Sydney Gazette before becoming under sheriff.",
      "Thomas M’Culloch wrote home that he often saw Gilbert in Sydney, identified him as the former printer of the Spirit of the Union and described him working as a schoolmaster.",
      "The government promised Gilbert 100 acres in Stockrington on May 26, 1827. In 1836 the land commissioners listed John Wesgate as the claimant in case 24 and Edward Biddulph as his opponent. The October 1837 title-deeds table gives the outcome under the same case number. It names Gilbert as the original recipient of the promise and Biddulph as grantee following the decision of May 2, 1837.",
      "Gilbert’s lawyer Henry Cockburn later credited the case with prompting his own study of Scottish sedition trials. He also wrote about the selection of juries in the Edinburgh Review.",
      "On November 1, 1819, two days after his newspaper first appeared, Gilbert spoke at Clay-Knowes at the end of Glasgow’s Gallowgate. The Examiner names him among the speakers and describes reformers arriving from Calton and Bridgeton with music and banners.",
      "In court Gilbert acknowledged writing the Christmas Day paragraph about George Kinloch. He explained that he had relied on an inaccurate newspaper account and spoke of the death of a child. The report leaves the child’s identity and relationship to Helen unresolved.",
      "The 1894 Old Glasgow Exhibition catalogue dates the first issue of The Spirit of the Union to 30 October 1819 and credits G. M’Leod & Co. as printers. The next entry up the page describes a separate Glasgow paper, The Reformer.",
      "Two printings preserve M’Culloch’s account of seeing Gilbert teach in Sydney. John Muir’s printing dates the letter October 12, 1821. The other gives October 21. Both preserve the testimony of the same correspondent.",
      "The New South Wales Colonial Secretary’s index records Gilbert seeking permission to establish another printing office in Sydney in February 1823. It also lists two petitions under Gilbert Macleod, dated January 26 and May 6, 1824, with replies on February 17 and May 27. The index leaves the subjects of those petitions open.",
      "The jury convicted Gilbert of sedition and unanimously recommended mercy on grounds of character. His lawyers challenged the court’s authority to transport him. The contemporary court account supports a five-year sentence. Later transcriptions of transportation register HO 11/3, page 380, disagree on its length.",
      "Gilbert’s Glasgow weekly was printed at William Carse’s office at 127 Trongate. Carse’s imprint survives on another sheet from that address. His July 1820 Bonnymuir report names Thomas M’Culloch, the stocking-weaver whose later letter describes seeing Gilbert in Sydney.",
      "The National Library of Scotland holds two issues of Gilbert’s Glasgow weekly together in Edinburgh: number 5, dated November 27, 1819, and number 10, dated January 1, 1820. Both credit G. M’Leod & Co. as printers. The library shelfmark is RB.l.290(15,16).",
      "On February 14, 1821, Mr Kennedy cited Gilbert’s five-year transportation sentence in the House of Commons during debate on the Scotch Juries Bill. Kennedy contrasted the penalties for a first conviction for seditious libel in Scotland and England. In a separate proceeding, Governor Brisbane confirmed Gilbert’s free pardon in a dispatch dated November 10, 1823.",
      "The Crown investigation names William Carse as Gilbert’s partner in G. McLeod and Company. William Roach’s history of the Glasgow press reports a usual print run of more than 1,000 copies a week. For the Christmas issue that drew prosecution, Gilbert acknowledged selling 200 copies before the remaining stock was held back.",
      "Gilbert sailed on the Asia on September 3, 1820. Governor Lachlan Macquarie recorded the ship anchoring at Sydney on December 28. The prisoners landed on January 5, 1821. Macquarie described inspecting the men that morning before they were assigned work. Gilbert’s first assignment remains unknown.",
      "St Philip’s burial transcription identifies Gilbert by his occupation, under sheriff, and gives his age as 37. Entry 90263 records his burial on May 3, 1828. The entry leaves the grave location unspecified.",
      "While under indictment, Gilbert complained about a newspaper account of his case. The Edinburgh Magazine reported that editor William Watson was fined £5 and compositor Alexander Murray received a month in Edinburgh jail. The magazine dates the ruling to February 28, 1820. Henry Cockburn gives February 23. Cockburn called the paper the Edinburgh Correspondent. A later bibliography gives its revived title as the New Correspondent.",
      "Cockburn, who represented Gilbert in the contempt proceeding, described him as “quiet and gentle.” He wrote that trial counsel John Peter Grant had intended to supervise a published account of the sedition trial. A friend writing to the Examiner in 1821 said Grant defended Gilbert without charge and later sought a reduction in his sentence.",
      "A study of the Scottish reform movement reports that Gilbert and Alexander Rodger advertised a successor to The Spirit of the Union called The Scottish Patriot. The authors give the old weekly’s price as threepence and the proposed price as sevenpence with the newspaper stamp. They report that the new paper never appeared.",
      "Alexander Rodger contributed a political song about cleaning out Geordie’s byre before Gilbert brought him into the newspaper office, according to the biographical sketch of Rodger. The Book of Scottish Song preserves four opening lines. Rodger’s own edition prints the longer text.",
      "In Henry Cockburn’s later account of the trial, the Crown argued that political agitators stirred up discontent. John Peter Grant, assisted by James Ivory, argued that a loyal subject could voice public grievances. Cockburn missed the jury hearing and summarized the opposing arguments afterward."
    ]
  },
  "catherine-mcleod-sydney": {
    "name": "Catherine McLeod",
    "facts": [
      "Arrived in Sydney with children Helen and George on the Mary Ann in May 1822.",
      "Her death in Sydney was reported on April 2, 1829. Her funeral took place on April 3."
    ],
    "parents": [],
    "spouses": [
      "gilbert-mcleod"
    ],
    "children": [
      "helen-mcleod",
      "george-mcleod-sydney"
    ],
    "sources": [
      {
        "label": "1828 New South Wales census, McLeod entries and arrival details",
        "url": "https://sydlivmus.flowpaper.com/1828CensusLentoPop4of6NRS1272SZ981/#page=156"
      },
      {
        "label": "Facing census page, Prince Street address",
        "url": "https://sydlivmus.flowpaper.com/1828CensusLentoPop4of6NRS1272SZ981/#page=157"
      },
      {
        "label": "Examiner, 11 March 1821, “Case of Oppression”",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/The_Examiner_1821-03-11-_Iss_688_%28IA_sim_examiner-a-weekly-paper-on-politics-literature-music_1821-03-11_688%29.pdf#page=14"
      },
      {
        "label": "Mary Ann passengers",
        "url": "https://freesettlerorfelon.com/convict_ship_mary_anne_1822.htm"
      },
      {
        "label": "Asia voyage and muster reconstruction",
        "url": "https://www.freesettlerorfelon.com/convict_ship_asia_1820.htm"
      },
      {
        "label": "Indexed Sydney death and funeral notices",
        "url": "https://www.freesettlerorfelon.com/searchaction.php?firstname=&page=10&ship=&surname=mcleod"
      },
      {
        "label": "Glasgow report beneath Andrew White’s letter, National Library of Scotland",
        "url": "https://digital.nls.uk/74459948"
      },
      {
        "label": "View the reunion report below Andrew White’s letter",
        "url": "/records/mcleod/1822-reunion-report.jpg"
      },
      {
        "label": "Transcription of the April 4, 1829 funeral report",
        "url": "https://freesettlerorfelon.com/convict_ship_asia_1820.htm#:~:text=The%20funeral%20of%20Mrs%20McLeod"
      },
      {
        "label": "Devonshire Street memorial transcription for the 1839 namesake",
        "url": "https://gutenberg.net.au/Devonshire-street/people/PersonPN10787.html"
      }
    ],
    "notes": [
      "In November 1828, Catherine McLeod, 40, and her daughter, recorded as Ellen, 15, lived on Prince Street in Sydney. The census gives the Mary Anne and 1822 as the ship and year of arrival for both.",
      "The Sydney Gazette’s death notice identifies Catherine as Gilbert’s widow. Its April 4 funeral report says a few friends attended the previous morning. The exact day of her death, her burial place and her birth surname remain unknown. A separate memorial records a Catherine McLeod who died in March 1839, aged 49, and names no spouse.",
      "A Glasgow broadside reports that Mrs M’Leod and her family had joined her husband. Its April date conflicts with the Mary Ann’s recorded arrival in Sydney on May 20, 1822. The paragraph leaves the children unnamed."
    ]
  },
  "george-mcleod-sydney": {
    "name": "George McLeod",
    "facts": [
      "Travelled to Sydney with Catherine and Helen on the Mary Ann in 1822."
    ],
    "parents": [
      "gilbert-mcleod",
      "catherine-mcleod-sydney"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Examiner, 11 March 1821, “Case of Oppression”",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/The_Examiner_1821-03-11-_Iss_688_%28IA_sim_examiner-a-weekly-paper-on-politics-literature-music_1821-03-11_688%29.pdf#page=14"
      },
      {
        "label": "Mary Ann passengers",
        "url": "https://freesettlerorfelon.com/convict_ship_mary_anne_1822.htm"
      },
      {
        "label": "Asia voyage and muster reconstruction",
        "url": "https://www.freesettlerorfelon.com/convict_ship_asia_1820.htm"
      }
    ]
  },
  "joe-williams-saluda": {
    "name": "Joe Williams",
    "facts": [
      "Named as Ned Williams’s father on Ned’s 1930 death certificate. The informant reported Saluda, South Carolina, as his birthplace."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "edward-williams"
    ],
    "sources": [
      {
        "label": "1930 Greenwood death certificate, no. 12269",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6XL7-2NV"
      },
      {
        "label": "1880 census, Cooper Township, Ned and Maria Williams",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9YBZ-WGG"
      },
      {
        "label": "1900 Greenwood census",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ],
    "notes": [
      "In Cooper Township in 1880 and Greenwood Township in 1900, the census recorded South Carolina as the birthplace of both of Ned’s parents. The more specific place, Saluda, comes from the informant on Ned’s 1930 death certificate."
    ]
  },
  "malinda-mother-of-ned": {
    "name": "Malinda",
    "facts": [
      "Named as Ned Williams’s mother on his 1930 death certificate. Williams is entered in the maiden-name field. Her birth surname remains uncertain."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "edward-williams"
    ],
    "sources": [
      {
        "label": "1930 Greenwood death certificate, no. 12269",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6XL7-2NV"
      },
      {
        "label": "1880 census, Cooper Township, Ned and Maria Williams",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9YBZ-WGG"
      },
      {
        "label": "1900 Greenwood census",
        "url": "https://archive.org/details/12thcensusofpopu1530unit/page/n608/mode/1up"
      }
    ],
    "notes": [
      "In Cooper Township in 1880 and Greenwood Township in 1900, the census recorded South Carolina as the birthplace of both of Ned’s parents. The more specific place, Saluda, comes from the informant on Ned’s 1930 death certificate."
    ]
  },
  "jane-watkin-robins": {
    "name": "Jane Watkin Robins",
    "facts": [
      "Samuel Howe’s wife, recorded aged 31 and born in Cardiff in 1871."
    ],
    "parents": [],
    "spouses": [
      "samuel-howe-robins"
    ],
    "children": [],
    "sources": [
      {
        "label": "1871 Cardiff household at 7 Stuart Street",
        "url": "https://www.freecen.org.uk/search_records/6aaf4aeaf7568aee1a41ccdd"
      }
    ]
  },
  "nannie-lewis": {
    "name": "Nannie Lewis",
    "facts": [
      "Married Herbert Lockman in Philadelphia on March 17, 1914."
    ],
    "parents": [
      "thomas-lewis-nannie",
      "phillis-gatewood"
    ],
    "spouses": [
      "herbert-lockman"
    ],
    "children": [],
    "sources": [
      {
        "label": "Philadelphia marriage, March 17, 1914",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q299-FJMC"
      },
      {
        "label": "1940 Philadelphia census, 2310 North Camac Street, lines 47–49",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-1383/m-t0627-03731-00426.jpg"
      },
      {
        "label": "Herbert Lockman’s signed 1942 draft registration",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-DZWZ-64"
      }
    ],
    "notes": [
      "Herbert, Nannie and Herbert’s granddaughter Vivian lived at 2310 North Camac Street in 1940. Herbert’s 1942 draft card still gives that address and names Nannie as his contact.",
      "In 1940 Nannie worked as a shipping clerk in a religious goods factory. The census recorded 44 hours in the preceding week and $800 in wages for 52 weeks of work in 1939."
    ]
  },
  "thomas-lewis-nannie": {
    "name": "Thomas Lewis",
    "facts": [
      "Named as Nannie’s father on her marriage record."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "nannie-lewis"
    ],
    "sources": [
      {
        "label": "Philadelphia marriage, March 17, 1914",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q299-FJMC"
      }
    ]
  },
  "phillis-gatewood": {
    "name": "Phillis Gatewood Lewis",
    "facts": [
      "Named as Nannie’s mother on her marriage record."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "nannie-lewis"
    ],
    "sources": [
      {
        "label": "Philadelphia marriage, March 17, 1914",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q299-FJMC"
      }
    ]
  },
  "frederick-hargrove": {
    "name": "Frederick Hargrove",
    "facts": [
      "Named with his wife Ramona in their 1972 Monroe Township deed."
    ],
    "parents": [],
    "spouses": [
      "ramona-williams"
    ],
    "children": [],
    "sources": [
      {
        "label": "Gloucester County deed book 1242, page 1125; access easement, book 2596, page 62",
        "url": "https://i2e.uslandrecords.com/NJ/Gloucester/"
      },
      {
        "label": "1972 deed from Fannie Dudley, book 1242, page 1125",
        "url": "/records/hargrove/1972-dudley-deed.pdf"
      },
      {
        "label": "1995 access agreement, book 2596, page 62 (first three pages)",
        "url": "/records/hargrove/1995-access-easement.pdf"
      },
      {
        "label": "Adjoining tract, Gloucester County deed book 1242, page 1129 (first two pages)",
        "url": "/records/hargrove/1972-adjoining-tract.pdf"
      }
    ],
    "notes": [
      "Frederick and Ramona’s 9.22 acres came from the northeastern part of the Dudleys’ tract. The 1995 access agreement identifies the Hargrove property as block 11001, lot 13, and Fannie Dudley’s adjoining property as lot 14.",
      "The deed recorded immediately after the Hargroves’ purchase describes the 13.21 acres Fannie Dudley retained to the west. It distinguishes her parcel from the 9.22 acres conveyed to Frederick and Ramona."
    ]
  },
  "joshua-matthis": {
    "name": "Joshua Matthis",
    "facts": [
      "Signed the 1925 Philadelphia marriage application with Sarah Gaskin. His surname also appears as Mathis."
    ],
    "parents": [
      "wade-matthis",
      "mattie-perrin"
    ],
    "spouses": [
      "sarah-gaskin"
    ],
    "children": [
      "eugenia-barbra-mathis",
      "joyce-patrica-brand"
    ],
    "sources": [
      {
        "label": "Signed Philadelphia marriage application, license 516704",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-D1P9-WSP"
      }
    ]
  },
  "wade-matthis": {
    "name": "Wade Matthis",
    "facts": [
      "Named as a parent in Joshua’s signed 1925 Philadelphia marriage application."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "joshua-matthis",
      "christine-matthis",
      "timothy-matthis"
    ],
    "sources": [
      {
        "label": "Signed Philadelphia marriage application, license 516704",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-D1P9-WSP"
      }
    ]
  },
  "mattie-perrin": {
    "name": "Mattie Perrin",
    "facts": [
      "Named as a parent in Joshua’s signed 1925 Philadelphia marriage application."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "joshua-matthis",
      "christine-matthis",
      "timothy-matthis"
    ],
    "sources": [
      {
        "label": "Signed Philadelphia marriage application, license 516704",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-D1P9-WSP"
      },
      {
        "label": "1940 Philadelphia census, Gordon Street, sheet 8B, lines 72–80",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-862/m-t0627-03714-00176.jpg"
      }
    ],
    "notes": [
      "In 1940 Mattie, Christine, Gussie and Herman were recorded together at 2509 Gordon Street in Philadelphia."
    ]
  },
  "eugenia-barbra-mathis": {
    "name": "Eugenia Barbra Mathis",
    "facts": [
      "Born April 6, 1929, in Philadelphia."
    ],
    "parents": [
      "joshua-matthis",
      "sarah-gaskin"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9G-RRKL"
      }
    ],
    "notes": [
      "Her Social Security record also names her as Eugenia Neal and identifies her parents as Joshua Mathis and Susie Gaskin."
    ]
  },
  "joyce-patrica-brand": {
    "name": "Joyce Patricia Mathis",
    "facts": [
      "Born in Philadelphia according to her marriage certificate.",
      "Married James L. Brand on May 8, 1946, in Wilmington, Delaware."
    ],
    "parents": [
      "joshua-matthis",
      "sarah-gaskin"
    ],
    "spouses": [
      "james-l-brand"
    ],
    "children": [],
    "sources": [
      {
        "label": "Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9J-DV1G"
      },
      {
        "label": "Delaware marriage certificate, Wilmington, May 8, 1946",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6PY9-Y53"
      }
    ],
    "notes": [
      "Her Social Security entry is indexed as Joyce Patrica Brand and names Joshua Mathis and Susie Gaskin as her parents. On her marriage certificate Joyce gave South Carolina as her father’s birthplace and Florida as her mother’s."
    ]
  },
  "christine-matthis": {
    "name": "Christine Matthis",
    "facts": [
      "Recorded with Wade and Mattie in Greenwood in 1920. In Philadelphia in 1930 the census identifies Christina as Timothy’s sister and Mattie as their mother."
    ],
    "parents": [
      "wade-matthis",
      "mattie-perrin"
    ],
    "spouses": [],
    "children": [
      "gussie-matthis",
      "herman-matthis-philadelphia"
    ],
    "sources": [
      {
        "label": "Greenwood, South Carolina, 1920 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:M6C5-NYD"
      },
      {
        "label": "Philadelphia, 1930 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:XH7X-P9R"
      },
      {
        "label": "1940 Philadelphia census, Gordon Street, sheet 8B, lines 72–80",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-862/m-t0627-03714-00176.jpg"
      }
    ],
    "notes": [
      "In 1940 Mattie, Christine, Gussie and Herman were recorded together at 2509 Gordon Street in Philadelphia."
    ]
  },
  "timothy-matthis": {
    "name": "Timothy Matthis",
    "facts": [
      "Recorded with Wade and Mattie in Greenwood in 1920. In Philadelphia in 1930 the census identifies Christina as Timothy’s sister and Mattie as their mother."
    ],
    "parents": [
      "wade-matthis",
      "mattie-perrin"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Greenwood, South Carolina, 1920 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:M6C5-NYD"
      },
      {
        "label": "Philadelphia, 1930 census",
        "url": "https://www.familysearch.org/ark:/61903/1:1:XH7X-P9R"
      }
    ]
  },
  "gussie-matthis": {
    "name": "Gussie Matthis Anderson",
    "facts": [
      "Born April 12, 1927, in Philadelphia.",
      "Married Leon Anderson in Philadelphia in 1950.",
      "Died October 11, 1993."
    ],
    "parents": [
      "christine-matthis"
    ],
    "spouses": [
      "leon-anderson-philadelphia"
    ],
    "children": [],
    "sources": [
      {
        "label": "Gussie’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9R-29ZX"
      },
      {
        "label": "Philadelphia marriage index, 1950, license 882310",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JV49-T96"
      },
      {
        "label": "1950 Philadelphia census, Leon and Gussie Anderson",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6XBP-NDZF"
      },
      {
        "label": "1940 Philadelphia census, Gordon Street, sheet 8B, lines 72–80",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-862/m-t0627-03714-00176.jpg"
      },
      {
        "label": "1920 Greenwood census, Christine and Joshua’s family",
        "url": "https://www.familysearch.org/ark:/61903/1:1:M6C5-NYD"
      },
      {
        "label": "1930 Philadelphia census, adjoining Oxford Street households",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33S7-9RCZ-78R"
      }
    ],
    "notes": [
      "Gussie’s Social Security record names Christine Matthis and Dennis Williams as her parents. It gives no address or age for Dennis that would establish whether he was the father of Dallas Williams Sr.",
      "In 1940 Mattie, Christine, Gussie and Herman were recorded together at 2509 Gordon Street in Philadelphia.",
      "Her mother Christine was Joshua Matthis’s sister. In 1930 Joshua and his wife Susie lived at 1223 West Oxford Street, in the same dwelling as Dallas Williams’s family. That connection supports further comparison of the two fathers named Dennis Williams."
    ]
  },
  "herman-matthis-philadelphia": {
    "name": "Herman Matthis",
    "facts": [
      "Born October 24, 1928, in Philadelphia according to his signed 1946 draft card, which names Christine Matthis as his mother."
    ],
    "parents": [
      "christine-matthis"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Herman’s signed draft registration",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSHF-ZLRZ"
      },
      {
        "label": "1940 Philadelphia census, Gordon Street, sheet 8B, lines 72–80",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/pa/philadelphia-county/ed/51-862/m-t0627-03714-00176.jpg"
      }
    ],
    "notes": [
      "In 1940 Mattie, Christine, Gussie and Herman were recorded together at 2509 Gordon Street in Philadelphia."
    ]
  },
  "karen-creel": {
    "name": "Karen Creel",
    "facts": [],
    "parents": [
      "claude-ray-creel",
      "dorothy-nan-johnson"
    ],
    "spouses": [],
    "children": [
      "jamie-son-of-karen"
    ],
    "birthOrder": 1,
    "sources": [
      {
        "label": "Claude Ray Creel obituary, Northwest Florida Daily News",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      }
    ],
    "notes": [
      "Attended Florida State University, according to Jonathan Mainguy."
    ]
  },
  "frances-creel": {
    "name": "Frances Creel Bradburn",
    "facts": [],
    "parents": [
      "claude-ray-creel",
      "dorothy-nan-johnson"
    ],
    "spouses": [
      "bruce-bradburn"
    ],
    "children": [
      "ryan-bradburn",
      "kristen-oliver"
    ],
    "birthOrder": 2,
    "sources": [
      {
        "label": "Claude Ray Creel obituary, Northwest Florida Daily News",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      }
    ],
    "notes": [
      "Attended Florida State University, according to Jonathan Mainguy."
    ],
    "knownChildCounts": {
      "bruce-bradburn": 2
    }
  },
  "mark-jay-creel": {
    "name": "Mark Jay Creel",
    "facts": [],
    "parents": [
      "claude-ray-creel",
      "dorothy-nan-johnson"
    ],
    "spouses": [],
    "children": [],
    "birthOrder": 4,
    "sources": [
      {
        "label": "Claude Ray Creel obituary, Northwest Florida Daily News",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      }
    ],
    "notes": [
      "Family account from Jonathan Mainguy: Known as Jay. He died as an adult from AIDS-related illness. His possible attendance at Tulane University remains unconfirmed."
    ]
  },
  "bruce-bradburn": {
    "name": "Bruce Bradburn",
    "facts": [],
    "parents": [
      "gordon-f-bradburn",
      "romayne-mclaughlin"
    ],
    "spouses": [
      "frances-creel"
    ],
    "children": [
      "ryan-bradburn",
      "kristen-oliver"
    ],
    "notes": [
      "Family account from Jonathan Mainguy: Attended the University of Florida.",
      "Beverly’s obituary identifies Bruce and Barbara as her siblings and names their parents."
    ],
    "knownChildCounts": {
      "frances-creel": 2
    },
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "ryan-bradburn": {
    "name": "Ryan Bradburn",
    "facts": [],
    "parents": [
      "bruce-bradburn",
      "frances-creel"
    ],
    "spouses": [
      "emily-ryan-wife"
    ],
    "children": [],
    "notes": [
      "Family account from Jonathan Mainguy: Attended the University of Georgia."
    ]
  },
  "jamie-son-of-karen": {
    "name": "Jamie",
    "facts": [],
    "parents": [
      "karen-creel"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Family account from Jonathan Mainguy: Named for his father."
    ]
  },
  "kristen-oliver": {
    "name": "Kristen Oliver",
    "facts": [
      "Jonathan identifies Kristen as Fran and Bruce’s daughter. Her aunt Beverly’s obituary names her as Kristen Oliver."
    ],
    "parents": [
      "frances-creel",
      "bruce-bradburn"
    ],
    "spouses": [
      "chuck-kristen-husband"
    ],
    "children": [],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "chuck-kristen-husband": {
    "name": "Chuck",
    "facts": [
      "Named with Kristen in Beverly’s obituary and identified by Jonathan as Kristen’s husband."
    ],
    "parents": [],
    "spouses": [
      "kristen-oliver"
    ],
    "children": [],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "emily-ryan-wife": {
    "name": "Emily",
    "facts": [
      "Named with Ryan in Beverly’s obituary and identified by Jonathan as Ryan’s wife."
    ],
    "parents": [],
    "spouses": [
      "ryan-bradburn"
    ],
    "children": [],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "gordon-f-bradburn": {
    "name": "Gordon F. Bradburn",
    "facts": [
      "Air Force colonel and pilot."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "beverly-bradburn-stern",
      "barbara-bradburn",
      "bruce-bradburn"
    ],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "romayne-mclaughlin": {
    "name": "Romayne McLaughlin Bradburn",
    "facts": [
      "Mother of Barbara, Beverly and Bruce."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "beverly-bradburn-stern",
      "barbara-bradburn",
      "bruce-bradburn"
    ],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "beverly-bradburn-stern": {
    "name": "Beverly Bradburn-Stern",
    "facts": [
      "Died September 20, 2017 in Atlanta, aged 72. Her obituary describes her as the middle child."
    ],
    "parents": [
      "gordon-f-bradburn",
      "romayne-mclaughlin"
    ],
    "spouses": [
      "edwin-h-stern"
    ],
    "children": [
      "megan-romayne-stern"
    ],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "barbara-bradburn": {
    "name": "Barbara Bradburn",
    "facts": [
      "Sister of Beverly and Bruce."
    ],
    "parents": [
      "gordon-f-bradburn",
      "romayne-mclaughlin"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "edwin-h-stern": {
    "name": "Edwin H. Stern",
    "facts": [
      "Married Beverly in 1980. Died in 1996."
    ],
    "parents": [],
    "spouses": [
      "beverly-bradburn-stern"
    ],
    "children": [
      "megan-romayne-stern",
      "richard-stern",
      "dana-meline"
    ],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "megan-romayne-stern": {
    "name": "Megan Romayne Stern",
    "facts": [
      "Daughter of Beverly and Edwin."
    ],
    "parents": [
      "edwin-h-stern",
      "beverly-bradburn-stern"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "richard-stern": {
    "name": "Richard Stern",
    "facts": [
      "Identified as Beverly’s stepson in her obituary."
    ],
    "parents": [
      "edwin-h-stern"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "dana-meline": {
    "name": "Dana Meline",
    "facts": [
      "Identified as Beverly’s stepdaughter in her obituary."
    ],
    "parents": [
      "edwin-h-stern"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Beverly Bradburn-Stern obituary, Atlanta Journal-Constitution",
        "url": "https://www.legacy.com/us/obituaries/atlanta/name/beverly-bradburn-stern-obituary?id=16566285"
      }
    ]
  },
  "rufus-b-horne": {
    "name": "Rufus B. “Bernie” Horne",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [],
    "siblings": [
      "deborah-williams",
      "patricia-horne"
    ],
    "notes": [
      "Identified by the family as Deborah’s sibling. The shared parentage remains unverified.",
      "The 1986 Larkdale deed names Rufus B. Horne. The identification as Bernie comes from the family.",
      "Plantation High’s 1975 yearbook lists Deborah Horne and Rufus Horne on the Graduation Committee. Deborah’s entry also lists Powder Puff. The Westside Gazette reported that her class held commencement on June 4, 1975, at Dania Jai-Alai."
    ],
    "sources": [
      {
        "label": "1986 Broward deed, book 14033, page 193",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/14033/193"
      },
      {
        "label": "Plantation High School, 1975 yearbook, viewer image 253",
        "url": "https://www.myheritage.com/research/record-10568-34539330/plantation-high-school"
      }
    ]
  },
  "charles-younger-brother-of-deborah": {
    "name": "Charlie Jones",
    "birthOrder": 2,
    "facts": [
      "Born March 1, 1959."
    ],
    "parents": [
      "charlie-jones-broward",
      "corene-folston-horne"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "deborah-williams"
    ],
    "notes": [
      "The family identifies Charlie as Deborah’s younger brother and as the son of Charlie Jones and Corene. The family confirms his identification as Charlie Jones, born March 1, 1959. Charles R. Horne Jr., son of Charles R. Horne and Corene, was their older maternal half-brother."
    ]
  },
  "anthony-freeman": {
    "name": "Anthony Freeman",
    "facts": [
      "Named among Louise Horne’s surviving children in her October 2004 obituary."
    ],
    "parents": [
      "louise-horne"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "South Florida Sun-Sentinel, October 28, 2004, obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QKRH-JT2L"
      }
    ]
  },
  "cynthia-baker": {
    "name": "Cynthia Baker",
    "facts": [
      "Named among Louise Horne’s surviving children in her October 2004 obituary."
    ],
    "parents": [
      "louise-horne"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "South Florida Sun-Sentinel, October 28, 2004, obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QKRH-JT2L"
      }
    ]
  },
  "mary-milligan": {
    "name": "Mary Milligan",
    "facts": [
      "Named among Louise Horne’s surviving children in her October 2004 obituary."
    ],
    "parents": [
      "louise-horne"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "South Florida Sun-Sentinel, October 28, 2004, obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QKRH-JT2L"
      }
    ]
  },
  "martha-adams": {
    "name": "Martha Adams",
    "facts": [
      "Named among Louise Horne’s surviving children in her October 2004 obituary."
    ],
    "parents": [
      "louise-horne"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "South Florida Sun-Sentinel, October 28, 2004, obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QKRH-JT2L"
      }
    ]
  },
  "vennie-m-creel": {
    "name": "Vennie M. Creel",
    "facts": [
      "Born January 1894 in Mississippi according to the 1900 census, which spells her name Vannie M."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Brown Cemetery in Jones County lists Vennie M. Creel Graham, 1893–1949. Her name, county and approximate age fit Charles and Hattie’s daughter. The cemetery transcription gives no parents, so the identification remains probable.",
      "A compiled family profile gives 1908 for a marriage to James Mathew Graham. The 1910 census lists a sixteen-year-old widowed daughter immediately below Edward in Charles’s household. Whether that daughter was Vannie and when Vannie married Graham remain open questions."
    ],
    "sources": [
      {
        "label": "Brown Cemetery transcription, entry for Vennie M. Creel Graham",
        "url": "https://genealogytrails.com/miss/jones/cemeteries/brown.html"
      },
      {
        "label": "1910 Jones County census, Charles’s household",
        "url": "/records/mainguy/creel-1910-jones-census.jpg"
      },
      {
        "label": "Compiled profile of Vennie Martha Creel",
        "url": "https://ancestors.familysearch.org/en/LTHH-TPC"
      },
      {
        "label": "1900 U.S. census, Jones County, Beat 4, lines 82–86",
        "url": "/records/mainguy/creel-1900-jones-census.jpg"
      }
    ]
  },
  "retta-a-creel": {
    "name": "Retta A. Creel",
    "facts": [
      "Born October 1895 in Mississippi according to the 1900 census. Listed as Retta, age fourteen, in 1910."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1900 U.S. census, Jones County, Beat 4, lines 82–86",
        "url": "/records/mainguy/creel-1900-jones-census.jpg"
      },
      {
        "label": "1910 U.S. census, Jones County, Beat 4, lines 65–70",
        "url": "/records/mainguy/creel-1910-jones-census.jpg"
      }
    ],
    "notes": [
      "The 1910 return records her between Alva and Elbert."
    ]
  },
  "elbert-creel": {
    "name": "Elbert Creel",
    "facts": [
      "Born about 1903 in Mississippi. Listed as a seven-year-old son in 1910."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1910 U.S. census, Jones County, Beat 4, lines 65–70",
        "url": "/records/mainguy/creel-1910-jones-census.jpg"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      }
    ]
  },
  "edward-creel-jones": {
    "name": "Edward Creel",
    "facts": [
      "Born about 1905 in Mississippi. Listed as a five-year-old son in 1910."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1910 U.S. census, Jones County, Beat 4, lines 65–70",
        "url": "/records/mainguy/creel-1910-jones-census.jpg"
      },
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      }
    ]
  },
  "david-percy-creel": {
    "name": "David Percy Creel",
    "facts": [
      "Born about 1911 in Mississippi."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      },
      {
        "label": "FamilySearch compiled profile",
        "url": "https://ancestors.familysearch.org/en/GQTF-H77"
      }
    ],
    "notes": [
      "The census records David P., age eight. The expanded name follows the compiled family profile."
    ]
  },
  "austin-lee-creel": {
    "name": "Austin Lee Creel",
    "facts": [
      "Born about 1913 in Mississippi."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      },
      {
        "label": "FamilySearch compiled profile",
        "url": "https://ancestors.familysearch.org/en/LX9V-T5P"
      }
    ],
    "notes": [
      "The census records Austin L., age six. The expanded name follows the compiled family profile."
    ]
  },
  "artis-tencel-creel": {
    "name": "Artis Tencel Creel",
    "facts": [
      "Born about 1916 in Mississippi."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      },
      {
        "label": "FamilySearch compiled profile",
        "url": "https://ancestors.familysearch.org/en/LTHC-HNP"
      }
    ],
    "notes": [
      "The census records Artis T., age three. The expanded name follows the compiled family profile."
    ]
  },
  "jessie-pauline-creel": {
    "name": "Jessie Pauline Creel",
    "facts": [
      "Born about 1918–1919 in Mississippi."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1920 U.S. census, Jones County, Mississippi, ED 92, sheet 15A, lines 23–35",
        "url": "https://archive.org/details/14thcensusofpopu881unit/page/n578/mode/1up"
      },
      {
        "label": "View the 1920 census sheet",
        "url": "/records/mainguy/creel-1920-jones-census.jpg"
      },
      {
        "label": "FamilySearch compiled profile",
        "url": "https://ancestors.familysearch.org/en/GC5T-SQB"
      }
    ],
    "notes": [
      "The census records the youngest child as Jesse, daughter, age one. The expanded name follows the compiled family profile."
    ]
  },
  "pauline-harris-clanton": {
    "name": "Pauline Harris Clanton",
    "facts": [
      "Born about 1893, from her age of 47 in the 1940 census."
    ],
    "parents": [],
    "spouses": [
      "paul-mathew-clanton"
    ],
    "children": [
      "eugene-ernest-clanton",
      "vonnie-harris-clanton",
      "mary-lorene-clanton",
      "doris-ann-clanton",
      "paul-m-clanton-jr",
      "ila-clanton",
      "jack-melvin-clanton",
      "inez-clanton"
    ],
    "sources": [
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "Pauline lived on Boyett Road next to Vasco and Thelma Clanton in 1940. The obituaries of Inez, Doris and Vonnie identify her maiden surname as Harris."
    ]
  },
  "eugene-ernest-clanton": {
    "name": "Eugene Ernest Clanton",
    "facts": [
      "Born July 7, 1914."
    ],
    "parents": [
      "paul-mathew-clanton",
      "pauline-harris-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "The compilation supplies his full name and birth date. Eugene was 25 in the 1940 household."
    ]
  },
  "vonnie-harris-clanton": {
    "name": "Vonnie Harris Clanton",
    "facts": [
      "Born December 26, 1915.",
      "Died August 6, 2006 in Berrien County, Georgia."
    ],
    "parents": [
      "paul-mathew-clanton",
      "pauline-harris-clanton"
    ],
    "spouses": [
      "jewel-parker-clanton"
    ],
    "children": [
      "wayne-clanton",
      "sandra-clanton",
      "sharon-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "He served in the U.S. Army during World War II and worked as a glass installer."
    ]
  },
  "mary-lorene-clanton": {
    "name": "Mary Lorene Clanton",
    "facts": [
      "Born November 21, 1917."
    ],
    "parents": [
      "paul-mathew-clanton",
      "pauline-harris-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "Her siblings’ obituaries name her as Lorene Coppage. The family history reproduces her obituary."
    ]
  },
  "doris-ann-clanton": {
    "name": "Doris Ann Clanton",
    "facts": [
      "Born July 24, 1920.",
      "Died August 24, 2016 in Quitman, Georgia."
    ],
    "parents": [
      "paul-mathew-clanton",
      "pauline-harris-clanton"
    ],
    "spouses": [
      "carlton-dever-giddens"
    ],
    "children": [
      "jimmy-giddens",
      "carla-jean-giddens",
      "carolyn-giddens"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "Her obituary names her former husband Carlton Giddens."
    ]
  },
  "paul-m-clanton-jr": {
    "name": "Paul M. Clanton Jr.",
    "facts": [
      "Born about 1922."
    ],
    "parents": [
      "paul-mathew-clanton",
      "pauline-harris-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "The 1940 census lists Junior, age 17. Doris’s obituary names him as Paul M. Clanton Jr."
    ]
  },
  "ila-clanton": {
    "name": "Ila Clanton",
    "facts": [
      "Born December 20, 1924."
    ],
    "parents": [
      "paul-mathew-clanton",
      "pauline-harris-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "Ila was 15 in the 1940 census and is named as Ila Garner in her sisters’ obituaries."
    ]
  },
  "jack-melvin-clanton": {
    "name": "Jack Melvin Clanton",
    "facts": [
      "Born March 12, 1929."
    ],
    "parents": [
      "paul-mathew-clanton",
      "pauline-harris-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "Jack was 11 in the 1940 household. Inez’s and Doris’s obituaries identify his wife as Sheila."
    ]
  },
  "inez-clanton": {
    "name": "Inez Clanton",
    "facts": [
      "Born February 7, 1931.",
      "Married L.T. Sellars on September 12, 1954 according to the family history.",
      "Died May 18, 2010 in Valdosta, Georgia."
    ],
    "parents": [
      "paul-mathew-clanton",
      "pauline-harris-clanton"
    ],
    "spouses": [
      "lt-sellars"
    ],
    "children": [
      "terry-sellars",
      "lori-ann-sellars"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "1940 census, Hahira district 92-19, sheet 3A",
        "url": "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ga/lowndes-county/ed/92-19/m-t0627-00691-00678.jpg"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      },
      {
        "label": "View the 1940 Boyett Road census, households 34 and 35",
        "url": "/records/clanton/1940-boyett-road.jpg"
      }
    ],
    "notes": [
      "She worked in school nutrition for Lowndes County. Her obituary names her husband L.T. Sellars and their children Terry and Lori."
    ]
  },
  "terry-sellars": {
    "name": "Terry Sellars",
    "facts": [
      "Born 1955 according to the Clanton family history."
    ],
    "parents": [
      "inez-clanton",
      "lt-sellars"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      }
    ]
  },
  "lori-ann-sellars": {
    "name": "Lori Ann Sellars",
    "facts": [
      "Born 1968 according to the Clanton family history."
    ],
    "parents": [
      "inez-clanton",
      "lt-sellars"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      }
    ]
  },
  "lt-sellars": {
    "name": "L.T. Sellars",
    "facts": [],
    "parents": [],
    "spouses": [
      "inez-clanton"
    ],
    "children": [
      "terry-sellars",
      "lori-ann-sellars"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Inez obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/inez-clanton-sellars"
      }
    ]
  },
  "jimmy-giddens": {
    "name": "Jimmy Giddens",
    "facts": [
      "Born 1939 according to the Clanton family history."
    ],
    "parents": [
      "doris-ann-clanton",
      "carlton-dever-giddens"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      }
    ]
  },
  "carla-jean-giddens": {
    "name": "Carla Jean Giddens",
    "facts": [
      "Born 1943 according to the Clanton family history."
    ],
    "parents": [
      "doris-ann-clanton",
      "carlton-dever-giddens"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      }
    ]
  },
  "carolyn-giddens": {
    "name": "Carolyn Giddens",
    "facts": [
      "Born 1948 according to the Clanton family history."
    ],
    "parents": [
      "doris-ann-clanton",
      "carlton-dever-giddens"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      }
    ]
  },
  "carlton-dever-giddens": {
    "name": "Carlton Dever Giddens",
    "facts": [],
    "parents": [],
    "spouses": [
      "doris-ann-clanton"
    ],
    "children": [
      "jimmy-giddens",
      "carla-jean-giddens",
      "carolyn-giddens"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Doris obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/doris-clanton-giddens"
      }
    ],
    "notes": [
      "Doris’s 2016 obituary identifies Carlton as her former husband."
    ]
  },
  "wayne-clanton": {
    "name": "Wayne Clanton",
    "facts": [
      "Born 1948 according to the Clanton family history."
    ],
    "parents": [
      "vonnie-harris-clanton",
      "jewel-parker-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      }
    ]
  },
  "sandra-clanton": {
    "name": "Sandra Clanton",
    "facts": [
      "Born 1949 according to the Clanton family history."
    ],
    "parents": [
      "vonnie-harris-clanton",
      "jewel-parker-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      }
    ]
  },
  "sharon-clanton": {
    "name": "Sharon Clanton",
    "facts": [
      "Born 1953 according to the Clanton family history."
    ],
    "parents": [
      "vonnie-harris-clanton",
      "jewel-parker-clanton"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      }
    ]
  },
  "jewel-parker-clanton": {
    "name": "Jewel Parker Clanton",
    "facts": [],
    "parents": [],
    "spouses": [
      "vonnie-harris-clanton"
    ],
    "children": [
      "wayne-clanton",
      "sandra-clanton",
      "sharon-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Vonnie obituary, McLane Funeral Services",
        "url": "https://www.mclanefuneralservices.com/obituaries/vonnie-harris-clanton"
      }
    ]
  },
  "charles-t-morrison": {
    "name": "Charles T. Morrison",
    "facts": [
      "Born about 1902–1903 in Iowa, from his age of 47 in 1950."
    ],
    "parents": [],
    "spouses": [
      "maud-louise-robins"
    ],
    "children": [],
    "sources": [
      {
        "label": "1950 callback sheet, lines 20–23",
        "url": "https://1950census.archives.gov/iiif/2/1950census%2F43290879-Florida%2F43290879-Florida-223031%2F43290879-Florida-223031-0016.jpg/full/full/0/default.jpg"
      }
    ],
    "notes": [
      "The census names Maud L. as his wife and William Darch as his stepson. The household lived at 402 SE 1st Street in Oakland Park."
    ]
  },
  "william-j-darch": {
    "name": "William J. Darch",
    "facts": [
      "Born June 19, 1925 in Cumberland County, New Jersey.",
      "Died April 26, 1996 according to the Social Security death index."
    ],
    "parents": [
      "maud-louise-robins"
    ],
    "spouses": [
      "roxie-n-darch"
    ],
    "children": [],
    "sources": [
      {
        "label": "1950 callback sheet, lines 20–23",
        "url": "https://1950census.archives.gov/iiif/2/1950census%2F43290879-Florida%2F43290879-Florida-223031%2F43290879-Florida-223031-0016.jpg/full/full/0/default.jpg"
      },
      {
        "label": "Original state birth index, reel 77, image 17, lower part of page",
        "url": "https://archive.org/details/New_Jersey_Geographic_Birth_Index_-_reel_77_-_1925-1929/page/n17/mode/1up"
      },
      {
        "label": "Darch family compilation",
        "url": "https://www.dickglover.co.uk/e5094.html#p2881"
      },
      {
        "label": "Social Security death-index transcription",
        "url": "https://www.locateancestors.com/darch/"
      }
    ],
    "notes": [
      "The 1950 census identifies William as Charles Morrison’s stepson. His age and New Jersey birthplace agree with the birth index. The Darch family genealogy independently names Maude as his mother. His father’s identification as George William Darch remains probable.",
      "The Social Security entry gives Canton, Georgia, as his last residence."
    ]
  },
  "roxie-n-darch": {
    "name": "Roxie N. Darch",
    "facts": [],
    "parents": [],
    "spouses": [
      "william-j-darch"
    ],
    "children": [],
    "sources": [
      {
        "label": "1950 callback sheet, lines 20–23",
        "url": "https://1950census.archives.gov/iiif/2/1950census%2F43290879-Florida%2F43290879-Florida-223031%2F43290879-Florida-223031-0016.jpg/full/full/0/default.jpg"
      }
    ],
    "notes": [
      "In the 1950 census Roxie follows William Darch in Charles Morrison’s household. The enumerator identified her as Charles’s stepdaughter-in-law."
    ]
  },
  "lena-mae-horne": {
    "name": "Lena Mae Horne",
    "facts": [
      "Divorced Charles R. Horne Jr. in Broward County in 1981."
    ],
    "spouses": [
      "charles-r-horne-jr"
    ],
    "parents": [],
    "children": [],
    "notes": [
      "The November 24 judgment and December 11 certified recording both identify Charles as Jr. The marriage date remains unknown."
    ],
    "sources": [
      {
        "label": "1981 final judgment, book 9905, page 914",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/9905/914"
      },
      {
        "label": "Certified recording, book 9932, page 359",
        "url": "https://officialrecords.broward.org/AcclaimWeb/Details/GetDocumentbyBookPage/O/9932/359"
      }
    ]
  },
  "pamela-janeiro-sneed": {
    "name": "Pamela Janeiro Sneed",
    "facts": [
      "Married Charles Robert Horne Jr. on December 14, 1987, and again on February 10, 1994, in Broward County."
    ],
    "spouses": [
      "charles-r-horne-jr"
    ],
    "parents": [],
    "children": [],
    "notes": [
      "The two license entries identify the same couple. A December 15, 1989 divorce index entry for Charles R. Horne and Pamela strongly fits the interval between the marriages."
    ],
    "sources": [
      {
        "label": "Broward marriage licenses 1987-003596 and 1994-001326",
        "url": "https://www.browardclerk.org/Web2/Marriage/LicenseSearch"
      },
      {
        "label": "1989 Florida divorce index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VK4L-D9K"
      }
    ]
  },
  "george-n-jones-warminster": {
    "name": "George N. Jones",
    "facts": [
      "Born about 1836–37 in Bristol."
    ],
    "parents": [],
    "spouses": [
      "martha-attwood"
    ],
    "children": [
      "frank-nathaniel-jones"
    ],
    "notes": [
      "The 1861 Warminster census records George as a blacksmith, aged 24."
    ],
    "sources": [
      {
        "label": "1861 Warminster census, Pound Street, schedule 28",
        "url": "https://www.freecen.org.uk/search_records/65e8c78ef493fd12cc9bb1c5/moses-p-attwood-1861-wiltshire-warminster-1846-"
      }
    ]
  },
  "frank-nathaniel-jones": {
    "name": "Frank Nathaniel Jones",
    "facts": [
      "Birth registered in Clutton in 1860."
    ],
    "parents": [
      "george-n-jones-warminster",
      "martha-attwood"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The 1861 Warminster census records Frank as eleven months old. His birth registration gives his mother’s maiden surname as Attwood."
    ],
    "sources": [
      {
        "label": "1861 Warminster census, Pound Street, schedule 28",
        "url": "https://www.freecen.org.uk/search_records/65e8c78ef493fd12cc9bb1c5/moses-p-attwood-1861-wiltshire-warminster-1846-"
      },
      {
        "label": "Bath birth index, Frank Nathaniel Jones, Clutton, CLU/12/116",
        "url": "https://www.bathbmd.org.uk/birthsearch.php"
      }
    ]
  },
  "howard-smith-philadelphia": {
    "name": "Howard Smith",
    "facts": [
      "Married Bertha Lockman on August 18, 1923 in Philadelphia."
    ],
    "parents": [],
    "spouses": [
      "bertha-lockman"
    ],
    "children": [],
    "sources": [
      {
        "label": "Signed marriage return, Philadelphia license 483280, image 413",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-RWV"
      },
      {
        "label": "Bertha’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-R73"
      }
    ]
  },
  "william-brown-lydia": {
    "name": "William Brown",
    "facts": [
      "Philadelphia marriage record with Lydia Lockman, dated November 16, 1925."
    ],
    "parents": [],
    "spouses": [
      "lydia-lockman"
    ],
    "children": [],
    "sources": [
      {
        "label": "Philadelphia marriage entry for Lydia Lockman and William Brown",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q2ZM-9YCK"
      }
    ]
  },
  "beatrice-harris": {
    "name": "Beatrice Harris",
    "facts": [
      "Philadelphia marriage record with Edward Lockman, dated September 15, 1926."
    ],
    "parents": [],
    "spouses": [
      "edward-lockman"
    ],
    "children": [],
    "sources": [
      {
        "label": "Philadelphia marriage entry for Edward Lockman and Beatrice Harris",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q2ZM-WMSC"
      }
    ]
  },
  "christine-tilghman": {
    "name": "Christine Tilghman",
    "facts": [
      "Philadelphia marriage record with William Lockman, dated May 27, 1938."
    ],
    "parents": [],
    "spouses": [
      "william-lockman"
    ],
    "children": [],
    "sources": [
      {
        "label": "Philadelphia marriage entry for William Lockman and Christine Tilghman",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q28P-TXPB"
      }
    ]
  },
  "james-l-brand": {
    "name": "James L. Brand",
    "parents": [],
    "spouses": [
      "joyce-patrica-brand"
    ],
    "children": [],
    "facts": [
      "Married Joyce Patricia Mathis on May 8, 1946, in Wilmington, Delaware."
    ],
    "sources": [
      {
        "label": "Delaware marriage certificate, Wilmington, May 8, 1946",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6PY9-Y53"
      }
    ]
  },
  "leon-anderson-philadelphia": {
    "name": "Leon Anderson",
    "facts": [
      "Married Gussie Matthis in Philadelphia in 1950."
    ],
    "parents": [],
    "spouses": [
      "gussie-matthis"
    ],
    "children": [],
    "sources": [
      {
        "label": "Philadelphia marriage index, 1950, license 882310",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JV49-T96"
      },
      {
        "label": "1950 Philadelphia census, Leon and Gussie Anderson",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6XBP-NDZF"
      }
    ]
  },
  "walter-williams-son-of-verhonda": {
    "name": "Walter Williams",
    "facts": [],
    "parents": [
      "verhonda-williams"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      }
    ]
  },
  "avera-wife-of-jonathan-kittrell": {
    "name": "Miss Avera",
    "facts": [],
    "parents": [],
    "spouses": [
      "jonathan-kittrell"
    ],
    "children": [],
    "sources": [
      {
        "label": "Greene County Herald, October 18, 1912, death notice on page 4",
        "url": "/records/kittrell/1912-10-18.jpg"
      },
      {
        "label": "Greene County Herald, November 1, 1912, funeral account on page 5",
        "url": "/records/kittrell/1912-11-01.jpg"
      }
    ],
    "notes": [
      "The funeral account identifies Jonathan Kittrell’s second wife by her maiden surname. The October notice identifies her as Tom Avera’s sister."
    ],
    "knownChildCounts": {
      "jonathan-kittrell": 3
    }
  },
  "charles-l-kittrell": {
    "name": "C. L. Kittrell",
    "facts": [],
    "parents": [
      "jonathan-kittrell",
      "catherine-breland"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Greene County Herald, October 18, 1912, death notice on page 4",
        "url": "/records/kittrell/1912-10-18.jpg"
      },
      {
        "label": "Greene County Herald, November 1, 1912, funeral account on page 5",
        "url": "/records/kittrell/1912-11-01.jpg"
      }
    ],
    "notes": [
      "The October death notice lists this child alongside Mrs. Joe Johnson among Jonathan’s survivors before separately mentioning the younger child of his second marriage. The name follows the newspaper."
    ]
  },
  "mrs-syl-turner-kittrell": {
    "name": "Mrs. Syl Turner",
    "facts": [],
    "parents": [
      "jonathan-kittrell",
      "catherine-breland"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Greene County Herald, October 18, 1912, death notice on page 4",
        "url": "/records/kittrell/1912-10-18.jpg"
      },
      {
        "label": "Greene County Herald, November 1, 1912, funeral account on page 5",
        "url": "/records/kittrell/1912-11-01.jpg"
      }
    ],
    "notes": [
      "The October death notice lists this child alongside Mrs. Joe Johnson among Jonathan’s survivors before separately mentioning the younger child of his second marriage. The name follows the newspaper."
    ]
  },
  "mrs-j-p-turner-kittrell": {
    "name": "Mrs. J. P. Turner",
    "facts": [],
    "parents": [
      "jonathan-kittrell",
      "catherine-breland"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Greene County Herald, October 18, 1912, death notice on page 4",
        "url": "/records/kittrell/1912-10-18.jpg"
      },
      {
        "label": "Greene County Herald, November 1, 1912, funeral account on page 5",
        "url": "/records/kittrell/1912-11-01.jpg"
      }
    ],
    "notes": [
      "The October death notice lists this child alongside Mrs. Joe Johnson among Jonathan’s survivors before separately mentioning the younger child of his second marriage. The name follows the newspaper."
    ]
  },
  "john-henry-stewart-johnson": {
    "name": "John Henry Stewart Johnson",
    "facts": [
      "Born about 1909, based on his age in the 1910 census."
    ],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1932 Naval Academy Lucky Bag, Stewart’s portrait and biography, printed page 78",
        "url": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Lucky_Bag_%28IA_luckybag1932unse%29.pdf#page=94"
      },
      {
        "label": "Brett Johnson’s caption to the family photograph",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Kittrell family compilation, household of Joseph and Nancy",
        "url": "https://www.genealogieonline.nl/en/genealogy-kittrell/I282788.php"
      },
      {
        "label": "1910 census, Richton, lines 57–62",
        "url": "https://archive.org/details/13thcensus1910po747unit/page/n1138/mode/1up"
      },
      {
        "label": "View the Richton household on the original schedule",
        "url": "/records/johnson/1910-richton.jpg"
      },
      {
        "label": "Fred Johnson’s Naval Academy memorial, including the Biloxi Daily Herald funeral report, August 10, 1934, p. 5",
        "url": "https://usnamemorialhall.org/honorees/lt-joseph-f-johnson-usn/"
      }
    ],
    "notes": [
      "The 1932 Naval Academy yearbook pairs his portrait with his full name and hometown of Richton, Mississippi. His classmates called him Hiram and Webfoot. He spent a year at Marion Institute before entering Annapolis.",
      "Brett Johnson identifies him beside Dorothy in the front row and names him among the brothers who attended the U.S. Naval Academy.",
      "The 1910 enumerator recorded him as Stewart, age one, on line 62.",
      "The Biloxi Daily Herald identified him as an ensign in its August 10, 1934 account of his brother Fred’s funeral."
    ]
  },
  "cecil-vernon-johnson": {
    "name": "Cecil Vernon Johnson",
    "facts": [
      "Born in 1915. Died in 1975, according to the Kittrell family compilation."
    ],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1938 Naval Academy Lucky Bag, Cecil Vernon Johnson of Richton",
        "url": "https://archive.org/details/luckybag1938unse/page/41/mode/1up"
      },
      {
        "label": "Brett Johnson’s caption to the family photograph",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Kittrell family compilation, household of Joseph and Nancy",
        "url": "https://www.genealogieonline.nl/en/genealogy-kittrell/I282788.php"
      },
      {
        "label": "Fred Johnson’s Naval Academy memorial, including the Biloxi Daily Herald funeral report, August 10, 1934, p. 5",
        "url": "https://usnamemorialhall.org/honorees/lt-joseph-f-johnson-usn/"
      }
    ],
    "notes": [
      "Cecil’s 1938 Naval Academy yearbook gives his hometown as Richton, Mississippi, and his nickname as Johnny. It says three of his brothers had already attended Annapolis.",
      "The photograph caption identifies him beside Nancy and names him among the brothers who attended the U.S. Naval Academy.",
      "The Biloxi Daily Herald identified him as a midshipman in its August 10, 1934 account of his brother Fred’s funeral."
    ]
  },
  "stanton-whittier-johnson": {
    "name": "Stanton Whittier Johnson",
    "facts": [
      "Born March 26, 1919.",
      "Died July 20, 1979."
    ],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Brett Johnson’s caption to the family photograph",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Kittrell family compilation, household of Joseph and Nancy",
        "url": "https://www.genealogieonline.nl/en/genealogy-kittrell/I282788.php"
      },
      {
        "label": "Sunset Cemetery transcription",
        "url": "https://genealogytrails.com/miss/perry/cemeteries/sunset.htm"
      }
    ],
    "notes": [
      "Brett Johnson identifies him in the front row with his mother Nancy."
    ]
  },
  "albert-lloyd-johnson": {
    "name": "Albert Lloyd Johnson",
    "facts": [],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Brett Johnson’s caption to the family photograph",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Kittrell family compilation, household of Joseph and Nancy",
        "url": "https://www.genealogieonline.nl/en/genealogy-kittrell/I282788.php"
      }
    ],
    "notes": [
      "The photograph caption identifies Albert at the end of the front row. The family compilation lists him as A. L. Johnson."
    ]
  },
  "joseph-frederick-johnson": {
    "name": "Joseph Frederick Johnson",
    "facts": [
      "Born November 23, 1901.",
      "Died June 30, 1934."
    ],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Fred’s portrait in the 1924 Naval Academy Lucky Bag, printed page 62, right column",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/84/Lucky_Bag_%28IA_luckybag1924unse%29.pdf#page=72"
      },
      {
        "label": "Brett Johnson’s caption to the family photograph",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Kittrell family compilation, household of Joseph and Nancy",
        "url": "https://www.genealogieonline.nl/en/genealogy-kittrell/I282788.php"
      },
      {
        "label": "Sunset Cemetery transcription",
        "url": "https://genealogytrails.com/miss/perry/cemeteries/sunset.htm"
      },
      {
        "label": "U.S. Naval Academy Virtual Memorial Hall, Joseph Frederick Johnson",
        "url": "https://usnamemorialhall.org/honorees/lt-joseph-f-johnson-usn/"
      },
      {
        "label": "1910 census, Richton, lines 57–62",
        "url": "https://archive.org/details/13thcensus1910po747unit/page/n1138/mode/1up"
      },
      {
        "label": "View the Richton household on the original schedule",
        "url": "/records/johnson/1910-richton.jpg"
      }
    ],
    "notes": [
      "Brett Johnson names Joseph among the brothers who attended the U.S. Naval Academy. Sunset Cemetery records him as a lieutenant.",
      "The 1924 academy yearbook identifies Joseph as a midshipman from Richton. He served as engineering officer aboard USS Chaumont and died in Shanghai.",
      "Listed as Joseph F., age eight, on line 59 of the 1910 Richton census."
    ]
  },
  "ruby-opal-johnson": {
    "name": "Ruby Opal Johnson",
    "facts": [
      "Born October 3, 1907.",
      "Died December 19, 1916."
    ],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Kittrell family compilation, household of Joseph and Nancy",
        "url": "https://www.genealogieonline.nl/en/genealogy-kittrell/I282788.php"
      },
      {
        "label": "Sunset Cemetery transcription",
        "url": "https://genealogytrails.com/miss/perry/cemeteries/sunset.htm"
      },
      {
        "label": "1910 census, Richton, lines 57–62",
        "url": "https://archive.org/details/13thcensus1910po747unit/page/n1138/mode/1up"
      },
      {
        "label": "View the Richton household on the original schedule",
        "url": "/records/johnson/1910-richton.jpg"
      }
    ],
    "notes": [
      "The Kittrell family compilation identifies Ruby as a daughter of Joseph and Nancy. Her dates follow the Sunset Cemetery transcription.",
      "Ruby appears as a two-year-old daughter on line 61 of the 1910 Richton census."
    ]
  },
  "marion-guy-johnson": {
    "name": "Marion Guy Johnson",
    "facts": [],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Brett Johnson’s caption to the family photograph",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Kittrell family compilation, household of Joseph and Nancy",
        "url": "https://www.genealogieonline.nl/en/genealogy-kittrell/I282788.php"
      }
    ],
    "notes": [
      "The Kittrell compilation lists Guy as a son. Brett Johnson tentatively identifies Marion Guy in the back row of the family photograph."
    ]
  },
  "james-everett-johnson": {
    "name": "James Everett Johnson",
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [
      "rita-margaret-ellett-johnson"
    ],
    "children": [
      "wayne-e-johnson",
      "sally-leland"
    ],
    "facts": [
      "Born about 1910–1911, based on his reported age of 85.",
      "Died May 30, 1996, in Baltimore, Maryland."
    ],
    "sources": [
      {
        "label": "1934 U.S. Naval Academy Lucky Bag, James Everett Johnson",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Lucky_Bag_%28IA_luckybag1934unse%29.pdf#page=126"
      },
      {
        "label": "James Everett Johnson obituary, Washington Post, June 19, 1996",
        "url": "https://www.washingtonpost.com/archive/local/1996/06/19/bernard-a-clarey-dies/0214af8e-f13c-4d28-907a-0929b4dd82f7/#:~:text=JAMES%20EVERETT%20JOHNSON"
      },
      {
        "label": "U.S. Naval Academy Virtual Memorial Hall, Joseph Frederick Johnson",
        "url": "https://usnamemorialhall.org/honorees/lt-joseph-f-johnson-usn/"
      },
      {
        "label": "Brett Johnson’s caption to the family photograph",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      }
    ],
    "notes": [
      "His 1934 Naval Academy yearbook says he graduated from Richton High School in 1929 and followed two older brothers to Annapolis. It gives his middle name as Everett. The family photograph’s accompanying account calls him James Etheridge.",
      "After retiring as a Navy captain, James taught mathematics. His obituary names his wife Rita and his children Wayne and Sally."
    ]
  },
  "rita-margaret-ellett-johnson": {
    "name": "Rita Margaret Ellett Johnson",
    "parents": [],
    "spouses": [
      "james-everett-johnson"
    ],
    "children": [],
    "facts": [
      "Died in 1987."
    ],
    "sources": [
      {
        "label": "James Everett Johnson obituary, Washington Post, June 19, 1996",
        "url": "https://www.washingtonpost.com/archive/local/1996/06/19/bernard-a-clarey-dies/0214af8e-f13c-4d28-907a-0929b4dd82f7/#:~:text=JAMES%20EVERETT%20JOHNSON"
      }
    ]
  },
  "wayne-e-johnson": {
    "name": "Wayne E. Johnson",
    "parents": [
      "james-everett-johnson"
    ],
    "spouses": [],
    "children": [],
    "facts": [],
    "sources": [
      {
        "label": "James Everett Johnson obituary, Washington Post, June 19, 1996",
        "url": "https://www.washingtonpost.com/archive/local/1996/06/19/bernard-a-clarey-dies/0214af8e-f13c-4d28-907a-0929b4dd82f7/#:~:text=JAMES%20EVERETT%20JOHNSON"
      }
    ]
  },
  "sally-leland": {
    "name": "Sally Leland",
    "parents": [
      "james-everett-johnson"
    ],
    "spouses": [],
    "children": [],
    "facts": [],
    "sources": [
      {
        "label": "James Everett Johnson obituary, Washington Post, June 19, 1996",
        "url": "https://www.washingtonpost.com/archive/local/1996/06/19/bernard-a-clarey-dies/0214af8e-f13c-4d28-907a-0929b4dd82f7/#:~:text=JAMES%20EVERETT%20JOHNSON"
      }
    ]
  },
  "gladys-estelle-johnson": {
    "name": "Gladys Estelle Johnson",
    "facts": [
      "Born about 1905 in Mississippi, based on her age of five in the 1910 census."
    ],
    "parents": [
      "joseph-etheridge-johnson",
      "nancy-kittrell"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1910 census, Richton, lines 57–62",
        "url": "https://archive.org/details/13thcensus1910po747unit/page/n1138/mode/1up"
      },
      {
        "label": "View the Richton household on the original schedule",
        "url": "/records/johnson/1910-richton.jpg"
      },
      {
        "label": "Kittrell family compilation, Joseph and Nancy’s household",
        "url": "https://www.genealogieonline.nl/en/genealogy-kittrell/I282788.php"
      }
    ],
    "notes": [
      "The enumerator lists Gladys as Joseph’s daughter on line 60. The family compilation gives her middle name as Estelle."
    ]
  },
  "susana-gaskin-1910": {
    "birthOrder": 3,
    "name": "Susana Gaskin",
    "facts": [
      "Born about 1906–07 in South Carolina according to the 1910 census."
    ],
    "parents": [
      "alexander-gaskin",
      "philis-gaskin"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1910 census, Evans district",
        "url": "https://archive.org/details/13thcensus1910po181unit/page/n592/mode/1up"
      }
    ],
    "notes": [
      "The 1910 census lists Susana, age three, with Alexander, Philis, Alphonso and Elizabeth in Evans, Georgia. She may be the Sarah Gaskin who married Joshua Matthis in Philadelphia. The ages, birthplaces and maternal names differ across the records. The two profiles preserve that unresolved identification."
    ]
  },
  "patricia-horne": {
    "name": "Patricia Horne",
    "facts": [],
    "parents": [
      "charles-robert-horne",
      "corene-folston-horne"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "rufus-b-horne"
    ],
    "notes": [
      "The family identifies Charles Robert Horne and Corene as Patricia’s parents. Deborah identified Patricia as her sister and recalled that she was a few years older than Rufus. Her exact dates remain unknown."
    ]
  },
  "gladys-daughter-of-charlie-jones": {
    "name": "Gladys",
    "facts": [],
    "parents": [
      "charlie-jones-broward"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The family identifies Gladys as a daughter of Charlie Jones and a paternal half-sister of Deborah Horne Williams. Her mother was a different woman from Corene Folston Horne and Wordis Brown. Her mother’s name, Gladys’s surname and her dates have yet to be established."
    ]
  },
  "infant-mainguy-1886": {
    "name": "Unnamed Mainguy son (probable)",
    "facts": [
      "Reported stillbirth on October 10, 1886"
    ],
    "parents": [],
    "spouses": [],
    "children": [],
    "notes": [
      "The memorial names Philip A. and Louisa. This identification awaits the cemetery register."
    ],
    "sources": [
      {
        "label": "Beechwood memorial, Section 28, Lot 23 NW",
        "url": "https://www.findagrave.com/memorial/280607864/baby_boy-mainguy"
      }
    ],
    "relatives": [
      {
        "id": "philip-anstruther-wynder-mainguy",
        "relationship": "Reported parent"
      },
      {
        "id": "louise-layton",
        "relationship": "Reported parent"
      }
    ]
  },
  "john-joseph-stott": {
    "name": "John Joseph Stott",
    "facts": [
      "Born November 20, 1875 in England",
      "Married Gertrude Mainguy on September 27, 1922 in Vineland",
      "Died May 31, 1964 in Princeton, New Jersey"
    ],
    "parents": [],
    "spouses": [
      "gertrude-mainguy"
    ],
    "children": [],
    "notes": [
      "A steam engineer in Landis Township. His stone gives Manchester and Gertrude’s petition gives Liverpool. His obituary names two sons whose early records appear under Lawton."
    ],
    "sources": [
      {
        "label": "Gertrude’s signed naturalization petition",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSLX-3SGJ-H"
      },
      {
        "label": "Princeton Cemetery, Gertrude and John Stott",
        "url": "https://www.findagrave.com/memorial/60572338/gertrude-louisa-stott#view-photo=34742144"
      },
      {
        "label": "Town Topics, June 4, 1964",
        "url": "https://archive.org/details/towntopicsprince1913unse/page/n34/mode/1up"
      },
      {
        "label": "Landis Township census, 1930",
        "url": "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRHT-4KC"
      }
    ],
    "relatives": [
      {
        "id": "john-arthur-stott",
        "relationship": "Son in obituary"
      },
      {
        "id": "joseph-harold-stott",
        "relationship": "Son in obituary"
      }
    ]
  },
  "mary-beatrice-loney": {
    "name": "Mary Beatrice Loney",
    "facts": [
      "Born October 16, 1881 in Charlottenburgh, Ontario",
      "Married Clifford Hamilton Mainguy on January 8, 1908 in Maxville",
      "Died October 3, 1957"
    ],
    "parents": [
      "ephron-allan-loney",
      "j-ann-adams"
    ],
    "spouses": [
      "clifford-mainguy"
    ],
    "children": [
      "roy-mainguy",
      "margaret-mainguy-1916",
      "betty-mainguy",
      "gladys-mainguy"
    ],
    "notes": [
      "The 1881 birth year agrees with the monument and later censuses. Her age on the marriage return differs."
    ],
    "sources": [
      {
        "label": "Maxville marriage return, entry 019766",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y391-ZFB"
      },
      {
        "label": "Ontario birth index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:VNLT-5GV"
      },
      {
        "label": "Beechwood memorial index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:CKQ6-8PT2"
      },
      {
        "label": "Beechwood family monument, Section 37, Lot 34 SE",
        "url": "https://www.familysearch.org/memories/memory/242061280"
      },
      {
        "label": "Rouses Point, June 1, 1922, lines 23–27",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-99DS-WLCK"
      },
      {
        "label": "Ottawa census, 1931, lines 7–11",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QHJ-GQ53-DSV8"
      }
    ]
  },
  "ephron-allan-loney": {
    "name": "Ephron Allan Loney",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [
      "mary-beatrice-loney"
    ],
    "notes": [
      "Named as a parent on Mary Beatrice’s marriage return."
    ],
    "sources": [
      {
        "label": "Maxville marriage return, entry 019766",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y391-ZFB"
      }
    ]
  },
  "j-ann-adams": {
    "name": "J. Ann Adams",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [
      "mary-beatrice-loney"
    ],
    "notes": [
      "Named as a parent on Mary Beatrice’s marriage return."
    ],
    "sources": [
      {
        "label": "Maxville marriage return, entry 019766",
        "url": "https://www.familysearch.org/ark:/61903/3:1:9Q97-Y391-ZFB"
      }
    ]
  },
  "margaret-mainguy-1916": {
    "name": "Margaret Mainguy",
    "facts": [
      "Born October 28, 1916 in Ottawa",
      "Died May 30, 1918 in Ottawa, aged 19 months"
    ],
    "parents": [
      "clifford-mainguy",
      "mary-beatrice-loney"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Glengarry News, November 3, 1916",
        "url": "https://www.glengarrycountyarchives.ca/Glengarry_pdf/The-Glengarry-News/1911-1920/1916/Nov/11-03-1916.pdf#page=4"
      },
      {
        "label": "Ontario death return 13062",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-64GQ-YND"
      },
      {
        "label": "Beechwood family monument, Section 37, Lot 34 SE",
        "url": "https://www.familysearch.org/memories/memory/242061280"
      }
    ]
  },
  "norma-mainguy": {
    "name": "Norma Mainguy",
    "facts": [
      "Born September 13, 1913",
      "Died 1994"
    ],
    "parents": [],
    "spouses": [
      "roy-mainguy"
    ],
    "children": [],
    "notes": [
      "The stone identifies her as Roy’s wife. Her birth surname remains unknown."
    ],
    "sources": [
      {
        "label": "Roy and Norma’s gravestone",
        "url": "https://www.findagrave.com/memorial/207495165/norma-mainguy#view-photo=200033475"
      },
      {
        "label": "Beechwood Cemetery",
        "url": "https://beechwood.cemsites.com/grave/1595790/"
      }
    ],
    "relatives": [
      {
        "id": "patricia-ann-richardson",
        "relationship": "Reported daughter"
      }
    ]
  },
  "patricia-ann-richardson": {
    "name": "Patricia Ann Richardson Ouellette",
    "facts": [
      "Born July 4, 1942",
      "Died November 24, 2010 in Ottawa"
    ],
    "parents": [],
    "spouses": [],
    "children": [],
    "notes": [
      "The obituary summary and memorial links associate Patricia with Roy and Norma. Her obituary gives Richardson as her birth surname. The exact relationship is unresolved. The November death date comes from the notices."
    ],
    "sources": [
      {
        "label": "Ouellette obituary and memorial notices",
        "url": "https://www.mesaieux.com/genealogie/patricia_ouellette"
      },
      {
        "label": "Ramsayville gravestone",
        "url": "https://www.findagrave.com/memorial/216999432/patricia_ann-ouellette#view-photo=215152025"
      }
    ],
    "relatives": [
      {
        "id": "roy-mainguy",
        "relationship": "Reported parent"
      },
      {
        "id": "norma-mainguy",
        "relationship": "Reported parent"
      }
    ]
  },
  "john-arthur-stott": {
    "name": "John Arthur Stott",
    "facts": [
      "Born December 9, 1900",
      "Married Marion Gunther in 1932",
      "Died May 20, 1998"
    ],
    "parents": [],
    "spouses": [
      "marion-gunther"
    ],
    "children": [
      "arlene-stott",
      "norman-w-stott",
      "ethel-ann-stott"
    ],
    "notes": [
      "Known as Arthur. His birthday matches John Arthur Lawton in Sheffield. The relationship to John Joseph Stott is recorded in later family notices. Biological parentage remains unresolved."
    ],
    "sources": [
      {
        "label": "John J. Stott’s obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q532-ZKR2"
      },
      {
        "label": "Edmonton Journal, October 30, 1986",
        "url": "https://www.findagrave.com/memorial/291905079/joseph-harold-stott#view-photo=335255526"
      },
      {
        "label": "Ethel Terhune, Montgomery News",
        "url": "https://www.themontynews.org/single-post/ethel-s-terhune-83"
      },
      {
        "label": "Montgomery Township census, 1950",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6F9R-7XSJ"
      },
      {
        "label": "New Jersey marriage index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QPW5-K4B3"
      },
      {
        "label": "New Jersey death index, entry 0026037",
        "url": "https://archive.org/details/NJ_Death_Index_1998_Q-Z/page/n180/mode/1up"
      },
      {
        "label": "Sheffield baptism, John Arthur Lawton",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6619-X3X9"
      }
    ],
    "relatives": [
      {
        "id": "gertrude-mainguy",
        "relationship": "Probable stepmother"
      },
      {
        "id": "john-joseph-stott",
        "relationship": "Father in obituary"
      }
    ],
    "siblings": [
      "joseph-harold-stott"
    ]
  },
  "joseph-harold-stott": {
    "name": "Joseph Harold Stott",
    "facts": [
      "Born about 1902",
      "Married Mabel Bretall in Edmonton in 1944",
      "Died October 29, 1986"
    ],
    "parents": [],
    "spouses": [
      "mabel-bretall"
    ],
    "children": [],
    "notes": [
      "The likely Sheffield match was born October 30, 1902. Harold’s obituary identifies his brother Arthur in New Jersey and recalls Harold’s years in Hardisty, Alberta."
    ],
    "sources": [
      {
        "label": "John J. Stott’s obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:Q532-ZKR2"
      },
      {
        "label": "Edmonton Journal, October 30, 1986",
        "url": "https://www.findagrave.com/memorial/291905079/joseph-harold-stott#view-photo=335255526"
      },
      {
        "label": "Alberta groom index, Edmonton 1743",
        "url": "https://www.provincialarchives.alberta.ca/sites/default/files/2026-01/Grooms_so_1919-1950%28op%29.pdf#page=44"
      },
      {
        "label": "Alberta bride index, Edmonton 1743",
        "url": "https://www.provincialarchives.alberta.ca/sites/default/files/2026-01/Brides_be_1919-1950%28op%29.pdf#page=52"
      },
      {
        "label": "Sheffield baptism, Joseph Harold Lawton",
        "url": "https://www.familysearch.org/ark:/61903/1:1:66BP-XLZ3"
      }
    ],
    "relatives": [
      {
        "id": "gertrude-mainguy",
        "relationship": "Probable stepmother"
      },
      {
        "id": "john-joseph-stott",
        "relationship": "Father in obituary"
      }
    ],
    "siblings": [
      "john-arthur-stott"
    ]
  },
  "mabel-bretall": {
    "name": "Mabel Bretall",
    "facts": [
      "Married Joseph Harold Stott in Edmonton in 1944",
      "Died 1981"
    ],
    "parents": [],
    "spouses": [
      "joseph-harold-stott"
    ],
    "children": [],
    "sources": [
      {
        "label": "Edmonton Journal, October 30, 1986",
        "url": "https://www.findagrave.com/memorial/291905079/joseph-harold-stott#view-photo=335255526"
      },
      {
        "label": "Alberta groom index, Edmonton 1743",
        "url": "https://www.provincialarchives.alberta.ca/sites/default/files/2026-01/Grooms_so_1919-1950%28op%29.pdf#page=44"
      },
      {
        "label": "Alberta bride index, Edmonton 1743",
        "url": "https://www.provincialarchives.alberta.ca/sites/default/files/2026-01/Brides_be_1919-1950%28op%29.pdf#page=52"
      }
    ]
  },
  "marion-gunther": {
    "name": "Marion L. Gunther",
    "facts": [
      "Born January 24, 1908",
      "Married John Arthur Stott in 1932",
      "Died December 5, 1992"
    ],
    "parents": [],
    "spouses": [
      "john-arthur-stott"
    ],
    "children": [
      "arlene-stott",
      "norman-w-stott",
      "ethel-ann-stott"
    ],
    "sources": [
      {
        "label": "Ethel Terhune, Montgomery News",
        "url": "https://www.themontynews.org/single-post/ethel-s-terhune-83"
      },
      {
        "label": "Montgomery Township census, 1950",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6F9R-7XSJ"
      },
      {
        "label": "New Jersey death index, entry 0067979",
        "url": "https://archive.org/details/NJ_Death_Index_1992_L-Z/page/n483/mode/1up"
      }
    ]
  },
  "arlene-stott": {
    "name": "Arlene M. Stott",
    "facts": [
      "Born about 1932"
    ],
    "parents": [
      "john-arthur-stott",
      "marion-gunther"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Also known as Arlene Binger and Arlene Franolich."
    ],
    "sources": [
      {
        "label": "Montgomery Township census, 1950",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6F9R-7XSJ"
      },
      {
        "label": "Ethel Terhune, Montgomery News",
        "url": "https://www.themontynews.org/single-post/ethel-s-terhune-83"
      }
    ]
  },
  "norman-w-stott": {
    "name": "Norman W. Stott",
    "facts": [
      "Born about 1933",
      "Died January 23, 2010 in Hamilton, New Jersey"
    ],
    "parents": [
      "john-arthur-stott",
      "marion-gunther"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "Montgomery Township census, 1950",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6F9R-7XSJ"
      },
      {
        "label": "Ethel Terhune, Montgomery News",
        "url": "https://www.themontynews.org/single-post/ethel-s-terhune-83"
      },
      {
        "label": "Trenton obituary index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:QK5Q-GQ9G"
      }
    ]
  },
  "ethel-ann-stott": {
    "name": "Ethel Ann Stott Terhune",
    "facts": [
      "Born May 22, 1942 according to her obituary",
      "Died March 30, 2026"
    ],
    "parents": [
      "john-arthur-stott",
      "marion-gunther"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The age on the 1950 return differs from the obituary. Ethel grew up in Bridgepoint and Kingston and later co-owned the Konditori Cafe in Hopewell."
    ],
    "sources": [
      {
        "label": "Montgomery Township census, 1950",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6F9R-7XSJ"
      },
      {
        "label": "Ethel Terhune, Montgomery News",
        "url": "https://www.themontynews.org/single-post/ethel-s-terhune-83"
      }
    ]
  },
  "ann-maria-pine": {
    "name": "Ann Maria Pine",
    "facts": [
      "Born about 1827 or 1828 in New Brunswick",
      "Married John G. Layton on March 26, 1844 at St. Mary’s, Richibucto",
      "Died July 28, 1875 in New Edinburgh, Ontario",
      "Buried at Beechwood Cemetery, Ottawa"
    ],
    "parents": [],
    "spouses": [
      "j.-g.-g.-layton"
    ],
    "children": [
      "john-g-layton",
      "emily-layton",
      "louise-layton",
      "rosina-layton",
      "anne-layton",
      "james-rufus-layton"
    ],
    "notes": [
      "Also spelled Anne Maria. The wedding notice identifies William Bowser as her uncle without identifying her parents."
    ],
    "sources": [
      {
        "label": "Two Layton sisters married two Mainguy brothers",
        "url": "/logbook/two-layton-sisters/"
      },
      {
        "label": "New Brunswick Courier, April 13, 1844",
        "url": "https://archives2.gnb.ca/Search/NewspaperVitalStats/Details.aspx?culture=en-CA&guid=1771c7b7-27dd-47af-b94a-23f3bfba769a&r=1&ni=164573"
      },
      {
        "label": "Dorchester census, 1851",
        "url": "https://data2.archives.ca/e/e092/e002294926.jpg"
      },
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      },
      {
        "label": "Ann Maria Maingy’s death index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JKDV-JH1"
      },
      {
        "label": "Beechwood monument, Section 35, Lot 9",
        "url": "https://www.findagrave.com/memorial/218867521/anne_maria-layton#view-photo=240065834"
      },
      {
        "label": "Daily Telegraph, August 19, 1875",
        "url": "https://archives2.gnb.ca/Search/NewspaperVitalStats/Details.aspx?culture=en-CA&guid=f2d40973-239d-449f-9c8b-66d21f5df8cd&r=1&ni=164525"
      }
    ],
    "relatives": [
      {
        "id": "william-bowser",
        "relationship": "Uncle"
      },
      {
        "id": "william-layton",
        "relationship": "Probable son"
      },
      {
        "id": "charles-layton",
        "relationship": "Probable son"
      },
      {
        "id": "albert-layton",
        "relationship": "Probable son"
      },
      {
        "id": "davis-layton",
        "relationship": "Probable son"
      }
    ]
  },
  "william-bowser": {
    "name": "William Bowser",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [],
    "notes": [
      "Richibucto’s postmaster. His niece Ann Maria Pine married John G. Layton there in 1844."
    ],
    "sources": [
      {
        "label": "New Brunswick Courier, April 13, 1844",
        "url": "https://archives2.gnb.ca/Search/NewspaperVitalStats/Details.aspx?culture=en-CA&guid=1771c7b7-27dd-47af-b94a-23f3bfba769a&r=1&ni=164573"
      },
      {
        "label": "1850 New Brunswick Almanac, page 54",
        "url": "https://archive.org/details/cihm_38430/page/n60/mode/1up"
      }
    ],
    "relatives": [
      {
        "id": "ann-maria-pine",
        "relationship": "Niece"
      }
    ]
  },
  "mary-emma-fisher": {
    "name": "Mary Emma Fisher",
    "facts": [
      "Married John Gregory Graham Layton on July 20, 1878 at Carshalton, Surrey"
    ],
    "parents": [],
    "spouses": [],
    "children": [],
    "notes": [
      "The marriage index names her father as Richard Young. The identification with the Ottawa household is probable."
    ],
    "sources": [
      {
        "label": "Carshalton marriage, July 20, 1878",
        "url": "https://www.familysearch.org/ark:/61903/1:1:N2ZX-YJR"
      },
      {
        "label": "Ottawa census, 1881",
        "url": "https://data2.archives.ca/e/e327/e008169676.jpg"
      }
    ],
    "relatives": [
      {
        "id": "j.-g.-g.-layton",
        "relationship": "Probable husband"
      }
    ]
  },
  "gregory-charles-john-layton": {
    "name": "Gregory Charles John Layton",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [],
    "notes": [
      "Named as the groom’s father at Carshalton. Probably the English-born bookkeeper Gregory C. J. Layton who died in Boston on February 13, 1864, aged 69. The Boston record names his father John."
    ],
    "sources": [
      {
        "label": "Carshalton marriage, July 20, 1878",
        "url": "https://www.familysearch.org/ark:/61903/1:1:N2ZX-YJR"
      },
      {
        "label": "Boston death register, 1864, entry 644",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G975-932L"
      },
      {
        "label": "Massachusetts death register",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-D18S-M1Y"
      }
    ],
    "relatives": [
      {
        "id": "j.-g.-g.-layton",
        "relationship": "Probable son"
      },
      {
        "id": "john-layton-england",
        "relationship": "Possible father"
      }
    ]
  },
  "john-layton-england": {
    "name": "John Layton of England",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [],
    "notes": [
      "Father of Gregory C. J. Layton in the Boston death register. The identification of Gregory with the Carshalton family is tentative."
    ],
    "sources": [
      {
        "label": "Boston death register, 1864, entry 644",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G975-932L"
      }
    ],
    "relatives": [
      {
        "id": "gregory-charles-john-layton",
        "relationship": "Possible son"
      }
    ]
  },
  "john-g-layton": {
    "name": "John G. Layton",
    "facts": [
      "Born about 1846"
    ],
    "parents": [
      "j.-g.-g.-layton",
      "ann-maria-pine"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Aged five in Dorchester. Probably the 24-year-old office clerk in Chatham in 1871."
    ],
    "sources": [
      {
        "label": "Dorchester census, 1851",
        "url": "https://data2.archives.ca/e/e092/e002294926.jpg"
      },
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      }
    ]
  },
  "emily-layton": {
    "name": "Emily Layton",
    "facts": [
      "Born about 1848"
    ],
    "parents": [
      "j.-g.-g.-layton",
      "ann-maria-pine"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "Listed as a daughter aged three in Dorchester."
    ],
    "sources": [
      {
        "label": "Dorchester census, 1851",
        "url": "https://data2.archives.ca/e/e092/e002294926.jpg"
      }
    ]
  },
  "rosina-layton": {
    "name": "Rosina Abigail Layton",
    "facts": [
      "Born about 1855 in New Brunswick",
      "Married Henry Pace on January 13, 1875 in New Edinburgh",
      "Died July 28, 1931 in Saint Paul, Minnesota"
    ],
    "parents": [
      "j.-g.-g.-layton",
      "ann-maria-pine"
    ],
    "spouses": [
      "henry-pace"
    ],
    "children": [],
    "sources": [
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      },
      {
        "label": "New Edinburgh marriage, January 13, 1875",
        "url": "https://www.familysearch.org/ark:/61903/1:1:FMN8-QL6"
      },
      {
        "label": "Minnesota death index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:DDLR-VJ6Z"
      }
    ]
  },
  "henry-pace": {
    "name": "Henry Pace",
    "facts": [
      "Married Rosina Abigail Layton on January 13, 1875 in New Edinburgh"
    ],
    "parents": [],
    "spouses": [
      "rosina-layton"
    ],
    "children": [],
    "sources": [
      {
        "label": "New Edinburgh marriage, January 13, 1875",
        "url": "https://www.familysearch.org/ark:/61903/1:1:FMN8-QL6"
      }
    ]
  },
  "james-rufus-layton": {
    "name": "James Rufus Layton",
    "facts": [
      "Born about 1864 in New Brunswick",
      "Died August 10, 1930 in Ontario"
    ],
    "parents": [
      "j.-g.-g.-layton",
      "ann-maria-pine"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "His death index names John Gregory Graham Layton and Mary Pine. His sister Ann’s record gives their mother’s name as Ann Maria Pine."
    ],
    "sources": [
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      },
      {
        "label": "Ontario death index",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JNYP-6LN"
      }
    ]
  },
  "william-layton": {
    "name": "William Layton",
    "facts": [
      "Born about 1854"
    ],
    "parents": [],
    "spouses": [],
    "children": [],
    "notes": [
      "The Chatham census lists the household without specifying relationships."
    ],
    "sources": [
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      }
    ],
    "relatives": [
      {
        "id": "j.-g.-g.-layton",
        "relationship": "Probable father"
      },
      {
        "id": "ann-maria-pine",
        "relationship": "Probable mother"
      }
    ]
  },
  "charles-layton": {
    "name": "Charles Layton",
    "facts": [
      "Born about 1858"
    ],
    "parents": [],
    "spouses": [],
    "children": [],
    "notes": [
      "The Chatham census lists the household without specifying relationships."
    ],
    "sources": [
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      }
    ],
    "relatives": [
      {
        "id": "j.-g.-g.-layton",
        "relationship": "Probable father"
      },
      {
        "id": "ann-maria-pine",
        "relationship": "Probable mother"
      }
    ]
  },
  "albert-layton": {
    "name": "Albert Edward Layton",
    "facts": [
      "Born about 1861"
    ],
    "parents": [
      "j.-g.-g.-layton"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The Chatham census lists the household without specifying relationships."
    ],
    "sources": [
      {
        "label": "Chatham census, 1871, family 40",
        "url": "https://data2.archives.ca/006003/c-10389/jpg/4396661_00471.jpg"
      },
      {
        "label": "Saint John Globe, August 29, 1890",
        "url": "https://archives2.gnb.ca/Search/NewspaperVitalStats/Details.aspx?culture=en-CA&guid=5e132cb6-57b4-4394-b370-9bc27b977f53&r=1&ni=164560"
      }
    ],
    "relatives": [
      {
        "id": "ann-maria-pine",
        "relationship": "Probable mother"
      }
    ]
  },
  "davis-layton": {
    "name": "Davis Layton",
    "facts": [
      "Died July 20, 1860, aged four months"
    ],
    "parents": [
      "j.-g.-g.-layton"
    ],
    "spouses": [],
    "children": [],
    "notes": [
      "The death notice identifies his father by initials."
    ],
    "sources": [
      {
        "label": "Morning News, July 25, 1860",
        "url": "https://archives2.gnb.ca/Search/NewspaperVitalStats/Details.aspx?culture=en-CA&guid=397fc475-fd44-433d-a786-bb77975b5f28&r=1&ni=164562"
      }
    ],
    "relatives": [
      {
        "id": "ann-maria-pine",
        "relationship": "Probable mother"
      }
    ]
  }
} as Record<string, FamilyPerson>;

Object.assign(family, importedFamily);

export const familyStart = "jonathan-mainguy";
