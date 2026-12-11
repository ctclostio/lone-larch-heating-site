// Reviews and FAQ copy. The business is fictional (see the footer note), so are these reviewers.

export interface Review {
  quote: string;
  name: string;
  town: string;
  service: string;
}

export const reviews: Review[] = [
  {
    quote:
      'Furnace quit at 2 a.m. during the January cold snap. The tech was at our door before 4, had a new igniter in, and showed me the cracked one. Fair price for a middle-of-the-night call.',
    name: 'Rob T.',
    town: 'Evergreen',
    service: 'Furnace repair',
  },
  {
    quote:
      'We were skeptical about a heat pump in Whitefish. They kept our gas furnace as the backup, put the outdoor unit up on a stand, and the house has been more comfortable than ever.',
    name: 'Jenna M.',
    town: 'Whitefish',
    service: 'Heat pump install',
  },
  {
    quote:
      'They winterize our cabin every October and check on it after big freezes, with photos. Real peace of mind when you live three states away.',
    name: 'Carol & Dave P.',
    town: 'Bigfork',
    service: 'Winterization',
  },
  {
    quote:
      'Kitchen drain backed up the day before Thanksgiving. Same-day visit, cleaned and camera-checked the line, and the tech put on boot covers without being asked.',
    name: 'Luis R.',
    town: 'Kalispell',
    service: 'Drain cleaning',
  },
  {
    quote:
      'The water heater quote was exactly what we paid. Old tank hauled away, new one in with an expansion tank, done by lunch.',
    name: 'Priya S.',
    town: 'Columbia Falls',
    service: 'Water heater',
  },
  {
    quote:
      'A pipe froze under the bathroom of our rental. They thawed it, found the gap in the crawlspace skirting that let the cold in, and fixed both.',
    name: 'Hank W.',
    town: 'Somers',
    service: 'Frozen pipe',
  },
];

export interface Faq {
  q: string;
  /** Plain-text answer (also used for FAQPage structured data). */
  a: string;
  teaser?: boolean;
}

export const faqs: Faq[] = [
  {
    q: 'Do you really answer the phone at night?',
    a: 'Yes. The emergency line, (406) 555-0142, is answered 24 hours a day by an on-call dispatcher, not a voicemail box. For no heat, burst pipes, sewer backups and leaking tanks we dispatch a technician around the clock and quote the after-hours rate before anyone gets in the van.',
    teaser: true,
  },
  {
    q: 'Do heat pumps actually work in a Flathead winter?',
    a: 'Cold-climate heat pumps do. Current models keep producing useful heat well below 0°F. For the few nights a year that drop into the −20s, we pair them with backup heat, either your existing furnace (a dual-fuel setup) or electric heat strips, so the house never goes cold.',
    teaser: true,
  },
  {
    q: 'A pipe froze. What should I do until you get here?',
    a: 'If it has burst, shut off the main water valve right away. If it is only frozen, open the faucet it feeds, open cabinet doors to let warm air in, and warm the pipe gently with a hair dryer or space heater. Never use a torch or open flame. Then call us; we thaw lines safely and find out why they froze.',
    teaser: true,
  },
  {
    q: 'How much does a repair cost?',
    a: 'Every visit starts with a diagnostic fee of $89, which is credited toward the repair if you go ahead. After diagnosis you get a written flat-rate price for the fix. You approve it before we start, and that is what you pay, no matter how long the job takes.',
    teaser: true,
  },
  {
    q: 'Which towns do you serve?',
    a: 'Kalispell, Whitefish, Columbia Falls, Bigfork, Somers, Lakeside and Evergreen, plus the county roads in between. We also cover Kila, Marion and Coram by arrangement; call and ask.',
  },
  {
    q: 'Do you work on boilers and in-floor radiant heat?',
    a: 'Yes. Hot-water boilers and in-floor radiant are common in older valley homes and newer custom builds alike. We service, repair and replace boilers, circulator pumps, zone valves, expansion tanks and mixing valves.',
  },
  {
    q: 'Should I winterize my cabin or second home?',
    a: 'If the house will sit empty with the heat off, yes. If you keep the heat on, a power outage or a failed furnace can still freeze the pipes within a day in January. Many owners choose a full drain-down plus freeze-check visits after cold snaps.',
  },
  {
    q: 'How long does a water heater last here?',
    a: 'A typical tank water heater lasts 8 to 12 years in the valley. Sediment build-up and very cold inlet water in winter shorten that. An annual flush and an anode rod check can add years.',
  },
  {
    q: 'Are your technicians licensed and insured?',
    a: 'Yes. Plumbing work is done or supervised by Montana-licensed plumbers, and the company carries general liability and workers compensation insurance. Every technician passes a background check.',
  },
  {
    q: 'Do you offer a maintenance plan?',
    a: 'The Larch Care Plan is $189 a year: a fall furnace or boiler tune-up, a spring plumbing and water heater check, priority scheduling during cold snaps, 10% off repairs and no diagnostic fee.',
  },
];
