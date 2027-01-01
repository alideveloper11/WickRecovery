export type CoverageIconType = "pin" | "corridor";

export interface CoverageAreaItem {
  id: string;
  region: string;
  icon: CoverageIconType;
  description: string;
  eta: string;
  href: string;
  keywords: string[];
}

export const coverageAreasData: CoverageAreaItem[] = [
  {
    id: "barking",
    region: "Barking",
    icon: "pin",
    description:
      "24/7 flatbed recovery, roadside assistance, and transit across Barking, A13 & Thames corridors.",
    eta: "ETA: ~20–35 MINS",
    href: "/areas/barking",
    keywords: ["barking", "ig11", "a13", "east london", "essex"],
  },
  {
    id: "basildon",
    region: "Basildon",
    icon: "corridor",
    description:
      "Rapid motorway & urban recovery covering Basildon, A127, A130, and surrounding Essex hubs.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/basildon",
    keywords: ["basildon", "ss13", "ss14", "ss15", "a127", "essex"],
  },
  {
    id: "bexleyheath",
    region: "Bexleyheath",
    icon: "pin",
    description:
      "Damage-free tilt-tray loading and breakdown dispatch across Bexleyheath, A2 & South East London.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/bexleyheath",
    keywords: ["bexleyheath", "da6", "da7", "a2", "kent", "london"],
  },
  {
    id: "canary-wharf",
    region: "Canary Wharf",
    icon: "pin",
    description:
      "Low-clearance & ULEZ-compliant recovery for Canary Wharf, Docklands, and Limehouse Link routes.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/canary-wharf",
    keywords: ["canary wharf", "e14", "docklands", "ulez", "london"],
  },
  {
    id: "canvey-island",
    region: "Canvey Island",
    icon: "corridor",
    description:
      "Local and long-distance vehicle recovery across Canvey Island, A130 & South Essex approaches.",
    eta: "ETA: ~30–45 MINS",
    href: "/areas/canvey-island",
    keywords: ["canvey island", "ss8", "a130", "essex"],
  },
  {
    id: "chadwell-heath",
    region: "Chadwell Heath",
    icon: "pin",
    description:
      "Fast roadside extraction and recovery along Chadwell Heath, A12 & Romford border arteries.",
    eta: "ETA: ~20–35 MINS",
    href: "/areas/chadwell-heath",
    keywords: ["chadwell heath", "rm6", "a12", "romford", "essex"],
  },
  {
    id: "charlton",
    region: "Charlton",
    icon: "pin",
    description:
      "Emergency recovery and transport serving Charlton, Woolwich Road, and Blackwall Tunnel approaches.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/charlton",
    keywords: ["charlton", "se7", "greenwich", "a206", "london"],
  },
  {
    id: "chigwell",
    region: "Chigwell",
    icon: "corridor",
    description:
      "Specialist prestige & flatbed recovery across Chigwell, M11 junctions, and Epping Forest routes.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/chigwell",
    keywords: ["chigwell", "ig7", "m11", "essex"],
  },
  {
    id: "chingford",
    region: "Chingford",
    icon: "pin",
    description:
      "24/7 breakdown recovery and towing covering Chingford, A406 North Circular & Lea Valley.",
    eta: "ETA: ~30–45 MINS",
    href: "/areas/chingford",
    keywords: ["chingford", "e4", "a406", "north circular", "london"],
  },
  {
    id: "dartford",
    region: "Dartford",
    icon: "corridor",
    description:
      "Priority M25 J1a–J2, Dartford Crossing & A2 recovery units staged for rapid clearance.",
    eta: "ETA: ~20–30 MINS",
    href: "/areas/dartford",
    keywords: ["dartford", "da1", "m25", "crossing", "kent"],
  },
  {
    id: "degenham",
    region: "Degenham",
    icon: "pin",
    description:
      "Direct flatbed dispatch for Dagenham/Degenham industrial estates, A13 & East London links.",
    eta: "ETA: ~20–35 MINS",
    href: "/areas/degenham",
    keywords: ["degenham", "dagenham", "rm9", "rm10", "a13"],
  },
  {
    id: "erith",
    region: "Erith",
    icon: "corridor",
    description:
      "Roadside assistance and commercial/passenger recovery across Erith, A206 & Thamesmead.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/erith",
    keywords: ["erith", "da8", "a206", "kent", "london"],
  },
  {
    id: "gravesend",
    region: "Gravesend",
    icon: "corridor",
    description:
      "Reliable recovery and transport across Gravesend, A2, M2 & North Kent corridors.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/gravesend",
    keywords: ["gravesend", "da11", "da12", "a2", "m2", "kent"],
  },
  {
    id: "grays",
    region: "Grays",
    icon: "corridor",
    description:
      "Primary dispatch hub coverage for Grays, Lakeside, A13 & M25 J30–J31 motorway corridors.",
    eta: "ETA: ~15–30 MINS",
    href: "/areas/grays",
    keywords: ["grays", "rm17", "rm20", "lakeside", "m25", "a13"],
  },
  {
    id: "greenwich",
    region: "Greenwich",
    icon: "pin",
    description:
      "ULEZ-compliant breakdown recovery across Greenwich, A2, A102 & South East London.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/greenwich",
    keywords: ["greenwich", "se10", "a2", "a102", "london"],
  },
  {
    id: "hackney",
    region: "Hackney",
    icon: "pin",
    description:
      "Tight-access urban recovery and transport serving Hackney, Dalston, Shoreditch & A10.",
    eta: "ETA: ~30–45 MINS",
    href: "/areas/hackney",
    keywords: ["hackney", "e8", "e9", "a10", "ulez", "london"],
  },
  {
    id: "hedley-avenue",
    region: "Hedley Avenue",
    icon: "corridor",
    description:
      "Immediate yard & corridor recovery around Hedley Avenue, West Thurrock & A13 junctions.",
    eta: "ETA: ~15–25 MINS",
    href: "/areas/hedley-avenue",
    keywords: ["hedley avenue", "west thurrock", "rm20", "a13", "m25"],
  },
  {
    id: "ilford",
    region: "Ilford",
    icon: "pin",
    description:
      "24/7 recovery and roadside support across Ilford, A406, A12 & Redbridge boroughs.",
    eta: "ETA: ~20–35 MINS",
    href: "/areas/ilford",
    keywords: ["ilford", "ig1", "ig2", "ig3", "a406", "london"],
  },
  {
    id: "mile-end",
    region: "Mile End",
    icon: "pin",
    description:
      "Rapid urban extraction and flatbed transport for Mile End, A11 & Whitechapel corridors.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/mile-end",
    keywords: ["mile end", "e1", "e3", "a11", "london"],
  },
  {
    id: "rainham",
    region: "Rainham",
    icon: "corridor",
    description:
      "Fast recovery units covering Rainham, A13, Ferry Lane & M25 J30 approaches.",
    eta: "ETA: ~15–30 MINS",
    href: "/areas/rainham",
    keywords: ["rainham", "rm13", "a13", "m25", "essex"],
  },
  {
    id: "romford",
    region: "Romford",
    icon: "pin",
    description:
      "Round-the-clock recovery and towing across Romford, A12, A127 & Havering districts.",
    eta: "ETA: ~20–35 MINS",
    href: "/areas/romford",
    keywords: ["romford", "rm1", "rm2", "rm3", "a12", "a127"],
  },
  {
    id: "south-benfleet",
    region: "South Benfleet",
    icon: "corridor",
    description:
      "Breakdown recovery and vehicle transport across South Benfleet, A13 & Castle Point.",
    eta: "ETA: ~30–45 MINS",
    href: "/areas/south-benfleet",
    keywords: ["south benfleet", "ss7", "a13", "essex"],
  },
  {
    id: "stanford-le-hope",
    region: "Stanford-le-Hope",
    icon: "corridor",
    description:
      "Dedicated recovery coverage for Stanford-le-Hope, DP World London Gateway & A13.",
    eta: "ETA: ~20–35 MINS",
    href: "/areas/stanford-le-hope",
    keywords: ["stanford-le-hope", "ss17", "london gateway", "a13", "essex"],
  },
  {
    id: "stratford",
    region: "Stratford",
    icon: "pin",
    description:
      "Urban recovery and multi-storey extraction around Stratford, A12 & Queen Elizabeth Park.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/stratford",
    keywords: ["stratford", "e15", "e20", "a12", "london"],
  },
  {
    id: "tilbury",
    region: "Tilbury",
    icon: "corridor",
    description:
      "Port-area & roadside recovery across Tilbury, Docks approaches & A1089 corridor.",
    eta: "ETA: ~20–35 MINS",
    href: "/areas/tilbury",
    keywords: ["tilbury", "rm18", "a1089", "docks", "essex"],
  },
  {
    id: "tottenham",
    region: "Tottenham",
    icon: "pin",
    description:
      "Damage-free recovery and transport across Tottenham, A10, Hale Village & North London.",
    eta: "ETA: ~30–45 MINS",
    href: "/areas/tottenham",
    keywords: ["tottenham", "n15", "n17", "a10", "london"],
  },
  {
    id: "upminster",
    region: "Upminster",
    icon: "corridor",
    description:
      "Rapid dispatch for Upminster, M25 J29, A127 & surrounding East London/Essex borders.",
    eta: "ETA: ~20–35 MINS",
    href: "/areas/upminster",
    keywords: ["upminster", "rm14", "m25", "a127", "essex"],
  },
  {
    id: "walthamstow",
    region: "Walthamstow",
    icon: "pin",
    description:
      "24/7 breakdown extraction covering Walthamstow, A406, Bell Corner & East London links.",
    eta: "ETA: ~30–45 MINS",
    href: "/areas/walthamstow",
    keywords: ["walthamstow", "e17", "a406", "london"],
  },
  {
    id: "white-chapel",
    region: "White Chapel",
    icon: "pin",
    description:
      "Central-East ULEZ recovery and specialist loading for Whitechapel, A11 & City fringes.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/white-chapel",
    keywords: ["white chapel", "whitechapel", "e1", "a11", "ulez", "london"],
  },
  {
    id: "woodford",
    region: "Woodford",
    icon: "corridor",
    description:
      "Flatbed recovery and transit covering Woodford, M11, A406 & South Woodford junctions.",
    eta: "ETA: ~25–40 MINS",
    href: "/areas/woodford",
    keywords: ["woodford", "ig8", "e18", "m11", "a406"],
  },
];