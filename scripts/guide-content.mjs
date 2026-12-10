const wdfw = 'https://wdfw.wa.gov';
const columbia = wdfw + '/fishing/management/columbia-river/recreational';
const regulations = wdfw + '/fishing/regulations';
const catchRecord = wdfw + '/licenses/fishing/catch-record-card';
const buoy10 = 'https://myodfw.com/articles/10-tips-buoy-10-fishing';
const bar = 'https://www.weather.gov/pqr/allbars';
const westport = wdfw + '/fishing/locations/marine-areas/westport-ocean-shores';
const ilwaco = wdfw + '/fishing/locations/marine-areas/ilwaco';
const tuna = wdfw + '/species-habitats/species/thunnus-alalunga';
const halibut = wdfw + '/fishing/regulations/halibut';
const clark = 'https://clark.wa.gov/community-development';
const launchVancouver = 'https://www.cityofvancouver.us/parks_trails/marine-park/';
const launchWashougal = 'https://portcw.com/marina/use-public-boat-launch/';
const commons = 'https://commons.wikimedia.org/wiki/File:';
const shareAlike = 'https://creativecommons.org/licenses/by-sa/4.0/';
const publicDomain = 'https://creativecommons.org/publicdomain/mark/1.0/';

export const guideReviewDate = '2026-12-09';

