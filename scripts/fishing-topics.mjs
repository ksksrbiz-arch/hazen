const publicDomain = 'https://creativecommons.org/publicdomain/mark/1.0/';

export const fishingTopics = [
  {
    id: 'columbia-river-salmon',
    title: 'Columbia River Salmon Fishing',
    label: 'Lower Columbia River',
    summary: 'Compare spring Chinook, fall salmon runs and the Buoy 10 fishery.',
    photoSection: 'runs-and-identification',
    photo: {
      file: 'fishing-chinook.webp',
      caption: 'Fall Chinook salmon underwater',
      author: 'Ryan Hagerty / USFWS',
      date: '2019-05-27',
      source: 'https://commons.wikimedia.org/wiki/File:Chinook_Salmon.jpg',
      license: 'Public domain',
      licenseUrl: publicDomain,
      width: 1200,
      height: 800
    }
  },
  {
    id: 'pacific-ocean-tuna',
    title: 'Pacific Albacore Tuna Fishing',
    label: 'Offshore Pacific',
    summary: 'Compare Westport and Ilwaco and plan a first offshore tuna trip.',
    photoSection: 'how-a-tuna-trip-works',
    photo: {
      file: 'fishing-albacore.webp',
      caption: 'A hooked albacore tuna at the surface',
      author: 'NOAA FishWatch',
      date: '2007-04-12',
      source: 'https://commons.wikimedia.org/wiki/File:Hooked_albacore_tuna.jpg',
      license: 'Public domain',
      licenseUrl: publicDomain,
      width: 600,
      height: 447
    }
  },
  {
    id: 'halibut-and-lingcod',
    title: 'Halibut & Lingcod Fishing',
    label: 'Washington Coast',
    summary: 'Compare coastal fisheries, marine areas and retention rules.',
    photoSection: 'retention-and-release',
    photo: {
      file: 'fishing-lingcod.webp',
      caption: 'Close-up of a lingcod',
      author: 'NOAA Fisheries',
      source: 'https://commons.wikimedia.org/wiki/File:Lingcod_closeup.jpg',
      license: 'Public domain',
      licenseUrl: publicDomain,
      width: 900,
      height: 596
    }
  }
];
