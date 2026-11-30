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
    "facts": [
      "Born 1888 in Ottawa",
      "Died 1935 in Ft. Lauderdale, Fla."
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
    "name": "Gwendolyn Louise Robins",
    "facts": [
      "Born 1895 in Cardiff, Wales",
      "Married 1915 in Canada"
    ],
    "parents": [],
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
    "parents": [],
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
    "name": "Leah Williams",
    "facts": [
      "Born in Philadelphia, Pennsylvania"
    ],
    "parents": [],
    "spouses": [
      "jonathan-mainguy"
    ],
    "children": [
      "seth-mainguy",
      "cora-cora-beth-elizabeth-mainguy",
      "deacon-ray-mainguy",
      "ezekiel-jay-mainguy"
    ]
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
    "facts": [
      "Born between 1760 and 1767 in Virginia (family history)"
    ],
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
        "label": "Buddy Clanton, Descendants of John Clanton (2011)",
        "url": "https://www.scribd.com/document/49367079/Descendants-of-John-Clanton-1609-979-7th-edition-February-20-2011"
      },
      {
        "label": "Bryan County court abstracts, June 1800",
        "url": "https://www.obcgs.com/wp-content/uploads/2023/02/Abstracts-of-Court-Records-of-Bryan-Co.-GA-1929.pdf"
      },
      {
        "label": "Columbia County will abstract for Charles Clayton",
        "url": "https://www.thegagenweb.com/gacolumbia/wills/C.htm"
      },
      {
        "label": "John Doggett’s will naming his daughter Hannah",
        "url": "https://genealogytrails.com/geo/columbia/abstracts_of%20_wills.htm"
      }
    ],
    "notes": [
      "In June 1800 Bryan County appointed Charles Clanton to help lay out the road from Cowpen Ferry to Partin’s Big Gap. Buddy’s account supplies the family relationships shown here. The 1811 will he attributed to Charles closely matches the will of Charles Clayton of Columbia County, whose wife Hannah was a daughter of John Doggett. That will cannot establish Charles Clanton’s death, children or slaveholding.",
      "Buddy proposed descent from an older Charles in Union County, South Carolina, whose will omits a son Charles. Descent from John, listed aboard the Virginia-bound Abraham in 1635, remains uncertain."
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
    "notes": [
      "Sarah Cowart Clanton recalled that Henry was stacking peanuts with his sons Vasco, Bura and Dewey when he collapsed and died."
    ]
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
      }
    ],
    "notes": [
      "Buddy’s genealogy spells her maiden surname Livington. The marriage date and maiden spelling await confirmation."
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
  }
} as Record<string, FamilyPerson>;

Object.assign(family, importedFamily);

export const familyStart = "holden-leonard-mainguy";
