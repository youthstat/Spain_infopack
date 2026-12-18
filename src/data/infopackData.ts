import type {
  AirportRoute,
  CountryCohort,
  CulturalPhoto,
  ExploreSpot,
  FaqItem,
  GoalItem,
  NavItem,
  OutcomeItem,
  PackingItem,
  TeamContact,
} from '../types/infopack';

const BASE = import.meta.env.BASE_URL;

export const ASSETS = {
  heroCover: `${BASE}assets/aistudio/hero_cover_fast.webp`,
  erasmusLogo: `${BASE}assets/aistudio/erasmus_logo.webp`,
  logoMegaphone: `${BASE}assets/aistudio/logo_megaphone_transparent.webp`,
  logoWordmark: `${BASE}assets/aistudio/logo_wordmark.webp`,
  aboutVillage: `${BASE}assets/aistudio/about_village.webp`,
  megaphoneSticker: `${BASE}assets/aistudio/megaphone_hand_sticker.webp`,
  megaphoneAudio: `${BASE}assets/aistudio/Voices_in_Action_rally_a06f6786.mp3`,
  outcomesPuzzleBody: `${BASE}assets/aistudio/outcomes_puzzle_body.webp`,
  outcomesPuzzleHand: `${BASE}assets/aistudio/outcomes_puzzle_hand.webp`,
  goalsHalftoneFace: `${BASE}assets/aistudio/goals_halftone_face.webp`,
  andalusiaMap: `${BASE}assets/aistudio/andalusia_map_hd.webp`,
  cienCanosEntrance: `${BASE}assets/aistudio/cien_canos_entrance.webp`,
  cienCanosPool: `${BASE}assets/aistudio/cien_canos_pool.webp`,
  cienCanosRoom: `${BASE}assets/aistudio/cien_canos_room.webp`,
  cienCanosView: `${BASE}assets/aistudio/cien_canos_view.webp`,
  stickerEs: `${BASE}assets/aistudio/sticker_es.webp`,
  stickerRo: `${BASE}assets/aistudio/sticker_ro.webp`,
  stickerUa: `${BASE}assets/aistudio/sticker_ua.webp`,
  stickerGe: `${BASE}assets/aistudio/sticker_ge.webp`,
  stickerPl: `${BASE}assets/aistudio/sticker_pl.webp`,
  stickerJo: `${BASE}assets/aistudio/sticker_jo.webp`,
  culturalDance: `${BASE}assets/aistudio/cultural_dance.webp`,
  culturalSpanishTable: `${BASE}assets/aistudio/cultural_spanish_table.webp`,
  culturalUkrainianTreats: `${BASE}assets/aistudio/cultural_ukrainian_treats.webp`,
  culturalBuffet: `${BASE}assets/aistudio/cultural_buffet.webp`,
  culturalHeritage: `${BASE}assets/aistudio/cultural_heritage.webp`,
  culturalMoldovaTable: `${BASE}assets/aistudio/cultural_moldova_table.webp`,
  culturalUkrainianNight: `${BASE}assets/aistudio/cultural_ukrainian_night.webp`,
  goodToKnowSticker: `${BASE}assets/aistudio/good_to_know_hand_sticker.webp`,
  placeMalaga: `${BASE}assets/aistudio/place_malaga.webp`,
  placeCaminito: `${BASE}assets/aistudio/place_caminito.webp`,
  placeRonda: `${BASE}assets/aistudio/place_ronda.webp`,
  placeGranada: `${BASE}assets/aistudio/place_granada.webp`,
  placeNerja: `${BASE}assets/aistudio/place_nerja.webp`,
  placeMaroCoves: `${BASE}assets/aistudio/place_maro_coves.webp`,
  stickerPlane: `${BASE}assets/aistudio/sticker_plane.webp`,
  stickerPassport: `${BASE}assets/aistudio/sticker_passport.webp`,
  stickerAgpBoard: `${BASE}assets/aistudio/sticker_agp_board.webp`,
  stickerBus: `${BASE}assets/aistudio/sticker_bus.webp`,
  stickerMapRoute: `${BASE}assets/aistudio/sticker_map_route.webp`,
  stickerMalagaTag: `${BASE}assets/aistudio/sticker_malaga_tag.webp`,
  stickerRedBurst: `${BASE}assets/aistudio/sticker_red_burst.webp`,
  stickerMeals: `${BASE}assets/aistudio/sticker_meals.webp`,
  stickerRoomKey: `${BASE}assets/aistudio/sticker_room_key.webp`,
  stickerHostelVilla: `${BASE}assets/aistudio/sticker_hostel_villa.webp`,
  stickerHostelSign: `${BASE}assets/aistudio/sticker_hostel_sign.webp`,
  stickerBunkBed: `${BASE}assets/aistudio/sticker_bunk_bed.webp`,
  stickerWifi: `${BASE}assets/aistudio/sticker_wifi.webp`,
  stickerWindowView: `${BASE}assets/aistudio/sticker_window_view.webp`,
  stickerSignpost: `${BASE}assets/aistudio/sticker_signpost.webp`,
  stickerMapPin: `${BASE}assets/aistudio/sticker_map_pin.webp`,
  malagaRouteMap: `${BASE}assets/aistudio/malaga_route_map.webp`,
  malagaRouteMapCompact: `${BASE}assets/aistudio/malaga_route_map_compact.webp`,
  malagaRouteMapDetailed: `${BASE}assets/aistudio/malaga_route_map_detailed.webp`,
  malagaHostelCloseup: `${BASE}assets/aistudio/malaga_hostel_closeup.webp`,
  stickerSuitcaseClosed: `${BASE}assets/aistudio/sticker_suitcase_closed.webp`,
  stickerSuitcaseEmpty: `${BASE}assets/aistudio/sticker_suitcase_empty.webp`,
  stickerSuitcaseBoots: `${BASE}assets/aistudio/sticker_suitcase_boots.webp`,
  stickerSuitcaseKit: `${BASE}assets/aistudio/sticker_suitcase_kit.webp`,
  stickerSuitcaseBottle: `${BASE}assets/aistudio/sticker_suitcase_bottle.webp`,
  stickerSuitcaseDocs: `${BASE}assets/aistudio/sticker_suitcase_docs.webp`,
  stickerSuitcaseFull: `${BASE}assets/aistudio/sticker_suitcase_full.webp`,
  stickerPackBoots: `${BASE}assets/aistudio/sticker_pack_boots.webp`,
  stickerPackMedkit: `${BASE}assets/aistudio/sticker_pack_medkit.webp`,
  stickerPackBottle: `${BASE}assets/aistudio/sticker_pack_bottle.webp`,
  stickerPackTicket: `${BASE}assets/aistudio/sticker_pack_ticket.webp`,
  stickerPackPassport: `${BASE}assets/aistudio/sticker_pack_passport.webp`,
  stickerPackClothes: `${BASE}assets/aistudio/sticker_pack_clothes.webp`,
  stickerPackStar: `${BASE}assets/aistudio/sticker_pack_star.webp`,
  stickerPackClock: `${BASE}assets/aistudio/sticker_pack_clock.webp`,
  stickerPackCamera: `${BASE}assets/aistudio/sticker_pack_camera.webp`,
  stickerPackCassette: `${BASE}assets/aistudio/sticker_pack_cassette.webp`,
  stickerPackGift: `${BASE}assets/aistudio/sticker_pack_gift.webp`,
  stickerQuestionMark: `${BASE}assets/aistudio/sticker_question_mark.webp`,
} as const;

