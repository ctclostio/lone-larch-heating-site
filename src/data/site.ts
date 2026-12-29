// Single source of truth for the (fictional) business details.
// Phone numbers use the reserved 555-01xx range; the email uses the reserved .example TLD.

export const business = {
  name: 'Lone Larch Heating & Plumbing',
  shortName: 'Lone Larch',
  tagline: 'Heating, cooling and plumbing for the Flathead Valley',
  founded: 2009,
  phone: {
    display: '(406) 555-0142',
    href: 'tel:+14065550142',
    e164: '+1-406-555-0142',
  },
  email: 'office@lonelarch.example',
  address: {
    street: '1450 Larch Hollow Rd',
    city: 'Kalispell',
    region: 'MT',
    postalCode: '59901',
    country: 'US',
  },
  geo: { latitude: 48.2022, longitude: -114.3089 },
  hours: [
    { label: 'Mon – Fri', value: '7:30 am – 5:30 pm', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '17:30' },
    { label: 'Saturday', value: '8:00 am – 1:00 pm', days: ['Saturday'], opens: '08:00', closes: '13:00' },
  ],
  emergencyHours: 'Emergency line answered 24/7, 365 days',
} as const;

export interface Town {
  name: string;
  slug: string;
  drive: string;
  note: string;
}

export const towns: Town[] = [
  {
    name: 'Kalispell',
    slug: 'kalispell',
    drive: 'Home base',
    note: 'Our shop and warehouse are here, so most Kalispell calls get a same-day visit. Lots of 1950s–70s homes with original boilers and galvanized lines, plus newer builds on the north and west edges of town.',
  },
  {
    name: 'Evergreen',
    slug: 'evergreen',
    drive: '~10 min',
    note: 'Right next door. Many Evergreen homes sit on high groundwater and crawlspaces, so we check sump pumps and insulate supply lines while we are there.',
  },
  {
    name: 'Whitefish',
    slug: 'whitefish',
    drive: '~25 min',
    note: 'Downtown bungalows, ski-hill condos and lake homes on Whitefish Lake. Plenty of second homes, which is why our freeze-check visits start here.',
  },
  {
    name: 'Columbia Falls',
    slug: 'columbia-falls',
    drive: '~20 min',
    note: 'Wind off the canyon makes for brutal cold snaps. We see a lot of no-heat calls and frozen supply lines on north walls when the east wind blows.',
  },
  {
    name: 'Bigfork',
    slug: 'bigfork',
    drive: '~30 min',
    note: 'Lake homes and seasonal cabins along the east shore. Our fall winterization route runs through Bigfork every October.',
  },
  {
    name: 'Somers',
    slug: 'somers',
    drive: '~15 min',
    note: 'North-shore cabins and year-round homes, many on wells with shallow supply lines that are prone to freezing.',
  },
  {
    name: 'Lakeside',
    slug: 'lakeside',
    drive: '~25 min',
    note: 'West-shore homes and rentals. Steep lots mean long drain runs, so camera inspections and jetting are common requests here.',
  },
];

/** "Kalispell, Evergreen, … and Lakeside", for running text. */
export const townList = `${towns.slice(0, -1).map((t) => t.name).join(', ')} and ${towns[towns.length - 1].name}`;

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/service-area/', label: 'Service Area' },
  { href: '/about/', label: 'About' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
] as const;
