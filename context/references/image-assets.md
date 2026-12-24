# Website imagery


## Guides & Tools cards

The resources page uses Brad’s supplied home and boat photographs, a credited derivative of Steve Morgan’s Grant Street Pier photograph, and seven locally hosted WebP derivatives of Pexels photographs. The per-card source and photographer are in `scripts/resource-photos.mjs` and the visible Photography credits section. The house on the featured-properties card is an example.

## Current local community photos

All six community cards and guide headers use `src/assets/community-*.webp`, with metadata in `src/community-photos.json`. The build uses the credited community photography in place of legacy illustrative image fields in `src/content.json`. Public credits include source, author, license, capture date and resizing/display crop. CC BY-SA adaptations retain their source license. Do not remove attribution or substitute an unrelated town. Dates range from 2005 to 2026; these are not current listing photos. Brush Prairie uses its actual post office; Battle Ground uses the nearby state park, identified as such.

Verify location and commercial reuse rights, preserve provenance and optimize within the asset budget. As of December 12, 2026 no generated image renders on a public page; the generated files stay in `src/assets/` as unused history. Do not reintroduce them.

### Additional community photos

| Source | Photographer | License |
| --- | --- | --- |
| [Marshall House](https://commons.wikimedia.org/wiki/File:The_Marshall_House-1.jpg) | Visitor7 | CC BY-SA 3.0 |
| [Lacamas Lake Trail](https://commons.wikimedia.org/wiki/File:Lacamas_Lake_Trail,_Camas,_United_States_(Unsplash).jpg) | Jake Melara | CC0 1.0 |
| [Cedar Creek Grist Mill](https://commons.wikimedia.org/wiki/File:Cedar_Creek_Grist_Mill_-_Clark_County_WA.jpg) | Robert Gaskin | CC BY 2.0 |

Responsive variants use a 640-pixel long edge. The original license continues to apply to each adaptation.

## Original illustrative assets (historical provenance)

Created October 10, 2026 using the built-in image generation tool. These six original scenes were generated from text prompts without the Realty Pro photographs as reference inputs. They are illustrative Pacific Northwest settings, not actual listings or photographs of named communities.

The original reference photographs and three-company branding strip were excluded from that release. The original generated PNG files remain in scratch; only optimized WebP derivatives are shipped.

## Realty Pro brokerage artwork

The gold four-square Realty Pro, Inc. mark was visually matched to Brad’s supplied business card from October 10. The image file `src/assets/realty-pro-inc.png` isolates that single mark from the brokerage’s transparent horizontal artwork listed as `brand.png` in `docs/REFERENCE_ASSETS.json`. The artwork keeps its original proportions and colors. The West and Oregon marks belong to different entities and are excluded. Separate written brokerage brand guidelines have not been supplied. The MLS artwork on the listing cards continues to come from the listing provider.

## Asset paths and usage

| Project path | Source scene | Dimensions | Bytes |
| --- | --- | --- | --- |
| `src/assets/river-hero.webp` | river-hero | 1600 × 900 | 199,026 |
| `src/assets/river-hero-mobile.webp` | river-hero | 768 × 432 | 55,906 |
| `src/assets/guide-waterfront.webp` | river-hero | 600 × 338 | 35,946 |
| `src/assets/neighborhood-background.webp` | neighborhood-background | 1600 × 900 | 314,628 |
| `src/assets/guide-neighborhood.webp` | neighborhood-background | 600 × 338 | 57,592 |
| `src/assets/seller-thumbnail.webp` | neighborhood-background | 240 × 135 | 10,412 |
| `src/assets/home-contact.webp` | home-contact | 1200 × 675 | 164,558 |
| `src/assets/guide-home.webp` | home-contact | 600 × 338 | 53,046 |
| `src/assets/assessment-thumbnail.webp` | home-contact | 240 × 135 | 10,326 |
| `src/assets/woodland-trail.webp` | woodland-trail | 1000 × 563 | 184,550 |
| `src/assets/guide-trail.webp` | woodland-trail | 600 × 338 | 71,420 |
| `src/assets/prairie-home.webp` | prairie-home | 1000 × 563 | 142,130 |
| `src/assets/guide-prairie.webp` | prairie-home | 600 × 338 | 53,226 |
| `src/assets/buyer-thumbnail.webp` | prairie-home | 240 × 135 | 8,974 |
| `src/assets/riverwalk.webp` | riverwalk | 1000 × 563 | 156,482 |
| `src/assets/guide-riverwalk.webp` | riverwalk | 600 × 338 | 59,648 |

Hero variants serve the home page and inner-page headers; the neighborhood and porch images serve background sections. Old guide images remain source assets but no longer serve the six community cards or guide headers. Thumbnail images serve the three buying/selling/assessment circles. The public captions distinguish illustrative imagery from actual properties and places.

## Generation prompts

### river-hero

Use case: photorealistic-natural. Asset: wide 16:9 website hero for a Pacific Northwest real estate broker. Create an original realistic editorial landscape photograph of a broad calm Pacific Northwest river, a quiet public waterfront promenade with native grasses and trees along the left foreground, distant evergreen hills across the water, subtle modern low-rise homes far to one side. Warm early-evening light, soft blue sky, natural colors, inviting and credible, fine photographic textures. Wide horizontal composition with uncluttered river and sky in the central area for white website heading overlay. No recognizable landmark, no sail-shaped sculpture, no bridge as the main subject. No text, logos, watermarks, signs, people or property advertising. This is illustrative scenery, not an actual listing.

### neighborhood-background

Use case: photorealistic-natural. Asset: wide 16:9 background for a Pacific Northwest real estate website. Original realistic editorial photograph of a quiet residential street with modest well-maintained Northwest craftsman homes, mature maples and evergreen trees, planted front yards and soft sidewalks. Slightly elevated eye-level wide view, natural afternoon light, warm welcoming atmosphere, softly detailed center that can sit behind website cards. Architecture believable and varied, no oversized luxury mansions, no identifiable street or recognizable landmark, no visible residents, license plates, text, logos, signs or watermarks. Illustrative neighborhood, not a listing.

### home-contact

Use case: photorealistic-natural. Asset: wide 16:9 contact-section background for a Northwest real estate broker. Original realistic editorial photograph of the front porch and inviting entry of a tasteful Pacific Northwest craftsman house with cream siding, warm wooden front door, charcoal trim, leafy planted garden and simple stone path. Place the porch and door on the left half; right half softer garden/cream siding suitable under website text and a pale overlay. Gentle natural morning light, believable materials and proportions, no people, no house number, no text, branding, watermark, signs or recognizable address. Illustrative house, not a property listing.

### woodland-trail

Use case: photorealistic-natural. Asset: wide 16:9 illustrative Pacific Northwest community-guide photo. Original editorial photograph of a peaceful walking trail curving through a green lakeside park, tall Douglas firs, fern understory, natural wood bench and glints of water through the trees. Lush believable Northwest environment, soft bright overcast daylight, natural restrained greens and warm earth tones. Ground-level wide composition, no people, no specific recognizable landmark, no signs or text, no logos or watermark. Not a specific town or property listing.

### prairie-home

Use case: photorealistic-natural. Asset: wide 16:9 illustrative Pacific Northwest community-guide photo. Original editorial photograph of a modest beautifully cared-for Northwest country home beside an open grassy meadow, timber porch, garden, gravel drive, tall evergreen trees along the back boundary, soft wooded foothills beyond. Natural late afternoon light, warm inviting realistic materials, tasteful rather than lavish. Wide horizontal view with believable building proportions. No people, no recognizable actual property, no street number, logos, signs, text or watermarks. This is an illustrative scene, not a property listing.

### riverwalk

Use case: photorealistic-natural. Asset: wide 16:9 illustrative Pacific Northwest community-guide photo. Original editorial photograph of a quiet gravel riverside trail and a simple wooden viewing deck beside a river, natural reeds and deciduous trees in the foreground, evergreen foothills on the opposite bank, open blue-gray sky. Soft summer morning light, natural calm blue-green palette, realistic photographic texture, welcoming public outdoors feel. Wide horizontal framing. No people, recognizable landmark, bridge, signs, text, logos or watermarks. Not a specific town or property listing.

## User-supplied Brad Hazen headshot — October 11, 2026

Source: hf_20261012_030147_4f524d66-aef3-4b04-994c-2da25a463fe1(1).png, supplied by the user for Brad’s website. The original 2048px square image is unchanged. The website ships 400px (22,340 bytes) and 800px (70,388 bytes) WebP copies, preserving the full framing without retouching. Both homepage and Meet Brad use the same responsive image markup with a descriptive alternative text and explicit dimensions. This asset is distinct from the generated scenic illustrations above.

## Heading font

`src/assets/montserrat-latin.woff2` (12 KB) is a Latin subset of Montserrat Medium (SIL Open Font License 1.1; the license text is kept in the font's name table). The 243 KB original is kept at `docs/source-assets/Montserrat-Medium.ttf` and is not shipped. The subset covers Basic Latin, Latin-1, common typographic punctuation (– — ‘ ’ “ ” • …) and the arrows ← → ↗ the site uses; any other character in a heading falls back to the system font. To regenerate after adding characters, subset the original with fontTools (`pyftsubset` or `fontTools.subset`) keeping the `kern`, `liga`, `locl`, `mark`, `mkmk`, `ccmp` and `calt` features, output flavor `woff2`, and keep the name table IDs 0-6, 13 and 14.

## Columbia River sunrise photograph — December 9, 2026

The outdoor homepage, fishing overview and boat storage guide use Jeff Hollett’s January 11, 2023 photograph of the Columbia River and Mount Hood from Vancouver, Washington. [Original photograph and authorship](https://commons.wikimedia.org/wiki/File:Sunrise_at_Columbia_River_in_WA_-_52621439612.jpg). [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The 1700 × 1000 desktop and 760 × 850 mobile variants are cropped, resized, converted to WebP and credited in the hero. Brad’s marketing-plan illustrations were used as design references.

## Fishing guide photographs — December 9, 2026

The guide cards and articles use public-domain photographs resized for the site and cropped in the card display. Each article credits its photograph.

- `fishing-chinook.webp` shows fall Chinook underwater. Ryan Hagerty, U.S. Fish & Wildlife Service. [Source and license](https://commons.wikimedia.org/wiki/File:Chinook_Salmon.jpg).
- `fishing-albacore.webp` shows hooked albacore near the surface. NOAA FishWatch. [Source and license](https://commons.wikimedia.org/wiki/File:Hooked_albacore_tuna.jpg).
- `fishing-lingcod.webp` shows a close-up of a lingcod. NOAA Fisheries. [Source and license](https://commons.wikimedia.org/wiki/File:Lingcod_closeup.jpg).

The expanded guides additionally use the following resized WebP adaptations, credited in their captions. Creative Commons adaptations retain their original licenses.

- `guide-baker-bay.webp` shows Baker Bay near Chinook and Ilwaco, photographed by Tedder, CC BY-SA 4.0. [Source and license](https://commons.wikimedia.org/wiki/File:Baker_Bay_-_Columbia_River.jpg).
- `guide-westport-fishing-boat.webp` shows the fishing boat Patriot off Westport, photographed by Joe Mabel, CC BY-SA 4.0. [Source and license](https://commons.wikimedia.org/wiki/File:Westport,_WA_-_fishing_boat_%27Patriot%27.jpg).
- `guide-westport-marina.webp` shows Westport Marina, photographed by Drums600 and released into the public domain. [Source and license](https://commons.wikimedia.org/wiki/File:WestportWAmarina.jpg).
- `guide-pacific-halibut.webp` shows a Pacific halibut on the seafloor. NOAA Fisheries, public domain. [Source](https://www.fisheries.noaa.gov/species/pacific-halibut).

The property guide reuses the existing credited Washougal Harbor photo. Its clearance diagram and the fishing comparison graphics are HTML and CSS.

## Full-bleed service page photographs

The buyer page uses [a Columbia River Gorge sunset by the Forest Service Pacific Northwest Region](https://commons.wikimedia.org/wiki/File:Columbia_River_Gorge_NSA,_sunset_Columbia_Gorge.jpg). The seller page uses [Bonnie Moreland’s Washougal Harbor photograph](https://commons.wikimedia.org/wiki/File:Washougal_Harbor,_Washington_-_Flickr_-_Bonnie_Moreland_(free_images).jpg). Both sources mark their work as public domain. The valuation page uses [Grant House on Officers Row by Visitor7](https://commons.wikimedia.org/wiki/File:The_Grant_House-3.jpg) under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The Grant House derivatives keep that license. Images are real regional scenes. None is presented as Brad’s home, a listing or a comparable sale. Desktop and mobile WebP derivatives use distinct crops from the source photographs. The location, linked photographer credit, license and crop notice are available with the image on each page.

## Brad's photos upscaled — December 23, 2026

Eleven of Brad's photos (all but `brad-buoy-10-marina.webp`) arrived at 450 × 600 or 600 × 450. They ship at twice that size, made with Real-ESRGAN `realesrgan-x4plus` run locally, scaled from 4x to 2x and blended 70/30 with a plain Lanczos resize to keep faces and texture natural. Framing is unchanged. The detail added is reconstructed by the model, not recovered from the camera; if Brad sends full-size originals, use those instead.