export const VENUE_NAME = 'Albergue Cien Canos';
export const VENUE_TOWN = 'Villanueva del Trabuco, Malaga Province';
export const VENUE_ADDRESS = 'Calle Almendros n. 1, Villanueva del Trabuco 29313';
export const VENUE_MAPS_URL = 'https://maps.app.goo.gl/XqsVLXaLGCotuEpp8';
export const VENUE_WEBSITE_URL = 'https://www.airpaz.com/es/hotel/albergue-cien-canos.4662547';
export const ALSA_BUS_URL = 'https://www.alsa.com/en/';

export const VENUE_FACILITIES = [
  'On-site restaurant & dining',
  'Outdoor swimming pool',
  'Wi-Fi internet access',
  'Local town market nearby',
] as const;

export const VENUE_COORDS = {
  name: 'Albergue Cien Canos',
  town: 'Villanueva del Trabuco',
  origXPercent: 50.6,
  origYPercent: 50.5,
};

export const VENUE_PHOTOS = [
  {
    id: 'venue-entrance',
    src: ASSETS.cienCanosEntrance,
    alt: 'Courtyard and main entrance of Albergue Cien Canos with colorful murals and shade trees',
    caption: 'Courtyard & Main Entrance',
  },
  {
    id: 'venue-pool',
    src: ASSETS.cienCanosPool,
    alt: 'Outdoor swimming pool and main residential building of Albergue Cien Canos backed by Andalusian mountains',
    caption: 'Main Building, Grounds & Swimming Pool',
  },
  {
    id: 'venue-room',
    src: ASSETS.cienCanosRoom,
    alt: 'Shared bunk bedroom with double sinks and storage cabinets inside Albergue Cien Canos',
    caption: 'Shared Participant Room & Twin Sinks',
  },
  {
    id: 'venue-view',
    src: ASSETS.cienCanosView,
    alt: 'Hilltop view from the venue window looking down over Villanueva del Trabuco and olive groves',
    caption: 'View Overlooking Villanueva del Trabuco',
  },
] as const;

