export const homeownerSlug = 'resources/battle-ground-homeowner-guide';
export const homeownerPath = '/' + homeownerSlug + '/';

const title = 'I built my home in Battle Ground';
const intro =
  'Building my own home here gave me a personal stake in the questions I used to see on Clark County plans. If you and I were walking a place together, I’d start at the road. There’s a lot to learn before we ever open the front door.';
const hero = {
  file: 'brad-hazen-portrait-800.webp',
  caption: 'Brad Hazen, Battle Ground homeowner and real estate broker',
  width: 800,
  height: 800
};
export const homeownerPage = {
  slug: homeownerSlug,
  title,
  intro,
  socialPhoto: hero,
  guideLabel: 'A homeowner’s guide · Battle Ground, Washington',
  guide: {
    title,
    intro,
    hero,
    byline: 'Brad Hazen',
    reviewedOn: '2026-12-09',
    description:
      'Brad Hazen built his own home in Battle Ground. Walk a Clark County property with him and learn what to check about water, access, permits and upkeep.',
    jump: ['start-at-the-road', 'Walk the property with me'],
    related: [
      ['communities/battle-ground/', 'Explore the Battle Ground area'],
      ['buyer-checklist/', 'Take your questions to a showing'],
      ['contact/#inquiry', 'Ask me about a property']
    ],
    facts: [
      ['Before the visit', 'Bring the listing, the parcel number and one thing you hope to do with the land.'],
      ['On the walk', 'Start at the road. Follow the driveway and look for where rainwater goes.'],
      ['Back at home', 'Match what you saw to the records. Write down who can answer what’s still open.']
    ],
    sections: [
      {
        id: 'start-at-the-road',
        title: 'Start where the driveway meets the road',
        paragraphs: [
          'I spent more than 22 years as a Clark County review engineer and have more than 22 years of land surveying experience. A line across a drawing might indicate access. Standing in the driveway, you’ll have different questions. Can two cars pass? Who orders gravel? If a delivery truck needs to turn around, whose ground is it using?',
          'Picture coming home in the dark with a car behind you while someone is opening the gate. Walk that stretch. If neighbors share it, ask the seller for the recorded easement and any road maintenance agreement. Have the title company identify the recorded documents and take questions about their meaning to a real estate attorney.',
          'When a fence, driveway or future shop would sit close to a line, ask a licensed land surveyor to locate that line. The county map is handy for finding a parcel, but a line on your phone can’t settle where the fence belongs.'
        ],
        links: [
          [
            'Find plats, surveys and recorded property documents',
            'https://clark.wa.gov/community-development/property-research-and-records'
          ],
          ['Read the county map’s boundary guidance', 'https://gis.clark.wa.gov/mapsonline/']
        ]
      },
      {
        id: 'follow-the-rain',
        title: 'Come back after a good rain',
        paragraphs: [
          'A sunny showing tells you where you’d put the picnic table. For the next visit, I’d bring a jacket. From the driveway, trace the low ground past the garage and along the house. Where does each downspout empty? Is there a water mark on the garage slab or a strip of fresh gravel across an otherwise worn drive?',
          'Ask the owner, “When we get a few wet days in a row, where does the water sit?” If you see staining or smell dampness indoors, show the exact spot to your inspector. A photograph and a date are more useful than trying to diagnose the cause on a walk-through.',
          'Put insurance on the same list. Washington’s insurance commissioner explains that a typical homeowners policy excludes flood damage. Ask an insurance agent to price coverage for this address early enough for you to use the answer.'
        ],
        links: [
          [
            'Find the right city or county contact for drainage concerns',
            'https://clark.wa.gov/public-works/report-stormwater-erosion-or-drainage-concerns'
          ],
          [
            'Washington’s guide to flood insurance',
            'https://www.insurance.wa.gov/insurance-resources/natural-disasters/disaster-preparedness/flood-insurance'
          ]
        ]
      },
      {
        id: 'water-and-wastewater',
        title: 'Find out what happens when you turn on the tap',
        paragraphs: [
          'Two homes with Battle Ground mailing addresses can come with very different maintenance lists. Ask separately who supplies the drinking water and where wastewater goes. At a home on public service, ask the providers to confirm service to the address and ask the seller for a typical winter and summer bill.',
          'At a home on a private well, ask for the most recent lab report and the date it was collected. Washington’s Department of Health recommends testing private wells each year for nitrate and coliform bacteria. If it’s a shared well, ask who arranges testing and how the households divide repair costs.',
          'For septic, open the Environmental tab in the county Property Information Center. Look for the as-built drawing showing where the system was installed, then ask for the latest inspection and service records. Lay that drawing beside your plan for a shop or extra parking. Have Public Health or a qualified septic professional check the drainfield and reserve area before you commit to that spot.'
        ],
        links: [
          [
            'Find Clark County septic drawings and inspection records',
            'https://clark.wa.gov/public-health/site-septic-systems'
          ],
          [
            'Washington guidance on testing a private well',
            'https://doh.wa.gov/community-and-environment/drinking-water/contaminants/testing-your-water'
          ]
        ]
      },
      {
        id: 'room-to-build',
        title: 'Take the shop you want back to the map',
        paragraphs: [
          'Say you love the house, but the reason you’d buy it is the flat patch behind the garage. Sketch the shop footprint, the driveway to it and the room you need to turn a trailer. Take that sketch and the parcel number to the planning counter. You’ll get a more useful conversation than asking whether the lot is “big enough.”',
          'First confirm who has jurisdiction. The City of Battle Ground points out that a Battle Ground mailing address can fall outside city limits. Start with the parcel record, then ask the right office about setbacks, lot coverage and what permits your project would need. If there’s a creek or wet ground nearby, ask what review or field work the site may need before relying on a map.',
          'For a shop or addition that’s already there, request the permit number and ask the issuing office whether final inspections were recorded. If an older file is missing online, ask for a records search. Save the answer alongside the plans.'
        ],
        links: [
          [
            'Battle Ground residential building and jurisdiction guide',
            'https://www.cityofbg.org/957/Residential-Building-Information'
          ],
          ['Find Clark County permits and their status', 'https://clark.wa.gov/community-development/permit-status'],
          [
            'Clark County wetland and habitat questions',
            'https://clark.wa.gov/community-development/wetland-and-habitat-faqs'
          ]
        ]
      },
      {
        id: 'compare-bids',
        title: 'Price the work between the road and the house',
        paragraphs: [
          'If you’re comparing bare land with an existing house, put the driveway, utility connections, drainage work and site preparation on their own lines. A lower land price can look different once you know what it takes to get a truck, water and power to the spot where you want to build.',
          'Give contractors the same sketch and ask each to mark what’s included. If one driveway bid includes excavation, rock, drainage and haul-off and another just says “install driveway,” you still have a question, even after you have two prices. Ask who handles permits, what might change the price and how changes will be approved in writing.'
        ],
        links: [
          [
            'Check a Washington contractor and compare written bids',
            'https://lni.wa.gov/licensing-permits/contractors/hiring-a-contractor/'
          ]
        ]
      },
      {
        id: 'first-year',
        title: 'Keep a house file through your first wet season',
        paragraphs: [
          'Start one folder that somebody else in the household could use. Put the address and parcel number at the top. Include the providers’ numbers, photos of the water shutoff location, permits, inspection reports and dated service receipts. If a repair comes up in January, you’ll know where to find the person who worked on it.'
        ],
        graphic: {
          title: 'Three times to open that folder',
          items: [
            [
              'At move-in',
              'Locate the shutoff with someone who knows the house. Ask for manuals, warranties and the last service date for each major system.'
            ],
            [
              'After the first hard rain',
              'From ground level, revisit the driveway, garage threshold and downspout outlets. Date any photos and follow up on changes.'
            ],
            [
              'Before the next project',
              'Pull the drawings and service records. Check the site and permit questions before paying for materials or booking a crew.'
            ]
          ]
        }
      }
    ],
    questions: [
      [
        'What if I’m buying a house in town on public utilities?',
        'Start with the providers, permit history and what you can see after rain. You can skip the private well and septic checks once you’ve confirmed both services for that address.'
      ],
      [
        'What if the shop is the whole reason I want the place?',
        'Make that your first conversation. Bring the shop dimensions and intended use to planning, and ask what they can confirm now and what needs a formal review. Work with your broker on timing before making a purchase decision.'
      ],
      [
        'What can I bring you before a showing?',
        'Send me the listing link and finish this sentence. “This place works for me if I can…” If the answer is park a boat, build a shop or share the driveway with family, we’ll know where to start walking.'
      ]
    ]
  }
};
