const columbia = 'https://wdfw.wa.gov/fishing/management/columbia-river/recreational';
const buoy10 = 'https://myodfw.com/articles/10-tips-buoy-10-fishing';
const albacore = 'https://wdfw.wa.gov/species-habitats/species/thunnus-alalunga';
const westport = 'https://wdfw.wa.gov/fishing/locations/marine-areas/westport-ocean-shores';
const halibut = 'https://wdfw.wa.gov/fishing/regulations/halibut';

export const fishingTopics = [
  {
    id: 'columbia-river-salmon',
    title: 'Columbia River Salmon Fishing',
    label: 'Lower Columbia River',
    summary: 'Spring Chinook, fall salmon runs and a first look at Buoy 10.',
    intro:
      'The stretch where the Columbia meets the Pacific is a different fishery from the river around Vancouver. Start by picking the part of the river you want to fish.',
    photo: {
      file: 'fishing-chinook.webp',
      caption: 'Fall Chinook salmon underwater',
      author: 'Ryan Hagerty / USFWS',
      date: '2019-05-27',
      source: 'https://commons.wikimedia.org/wiki/File:Chinook_Salmon.jpg',
      width: 1200,
      height: 800
    },
    sections: [
      [
        'Pick a stretch of river',
        'Spring Chinook draw anglers to the Columbia. Farther downriver, Chinook and coho bring people to the river mouth in late summer and fall. Pick your stretch first so you can match it to the right regulations and access points.',
        columbia
      ],
      [
        'What Buoy 10 refers to',
        'Buoy 10 gets its name from a navigation marker near the river mouth. The fishery covers a larger stretch of water. Oregon’s beginner guide explains the fishery and offers tips for planning around wind, tides and current.',
        buoy10
      ],
      [
        'Make a day-of checklist',
        'Confirm the boundaries, openings, legal gear and which fish you can keep for the exact water you plan to fish. If you’re going by boat, check the launch, trailer parking, wind and tides before you leave.',
        columbia
      ]
    ]
  },
  {
    id: 'pacific-ocean-tuna',
    title: 'Pacific Albacore Tuna Fishing',
    label: 'Offshore Pacific',
    summary: 'Where to start planning an offshore albacore trip from Washington.',
    intro:
      'Albacore follow warmer, clearer water offshore. Start with where trips depart, what the day involves and how ocean conditions affect the plan.',
    photo: {
      file: 'fishing-albacore.webp',
      caption: 'A hooked albacore tuna at the surface',
      author: 'NOAA FishWatch',
      date: '2007-04-12',
      source: 'https://commons.wikimedia.org/wiki/File:Hooked_albacore_tuna.jpg',
      width: 600,
      height: 447
    },
    sections: [
      [
        'Start with Westport or Ilwaco',
        'Washington lists Westport and Ilwaco as ports for recreational albacore charters. The fish can be well offshore, so ask the operator about departure time, trip length and how weather cancellations are handled.',
        albacore
      ],
      [
        'Why the run changes',
        'Off Washington, warmer offshore water tends to arrive in summer and fall. Where fish are found varies with conditions. Give yourself flexibility when choosing a date and confirm the plan with the operator closer to departure.',
        albacore
      ],
      [
        'What to ask before a first trip',
        'Find out which gear and fish handling the operator provides, what to bring for the ride and how to transport fish home. If you plan to take your own boat, assess bar and offshore conditions against the capability of your boat and crew.',
        westport
      ]
    ]
  },
  {
    id: 'halibut-and-lingcod',
    title: 'Halibut & Lingcod Fishing',
    label: 'Washington Coast',
    summary: 'Two coastal fisheries and the rules to check by marine area.',
    intro:
      'Pacific halibut and lingcod both draw anglers to the Washington coast. Start with the marine area you plan to fish, then check the rules for your target species.',
    photo: {
      file: 'fishing-lingcod.webp',
      caption: 'Close-up of a lingcod',
      author: 'NOAA Fisheries',
      source: 'https://commons.wikimedia.org/wiki/File:Lingcod_closeup.jpg',
      width: 900,
      height: 596
    },
    sections: [
      [
        'Find your marine area',
        'Westport is in Marine Area 2. The port where you depart and the waters you plan to fish are two separate details. Use the state’s area map and description to check where you’ll actually be fishing.',
        westport
      ],
      [
        'Check halibut and lingcod separately',
        'Halibut openings are set by area and can change during the season. Lingcod has its own area rules, and some waters have depth or retention restrictions. Check the current requirements for both species if you hope to target both on one trip.',
        halibut
      ],
      [
        'Decide what kind of trip you want',
        'Ask a charter operator which species it expects to target, how long the trip is and how it decides whether to sail. Bring up fish cleaning, catch records and what to pack before you go.',
        westport
      ]
    ]
  }
];