export const CULTURAL_PHOTOS: CulturalPhoto[] = [
  {
    id: 'cultural-moldova-table',
    src: ASSETS.culturalMoldovaTable,
    alt: 'Cultural evening tasting table draped in a national flag with traditional bread, chocolates, and regional wine',
    caption: 'National Flag Table, Bread & Regional Wine',
    objectPosition: 'center 55%',
  },
  {
    id: 'cultural-dance',
    src: ASSETS.culturalDance,
    alt: 'Young participants holding hands in a traditional circle dance during an Erasmus+ cultural evening',
    caption: 'Traditional Circle Dance & Shared Rhythm',
    objectPosition: 'center 28%',
  },
  {
    id: 'cultural-spanish-table',
    src: ASSETS.culturalSpanishTable,
    alt: 'Long wooden table filled with Spanish tortilla, cured jamon toast, cheeses, and olives at cultural night',
    caption: 'Regional Dishes & Shared Food Table',
    objectPosition: 'center 58%',
  },
  {
    id: 'cultural-sweets',
    src: ASSETS.culturalUkrainianTreats,
    alt: 'Cultural evening tasting table laid over a blue and yellow flag with traditional sweets and Carpathian herbal tea',
    caption: 'Sweets, Herbal Teas & National Flavours',
    objectPosition: 'center 55%',
  },
  {
    id: 'cultural-buffet',
    src: ASSETS.culturalBuffet,
    alt: 'Participants gathered around a shared cultural evening food spread in front of a world map',
    caption: 'Shared Flavors & Community Table',
    objectPosition: 'center 32%',
  },
  {
    id: 'cultural-heritage',
    src: ASSETS.culturalHeritage,
    alt: 'Participants in traditional attire presenting homemade sweets and heritage drinks at cultural night',
    caption: 'Local Treats, Stories & Traditions',
    objectPosition: 'center 32%',
  },
  {
    id: 'cultural-ukrainian-night',
    src: ASSETS.culturalUkrainianNight,
    alt: 'Cultural evening spread on an embroidered traditional cloth with sweets, snacks, and keepsakes',
    caption: 'Embroidered Cloth, Traditional Sweets & Drinks',
    objectPosition: 'center 52%',
  },
];

