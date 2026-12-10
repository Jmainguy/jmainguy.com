import importedFamily from './family-imports.json';

export type FamilyPerson = {
  name: string;
  facts: string[];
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
    ]
  },
  "helen-mcleod": {
    "name": "Helen McLeod",
    "facts": [
      "Born 1813 in Glasgow",
      "Married 1830 in Australia",
      "Died 1892 in Ottawa, Canada"
    ],
    "parents": [],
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
    "name": "Euphemia Mary Maingy",
    "facts": [
      "Born 1830 in New South Wales, Australia",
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
    "children": []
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
    ]
  },
  "anne-layton": {
    "name": "Anne Layton",
    "facts": [
      "Born 1858",
      "Died 1934"
    ],
    "parents": [],
    "spouses": [
      "lefeuvre-anstruther-mainguy"
    ],
    "children": [
      "nora-eileen-mainguy",
      "guy-wilson-james-mainguy",
      "roy-le-feuvre-mainguy",
      "david-anstruther-mainguy",
      "john-gregory-mainguy"
    ]
  },
  "philip-anstruther-wynder-mainguy": {
    "name": "Philip Anstruther Wynder Mainguy",
    "facts": [
      "Born 1849",
      "Died in USA"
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
    ]
  },
  "louise-layton": {
    "name": "Louise Layton",
    "facts": [
      "Married Philip Anstruther Maingy on May 6, 1874"
    ],
    "parents": [
      "j.-g.-g.-layton"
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
      }
    ]
  },
  "robert-george-mainguy": {
    "name": "Robert George Mainguy",
    "facts": [
      "Born 1838"
    ],
    "parents": [
      "william-anstruther-maingy",
      "helen-mcleod"
    ],
    "spouses": [
      "hale"
    ],
    "children": []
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
    "name": "Clifford Mainguy",
    "facts": [],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [],
    "children": [
      "betty-mainguy",
      "roy-mainguy",
      "gladys-mainguy"
    ]
  },
  "frederick-mainguy": {
    "name": "Frederick Mainguy",
    "facts": [],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [],
    "children": []
  },
  "gertrude-mainguy": {
    "name": "Gertrude Mainguy",
    "facts": [],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [],
    "children": []
  },
  "herbert-layton-mainguy": {
    "name": "Herbert Layton Mainguy",
    "sources": [
      {
        "label": "Florida death certificate, state file 11774",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HY-6WLS-JW3"
      }
    ],
    "facts": [
      "Born October 14, 1888 in Ottawa, Ontario",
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
    ]
  },
  "gwendolyn-louise-robins": {
    "name": "Gwendoline Lillian Rosina Robins",
    "facts": [
      "Born May 10, 1895, in Cadoxton, Glamorgan. Federal civil service sorter in Ottawa.",
      "Birth registered in Cardiff, Wales, June quarter 1895 (11a, page 469).",
      "Arrived at Quebec aboard the Virginian on May 8, 1909.",
      "Married Herbert Layton Mainguy in Ottawa in 1915."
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
        "label": "Virginian passenger index, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/"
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
      }
    ]
  },
  "helen-mcleod-mainguy": {
    "name": "Helen McLeod Mainguy",
    "facts": [],
    "parents": [
      "philip-anstruther-wynder-mainguy",
      "louise-layton"
    ],
    "spouses": [],
    "children": []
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
    "name": "Betty Mainguy",
    "facts": [],
    "parents": [
      "clifford-mainguy"
    ],
    "spouses": [
      "j-cole"
    ],
    "children": [
      "robert-cole",
      "susan-cole"
    ]
  },
  "j-cole": {
    "name": "J. Cole",
    "facts": [],
    "parents": [],
    "spouses": [
      "betty-mainguy"
    ],
    "children": [
      "robert-cole",
      "susan-cole"
    ]
  },
  "roy-mainguy": {
    "name": "Roy Mainguy",
    "facts": [],
    "parents": [
      "clifford-mainguy"
    ],
    "spouses": [],
    "children": []
  },
  "gladys-mainguy": {
    "name": "Gladys Mainguy",
    "facts": [],
    "parents": [
      "clifford-mainguy"
    ],
    "spouses": [],
    "children": []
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
      "Moved from Ottawa to Oakland Park in 1933 and began working at Tarpon Electric at age 15.",
      "Served in the U.S. Army Signal Corps in Europe during World War II and received the Bronze Star for his participation in the D-Day invasion.",
      "Founded R.S. Mainguy Electric after returning to Oakland Park in 1945 and owned the company until 1985."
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
      "At eleven Hazel lived with her parents and brothers on Boyett Road near Hahira. In 1948 and 1949 she and her father shared a Fort Lauderdale address."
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
    "notes": ["The family tree records this child. An independent birth or death record has yet to be verified."],
    "facts": [
      "Born 1932",
      "Died 1932"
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
    "notes": ["The family tree records this child. An independent birth or death record has yet to be verified."],
    "facts": [
      "Born 1932",
      "Died 1932"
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
    "facts": [],
    "parents": [
      "betty-mainguy",
      "j-cole"
    ],
    "spouses": [],
    "children": []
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
      }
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
    "name": "Jonathan Mainguy",
    "facts": [
      "Born 1985 in Winston-Salem, North Carolina"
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
      "Born in Philadelphia, Pennsylvania"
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
    ]
  },
  "george-lockman": {
    "name": "George Lockman",
    "facts": [],
    "sources": [
      {
        "label": "Herbert’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-66B7-PLX"
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "herbert-lockman"
    ]
  },
  "martha-winters": {
    "name": "Martha Winters",
    "facts": [],
    "sources": [
      {
        "label": "Herbert’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-66B7-PLX"
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "herbert-lockman"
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
      }
    ],
    "parents": [
      "george-lockman",
      "martha-winters"
    ],
    "spouses": [],
    "children": [
      "jennie-lockman",
      "bertha-lockman",
      "herbert-lockman-jr",
      "martha-lockman"
    ]
  },
  "blanche-little": {
    "name": "Blanche Little",
    "facts": [],
    "sources": [
      {
        "label": "Philadelphia household, 1910",
        "url": "https://www.familysearch.org/ark:/61903/1:1:MGZG-BHL"
      },
      {
        "label": "Bertha’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-R73"
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "jennie-lockman",
      "bertha-lockman",
      "herbert-lockman-jr",
      "martha-lockman"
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
    ]
  },
  "bertha-lockman": {
    "name": "Bertha Lockman",
    "facts": [],
    "sources": [
      {
        "label": "Bertha’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DRTS-R73"
      }
    ],
    "parents": [
      "herbert-lockman",
      "blanche-little"
    ],
    "spouses": [],
    "children": []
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
    "facts": [],
    "sources": [
      {
        "label": "Martha’s death record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:JDRH-NB7"
      }
    ],
    "parents": [
      "herbert-lockman",
      "blanche-little"
    ],
    "spouses": [],
    "children": []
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
      "Lived at 3323 West Cumberland Street in Strawberry Mansion"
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
        "label": "Film of Vivian with Ronald, 1967",
        "url": "https://diva.sfsu.edu/collections/sfbatv/bundles/241909"
      },
      {
        "label": "1950 Philadelphia household",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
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
    "children": []
  },
  "edward-williams": {
    "name": "Edward Williams",
    "facts": [
      "The 1910 Greenwood County census lists Edward with a son Dennis. Other children link this household to the farmer recorded as Ned Williams in 1900."
    ],
    "sources": [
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
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "dennis-williams-sr-parent"
    ],
    "notes": [
      "Ned’s 1930 death certificate names Joe Williams and Malinda as his parents and gives Saluda, South Carolina, as their birthplace."
    ]
  },
  "mariah-williams": {
    "name": "Mariah",
    "facts": [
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
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "dennis-williams-sr-parent"
    ]
  },
  "dennis-williams-sr-parent": {
    "name": "Dennis Williams",
    "facts": [
      "Born November 11, 1901 in Greenwood, South Carolina",
      "Listed Crucible Steel as his employer in 1942"
    ],
    "sources": [
      {
        "label": "Dennis’s draft card",
        "url": "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSHW-F38F-N"
      },
      {
        "label": "Dennis and Elizabeth’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-N6"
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
    "spouses": [],
    "children": [
      "elizabeth-gaskin",
      "alfonzo-gaskin"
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
      }
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "elizabeth-gaskin",
      "alfonzo-gaskin"
    ]
  },
  "elizabeth-gaskin": {
    "name": "Elizabeth Gaskin",
    "facts": [
      "Worked as a laundress in Philadelphia in 1924"
    ],
    "sources": [
      {
        "label": "Dennis and Elizabeth’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-DR9N-N6"
      },
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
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
    ]
  },
  "alfonzo-gaskin": {
    "name": "Alfonzo Gaskin",
    "facts": [],
    "sources": [
      {
        "label": "Alfonzo’s marriage application",
        "url": "https://www.familysearch.org/ark:/61903/3:1:S3HT-6989-VG2"
      }
    ],
    "parents": [
      "alexander-gaskin",
      "philis-gaskin"
    ],
    "spouses": [],
    "children": []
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
        "label": "1950 Philadelphia household",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "National Archives Army enlistment file",
        "url": "https://catalog.archives.gov/id/1263923"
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
    ]
  },
  "anna-belle-williams": {
    "name": "Anna Belle Williams",
    "facts": [],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": []
  },
  "phillip-williams": {
    "name": "Phillip Williams",
    "facts": [],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": []
  },
  "ramona-williams": {
    "name": "Ramona Williams",
    "facts": [],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": []
  },
  "carl-benny-williams": {
    "name": "Carl Benny Williams",
    "facts": [],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": []
  },
  "angeline-williams": {
    "name": "Angeline Williams",
    "facts": [],
    "sources": [
      {
        "label": "Philadelphia household, 1940",
        "url": "https://www.familysearch.org/ark:/61903/1:1:KQ44-4KR"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": []
  },
  "deborah-williams-aunt": {
    "name": "Deborah Williams",
    "facts": [],
    "sources": [
      {
        "label": "Gloucester County household, 1950",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6F95-4LPK"
      }
    ],
    "parents": [
      "dennis-williams-sr-parent",
      "elizabeth-gaskin"
    ],
    "spouses": [],
    "children": []
  },
  "dallas-williams-jr": {
    "name": "Dallas Williams Jr.",
    "facts": [],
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
    "spouses": [
      "deborah-williams"
    ],
    "children": [
      "dallas-williams-son-of-jr",
      "nehemiah-joel-williams",
      "jeremiah-joshua-williams",
      "leah-williams"
    ]
  },
  "dallas-williams-son-of-jr": {
    "name": "Dallas Williams",
    "facts": [],
    "parents": [
      "dallas-williams-jr"
    ],
    "spouses": [],
    "children": []
  },
  "verhonda-williams": {
    "name": "Verhonda Vivian Williams",
    "facts": [
      "Her obituary also names siblings Dennis Williams, Ann Graham-Williams and Jennifer E. Williams-Buttram.",
      "Worked as a payroll supervisor at Independence Blue Cross"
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
    "children": []
  },
  "walter-thomas-lockman": {
    "name": "Walter Thomas Lockman",
    "facts": [
      "Walter’s Social Security entry names Dallas Williams."
    ],
    "sources": [
      {
        "label": "Walter’s Social Security record",
        "url": "https://www.familysearch.org/ark:/61903/1:1:6K9P-YS5D"
      }
    ],
    "parents": [
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": []
  },
  "herbert-vivians-son": {
    "name": "Herbert",
    "facts": [
      "Listed at age four in Vivian’s 1950 household."
    ],
    "parents": [
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1950 Philadelphia household",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      }
    ]
  },
  "dennis-williams-son": {
    "name": "Dennis Williams",
    "facts": [],
    "parents": [
      "dallas-williams-sr",
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1950 Philadelphia household",
        "url": "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Pennsylvania/43290879-Pennsylvania-179549/43290879-Pennsylvania-179549-0008.jpg"
      },
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      }
    ]
  },
  "jennifer-williams-buttram": {
    "name": "Jennifer E. Williams-Buttram",
    "facts": [],
    "parents": [
      "dallas-williams-sr",
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "1950 Philadelphia household",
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
    "facts": [],
    "sources": [
      {
        "label": "Film of Vivian with Ronald, 1967",
        "url": "https://diva.sfsu.edu/collections/sfbatv/bundles/241909"
      },
      {
        "label": "Verhonda’s obituary",
        "url": "https://www.legacy.com/us/obituaries/name/verhonda-williams-obituary?id=62608640"
      }
    ],
    "parents": [
      "vivian-charlotte-lockman"
    ],
    "spouses": [],
    "children": []
  },
  "deborah-williams": {
    "name": "Deborah Williams",
    "facts": [],
    "sources": [
      {
        "label": "Nehemiah’s thesis dedication",
        "url": "https://trace.tennessee.edu/server/api/core/bitstreams/6e4818a1-3a45-44cc-bee1-a3ef51a5f52b/content#page=3"
      }
    ],
    "parents": [],
    "spouses": [
      "dallas-williams-jr"
    ],
    "children": [
      "nehemiah-joel-williams",
      "jeremiah-joshua-williams",
      "leah-williams"
    ]
  },
  "nehemiah-joel-williams": {
    "name": "Nehemiah Joel Williams",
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
    "name": "Seth Mainguy",
    "facts": [
      "Born August 20, 2014 in Raleigh, North Carolina",
      "Died April 23, 2016 at home in Garner, North Carolina"
    ],
    "parents": [
      "jonathan-mainguy",
      "leah-williams"
    ],
    "spouses": [],
    "children": []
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
    "children": []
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
    "children": []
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
    "children": []
  },
  "j.-g.-g.-layton": {
    "name": "J. G. G. Layton",
    "facts": [],
    "parents": [],
    "spouses": [],
    "children": [
      "louise-layton"
    ],
    "sources": [
      {
        "label": "Ottawa Free Press marriage notices, 1874 (transcription)",
        "url": "https://web.ncf.ca/es568/timesott.htm"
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
      }
    ],
    "notes": [
      "In June 1800, Bryan County appointed Charles Clanton, Emanuel Harvey and Robert Partin to lay out a road from Bryan’s Cowpen Ferry to Partin’s Big Gap on the Bryan–Bulloch county line."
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
      "Buddy gives 1877 as her death year, which would put her age near 103. A death record has yet to confirm that year."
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
      }
    ],
    "notes": [
      "Buddy places Samuel in Houston County in 1830. A deed abstract records Samuel B. Clanton of Irwin County selling land to Wiley Tyson in 1846."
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
      "henry-harmon-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Also recorded as Arthur or Artemis. The family history transcribes federal patent 13145 for 80.31 acres in Madison County, Florida, dated December 1, 1857."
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
      "henry-harmon-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": [
      "Buddy gives April 1827 but also reports age 35 in the 1860 census."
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
      "ella-kelly",
      "annie-brantley"
    ],
    "children": [
      "paul-mathew-clanton",
      "henry-vasco-clanton",
      "bura-jones-clanton",
      "dewey-clanton"
    ],
    "sources": [
      {
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      }
    ],
    "notes": []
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
      "dewey-clanton"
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
      "paul-mathew-clanton"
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
      }
    ],
    "notes": [
      "Recorded as H. Vascoe Clanton in 1940. His reported age was 43. Buddy’s genealogy gives 1898 as his birth year.",
      "On April 8, 1940, Thelma reported that Vasco sharecropped near Hahira. The family rented its Boyett Road home for $2 a month. The owner of the fields is unknown.",
      "Fort Lauderdale directories list H. V. and Hazel at 93 Dr Kennedy Homes in 1948 and at 920 SW 17th Street in 1949."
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
    "facts": [],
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
      }
    ],
    "notes": [
      "Buddy’s genealogy spells her maiden surname Livington. The marriage date and maiden spelling await confirmation.",
      "Thelma gave her age as 36 and her birthplace as Georgia in the 1940 census. A possible match in the 1910 New River household is Telma, daughter of William D. and Rebecca Livingston."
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
      }
    ],
    "notes": [
      "Also called Billy. The 1940 census records him as 14."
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
      }
    ]
  },
  "louisa-martha-attwood": {
    "name": "Louisa Martha Attwood",
    "facts": [
      "Birth registered in Clifton in 1867 (6a, page 143), mother’s maiden surname Boyer."
    ],
    "parents": [],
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
        "label": "Virginian passenger index, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/"
      }
    ],
    "notes": [
      "Probable parents Aaron P. Attwood and Sarah A. Boyer appear on the same Clifton marriage-index page in 1866 (6a, page 292)."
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
        "label": "Virginian passenger index, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/"
      }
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
    "spouses": [],
    "children": [],
    "sources": [
      {
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "Virginian passenger index, May 8, 1909",
        "url": "https://nanaimofamilyhistory.ca/passenger-list-project/passenger-list-names-robb-robi/"
      }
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
      "terry-creel"
    ],
    "sources": [
      {
        "label": "Claude Ray Creel’s obituary",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      },
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      }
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
      "terry-creel"
    ],
    "sources": [
      {
        "label": "Johnson family photograph, Perry County",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      },
      {
        "label": "Claude Ray Creel’s obituary",
        "url": "https://www.legacy.com/us/obituaries/nwfdailynews/name/claude-creel-obituary?id=24423223"
      }
    ]
  },
  "benjamin-alva-creel": {
    "name": "Benjamin Alva Creel",
    "facts": [
      "1893–1980. Recorded as Ben in 1900 and Alva in 1910 in the Jones County household of Charles and Hattie Creel."
    ],
    "parents": [
      "charles-everett-creel",
      "hattie-melinda-bonner"
    ],
    "spouses": [
      "mahala-elizabeth-morris"
    ],
    "children": [
      "claude-ray-creel"
    ],
    "sources": [
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      }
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
      "claude-ray-creel"
    ],
    "sources": [
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      }
    ]
  },
  "charles-everett-creel": {
    "name": "Charles Everett Creel",
    "facts": [
      "Ovett Cemetery gives February 9, 1868 to September 2, 1922. The 1900 census gives January 1872, while his 1910 age supports 1868."
    ],
    "parents": [],
    "spouses": [
      "hattie-melinda-bonner"
    ],
    "children": [
      "benjamin-alva-creel"
    ],
    "sources": [
      {
        "label": "Ovett Cemetery transcription",
        "url": "https://genealogytrails.com/miss/jones/cemeteries/ovett.html"
      },
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      }
    ]
  },
  "hattie-melinda-bonner": {
    "name": "Hattie Melinda Bonner",
    "facts": [
      "December 10, 1878 to May 12, 1922. Buried in Ovett Cemetery."
    ],
    "parents": [],
    "spouses": [
      "charles-everett-creel"
    ],
    "children": [
      "benjamin-alva-creel"
    ],
    "sources": [
      {
        "label": "Ovett Cemetery transcription",
        "url": "https://genealogytrails.com/miss/jones/cemeteries/ovett.html"
      },
      {
        "label": "Benjamin Alva Creel’s family profile",
        "url": "https://ancestors.familysearch.org/en/M43W-JVX"
      }
    ]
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
      "dorothy-nan-johnson"
    ],
    "sources": [
      {
        "label": "Sunset Cemetery, Richton",
        "url": "https://genealogytrails.com/miss/perry/cemeteries/sunset.htm"
      },
      {
        "label": "Johnson family photograph, Perry County",
        "url": "https://genealogytrails.com/miss/perry/johnson.html"
      }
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
      "dorothy-nan-johnson"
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
      }
    ]
  },
  "jonathan-kittrell": {
    "name": "Jonathan Kittrell",
    "facts": [
      "1842–1912. Served as Greene County sheriff and as a Mississippi state representative."
    ],
    "parents": [],
    "spouses": [
      "catherine-breland"
    ],
    "children": [
      "nancy-kittrell"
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
      }
    ],
    "notes": [
      "In 1850 seven-year-old Jonathan lived with Rubin Kittrell, born in South Carolina, and Mary, born in Georgia."
    ]
  },
  "catherine-breland": {
    "name": "Matilda Catherine Breland",
    "facts": [
      "Jonathan Kittrell’s funeral account names his first wife as Catherine Breland."
    ],
    "parents": [],
    "spouses": [
      "jonathan-kittrell"
    ],
    "children": [
      "nancy-kittrell"
    ],
    "sources": [
      {
        "label": "Greene County Herald, November 1, 1912",
        "url": "https://www.loc.gov/resource/sn87065327/1912-11-01/ed-1/?sp=5"
      },
      {
        "label": "1850 census, Greene County",
        "url": "https://archive.org/details/populationschedu0372unix/page/n78/mode/1up"
      }
    ],
    "notes": [
      "In 1850 three-year-old Catherine lived with Samuel and Annis Breland in Greene County, Mississippi."
    ]
  },
  "james-robins-baker": {
    "name": "James Robins",
    "facts": [
      "Born about 1812–13 in South Petherton, Somerset. Baker on Butt Lane in 1841 and confectioner on Cornhill in 1851. Later worked at Cardiff Custom House."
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
      "james-robins-son",
      "john-robins-dock-clerk",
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
      "james-robins-son",
      "john-robins-dock-clerk",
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
      }
    ]
  },
  "martha-robins": {
    "name": "Martha Robins",
    "facts": [],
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
    ]
  },
  "mary-robins": {
    "name": "Mary Robins",
    "facts": [],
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
    ]
  },
  "samuel-howe-robins": {
    "name": "Samuel Howe Robins",
    "facts": [
      "Born in 1839. Shipping agent in Cardiff. Died in Swansea in 1905."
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
        "label": "James’s 1874 probate entry",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/6fc5dfb0-0b82-443f-830a-ba727e2a32a0/file:content/003998_robins_1874.pdf"
      },
      {
        "label": "Samuel Howe’s 1905 probate entry",
        "url": "https://probatesearch.service.gov.uk/api/csp/nxfile/default/0ede8144-105a-4deb-bc76-28c378b641d3/file:content/002206_robertson_1905.pdf"
      }
    ]
  },
  "elizabeth-robins": {
    "name": "Elizabeth Robins",
    "facts": [],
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
    ]
  },
  "james-robins-son": {
    "name": "James Robins",
    "facts": [],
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
    ]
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
    ]
  },
  "susan-robins": {
    "name": "Susan Robins",
    "facts": [],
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
    ]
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
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "1871 Penarth census, John Street",
        "url": "https://www.freecen.org.uk/search_records/67be5766b18f7c58367bd576"
      }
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
        "label": "General Register Office birth index",
        "url": "https://www.gro.gov.uk/gro/content/certificates/indexes_search.asp"
      },
      {
        "label": "1871 Penarth census, John Street",
        "url": "https://www.freecen.org.uk/search_records/67be5766b18f7c58367bd576"
      }
    ]
  }
} as Record<string, FamilyPerson>;

Object.assign(family, importedFamily);

export const familyStart = "holden-leonard-mainguy";