export const guideContent = {
  'columbia-river-salmon': {
    title: 'Columbia River Salmon Fishing Guide',
    description:
      'Plan Columbia River salmon fishing around Buoy 10 or the Vancouver reach. Compare spring Chinook and fall runs, launch options, and current rules.',
    intro:
      'Decide which stretch you want to fish before you pick a ramp. Buoy 10 sits near the Pacific, where tide, wind and current shape the day. Around Vancouver and Washougal, launch access and the rules for the exact river reach matter just as much.',
    hero: {
      file: 'guide-baker-bay.webp',
      caption: 'Baker Bay on the Washington side of the lower Columbia, near Chinook and Ilwaco',
      author: 'Tedder',
      source: commons + 'Baker_Bay_-_Columbia_River.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: shareAlike,
      width: 1500,
      height: 624
    },
    facts: [
      ['Where', 'Buoy 10 and the lower Columbia below Bonneville Dam'],
      ['What to look up', 'The opening and retention rules for your exact reach and date'],
      ['Starting points', 'Ilwaco on the estuary, Marine Park in Vancouver, Parker’s Landing in Washougal']
    ],
    sections: [
      {
        id: 'river-reaches',
        title: 'Buoy 10 and the lower Columbia',
        paragraphs: [
          'Buoy 10 gets its name from a navigation marker near the mouth of the Columbia. Anglers also use the name for the salmon fishery around the estuary. WDFW generally describes the lower Columbia as the river between Buoy 10 and Bonneville Dam. The stretches used to set fishing rules can be narrower. Look up the official landmarks that define your opening before picking where to fish.',
          'Ilwaco and Chinook are Washington-side access points near the estuary. Astoria and Warrenton are Oregon-side possibilities. Marine Park and Parker’s Landing are practical places to research for a Vancouver-area river day. These launches put you into different water, and none guarantees access to a particular opening or fishing spot.'
        ],
        graphic: {
          title: 'The lower Columbia, from the mouth upriver',
          caption: 'A geography overview. Use the agencies’ maps and current rules to find legal boundaries.',
          items: [
            ['Estuary', 'Buoy 10 and Baker Bay near Ilwaco, Chinook and the Oregon shore'],
            ['Vancouver reach', 'Vancouver, then Camas and Washougal farther upriver'],
            ['Upstream landmark', 'Bonneville Dam, where WDFW distinguishes below-dam and above-dam stretches']
          ]
        },
        links: [
          ['WDFW Columbia River sections and fisheries', columbia],
          ['WDFW Ilwaco and nearby access', ilwaco]
        ]
      },
      {
        id: 'runs-and-identification',
        title: 'Spring Chinook, fall Chinook and coho',
        fieldPhotos: ['columbia-river-salmon'],
        paragraphs: [
          'Spring Chinook are a reason to watch early-season announcements for the mainstem. Late summer and fall draw attention back to the river mouth as ocean fish begin moving inland. Buoy 10 can offer both Chinook and coho fishing, but those species can have different retention rules on the same date. A seasonal pattern tells you what to research. The current rules tell you what is legal.',
          'Learn identification before you need to make a decision at the boat. WDFW’s reference shows differences in mouth, gum line and tail markings. An intact or clipped adipose fin is a separate observation from the species ID. Check the day’s hatchery or wild-fish rules before deciding what you can retain.'
        ],
        links: [
          [
            'WDFW Pacific salmon identification card',
            wdfw + '/sites/default/files/2024-08/pacific-salmon-id-card-2024-4.pdf'
          ],
          ['Buoy 10 catch reports from WDFW', wdfw + '/fishing/reports/creel/buoy10']
        ]
      },
      {
        id: 'north-fork-lewis',
        title: 'A spring trip on the North Fork Lewis River',
        fieldPhotos: ['lewis-river-salmon'],
        paragraphs: [
          'The North Fork Lewis is a separate stop from the mainstem Columbia. If you’re following up on Brad’s spring trip, check the rules and emergency changes for the North Fork reach you plan to fish.'
        ],
        links: [['Washington fishing regulations', regulations]]
      },
      {
        id: 'launch-planning',
        title: 'Pick a launch that fits the trip',
        fieldPhotos: ['boat-salmon'],
        paragraphs: [
          'On the estuary, ramp convenience is only part of the decision. Check the marine forecast, current predictions, wind, visibility and the return window. The Oregon Department of Fish and Wildlife’s Buoy 10 guide explains how strong currents and changing conditions can affect the trip. Start with a licensed local charter if you want to learn the fishery without operating an unfamiliar boat in the estuary.',
          'Brad has fished Buoy 10 in his Stabicraft 2250 SC and used his 20-foot Duckworth Pacific Navigator below Bonneville Dam.',
          'For a Vancouver-area trip, start with the published hours, fees and parking layout at the ramp you plan to use. Think through where you can stage without blocking the ramp, whether the return route is practical for your trailer, and how busy the ramp may be at your planned recovery time.',
          'Tides and currents are different pieces of information. Tide predictions describe water level. Current predictions describe how fast and in which direction the water is expected to move at a station. Look up the station and local time for the area you will fish, then compare the prediction with observed conditions.'
        ],
        links: [
          ['City of Vancouver Marine Park', launchVancouver],
          ['Parker’s Landing public launch', launchWashougal],
          ['ODFW tips for fishing Buoy 10', buoy10],
          ['NOAA tide and current predictions', 'https://tidesandcurrents.noaa.gov/'],
          ['National Weather Service bar observations', bar]
        ]
      },
      {
        id: 'before-you-go',
        title: 'The night-before and launch-day checklist',
        fieldPhotos: ['river-boat-catch'],
        paragraphs: [
          'Before the boat goes in, assign someone to check the current rules and someone to check conditions. Then run through the list together.'
        ],
        checklist: [
          'Match the named boundary, the fishing date and target species to the current rules and emergency changes.',
          'Verify your license, catch-record requirements and which jurisdiction’s rules apply to your planned activity.',
          'Check legal gear, fish identification, hatchery-mark rules, size and retention limits.',
          'Check weather and conditions again before launching. Tell someone ashore your plan and expected return.',
          'Have the required catch record ready before you fish. Follow the agency’s instructions when you retain a fish.'
        ],
        links: [
          ['WDFW rules and emergency changes', regulations],
          ['ODFW regulation updates', 'https://myodfw.com/articles/regulation-updates'],
          ['WDFW catch record cards', catchRecord]
        ]
      }
    ],
    questions: [
      [
        'Is Buoy 10 the same as the Columbia River Bar?',
        'Buoy 10 is a navigation marker and the name commonly used for an estuary salmon fishery. The Columbia River Bar is the area at the entrance where the river meets the ocean. Check current maps, boundaries and bar conditions for the trip you actually plan.'
      ],
      [
        'Can I use last week’s catch report to decide what I can keep?',
        'Use it to see what anglers reported during that period. Check the current regulations and emergency changes for retention. The page’s historical numbers do not establish today’s opening.'
      ],
      [
        'Where can I launch a boat near Vancouver or Washougal?',
        'The City of Vancouver lists Marine Park on Southeast Columbia Way. The Port of Camas-Washougal lists a public launch at Parker’s Landing Marina. Check the operator’s page for current access conditions and fees.'
      ]
    ]
  },
  'pacific-ocean-tuna': {
    title: 'Washington Albacore Tuna Fishing Guide',
    description:
      'Compare Westport and Ilwaco for Pacific albacore. Learn how offshore tuna trips work, what to ask a charter, and which forecasts to check.',
    intro:
      'Westport and Ilwaco are two Washington departure ports for Pacific albacore. The fish follow offshore water conditions, so compare the trip, boat and fish-handling plan before committing to a date.',
    hero: {
      file: 'guide-westport-fishing-boat.webp',
      caption: 'The fishing boat Patriot underway off Westport, Washington',
      author: 'Joe Mabel',
      source: commons + 'Westport,_WA_-_fishing_boat_%27Patriot%27.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: shareAlike,
      width: 1440,
      height: 960
    },
    facts: [
      ['Departure ports', 'Westport on Grays Harbor and Ilwaco near the Columbia River mouth'],
      ['Seasonal pattern', 'Warmer offshore water typically develops in summer and fall'],
      ['Distance', 'WDFW describes typical recreational fishing 40–100 miles off Washington']
    ],
    sections: [
      {
        id: 'ports',
        title: 'Westport or Ilwaco for a tuna trip?',
        paragraphs: [
          'Start with your particular trip and boat. Westport is on Grays Harbor. Ilwaco is near the mouth of the Columbia River. Both are established starting points for albacore charters, and each has its own bar and marine conditions. Ask the operator where you check in, when you should arrive and how weather cancellations or schedule changes are handled.',
          'Ask whether the trip is planned as a single day or overnight and what happens if fish are farther offshore than expected. A long run can leave less time to fish. A shorter ride advertised on an earlier report may not reflect conditions on your date.'
        ],
        links: [
          ['WDFW albacore fishery profile', tuna],
          ['WDFW Westport marine area', westport],
          ['WDFW Ilwaco marine area', ilwaco]
        ]
      },
      {
        id: 'how-a-tuna-trip-works',
        title: 'How the crew looks for and fishes albacore',
        paragraphs: [
          'Washington albacore are highly migratory. WDFW describes fish often gathering near boundaries between warmer blue water and cooler, more productive water. Surface temperatures and reports can help a crew decide where to look. The location can shift, so treat any distance as an estimate.',
          'Trolling covers water while the boat is moving. When fish stay near the boat after a hookup, some crews switch to live anchovies or jigs. The way a crew fishes depends on conditions and how the fish respond. For a first trip, ask who handles the gear, where passengers stand during a hookup and how the crew keeps lines clear.'
        ],
        graphic: {
          title: 'What a tuna stop can look like',
          caption: 'A common sequence. A crew may use only one method if that is what the fish respond to.',
          items: [
            ['Cover water', 'Troll while looking for active fish.'],
            ['Work a school', 'If fish stay near the boat, the crew may switch to bait or jigs.'],
            ['Reset', 'Handle and chill the catch, then resume the search when the bite moves.']
          ]
        },
        links: [['WDFW fishing methods and offshore conditions', tuna]]
      },
      {
        id: 'what-to-ask',
        title: 'What to ask before booking a charter',
        paragraphs: [
          'Ask what is included in the fare and get answers that apply to your actual departure. A useful comparison includes the trip length, the number of anglers on the boat, whether tackle and bait are supplied, and how the operator handles licenses, fish cleaning and ice. Confirm what happens when the weather changes after you have booked lodging.',
          'Plan how the fish gets from boat to vehicle and then home. Ask about the expected form of the catch at the dock, where to obtain ice and how much cooler space to bring. Confirm whose coolers can come aboard and keep your transport plan flexible if your catch is smaller or larger than expected.'
        ],
        checklist: [
          'Confirm check-in time, expected return and policy for a weather cancellation.',
          'Ask which gear, bait, fish cleaning and ice the trip includes.',
          'Bring the required license after confirming what applies to the trip.',
          'Ask what to pack and where the crew wants you during hookups.',
          'Arrange a cooler and the drive home before you leave for the port.'
        ],
        links: [['Washington fishing regulations and licensing', regulations]]
      },
      {
        id: 'offshore-weather',
        title: 'Check the bar and the offshore forecast separately',
        paragraphs: [
          'Published bar observations describe conditions at the time of observation. Offshore forecasts cover particular zones and can describe a very different piece of water. On a private boat, use observations, forecasts, local knowledge and the operator’s experience together. Set limits for your boat and crew and leave a float plan with someone ashore.',
          'Pack for a long day that may begin cold and wet even when the inland forecast is warm. If a crew or private-boat operator calls the trip for weather, have a shore plan for the port area. A cancellation can be the right outcome when there is doubt about the return.'
        ],
        links: [
          ['NWS bar observations and restrictions', bar],
          ['NWS Pacific marine forecasts by zone', 'https://www.weather.gov/marine/pacifictext'],
          [
            'Washington State Parks boating equipment',
            'https://parks.wa.gov/about/rules-and-safety/boater-education-safety/boating-equipment'
          ]
        ]
      }
    ],
    questions: [
      [
        'How far offshore is albacore fishing in Washington?',
        'WDFW says recreational anglers typically fish about 40–100 miles offshore. Fish can occasionally come closer. Ask the crew about recent travel time and how conditions affect the plan.'
      ],
      [
        'When do people fish for albacore off Washington?',
        'WDFW associates the offshore warm-water pattern with summer and fall. A departure depends on where the fish are, weather, bar conditions and the operator’s schedule.'
      ],
      [
        'Can I fish for tuna and bottomfish on the same trip?',
        'Ask the operator which species the trip targets. Confirm the rules for each species and marine area before combining them, including any possession or depth restrictions that apply to your itinerary.'
      ]
    ]
  },
  'halibut-and-lingcod': {
    title: 'Washington Coast Halibut & Lingcod Fishing Guide',
    description:
      'Plan a Washington coastal halibut or lingcod trip. Compare the species, Westport and Ilwaco marine areas, depth restrictions, and catch reporting.',
    intro:
      'Start with three details: which marine area you will fish, what species you want to target, and whether you can keep it where and when you catch it. Halibut and lingcod often come up in the same trip conversation, but their openings and retention rules are separate.',
    hero: {
      file: 'guide-westport-marina.webp',
      caption: 'Fishing boats at Westport Marina in Grays Harbor',
      author: 'Drums600',
      source: commons + 'WestportWAmarina.jpg',
      license: 'Public domain',
      licenseUrl: publicDomain,
      width: 1200,
      height: 900
    },
    facts: [
      ['Westport', 'Marine Area 2, Westport–Ocean Shores'],
      ['Ilwaco', 'Marine Area 1, near the Columbia River mouth'],
      ['Before you fish', 'Verify the area boundary, open date, depth restrictions and retention rules']
    ],
    sections: [
      {
        id: 'compare-the-fish',
        title: 'Halibut and lingcod occupy different bottom habitat',
        paragraphs: [
          'Pacific halibut are large flatfish. Both eyes are usually on the dark upper side. NOAA describes halibut as bottom-dwelling, and the International Pacific Halibut Commission describes a range of habitats across the species’ life stages. Lingcod have an elongated body, a wide mouth and sharp teeth. NOAA describes adults as commonly associated with rocky bottom.',
          'Match the trip and depth to the species you want. A boat drifting for halibut can cover different water than one fishing rocky structure for lingcod. Conditions and regulations can limit the crew’s choices. Ask what the captain expects to target and how the plan could change.'
        ],
        graphic: {
          title: 'Two fish, two sets of questions',
          items: [
            ['Pacific halibut', 'Which subarea and opening apply? Do I have the required catch record ready?'],
            ['Lingcod', 'What area and depth boundaries apply to targeting or retention on my date?'],
            [
              'Incidental rockfish',
              'Which species must go back, and what does the current rule require for release at depth?'
            ]
          ]
        },
        photo: {
          file: 'guide-pacific-halibut.webp',
          caption: 'A Pacific halibut camouflaged against the seafloor',
          author: 'NOAA Fisheries',
          source: 'https://www.fisheries.noaa.gov/species/pacific-halibut',
          license: 'Public domain',
          licenseUrl: publicDomain,
          width: 750,
          height: 500
        },
        links: [
          ['NOAA Pacific halibut profile', 'https://www.fisheries.noaa.gov/species/pacific-halibut'],
          [
            'International Pacific Halibut Commission biology guide',
            'https://www.iphc.int/research/pacific-halibut-stock-status-biology/'
          ],
          ['NOAA lingcod profile', 'https://www.fisheries.noaa.gov/species/lingcod']
        ]
      },
      {
        id: 'marine-areas',
        title: 'Westport, Ilwaco and the marine area boundary',
        paragraphs: [
          'Westport commonly serves Marine Area 2. Ilwaco is a departure point for Marine Area 1. Confirm the waters where the boat intends to fish and any marine areas you will travel through while carrying fish. A port name tells you where the day starts. The published boundaries and restrictions tell you what applies on the water.',
          'Look for separate nearshore and all-depth openings where the agency describes them. WDFW can adjust halibut seasons as quotas are reached. A lingcod or rockfish restriction may apply seaward of a line defined by coordinates. Use the published boundary and its description instead of estimating it from a depth reading.'
        ],
        links: [
          ['WDFW Area 2 map and access', westport],
          ['WDFW Area 1 map and access', ilwaco],
          ['WDFW area-by-area halibut and bottomfish rules', halibut]
        ]
      },
      {
        id: 'retention-and-release',
        title: 'Catch records, rockfish release and depth rules',
        paragraphs: [
          'Bring the required halibut catch record and know how you will use it offshore. WDFW explains the options for paper and electronic reporting. Check how to prepare the app for your trip in advance if you expect limited service. Record retained catch as the agency instructs.',
          'Rockfish may be caught while fishing for halibut or lingcod. Bringing a rockfish up from deep water can injure it as pressure changes. WDFW recommends having a descending device rigged before fishing. Read the current requirement and practice handling the device before you need to use it on a fish.'
        ],
        links: [
          ['WDFW catch record cards', catchRecord],
          [
            'WDFW rockfish handling and descending devices',
            wdfw + '/species-habitats/at-risk/species-recovery/rockfish'
          ],
          ['WDFW rockfish identification', wdfw + '/species-habitats/species/bottomfish/rockfish']
        ]
      },
      {
        id: 'trip-checklist',
        title: 'What to check before a coastal bottomfish trip',
        fieldPhotos: ['newport-halibut'],
        paragraphs: [
          'Brad’s catch pictured here came from an Oregon trip out of Newport. Use this checklist to look up the marine area and rules for your own departure point.'
        ],
        checklist: [
          'Identify the marine area and the exact subarea or depth boundaries relevant to the trip.',
          'Check the species-specific opening and any emergency changes for the date and area.',
          'Confirm legal gear, retention and possession rules, and any catch-record requirements.',
          'Review fish identification and release procedures with the crew before dropping a line.',
          'Check the boat’s expected target, weather policy and fish-cleaning arrangements before departure.'
        ],
        links: [
          ['WDFW fishing rules and emergency changes', regulations],
          ['NWS bar observations', bar]
        ]
      }
    ],
    questions: [
      [
        'Does a halibut opening also open lingcod?',
        'Check the rules for both species. WDFW sometimes ties a particular lingcod exception to an all-depth halibut opening, but the lingcod rule for your location and date controls.'
      ],
      [
        'Where can I find Westport’s current halibut dates?',
        'Use WDFW’s South Coast page from its halibut and bottomfish regulations hub. Check emergency updates as the season progresses.'
      ],
      [
        'Why would I need a descending device on a halibut trip?',
        'Rockfish caught incidentally can be injured by pressure changes. A descending device returns the fish to depth. WDFW explains how to prepare it and where the current requirements apply.'
      ]
    ]
  },
  'homes-with-boat-storage': {
    title: 'Homes With Boat & RV Storage in Southwest Washington',
    description:
      'Tour Clark County properties with a boat or RV in mind. Measure door clearance, check trailer access and shop permits, and compare nearby Columbia River launches.',
    intro:
      'A shop can look big in listing photos and still be hard to use with a trailer. Start with the rig you actually own, follow its path from the street into the bay, then confirm what the property records and restrictions allow.',
    hero: {
      file: 'community-washougal.webp',
      caption: 'A boat returning to Washougal Harbor on the Columbia River',
      author: 'Bonnie Moreland',
      source: commons + 'Washougal_Harbor,_Washington_-_Flickr_-_Bonnie_Moreland_(free_images).jpg',
      license: 'Public domain',
      licenseUrl: publicDomain,
      width: 1280,
      height: 852
    },
    facts: [
      ['Bring', 'Rig dimensions, a tape measure, a flashlight and a turning-path sketch'],
      ['Ask for', 'Permit history, title exceptions, any association rules and shop utility information'],
      ['Compare', 'Indoor storage, covered parking and the real towing route to your launch']
    ],
    sections: [
      {
        id: 'measure-the-rig',
        title: 'Measure the boat, trailer or RV before you tour',
        fieldPhotos: ['cabin-boat-trailer', 'duckworth'],
        paragraphs: [
          'Look at the two boats below. Their cabin equipment, trailer tongue and motor are good reminders that the length of the hull is only one measurement.',
          'Record travel length from the trailer coupler to its farthest rear point. Include the engine or swim platform where it actually sits in storage. Measure travel height from level ground to the highest fixed item, such as a radar dome, rooftop air conditioner, vent or rack. For width, use the widest trailer point or mirrors, whichever controls. Keep a separate measurement for the tow vehicle and trailer coupled together.',
          'Take the same measurements at the property with the door fully open. Compare the lowest opening point and the narrowest clear width. Check the door frame, tracks, opener, lights, beams and any equipment that projects into the bay. Floor-to-ceiling height and an advertised door size do not tell you the usable opening by themselves.',
          'For example, if a rig is 10 ft 8 in high and the measured opening is 10 ft 10 in, the two-inch difference on paper leaves little room for driveway slope, a threshold or a measurement error. A level-ground measurement is a starting point. Check the actual approach and leave a practical margin for your setup.'
        ],
        graphic: {
          title: 'Three measurements that decide whether it fits',
          diagram: 'storage',
          caption: 'Measure in the configuration you will actually use to enter and store the rig.',
          items: [
            ['Height', 'Ground to highest fixed equipment → lowest point under the fully open door'],
            ['Width', 'Widest trailer or mirror point → narrowest opening and any inside obstacles'],
            ['Length', 'Coupler to farthest rear point → usable bay depth with room to unhitch and walk around']
          ]
        }
      },
      {
        id: 'driveway-and-turning',
        title: 'Walk the trailer path from road to shop',
        paragraphs: [
          'Start at the public road and walk through the gate to the eventual parking spot. Check if the tow vehicle must swing into the opposite lane, whether the combination can clear posts or landscaping, and where you would straighten out before backing. A drive-through bay can save reversing, but it needs room at both ends.',
          'Look for a steep driveway crown, a dip at the road, a high threshold or a slope change at the bay. Each one can affect tail clearance or bring the rig closer to the top of the opening. Also look at surface drainage, soft shoulders and overhanging branches. If the property is a finalist, arrange a supervised fit check with permission or have a contractor evaluate the approach.'
        ],
        checklist: [
          'Measure the gate opening and the width at the tightest approach point.',
          'Sketch where the tow vehicle swings while the trailer tracks through the turn.',
          'Check where you can stage and unhitch without blocking a shared drive.',
          'Check service access, lighting, usable outlets and whether the floor stays dry.'
        ]
      },
      {
        id: 'permits-and-restrictions',
        title: 'Verify permits, easements and parking restrictions',
        paragraphs: [
          'Start by confirming the jurisdiction for the address. Clark County’s Property Information Center can identify the parcel, jurisdiction and permit records. The county says a permit is required to build a garage or shop in its urban and rural areas, including pole buildings. Inside a city, contact the city’s permitting office for its rules. Ask about permit status and final inspections for the existing structure and later additions.',
          'If you want to build or expand, ask the permitting office about setbacks, easements, drain fields and environmental constraints for that parcel. Ask for recorded plats, easements and association documents, then verify whether they affect outdoor storage, screening, driveway use or access. If the listing says “water access,” ask which rights transfer, who maintains the access and whether motorized launching is included.'
        ],
        links: [
          ['Clark County building FAQs', clark + '/building-faqs'],
          ['Clark County property research and records', clark + '/property-research-and-records'],
          ['Where to verify Clark County permit status', clark + '/permit-status']
        ]
      },
      {
        id: 'launch-access',
        title: 'Compare the tow to Marine Park and Parker’s Landing',
        paragraphs: [
          'The City of Vancouver operates a boat launch at Marine Park on Southeast Columbia Way. The Port of Camas-Washougal operates the public launch at Parker’s Landing Marina, farther upriver. For a west-side search, use the nearest public ramp suitable for your rig as the starting point for comparison instead of assuming that the closest patch of riverbank is usable.',
          'Drive the route at the hour you normally leave. Check turns and grades with a trailer in mind, then look at trailer parking, launch fees, hours and how the ramp operates in changing conditions. A home a little farther from the water can work better if its driveway is easy to use and the tow to your usual ramp is predictable.'
        ],
        graphic: {
          title: 'Two public launches to compare from a property',
          caption:
            'Confirm hours, parking or launch fees and any temporary restrictions with the operator before touring or towing.',
          items: [
            [
              'Marine Park · Vancouver',
              'The City of Vancouver’s launch on Southeast Columbia Way. Check the city’s launch parking information.'
            ],
            [
              'Parker’s Landing · Washougal',
              'A four-lane launch at the Port of Camas-Washougal’s marina. Check the port’s launch permit information.'
            ],
            [
              'Compare from the driveway',
              'Drive the route at your normal departure time and check tight turns, ramp staging and trailer parking.'
            ]
          ]
        },
        links: [
          ['City of Vancouver Marine Park', launchVancouver],
          ['Port of Camas-Washougal public ramp', launchWashougal],
          ['Washington State Parks launch directory', 'https://parks.wa.gov/boat-launch-sites']
        ]
      }
    ],
    questions: [
      [
        'What should I search for in a listing?',
        'Try shop, detached garage, RV bay, covered RV parking and acreage. Treat the result as a lead. Ask for the opening height, clear width, bay depth and a photograph of the driveway approach.'
      ],
      [
        'Does “RV parking” mean indoor storage?',
        'The listing could describe a pad, covered parking or an enclosed bay. Ask what is included and verify the dimensions, surface and any restrictions before counting it as a fit.'
      ],
      [
        'Where do I check whether an existing shop was permitted?',
        'Use the Clark County Property Information Center to confirm the jurisdiction and look up permits. Follow up with the county or city office responsible for the site if a record is missing or the scope differs from what you see.'
      ]
    ]
  }
};
