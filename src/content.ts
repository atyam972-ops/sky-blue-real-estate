// Every string, price and seed record on the site lives here. Edit this file
// first. Images all go through IMAGES so you can swap in real photography.

export const SITE = {
  name: 'Sky Blue Real Estate',
  nameAr: 'سكاي بلو للعقارات',
  short: 'Sky Blue',
  tagline: 'Property across Alexandria',
  phone: '010 1689 2598',
  phoneHref: 'tel:+201016892598',
  /** WhatsApp number in international format, digits only. */
  whatsapp: '201016892598',
  address: 'Building 120, behind the Security Directorate, Ezbet Saad, Sidi Gaber, Alexandria',
  addressAr: 'عمارة 120، بعد مديرية الأمن، عزبة سعد، سيدي جابر، الإسكندرية',
  hours: 'Sat–Thu 10 AM–9 PM, Fri 10 AM–6 PM',
  mapUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJrXFRLszF9RQR_DCa0L2tsqs',
  rating: '5.0',
  reviews: 47,
  credit: 'Designed & developed by Mahmoud Atya Kasem',
}

/** Photo credits for the Alexandria neighbourhood photographs (Wikimedia Commons). */
export const PHOTO_CREDITS =
  'Alexandria photos: Marsupium, Sohila Elshaaer, Ahmed Hesham Medo, Ibrahim El-Mezayen, Sowr, Abdelrhman 1990, Asiatologist, لا روسا, REDTURTLE, Daniel Mayer, Mohamed Mostafa Abdelraheem, meskeen, علاء, Jerrye & Roy Klotz MD, Murat Özsoy, Slyronit, Maher27777 — Wikimedia Commons, CC BY / CC BY-SA.'

/** Every photograph on the site. Replace `src` with your own file in
 *  public/images or any URL, and keep `alt` describing the picture. */
export const IMAGES = {
  heroTowers: { src: '/images/hero-towers.webp', alt: 'Two white residential towers and a low apartment block cut out against the page' },
  aboutFacade: { src: '/images/about-facade.webp', alt: 'Looking up at a dark concrete grid facade' },
  officeSign: { src: '/images/office-sign.jpg', alt: 'Sky Blue Real Estate wall sign with the cloud and house logo on a navy wall' },
  officeDesk: { src: '/images/office-desk.jpg', alt: 'Inside the Sky Blue Real Estate office: a desk, black leather seating and a patterned rug' },
  officeView: { src: '/images/office-view.webp', alt: 'View from the Sky Blue Real Estate office over the Sidi Gaber square, palms and streets of Alexandria under a clear blue sky' },
  officeDesks: { src: '/images/office-desks.webp', alt: 'Inside the Sky Blue Real Estate office: three desks with laptops, a wide window and a red and white rug on a checkered floor' },
  officeWallSign: { src: '/images/office-wall-sign.webp', alt: 'The Sky Blue Real Estate sign board with the cloud and house logo on a white wall inside the office' },
  // Real photographs of Alexandria neighbourhoods, used for the listings and
  // developments. Photographers and licences are listed in PHOTO_CREDITS below.
  areaSmouhaTower: { src: '/images/area-smouha-tower.webp', alt: 'Modern tower on a Smouha street in Alexandria' },
  areaSmouhaClub: { src: '/images/area-smouha-club.webp', alt: 'Greens and mosque at Smouha Sporting Club in Alexandria' },
  areaCornerShop: { src: '/images/area-corner-shop.webp', alt: 'Corner shop on a tree-lined Smouha street in Alexandria' },
  areaSidiGaberSquare: { src: '/images/area-sidi-gaber-square.webp', alt: 'Sidi Gaber square in Alexandria with its fountain, mosque and apartment towers' },
  areaSidiGaberBalconies: { src: '/images/area-sidi-gaber-balconies.webp', alt: 'Apartment building with rounded balconies and columns on a Sidi Gaber street' },
  areaSidiGaberCoast: { src: '/images/area-sidi-gaber-coast.webp', alt: 'Apartment blocks along the Corniche in Sidi Gaber, Alexandria' },
  areaStationCars: { src: '/images/area-station-cars.webp', alt: 'Cars parked outside Sidi Gaber railway station in Alexandria' },
  areaStationPlatform: { src: '/images/area-station-platform.webp', alt: 'Platform and tracks at Sidi Gaber railway station in Alexandria' },
  areaGleemBay: { src: '/images/area-gleem-bay.webp', alt: 'Curving bay and seafront buildings along the Corniche in Gleem, Alexandria' },
  areaCornicheSeafront: { src: '/images/area-corniche-seafront.webp', alt: 'Seafront buildings on the Corniche near Sidi Gaber and Gleem' },
  areaCornicheBuildings: { src: '/images/area-corniche-buildings.webp', alt: 'Apartment buildings, palm trees and a microbus on the Alexandria Corniche' },
  areaCornicheCoast: { src: '/images/area-corniche-coast.webp', alt: 'Apartment blocks along the Alexandria Corniche' },
  areaHeritageBuilding: { src: '/images/area-heritage-building.webp', alt: 'Historic apartment building with palm trees in Alexandria' },
  areaRoushdyStreet: { src: '/images/area-roushdy-street.webp', alt: 'Leafy residential street with palm trees in Roushdy, Alexandria' },
  areaSanStefanoPlaza: { src: '/images/area-san-stefano-plaza.webp', alt: 'San Stefano Grand Plaza towers on the Alexandria seafront' },
  areaSanStefanoNight: { src: '/images/area-san-stefano-night.webp', alt: 'San Stefano Grand Plaza lit up at night in Alexandria' },
  areaSanStefanoStreet: { src: '/images/area-san-stefano-street.webp', alt: 'San Stefano towers seen from the Corniche road in Alexandria' },
  areaSidiBishrSkyline: { src: '/images/area-sidi-bishr-skyline.webp', alt: 'Apartment blocks on the Sidi Bishr beach in Alexandria seen from the sea' },
  areaSidiBishrCorniche: { src: '/images/area-sidi-bishr-corniche.webp', alt: 'El Geish Road in Sidi Bishr, Alexandria at sunset' },
  areaMontazaGardens: { src: '/images/area-montaza-gardens.webp', alt: 'The gardens of Montaza Palace in Alexandria' },
  areaMontazaPalace: { src: '/images/area-montaza-palace.webp', alt: 'Montaza Palace seen from its gardens in Alexandria' },
  areaMontazaPalaceFront: { src: '/images/area-montaza-palace-front.webp', alt: 'Front view of Montaza Palace in Alexandria' },
  areaMontazaLighthouse: { src: '/images/area-montaza-lighthouse.webp', alt: 'Lighthouse and bridge at Montaza in Alexandria' },
  areaBaySunset: { src: '/images/area-bay-sunset.webp', alt: 'Alexandria skyline across the bay at sunset' },
  intLiving: { src: '/images/int-living.webp', alt: 'Double-height living room with a stone fireplace' },
  intKitchen: { src: '/images/int-kitchen.webp', alt: 'Kitchen with a marble island and pendant lights' },
  intBedroom: { src: '/images/int-bedroom.webp', alt: 'Bedroom with linen bedding and a city view' },
  intBath: { src: '/images/int-bath.webp', alt: 'Stone bathtub in front of a window onto trees' },
} as const
export type ImageKey = keyof typeof IMAGES