export const SOUVENIR_EXAMPLES = [
  {
    code: 'ES',
    country: 'Spain',
    label: 'Fan, Figurine & Keychain',
    image: ASSETS.stickerEs,
  },
  {
    code: 'RO',
    country: 'Romania',
    label: 'Folk Craft & Ceramics',
    image: ASSETS.stickerRo,
  },
  {
    code: 'UA',
    country: 'Heritage Craft',
    label: 'Handpainted Egg & Charm',
    image: ASSETS.stickerUa,
  },
  {
    code: 'GE',
    country: 'Regional Craft',
    label: 'Clay Vessel & Postcard',
    image: ASSETS.stickerGe,
  },
  {
    code: 'PL',
    country: 'Folk Craft',
    label: 'Painted Mug & Wood Craft',
    image: ASSETS.stickerPl,
  },
  {
    code: 'JO',
    country: 'Artisan Keepsake',
    label: 'Lantern & Keychain',
    image: ASSETS.stickerJo,
  },
] as const;

export const MALAGA_AIRPORT_MAPS_URL =
  'https://www.google.com/maps/place/M%C3%A1laga-Costa+del+Sol+Airport/@36.6749,-4.4991,14z';

export const MALAGA_CENTRO_MAPS_URL =
  'https://www.google.com/maps/place/Estaci%C3%B3n+de+Autobuses+de+M%C3%A1laga/@36.7124,-4.4337,16z';

export const RENFE_C1_URL =
  'https://www.renfe.com/es/en/suburban/suburban-malaga';