export const NAV = [
  { to: '/about', label: 'About' },
  { to: '/search', label: 'Listings' },
  { to: '/developments', label: 'New homes' },
  { to: '/agents', label: 'Agents' },
  { to: '/office', label: 'Office' },
  { to: '/insights', label: 'Insights' },
] as const

export const HERO = {
  headline: 'Sky Blue',
  paragraphs: [
    'We help clients find, sell and rent apartments, villas, shops and parking spaces across Alexandria.',
    'From our office in Sidi Gaber we pair local market knowledge with honest, unhurried advice — and a quick reply on WhatsApp.',
  ],
}

// ---------------------------------------------------------------------------
// Search vocabulary
// ---------------------------------------------------------------------------

export type Mode = 'buy' | 'rent' | 'commercial'
export const MODES: { id: Mode; label: string }[] = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'commercial', label: 'Commercial' },
]

export const LOCATIONS = [
  { id: 'any', label: 'All of Alexandria' },
  { id: 'sidi-gaber', label: 'Sidi Gaber, Alexandria' },
  { id: 'smouha', label: 'Smouha, Alexandria' },
  { id: 'gleem', label: 'Gleem, Alexandria' },
  { id: 'roushdy', label: 'Roushdy, Alexandria' },
  { id: 'san-stefano', label: 'San Stefano, Alexandria' },
  { id: 'sidi-bishr', label: 'Sidi Bishr, Alexandria' },
  { id: 'montaza', label: 'Montaza, Alexandria' },
] as const
export type LocationId = (typeof LOCATIONS)[number]['id']

/** Price bands in Egyptian pounds. Rent is EGP per month. */
export type PriceBand = { id: string; label: string; min: number; max: number }
export const PRICE_BANDS: Record<Mode, PriceBand[]> = {
  buy: [
    { id: 'any', label: 'Any price', min: 0, max: Infinity },
    { id: 'b1', label: 'Up to EGP 3.5M', min: 0, max: 3_500_000 },
    { id: 'b2', label: 'EGP 3.5M–6M', min: 3_500_000, max: 6_000_000 },
    { id: 'b3', label: 'EGP 6M–12M', min: 6_000_000, max: 12_000_000 },
    { id: 'b4', label: 'EGP 12M and up', min: 12_000_000, max: Infinity },
  ],
  rent: [
    { id: 'any', label: 'Any rent', min: 0, max: Infinity },
    { id: 'r1', label: 'Up to EGP 10K/mo', min: 0, max: 10_000 },
    { id: 'r2', label: 'EGP 10K–25K/mo', min: 10_000, max: 25_000 },
    { id: 'r3', label: 'EGP 25K/mo and up', min: 25_000, max: Infinity },
  ],
  commercial: [
    { id: 'any', label: 'Any price', min: 0, max: Infinity },
    { id: 'c1', label: 'Up to EGP 5M', min: 0, max: 5_000_000 },
    { id: 'c2', label: 'EGP 5M and up', min: 5_000_000, max: Infinity },
  ],
}

export const PROPERTY_TYPES = [
  { id: 'any', label: 'Any type' },
  { id: 'apartment', label: 'Apartments' },
  { id: 'penthouse', label: 'Penthouses' },
  { id: 'duplex', label: 'Duplexes' },
  { id: 'villa', label: 'Villas' },
  { id: 'chalet', label: 'Chalets' },
  { id: 'sea-view', label: 'Sea view' },
  { id: 'office', label: 'Offices' },
  { id: 'retail', label: 'Retail and shops' },
  { id: 'parking', label: 'Parking spaces' },
] as const
export type PropertyType = Exclude<(typeof PROPERTY_TYPES)[number]['id'], 'any'>