export const NAV_ITEMS: NavItem[] = [
  { id: 'why', label: 'About', href: '#why' },
  { id: 'participants', label: 'Participants', href: '#participants' },
  { id: 'outcomes', label: 'Outcomes', href: '#outcomes' },
  { id: 'venue', label: 'Venue', href: '#venue' },
  { id: 'travel', label: 'Travel', href: '#travel' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PARTICIPANT_COUNTRIES: CountryCohort[] = [
  {
    code: 'ES',
    name: 'SPAIN',
    roleLabel: 'ES · HOST',
    isHost: true,
    organization: 'Host Partner Organization',
    oid: 'E10357553',
    city: 'Villanueva del Trabuco',
    participantsCount: 6,
    ageRequirement: '5 youth (18-30) + 1 leader (23+)',
    reimbursementLimit: '28 EUR',
  },
  {
    code: 'IT',
    name: 'ITALY',
    roleLabel: 'IT · PARTNER',
    organization: 'Italian Partner Organization',
    oid: 'IT-PARTNER',
    city: 'Italy',
    participantsCount: 6,
    ageRequirement: '5 youth (18-30) + 1 leader (23+)',
    reimbursementLimit: '309 EUR',
  },
  {
    code: 'TR',
    name: 'TURKIYE',
    roleLabel: 'TR · PARTNER',
    organization: 'Turkiye Partner Organization',
    oid: 'TR-PARTNER',
    city: 'Turkiye',
    participantsCount: 6,
    ageRequirement: '5 youth (18-30) + 1 leader (23+)',
    reimbursementLimit: '580 EUR',
  },
  {
    code: 'BG',
    name: 'BULGARIA',
    roleLabel: 'BG · PARTNER',
    organization: 'Bulgarian Partner Organization',
    oid: 'BG-PARTNER',
    city: 'Bulgaria',
    participantsCount: 6,
    ageRequirement: '5 youth (18-30) + 1 leader (23+)',
    reimbursementLimit: '395 EUR',
  },
  {
    code: 'HR',
    name: 'CROATIA',
    roleLabel: 'HR · PARTNER',
    organization: 'Croatian Partner Organization',
    oid: 'HR-PARTNER',
    city: 'Croatia',
    participantsCount: 6,
    ageRequirement: '5 youth (18-30) + 1 leader (23+)',
    reimbursementLimit: '309 EUR',
  },
  {
    code: 'RO',
    name: 'ROMANIA',
    roleLabel: 'RO · PARTNER',
    organization: 'Romanian Partner Organization',
    oid: 'RO-PARTNER',
    city: 'Romania',
    participantsCount: 6,
    ageRequirement: '5 youth (18-30) + 1 leader (23+)',
    reimbursementLimit: '395 EUR',
  },
];

export const PROJECT_GOALS: GoalItem[] = [
  {
    id: 'explore-barriers',
    tag: 'EXPLORATION',
    title: 'Explore why young people feel unheard in their communities',
  },
  {
    id: 'theatre-dialogue',
    tag: 'THEATRE',
    title: 'Use theatre, dialogue and storytelling to voice real challenges',
  },
  {
    id: 'build-confidence',
    tag: 'SKILLS',
    title: 'Build confidence, communication skills and cross-border friendships',
  },
  {
    id: 'co-create',
    tag: 'CREATION',
    title: 'Co-create open-access tools and a joint Manifesto for decision makers',
  },
  {
    id: 'local-change',
    tag: 'ACTION',
    title: 'Take concrete ideas and six local action plans back home',
  },
];

export const OUTCOMES_LIST: OutcomeItem[] = [
  {
    id: 'manifesto',
    title: 'YOUTH PARTICIPATION MANIFESTO',
    subtitle: 'a joint call to decision makers',
    description:
      'A clear, youth-authored policy statement outlining what institutions must change so young voices are heard.',
    takeawayPoints: [
      'Co-authored by all 36 participants across Spain, Italy, Turkiye, Bulgaria, Croatia, and Romania',
      'Actionable recommendations for local municipalities, youth councils, and European partners',
      'Published openly for youth groups to adapt and present locally',
    ],
  },
  {
    id: 'toolbox',
    title: 'DIGITAL TOOLBOX FOR SOCIAL COHESION',
    subtitle: 'an open resource anyone can use',
    description:
      'A practical, free collection of theatre exercises, dialogue formats, and storytelling workshops.',
    takeawayPoints: [
      'Ready-to-run non-formal education methods tested during the Youth Exchange',
      'Designed for youth workers, teachers, student unions, and community organizers',
      'Freely accessible online with step-by-step facilitation guides',
    ],
  },
  {
    id: 'barrier-atlas',
    title: 'EUROPEAN BARRIER ATLAS',
    subtitle: 'a shared map of what stops young people from taking part',
    description:
      'A comparative visual archive documenting real obstacles to civic participation across six countries.',
    takeawayPoints: [
      'First-hand insights gathered through cross-border dialogue and community mapping',
      'Identifies shared social, economic, and institutional hurdles across Europe',
      'Pairs every documented barrier with practical community-led responses',
    ],
  },
  {
    id: 'via-network',
    title: 'VIA NETWORK',
    subtitle: 'a lasting community and six local action plans',
    description:
      'An ongoing alliance of young changemakers carrying Voices in Action back to their home cities.',
    takeawayPoints: [
      'Six concrete local action plans implemented after returning home',
      'Cross-country peer support between 30 young participants and 6 group leaders',
      'Official Youthpass recognition documenting key competences gained',
    ],
  },
];

export const MALAGA_AIRPORT_ROUTE: AirportRoute = {
  id: 'AGP',
  code: 'AGP',
  name: 'Malaga-Costa del Sol Airport',
  localName: 'Aeropuerto de Malaga-Costa del Sol (AGP) -> Albergue Cien Canos',
  transitLine: 'Organizer Group Bus Transfer',
  transitOperator: 'Host Organization Transfer',
  duration: '~1 hr to Villanueva del Trabuco',
  frequency: 'Details confirmed 1-2 weeks before the event',
  distanceKm: 'Villanueva del Trabuco (~60 km inland from Malaga)',
  timetableUrl: ALSA_BUS_URL,
  arrivalStop: 'Villanueva del Trabuco · Albergue Cien Canos',
  arrivalStopMapsUrl: VENUE_MAPS_URL,
  summary:
    'Book your round-trip flight to Malaga Airport (AGP). We are arranging a dedicated group bus pick-up and drop-off between AGP and Albergue Cien Canos—exact transfer details will be provided 1-2 weeks before the event.',
  steps: [
    'Arrival on 6 April: land at Malaga Airport (AGP) no later than 18:00. Departure on 15 April: book return flights taking off at 11:00 or later.',
    'Wait for organizer transfer confirmation before booking any local connections. We are arranging a group transfer for pick-up and drop-off between the airport and the venue (~1 hour inland).',
    'Exact airport meeting point, pick-up schedule, and coordinator contacts will be provided 1-2 weeks before the event.',
    'Keep every flight invoice, e-ticket, digital boarding pass, and home-to-airport transit receipt for Erasmus+ reimbursement.',
  ],
  pinXPercent: 40.8,
  pinYPercent: 69.2,
  origXPercent: 46.5,
  origYPercent: 65.5,
};

export const MALAGA_CITY_COORDS = {
  name: 'Malaga',
  region: 'Malaga Province, Andalusia, Spain',
  pinXPercent: 44.2,
  pinYPercent: 65.0,
  origXPercent: 49.0,
  origYPercent: 62.8,
};

export const EXPLORE_SPOTS: ExploreSpot[] = [
  {
    id: 'malaga-city',
    cityId: 'malaga',
    name: 'Malaga',
    cityLabel: 'Malaga · Costa del Sol',
    category: 'Host Hub',
    shortNote: 'Arrival gateway, historic centre & Mediterranean harbour',
    travelTime: '~50m car · ~1h bus',
    carTime: '~50 min by car',
    busTime: '~1 hr by ALSA bus',
    description:
      'A sunlit Mediterranean port city mixing Roman amphitheatres, Moorish fortresses, lively tapas plazas, and coastal promenades. Easy to walk on foot from the historic centre straight down to La Malagueta beach and Muelle Uno harbour.',
    highlights: [
      'Alcazaba Moorish fortress and Gibralfaro hilltop overlook across the bay',
      'Pedestrian old town, Picasso Museum, and Carmen Thyssen gallery',
      'La Malagueta seaside promenade and sunset benches along Muelle Uno',
      'Direct Cercanias C1 suburban rail link between Maria Zambrano and Malaga Airport (AGP)',
    ],
    image: ASSETS.placeMalaga,
    pinXPercent: 44.2,
    pinYPercent: 65.0,
    origXPercent: 49.0,
    origYPercent: 62.8,
  },
  {
    id: 'caminito-del-rey',
    cityId: 'caminito',
    name: 'Caminito del Rey',
    cityLabel: 'El Chorro · Malaga Province',
    category: 'Andalusia Highlight',
    shortNote: 'Suspended canyon boardwalk above turquoise river',
    travelTime: '~50m car · ~1h 40m bus/train',
    carTime: '~50 min by car',
    busTime: '~1 hr 40 min by bus/train',
    description:
      'One of southern Spain’s most famous mountain walks, pinning a secure wooden boardwalk 100 metres up the sheer limestone cliffs of the Desfiladero de los Gaitanes above bright turquoise waters.',
    highlights: [
      'Wooden boardwalk hugging towering canyon walls over the Guadalhorce river',
      'Glass balcony overlook and the suspension bridge across the gorge',
      'Turquoise Conde de Guadalhorce reservoirs before entering the trail',
      'Timed-entry trail accessible by regional train to El Chorro station',
    ],
    image: ASSETS.placeCaminito,
    pinXPercent: 34.5,
    pinYPercent: 47.0,
    origXPercent: 43.0,
    origYPercent: 52.0,
  },
  {
    id: 'ronda',
    cityId: 'ronda',
    name: 'Ronda',
    cityLabel: 'Ronda · Serrania de Ronda',
    category: 'Andalusia Highlight',
    shortNote: 'Dramatic limestone gorge & Puente Nuevo',
    travelTime: '~1h 30m car · ~2h 30m bus',
    carTime: '~1 hr 30 min by car',
    busTime: '~2 hr 30 min by bus',
    description:
      'Balanced on high cliffs above the El Tajo gorge, Ronda splits cleanly into old Moorish streets and a historic town joined by the monumental 18th-century stone bridge overlooking open Andalusian valleys.',
    highlights: [
      'Puente Nuevo spanning the 120-metre vertical rock canyon',
      'Lower gorge hiking trails for classic views looking back up at the bridge',
      'Arab baths ruins, Alameda cliffside park, and whitewashed alleys',
      'Direct regional trains and mountain coach routes from Malaga station',
    ],
    image: ASSETS.placeRonda,
    pinXPercent: 20.8,
    pinYPercent: 68.3,
    origXPercent: 34.5,
    origYPercent: 64.5,
  },
  {
    id: 'granada',
    cityId: 'granada',
    name: 'Granada',
    cityLabel: 'Granada · Sierra Nevada Foothills',
    category: 'Recommended Visit',
    shortNote: 'Alhambra citadel & Sierra Nevada peaks',
    travelTime: '~1h car · ~1h 30m bus',
    carTime: '~1 hr by car',
    busTime: '~1 hr 30 min by bus',
    description:
      'Framed by the snow-dusted Sierra Nevada peaks, Granada pairs intricate Nasrid palace courtyards at the Alhambra with steep cobbled hillside quarters, lively tea houses, and free local tapas culture.',
    highlights: [
      'The Alhambra citadel, Nasrid Palaces, and Generalife fountains',
      'Golden-hour panorama across the city from Mirador de San Nicolas',
      'Albaicin hillside labyrinth and historic Spice Bazaar streets',
      'Frequent hourly ALSA buses and direct trains across Andalusia',
    ],
    image: ASSETS.placeGranada,
    pinXPercent: 71.7,
    pinYPercent: 41.7,
    origXPercent: 64.5,
    origYPercent: 47.5,
  },
  {
    id: 'nerja',
    cityId: 'nerja',
    name: 'Nerja & Frigiliana',
    cityLabel: 'Eastern Costa del Sol · Malaga Province',
    category: 'Andalusia Highlight',
    shortNote: 'Coastal cliffs & white mountain village',
    travelTime: '~1h 10m car · ~2h bus',
    carTime: '~1 hr 10 min by car',
    busTime: '~2 hr by bus (via Malaga)',
    description:
      'On the eastern stretch of Malaga province, Nerja brings palm-lined cliff terraces right above sparkling turquoise coves, while hilltop Frigiliana ten minutes inland keeps ceramics workshops and steep whitewashed steps.',
    highlights: [
      'Balcon de Europa stone terrace jutting straight over the Mediterranean',
      'Calahonda, Burriana, and Maro coves with calm clear shallows',
      'Frigiliana hillside village lanes and panoramic coastal viewpoints',
      'Easy ALSA coastal buses running east out of Malaga central port',
    ],
    image: ASSETS.placeNerja,
    pinXPercent: 57.5,
    pinYPercent: 64.2,
    origXPercent: 56.8,
    origYPercent: 62.2,
  },
  {
    id: 'maro-coves',
    cityId: 'costa',
    name: 'Costa del Sol Coves',
    cityLabel: 'Coastal Bays · Malaga Province',
    category: 'Recommended Visit',
    shortNote: 'Clear Mediterranean coves & seaside cliffs',
    travelTime: '~1h 10m car · ~2h bus',
    carTime: '~1 hr 10 min by car',
    busTime: '~2 hr by bus (via Malaga)',
    description:
      'All along the Malaga coastline lie sheltered sandstone headlands and small pebbly coves away from larger resorts, offering clear turquoise bays, traditional wooden boats, and warm sunny April afternoons.',
    highlights: [
      'Natural rock coves with transparent emerald waters',
      'Quiet coastal boardwalk trails connecting small bays at sunset',
      'Traditional chiringuito seafood grills right on the sand',
      'Frequent regional coastal buses along the N-340 shoreline road',
    ],
    image: ASSETS.placeMaroCoves,
    pinXPercent: 29.0,
    pinYPercent: 75.5,
    origXPercent: 39.5,
    origYPercent: 69.2,
  },
];

export const PACKING_ITEMS: PackingItem[] = [
  {
    id: 'insurance',
    label: 'Valid health insurance (EHIC or travel insurance) & personal medication',
    category: 'Documents & Health',
    note: 'Mandatory for all participants prior to departure.',
  },
  {
    id: 'id-docs',
    label: 'Valid Passport or National ID card',
    category: 'Documents & Health',
    note: 'Check passport validity (6+ months recommended for non-EU travel).',
  },
  {
    id: 'clothes',
    label: 'Comfortable clothes for theatre, dialogue sessions & crisp hill evenings',
    category: 'Clothing & Climate',
    note: 'Andalusia averages 17-22°C by day in April. Evenings on the hills around Villanueva del Trabuco feel cool (9-12°C).',
  },
  {
    id: 'walking-shoes',
    label: 'Sturdy walking shoes for hilltop trails and extra-day sightseeing',
    category: 'Clothing & Climate',
    note: 'Useful for movement workshops, village walks, and regional exploration.',
  },
  {
    id: 'bottle-maps',
    label: 'Reusable water bottle, European Type-F adapter & offline maps',
    category: 'Sessions & Travel',
    note: 'Download Andalusia offline in Google Maps or Maps.me before departure.',
  },
  {
    id: 'cultural-kit',
    label: 'National flag, creative cultural-night items & small souvenirs to swap',
    category: 'Sessions & Travel',
    note: 'Bring small keepsakes or non-perishable snacks to share with the 6-country group.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-transfer',
    question: 'Which airport should I fly into and what flight times apply?',
    answer:
      'Fly into Malaga-Costa del Sol Airport (AGP). Plan your arrival on 6 April landing no later than 18:00, and your return departure on 15 April taking off at 11:00 or later. We are arranging an organized bus transfer for pick-up and drop-off between the airport and Albergue Cien Canos in Villanueva del Trabuco, and exact transfer details will be provided 1-2 weeks before the event.',
  },
  {
    id: 'faq-accommodation',
    question: 'Where do we stay and are meals covered during the exchange?',
    answer:
      'We stay at Albergue Cien Canos, a hilltop hostel overlooking Villanueva del Trabuco (Malaga Province). Shared accommodation and full-board meals are covered 100% by Erasmus+ during official exchange dates (6-15 April 2027) with zero participation fee.',
  },
  {
    id: 'faq-reimbursement',
    question: 'What is the travel reimbursement budget for my country?',
    answer:
      'Travel is reimbursed up to your country ceiling: Spain 28 EUR, Italy 309 EUR, Croatia 309 EUR, Bulgaria 395 EUR, Romania 395 EUR, and Turkiye 580 EUR. Limits cover flights plus local airport transit. Keep all e-tickets, invoices, boarding passes, and bus/train receipts.',
  },
  {
    id: 'faq-extra-days',
    question: 'Can I add extra days before or after the Youth Exchange?',
    answer:
      'Yes. Up to 2 extra days are permitted before or after the project dates (6-15 April 2027) to explore Malaga, Granada, Ronda, or Caminito del Rey. All expenses during extra days (accommodation, meals, and local sightseeing) are covered by participants themselves.',
  },
  {
    id: 'faq-youth-exchange',
    question: 'Who can participate and what is the format?',
    answer:
      'Voices in Action is a 10-day Erasmus+ Youth Exchange (6-15 April 2027) for 36 participants: 30 young people aged 18-30 and 6 group leaders (23+) from Spain, Italy, Turkiye, Bulgaria, Croatia, and Romania. Activities use theatre, dialogue, and storytelling to build confidence, skills, and local action plans.',
  },
];

export const TEAM_CONTACTS: TeamContact[] = [
  {
    name: 'The organizing team',
    email: 'jovenesporelsurcontacto@gmail.com',
  },
];