export const ROOMS = [
  { id: 'any', label: 'Any', min: 0, max: 99 },
  { id: '1-2', label: '1–2', min: 1, max: 2 },
  { id: '3-5', label: '3–5', min: 3, max: 5 },
  { id: '6+', label: '6 and more', min: 6, max: 99 },
] as const

export const SORTS = [
  { id: 'new', label: 'Newest' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
  { id: 'size', label: 'Largest' },
] as const

export const SEARCH_BAR = {
  location: 'Location',
  price: 'Price',
  type: 'Property type',
  rooms: 'Number of rooms',
  submit: 'Search',
}

// ---------------------------------------------------------------------------
// Office and agents
// ---------------------------------------------------------------------------

export type Office = 'sidi-gaber'
export const OFFICES: { id: Office; name: string; address: string; hours: string; phone: string; x: number; y: number }[] = [
  { id: 'sidi-gaber', name: 'Sidi Gaber, Alexandria', address: 'Building 120, behind the Security Directorate, Ezbet Saad, Sidi Gaber', hours: 'Sat–Thu 10:00–21:00, Fri 10:00–18:00', phone: '+20 10 1689 2598', x: 45, y: 45 },
]

export type Agent = {
  id: string
  name: string
  role: string
  office: Office
  specialties: string[]
  languages: string[]
  phone: string
  years: number
  sold: number
  volume: string
  bio: string
  quote: string
}

export const AGENTS: Agent[] = [
  { id: 'mohamed-adel', name: 'Mohamed Adel', role: 'Managing broker', office: 'sidi-gaber', specialties: ['Penthouses', 'Sea view'], languages: ['Arabic', 'English'], phone: '+20 10 1689 2598', years: 15, sold: 320, volume: 'EGP 1.4B', bio: 'Mohamed founded Sky Blue Real Estate in Sidi Gaber and still handles most of its sea-view and penthouse sales. Clients remember him for meeting them at the airport and answering every question late at night.', quote: 'Price it honestly and the right buyer finds you in a week.' },
  { id: 'gamila-hassan', name: 'Gamila Hassan', role: 'Senior agent', office: 'sidi-gaber', specialties: ['Apartments', 'Sea view'], languages: ['Arabic', 'English', 'French'], phone: '+20 10 1689 2598', years: 12, sold: 264, volume: 'EGP 780M', bio: 'Gamila covers Gleem, Roushdy and San Stefano, and has helped many first-time buyers find their first apartment near the Corniche.', quote: 'The best flat in a building is rarely the most expensive one.' },
  { id: 'mariam-fahmy', name: 'Mariam Fahmy', role: 'Senior agent', office: 'sidi-gaber', specialties: ['Apartments', 'Duplexes'], languages: ['Arabic', 'English'], phone: '+20 10 1689 2598', years: 9, sold: 198, volume: 'EGP 540M', bio: 'Mariam knows Smouha and Sidi Gaber street by street, from school catchments to the best time of day to visit a roof terrace.', quote: 'Show the home at the right hour and the decision makes itself.' },
  { id: 'omar-sherif', name: 'Omar Sherif', role: 'New developments lead', office: 'sidi-gaber', specialties: ['New builds', 'Investment'], languages: ['Arabic', 'English'], phone: '+20 10 1689 2598', years: 10, sold: 212, volume: 'EGP 960M', bio: 'Omar leads launches for our developer partners, from the first price list to the final handover, and sits with buyers through every payment schedule.', quote: 'Read the contract twice. I will read it with you.' },
  { id: 'nour-haddad', name: 'Nour Haddad', role: 'New homes consultant', office: 'sidi-gaber', specialties: ['New builds', 'Apartments'], languages: ['Arabic', 'English'], phone: '+20 10 1689 2598', years: 6, sold: 140, volume: 'EGP 410M', bio: 'Nour looks after released units at our new-build projects and keeps the price lists and floor plans up to date.', quote: 'Ask for the floor plan before you fall for the render.' },
  { id: 'salma-ragab', name: 'Salma Ragab', role: 'Rentals manager', office: 'sidi-gaber', specialties: ['Rentals', 'Furnished'], languages: ['Arabic', 'English'], phone: '+20 10 1689 2598', years: 8, sold: 156, volume: 'EGP 230M', bio: 'Salma runs the rentals desk: furnished flats, family leases and long stays for visitors who want to settle in Alexandria.', quote: 'A good tenant is worth a year of peace of mind.' },
  { id: 'karim-mansour', name: 'Karim Mansour', role: 'Commercial agent', office: 'sidi-gaber', specialties: ['Shops', 'Offices'], languages: ['Arabic', 'English'], phone: '+20 10 1689 2598', years: 11, sold: 124, volume: 'EGP 520M', bio: 'Karim handles shops, offices and clinics in Smouha and around Sidi Gaber station, and advises owners who want to lease a unit.', quote: 'Every lease is a story about cash flow. Tell it clearly.' },
  { id: 'dina-rafik', name: 'Dina Rafik', role: 'Agent', office: 'sidi-gaber', specialties: ['Family homes', 'Villas'], languages: ['Arabic', 'English', 'French'], phone: '+20 10 1689 2598', years: 7, sold: 118, volume: 'EGP 360M', bio: 'Dina helps families find duplexes and villas in Roushdy and Montaza, from the first viewing to the move.', quote: 'Buyers decide in the first ninety seconds. Make them count.' },
]

// ---------------------------------------------------------------------------
// Listings
// ---------------------------------------------------------------------------

export type ListingStatus = 'new' | 'reduced' | 'open-house' | 'under-offer' | null

export type Listing = {
  id: string
  title: string
  address: string
  area: string
  location: Exclude<LocationId, 'any'>
  mode: Mode
  type: PropertyType
  /** EGP; rent listings are EGP per month. */
  price: number
  beds: number
  baths: number
  /** Interior area in square metres. */
  sqft: number
  lot?: number
  year: number
  image: ImageKey
  gallery: ImageKey[]
  agent: string
  status: ListingStatus
  listed: string
  /** Position on the drawn map, in percent of its width and height. */
  x: number
  y: number
  summary: string
  description: string[]
  features: string[]
  openHouse?: string
}

export const LISTINGS: Listing[] = [
  { id: 'smouha-sky-residence', title: 'Sky Residence', address: '12 Ahmed Shawky Street', area: 'Smouha', location: 'smouha', mode: 'buy', type: 'apartment', price: 4_200_000, beds: 3, baths: 2, sqft: 175, year: 2022, image: 'areaSmouhaClub', gallery: ['areaSmouhaClub', 'areaSmouhaTower', 'intLiving', 'intKitchen', 'intBedroom'], agent: 'mariam-fahmy', status: 'new', listed: '2026-12-10', x: 58, y: 52, summary: 'A bright third-floor apartment in a quiet Smouha street, close to the sporting club.', description: ['A well-kept 2022 apartment in a modern building with a lift and one parking space. Three bedrooms, a wide reception and a separate kitchen.', 'Smouha Sporting Club, the tram and the main shopping streets are all within a short walk.'], features: ['Lift', 'One parking space', 'Separate kitchen', 'Roof terrace share', 'Quiet street', 'Natural gas'] },
  { id: 'sidi-gaber-penthouse', title: 'Sidi Gaber Penthouse', address: '14 May Street, behind the Security Directorate', area: 'Sidi Gaber', location: 'sidi-gaber', mode: 'buy', type: 'penthouse', price: 7_800_000, beds: 3, baths: 3, sqft: 220, year: 2020, image: 'areaSidiGaberBalconies', gallery: ['areaSidiGaberBalconies', 'areaSidiGaberSquare', 'areaSidiGaberCoast', 'intBedroom', 'intKitchen'], agent: 'mohamed-adel', status: 'open-house', listed: '2026-12-04', x: 45, y: 45, summary: 'A top-floor penthouse a minute from our own office, with a terrace over Sidi Gaber.', description: ['The whole upper floor with a private entrance, three bedrooms and a 60 m² terrace on two sides.', 'The terrace looks across the rooftops toward the sea. Two parking spaces and a storage room come with the unit.'], features: ['60 m² terrace', 'Private entrance', 'Two parking spaces', 'Storage room', 'Lift', 'Air conditioning'], openHouse: 'Sat 3 Jan, 14:00–17:00' },
  { id: 'gleem-corniche-apartment', title: 'Gleem Corniche Apartment', address: '310 El Geish Road', area: 'Gleem', location: 'gleem', mode: 'buy', type: 'sea-view', price: 6_900_000, beds: 3, baths: 2, sqft: 170, year: 2018, image: 'areaGleemBay', gallery: ['areaGleemBay', 'areaCornicheSeafront', 'intLiving', 'intKitchen', 'intBath'], agent: 'gamila-hassan', status: 'new', listed: '2026-12-08', x: 27, y: 42, summary: 'Full sea view on the Corniche, with a wide balcony over the water.', description: ['A sixth-floor apartment with an unobstructed view of the Mediterranean from the reception and the main bedroom.', 'Fully finished, air conditioned and offered with one covered parking space.'], features: ['Full sea view', 'Wide balcony', 'Covered parking', 'Air conditioning', 'Lift', '24-hour security'] },
  { id: 'roushdy-family-duplex', title: 'Roushdy Family Duplex', address: '7 Ismail El Falaky Street', area: 'Roushdy', location: 'roushdy', mode: 'buy', type: 'duplex', price: 5_600_000, beds: 4, baths: 3, sqft: 230, year: 2015, image: 'areaRoushdyStreet', gallery: ['areaRoushdyStreet', 'areaHeritageBuilding', 'intLiving', 'intKitchen', 'intBedroom'], agent: 'dina-rafik', status: null, listed: '2026-11-20', x: 35, y: 48, summary: 'A four-bedroom duplex on a leafy Roushdy street, close to the French schools.', description: ['Two floors joined by an internal stair: a formal reception and guest room below, four bedrooms above.', 'A private garden entrance opens onto a quiet side street. Suitable for a family that wants space near Roushdy schools.'], features: ['Private entrance', 'Four bedrooms', 'Guest room', 'One parking space', 'Near schools', 'Storage'] },
  { id: 'san-stefano-sea-view', title: 'San Stefano Sea View', address: '44 El Geish Road', area: 'San Stefano', location: 'san-stefano', mode: 'buy', type: 'sea-view', price: 9_500_000, beds: 3, baths: 3, sqft: 185, year: 2016, image: 'areaSanStefanoPlaza', gallery: ['areaSanStefanoPlaza', 'areaSanStefanoNight', 'areaSanStefanoStreet', 'intLiving', 'intBedroom'], agent: 'mohamed-adel', status: 'reduced', listed: '2026-10-28', x: 20, y: 38, summary: 'A high-floor apartment facing San Stefano bay, next to the mall and the tram.', description: ['Tenth floor with a glass-fronted reception facing the sea, an en-suite main bedroom and a maid’s room.', 'The building has a lift, a doorman and two parking spaces.'], features: ['Sea view', 'En-suite bedroom', 'Maid’s room', 'Two parking spaces', 'Doorman', 'Near San Stefano Mall'] },
  { id: 'sidi-bishr-furnished-flat', title: 'Sidi Bishr Furnished Flat', address: '19 El Horreya Road', area: 'Sidi Bishr', location: 'sidi-bishr', mode: 'rent', type: 'apartment', price: 18_000, beds: 2, baths: 1, sqft: 120, year: 2019, image: 'areaSidiBishrSkyline', gallery: ['areaSidiBishrSkyline', 'areaSidiBishrCorniche', 'intKitchen', 'intBedroom'], agent: 'salma-ragab', status: 'new', listed: '2026-12-12', x: 58, y: 37, summary: 'A furnished two-bedroom near the Sidi Bishr tram stop, ready to move into.', description: ['Fully furnished second-floor apartment with air conditioning in the reception and both bedrooms.', 'Available on a twelve-month lease. Water and building fees are included; electricity is metered.'], features: ['Fully furnished', '12-month lease', 'Air conditioning', 'Near tram', 'Lift', 'Pets considered'] },
  { id: 'smouha-corner-shop', title: 'Smouha Corner Shop', address: 'Fawzy Moaz Street', area: 'Smouha', location: 'smouha', mode: 'commercial', type: 'retail', price: 3_800_000, beds: 0, baths: 1, sqft: 65, year: 2011, image: 'areaCornerShop', gallery: ['areaCornerShop', 'areaSmouhaTower'], agent: 'karim-mansour', status: 'new', listed: '2026-12-06', x: 62, y: 55, summary: 'A corner shop with a wide frontage on a busy Smouha street, sold with a tenant in place.', description: ['Ground-floor shop with a glass front on two sides and a small mezzanine store.', 'Leased to a long-term tenant to 2029. Rent roll and contract available on request.'], features: ['Corner frontage', 'Tenanted to 2029', 'Mezzanine store', 'Two display windows', 'Busy street', 'Toilet'] },
  { id: 'montaza-garden-villa', title: 'Montaza Garden Villa', address: 'El Montaza Street', area: 'Montaza', location: 'montaza', mode: 'buy', type: 'villa', price: 18_500_000, beds: 5, baths: 4, sqft: 420, lot: 650, year: 2009, image: 'areaMontazaPalaceFront', gallery: ['areaMontazaPalaceFront', 'areaMontazaGardens', 'areaMontazaPalace', 'areaMontazaLighthouse', 'intLiving', 'intKitchen'], agent: 'omar-sherif', status: null, listed: '2026-09-30', x: 75, y: 32, summary: 'A detached villa with a 650 m² garden, five minutes from the Montaza palace gardens.', description: ['Two floors plus a roof: a wide reception, five bedrooms, a separate guest apartment and a garage.', 'The walled garden has a shaded seating area and space for three cars.'], features: ['650 m² garden', 'Guest apartment', 'Garage', 'Roof terrace', 'Walled garden', 'Near Montaza'] },
  { id: 'sidi-gaber-parking', title: 'Sidi Gaber Parking Space', address: '14 May Street, garage level', area: 'Sidi Gaber', location: 'sidi-gaber', mode: 'rent', type: 'parking', price: 3_500, beds: 0, baths: 0, sqft: 14, year: 2019, image: 'areaStationCars', gallery: ['areaStationCars', 'areaStationPlatform'], agent: 'mohamed-adel', status: null, listed: '2026-11-25', x: 43, y: 42, summary: 'A covered parking space in a gated garage a minute from our office, on a monthly lease.', description: ['One marked space in a covered garage on 14 May Street, behind the Security Directorate.', 'Monthly or yearly lease, with a remote for the gate.'], features: ['Covered garage', 'Remote gate', 'Monthly or yearly', 'Marked space', 'Close to Sidi Gaber station'] },
  { id: 'smouha-admin-office', title: 'Smouha Admin Office', address: 'Victor Emanuel Square', area: 'Smouha', location: 'smouha', mode: 'commercial', type: 'office', price: 2_900_000, beds: 0, baths: 2, sqft: 140, year: 2014, image: 'areaSmouhaTower', gallery: ['areaSmouhaTower', 'areaSmouhaClub'], agent: 'karim-mansour', status: null, listed: '2026-11-02', x: 55, y: 49, summary: 'A whole floor ready for a clinic or admin office, overlooking Smouha square.', description: ['Second-floor office of 140 m² with an open plan, two rooms, a kitchenette and two toilets.', 'Suitable for a clinic, an accounting office or a small company headquarters.'], features: ['Whole floor', 'Two rooms', 'Kitchenette', 'Lift', 'Two parking spaces', 'Main square'] },
  { id: 'gleem-furnished-flat', title: 'Gleem Furnished Apartment', address: '12 Sidi Gaber Street, Gleem', area: 'Gleem', location: 'gleem', mode: 'rent', type: 'apartment', price: 25_000, beds: 3, baths: 2, sqft: 160, year: 2017, image: 'areaCornicheBuildings', gallery: ['areaCornicheBuildings', 'areaHeritageBuilding', 'intLiving', 'intKitchen', 'intBedroom'], agent: 'salma-ragab', status: 'open-house', listed: '2026-11-15', x: 30, y: 45, summary: 'A three-bedroom furnished apartment two blocks from the Corniche, short or long stays.', description: ['Fourth floor with a sea glimpse from the balcony, furnished in a calm modern style.', 'Available furnished from one month upwards. Housekeeping can be arranged.'], features: ['Furnished', 'Sea glimpse', 'Flexible stay', 'Air conditioning', 'Lift', 'Washer and dryer'], openHouse: 'Fri 2 Jan, 15:00–18:00' },
  { id: 'sidi-gaber-rooftop', title: 'Sidi Gaber Rooftop Apartment', address: '14 May Street, roof floor', area: 'Sidi Gaber', location: 'sidi-gaber', mode: 'buy', type: 'apartment', price: 3_100_000, beds: 2, baths: 1, sqft: 110, year: 2012, image: 'areaSidiGaberSquare', gallery: ['areaSidiGaberSquare', 'areaSidiGaberBalconies', 'intKitchen', 'intBedroom'], agent: 'mariam-fahmy', status: null, listed: '2026-11-08', x: 42, y: 41, summary: 'A two-bedroom roof-floor apartment with its own terrace, steps from Sidi Gaber station.', description: ['A quiet two-bedroom with a private 30 m² terrace and a wide reception.', 'The building is well maintained, with a lift, a doorman and a shared water tank.'], features: ['Private terrace', 'Lift', 'Doorman', 'Wide reception', 'Near Sidi Gaber station'] },
]

export const LISTING_STATUS_LABEL: Record<Exclude<ListingStatus, null>, string> = {
  new: 'New',
  reduced: 'Reduced',
  'open-house': 'Open house',
  'under-offer': 'Under offer',
}

// ---------------------------------------------------------------------------
// New developments
// ---------------------------------------------------------------------------

export type UnitStatus = 'available' | 'reserved' | 'sold'
export type Development = {
  id: string
  name: string
  area: string
  location: Exclude<LocationId, 'any'>
  developer: string
  architect: string
  completion: string
  stage: 'Pre-sale' | 'Under construction' | 'Move-in ready'
  image: ImageKey
  from: number
  homes: number
  storeys: number
  summary: string
  description: string[]
  amenities: string[]
  deposit: string[]
  units: { id: string; plan: string; beds: number; baths: number; sqft: number; floor: number; price: number; status: UnitStatus }[]
}

export const DEVELOPMENTS: Development[] = [
  {
    id: 'sky-tower-smouha',
    name: 'Sky Tower Smouha',
    area: 'Smouha',
    location: 'smouha',
    developer: 'Sky Blue Developments',
    architect: 'Alexandria Design Studio',
    completion: 'Spring 2028',
    stage: 'Pre-sale',
    image: 'areaSmouhaTower',
    from: 3_500_000,
    homes: 96,
    storeys: 12,
    summary: 'A slender tower of one- to three-bedroom homes beside Smouha Sporting Club.',
    description: ['Twelve storeys of one- to three-bedroom apartments and two penthouses, with wide balconies and a shared roof garden.', 'Residents share a ground floor with a gym, a lounge and a 24-hour doorman.'],
    amenities: ['Roof garden', 'Gym', '24-hour doorman', 'Two lifts', 'Parking garage', 'Kids’ play area'],
    deposit: ['10% on signing', '10% after 6 months', '10% after 12 months', '70% on handover'],
    units: [
      { id: 'S-0305', plan: 'A1', beds: 1, baths: 1, sqft: 75, floor: 3, price: 3_500_000, status: 'sold' },
      { id: 'S-0503', plan: 'B2', beds: 2, baths: 2, sqft: 115, floor: 5, price: 4_600_000, status: 'available' },
      { id: 'S-0706', plan: 'B3', beds: 2, baths: 2, sqft: 125, floor: 7, price: 4_950_000, status: 'reserved' },
      { id: 'S-0901', plan: 'C1', beds: 3, baths: 2, sqft: 160, floor: 9, price: 6_200_000, status: 'available' },
      { id: 'S-1102', plan: 'C2', beds: 3, baths: 3, sqft: 175, floor: 11, price: 6_900_000, status: 'available' },
      { id: 'S-1201', plan: 'PH', beds: 3, baths: 3, sqft: 220, floor: 12, price: 8_800_000, status: 'available' },
    ],
  },
  {
    id: 'gleem-bay-residences',
    name: 'Gleem Bay Residences',
    area: 'Gleem',
    location: 'gleem',
    developer: 'Sky Blue Developments',
    architect: 'Lune Partners',
    completion: 'Autumn 2027',
    stage: 'Under construction',
    image: 'areaBaySunset',
    from: 4_800_000,
    homes: 54,
    storeys: 8,
    summary: 'Eight storeys of stepped terraces two streets back from the Corniche.',
    description: ['Every home has a planted terrace facing north toward the sea, so the building reads as a hillside of greenery.', 'Central air conditioning and a full backup generator are included in every unit.'],
    amenities: ['Planted terraces', 'Central air conditioning', 'Backup generator', 'Co-work room', 'Garage', 'Roof pool'],
    deposit: ['15% on signing', '10% after 9 months', '75% on handover'],
    units: [
      { id: 'G-201', plan: 'T1', beds: 1, baths: 1, sqft: 80, floor: 2, price: 4_800_000, status: 'sold' },
      { id: 'G-304', plan: 'T2', beds: 2, baths: 2, sqft: 110, floor: 3, price: 5_400_000, status: 'sold' },
      { id: 'G-506', plan: 'T2', beds: 2, baths: 2, sqft: 112, floor: 5, price: 5_600_000, status: 'available' },
      { id: 'G-702', plan: 'T3', beds: 3, baths: 2, sqft: 150, floor: 7, price: 7_100_000, status: 'reserved' },
      { id: 'G-801', plan: 'PH', beds: 3, baths: 3, sqft: 190, floor: 8, price: 9_400_000, status: 'available' },
    ],
  },
  {
    id: 'montaza-gardens',
    name: 'Montaza Gardens',
    area: 'Montaza',
    location: 'montaza',
    developer: 'Sky Blue Developments',
    architect: 'Alexandria Design Studio',
    completion: 'Move in now',
    stage: 'Move-in ready',
    image: 'areaMontazaGardens',
    from: 6_200_000,
    homes: 40,
    storeys: 6,
    summary: 'Low buildings around a private garden, five minutes from the Montaza palace.',
    description: ['Completed this autumn: six-storey buildings set around a walled garden with a walking path and a seating lawn.', 'A small number of homes remain, ready for immediate handover.'],
    amenities: ['Private garden', 'Parking garage', '24-hour security', 'Kids’ play area', 'Roof terrace', 'Doorman'],
    deposit: ['10% on contract', '90% on handover (immediate)'],
    units: [
      { id: 'M-101', plan: 'E1', beds: 2, baths: 1, sqft: 105, floor: 1, price: 6_200_000, status: 'available' },
      { id: 'M-304', plan: 'E2', beds: 2, baths: 2, sqft: 120, floor: 3, price: 6_800_000, status: 'available' },
      { id: 'M-402', plan: 'E3', beds: 3, baths: 2, sqft: 155, floor: 4, price: 8_100_000, status: 'sold' },
      { id: 'M-601', plan: 'PH', beds: 3, baths: 3, sqft: 195, floor: 6, price: 10_200_000, status: 'available' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Market insights (sample figures for illustration, not market data)
// ---------------------------------------------------------------------------

export const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']

export type AreaInsight = {
  id: string
  name: string
  location: Exclude<LocationId, 'any'>
  median: number
  change: number
  days: number
  listings: number
  /** Price index, 12 months, 100 = last December. */
  index: number[]
  /** Median price per square metre, EGP. */
  psf: number
}

export const AREA_INSIGHTS: AreaInsight[] = [
  { id: 'sidi-gaber', name: 'Sidi Gaber', location: 'sidi-gaber', median: 4_100_000, change: 4.2, days: 26, listings: 142, psf: 74_000, index: [100, 100.5, 101.3, 101.1, 102.0, 102.7, 102.4, 103.0, 103.6, 103.3, 103.8, 104.2] },
  { id: 'smouha', name: 'Smouha', location: 'smouha', median: 4_500_000, change: 5.1, days: 23, listings: 168, psf: 80_000, index: [100, 100.7, 101.4, 102.2, 102.0, 102.9, 103.5, 104.0, 103.9, 104.4, 104.9, 105.1] },
  { id: 'gleem', name: 'Gleem', location: 'gleem', median: 6_200_000, change: 3.4, days: 31, listings: 96, psf: 108_000, index: [100, 100.4, 101.0, 101.6, 101.4, 102.0, 102.4, 102.2, 102.8, 103.1, 103.3, 103.4] },
  { id: 'roushdy', name: 'Roushdy', location: 'roushdy', median: 5_300_000, change: 2.1, days: 28, listings: 84, psf: 95_000, index: [100, 99.8, 100.3, 100.9, 101.2, 101.0, 101.5, 101.9, 101.6, 101.8, 102.0, 102.1] },
  { id: 'san-stefano', name: 'San Stefano', location: 'san-stefano', median: 7_600_000, change: 6.0, days: 35, listings: 58, psf: 128_000, index: [100, 100.9, 101.8, 102.6, 102.9, 103.8, 104.4, 104.9, 105.2, 105.5, 105.8, 106.0] },
  { id: 'sidi-bishr', name: 'Sidi Bishr', location: 'sidi-bishr', median: 3_400_000, change: -1.2, days: 40, listings: 121, psf: 64_000, index: [100, 100.2, 99.8, 99.5, 99.7, 99.3, 99.0, 98.8, 99.1, 98.9, 98.7, 98.8] },
  { id: 'montaza', name: 'Montaza', location: 'montaza', median: 5_900_000, change: 3.8, days: 44, listings: 67, psf: 92_000, index: [100, 100.5, 101.1, 101.0, 101.7, 102.2, 102.0, 102.5, 102.9, 102.7, 103.2, 103.8] },
]

export const REPORTS = [
  { id: 'q4-2026', title: 'Fourth quarter, 2026', date: 'January 2027', summary: 'Sea-view homes in Gleem and San Stefano led price growth while inland streets held steady. Demand for furnished rentals stayed strong into the winter.', points: ['Sea-view apartments up 6% on last year', 'Smouha and Sidi Gaber: strongest number of viewings', 'Furnished rentals let within three weeks on average'] },
  { id: 'rentals-2026', title: 'Rental market, autumn 2026', date: 'October 2026', summary: 'Furnished two- and three-bedroom flats near the Corniche and the tram lines let quickly, while unfurnished family homes stayed tight.', points: ['Furnished flats let in 19 days on average', 'Family leases mostly 12 months', 'Parking spaces near Sidi Gaber station in high demand'] },
  { id: 'shops-h2', title: 'Shops and offices, second half 2026', date: 'July 2026', summary: 'Ground-floor shops on busy Smouha and Sidi Gaber streets leased quickly; small offices moved slower, with owners offering fit-out help.', points: ['Corner shops on main streets let within 45 days', 'Clinic-ready units in Smouha in demand', 'Office rents flat year on year'] },
]

// ---------------------------------------------------------------------------
// Valuation model (shared with the Worker, see src/shared/valuation.ts)
// ---------------------------------------------------------------------------

export const VALUATION = {
  title: 'What is your home worth?',
  intro: 'A quick estimate from recent sales in your area, then a free in-person valuation from the agent who knows your street.',
  conditions: [
    { id: 'needs-work', label: 'Needs work' },
    { id: 'good', label: 'Good' },
    { id: 'renovated', label: 'Recently renovated' },
    { id: 'new', label: 'New build' },
  ],
  extras: [
    { id: 'view', label: 'Sea view' },
    { id: 'parking', label: 'Parking space' },
    { id: 'outdoor', label: 'Terrace or roof' },
    { id: 'suite', label: 'Separate apartment or maid’s room' },
  ],
  disclaimer: 'An automated estimate for illustration, based on sample figures in this template. It is not an appraisal.',
}

// ---------------------------------------------------------------------------
// Page copy
// ---------------------------------------------------------------------------

export const HOME = {
  aboutWord: 'About',
  aboutLead: 'Sky Blue Real Estate is an independent property company in Sidi Gaber, Alexandria, rated 5.0 on Google by 47 clients.',
  aboutBody: 'We buy, sell and rent apartments, villas, shops, offices and parking spaces across Alexandria. Most of our business comes from people who know our team, met us at the office on 14 May Street, or sent us a message on WhatsApp.',
  stats: [
    { value: '5.0★', label: 'Google rating' },
    { value: '47', label: 'Google reviews' },
    { value: 'Sat–Thu', label: 'Open 10 AM–9 PM' },
    { value: 'Sidi Gaber', label: 'Alexandria office' },
  ],
  featuredWord: 'Listings',
  featuredLead: 'A few homes our agents are showing this week.',
  servicesWord: 'Services',
  services: [
    { title: 'Buying', body: 'Search, shortlist, negotiate and close, with one agent from the first viewing to the keys.', to: '/search' },
    { title: 'Selling', body: 'Pricing, photos, viewings and a launch to our buyer list, with the paperwork handled for you.', to: '/valuation' },
    { title: 'Renting', body: 'Furnished and family rentals across Alexandria, tenant placement and management for owners.', to: '/search?mode=rent' },
    { title: 'Parking', body: 'Covered parking spaces near Sidi Gaber station and Smouha, on monthly or yearly leases.', to: '/search?type=parking' },
  ],
  developmentsWord: 'New homes',
  developmentsLead: 'Pre-sales and move-in-ready homes from developers we represent in Alexandria.',
  teamWord: 'Team',
  teamLead: 'Agents who live in the neighbourhoods they sell.',
  insightsWord: 'Market',
  insightsLead: 'Prices, days on market and stock by neighbourhood, updated monthly.',
  valuationTitle: 'Thinking of selling?',
  valuationBody: 'Get an instant estimate in under a minute, then book a free valuation with a local agent.',
}

export const ABOUT = {
  title: 'About',
  lead: 'Sky Blue Real Estate is an independent property company in Sidi Gaber, Alexandria. We sell, rent and advise on apartments, villas, shops, offices and parking spaces across the city.',
  sections: [
    { title: 'Where we are', body: 'Building 120, behind the Security Directorate, Ezbet Saad, Sidi Gaber, Alexandria. Open Saturday to Thursday 10 AM–9 PM and Friday 10 AM–6 PM. Call or message us on WhatsApp on 010 1689 2598.' },
    { title: 'How we work', body: 'One agent leads every client from first call to handover. We price from real sales in the area, show you the costs up front, and never list a home we do not believe we can sell.' },
    { title: 'What clients say', body: 'Rated 5.0 out of 5 from 47 Google reviews. Clients tell us about fast replies, honest advice and help from the first viewing through to moving day.' },
  ],
  values: [
    { title: 'Honest numbers', body: 'Every valuation comes with the sales it is based on.' },
    { title: 'Clear process', body: 'Viewings, offers and paperwork explained before you commit.' },
    { title: 'One point of contact', body: 'You will always know who to call, and they will pick up.' },
  ],
  contactTitle: 'Contact us',
  contactLead: 'Tell us what you are looking for and the right agent will reply on WhatsApp during opening hours.',
}

export const SAVED = {
  title: 'Saved',
  lead: 'Homes and searches you have saved on this device.',
  homesEmpty: 'No saved homes yet. Tap the heart on any listing to keep it here.',
  searchesEmpty: 'No saved searches yet. Run a search and choose “Save search” to keep it here.',
  enquiriesTitle: 'Your enquiries',
  enquiriesEmpty: 'Viewing requests and messages you send appear here.',
}

export const FOOTER = {
  blurb: 'Independent real estate company in Sidi Gaber, Alexandria. Apartments and units for sale and rent, shops, offices and parking spaces.',
  columns: [
    { title: 'Property', links: [{ to: '/search', label: 'Homes for sale' }, { to: '/search?mode=rent', label: 'Rentals' }, { to: '/search?mode=commercial', label: 'Commercial' }, { to: '/developments', label: 'New homes' }] },
    { title: 'Advice', links: [{ to: '/valuation', label: 'Valuation' }, { to: '/insights', label: 'Market insights' }, { to: '/agents', label: 'Find an agent' }, { to: '/saved', label: 'Saved' }] },
    { title: 'Company', links: [{ to: '/about', label: 'About' }, { to: '/office', label: 'Office photos' }, { to: '/about#contact', label: 'Contact' }, { to: '/styleguide', label: 'Style guide' }] },
  ],
  newsletter: { title: 'Chat on WhatsApp', body: 'Questions about a home, a viewing or a price? Send us a message and we will reply during opening hours.', button: 'Message us on WhatsApp' },
  legal: '© 2026 Sky Blue Real Estate. All rights reserved.',
}
