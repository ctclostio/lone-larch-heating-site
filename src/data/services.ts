export type ServiceIconName = 'furnace' | 'heatpump' | 'waterheater' | 'drain' | 'winter' | 'emergency';

export interface Service {
  slug: string;
  name: string;
  icon: ServiceIconName;
  /** One line for cards. */
  blurb: string;
  /** <title> text (the layout appends the business name). */
  title: string;
  /** Meta description, ~150 characters. */
  description: string;
  intro: string;
  signsHeading: string;
  signs: string[];
  included: string[];
  winter: { heading: string; body: string };
  related: string[];
}

export const services: Service[] = [
  {
    slug: 'furnace-boiler-repair',
    name: 'Furnace & Boiler Repair',
    icon: 'furnace',
    blurb: 'Gas and propane furnaces, boilers and in-floor radiant heat. Diagnosed, priced and fixed, usually in one visit.',
    title: 'Furnace & Boiler Repair in Kalispell',
    description:
      'Furnace and boiler repair in Kalispell, Whitefish and the Flathead Valley. Flat-rate pricing, common parts on the van, and 24/7 no-heat response.',
    intro:
      'Most furnaces in the valley run hard from October to May, and the ones that fail tend to pick the coldest night of the year to do it. We repair every major make of gas and propane furnace, hot-water and steam boilers, and in-floor radiant systems. Our vans carry the parts that fail most often, so the fix usually happens on the first visit.',
    signsHeading: 'Signs your heating system needs a look',
    signs: [
      'No heat, or the vents are blowing cold air',
      'The furnace clicks and tries to light, then shuts off',
      'It turns on and off every few minutes (short cycling)',
      'Banging, squealing or rumbling when the burners fire',
      'Boiler pressure keeps dropping or the relief valve drips',
      'Some rooms never get warm no matter the thermostat setting',
      'A yellow, lazy burner flame instead of a crisp blue one',
    ],
    included: [
      'Full safety inspection, including heat exchanger and carbon monoxide check',
      'A written flat-rate price before any repair starts',
      'Igniters, flame sensors, inducer motors, pressure switches and circulator pumps stocked on the van',
      'Combustion test after the repair so we know it is burning clean',
      'New filter and a quick walk-through of what failed and why',
      'One-year parts and labor warranty on the repair',
    ],
    winter: {
      heading: 'Below zero, no-heat calls jump the line',
      body: 'When the temperature is under 0°F, homes with no heat get scheduled ahead of routine work, with priority for infants, seniors and anyone with medical needs. While you wait: close interior doors to hold heat in occupied rooms, open the cabinet doors under sinks on outside walls, and let a faucet drip.',
    },
    related: ['heat-pumps', 'emergency-service', 'winterization'],
  },
  {
    slug: 'heat-pumps',
    name: 'Cold-Climate Heat Pumps',
    icon: 'heatpump',
    blurb: 'Ducted and ductless heat pumps sized for −20° nights, with a real backup plan for the deep cold snaps.',
    title: 'Cold-Climate Heat Pumps in the Flathead Valley',
    description:
      'Cold-climate heat pump installs and repairs in Kalispell, Whitefish and Bigfork. Sized for Montana winters, mounted above the snow line, with backup heat.',
    intro:
      'Modern cold-climate heat pumps keep producing heat well below zero, and they double as air conditioning for hot, smoky August weeks. The install details are what make them work in Montana: an honest heat-loss calculation, an outdoor unit that sits above the drifts, defrost water that drains somewhere safe, and a backup heat source for the handful of nights each winter that drop into the −20s.',
    signsHeading: 'When a heat pump makes sense, or needs service',
    signs: [
      'High propane or electric baseboard bills every winter',
      'No air conditioning, or an old unit that struggles in August',
      'A bonus room or addition that never heats or cools evenly',
      'Your existing heat pump ices over and does not defrost',
      'Backup or "aux" heat runs constantly in mild weather',
      'Ductless mini-split blinking an error code or dripping indoors',
    ],
    included: [
      'Room-by-room heat-loss calculation instead of a rule-of-thumb size',
      'Cold-climate equipment rated to deliver heat well below 0°F',
      'A backup heat plan: dual-fuel with your existing furnace or electric heat strips',
      'Outdoor unit on a stand or wall bracket above the snow line, clear of roof shed',
      'Condensate and defrost drainage routed so it cannot freeze across a walkway',
      'Thermostat setup and a plain-English walkthrough of how to run it',
      'Help checking for current utility rebates on qualifying equipment',
    ],
    winter: {
      heading: 'Mounted above the drifts',
      body: 'A heat pump buried in snow cannot breathe. We set outdoor units 18 to 24 inches above grade on stands or wall brackets, away from roof drip lines, and pipe the defrost water away from steps and driveways so it does not turn into an ice rink.',
    },
    related: ['furnace-boiler-repair', 'emergency-service', 'water-heaters'],
  },
  {
    slug: 'water-heaters',
    name: 'Water Heaters',
    icon: 'waterheater',
    blurb: 'Tank, tankless and heat pump water heaters. Repaired, flushed or replaced, often the same day.',
    title: 'Water Heater Repair & Replacement in Kalispell',
    description:
      'Water heater repair and replacement in Kalispell and the Flathead Valley: tank, tankless and heat pump models, same-day swaps and haul-away included.',
    intro:
      'No hot water is miserable any time of year, and a leaking tank in a basement can turn into a flooring job fast. We repair and replace gas, propane and electric tank heaters, tankless units and heat pump water heaters. Common tank sizes are usually in stock, so a same-day replacement is often possible.',
    signsHeading: 'Signs your water heater is on its way out',
    signs: [
      'No hot water, or it runs out much faster than it used to',
      'Rusty or discolored hot water',
      'Popping or rumbling sounds from sediment in the bottom of the tank',
      'Water pooling around the base of the tank',
      'The pilot light will not stay lit',
      'The tank is more than 10 years old',
    ],
    included: [
      'Diagnosis and a written price before work starts',
      'Code-compliant install with expansion tank, drain pan and straps where needed',
      'New shut-off valve and flexible connectors',
      'Haul-away and recycling of the old unit',
      'Permit handled for you where one is required',
      'Annual flush and anode check available as part of the Larch Care Plan',
    ],
    winter: {
      heading: 'Cold inlet water works the heater harder',
      body: 'Groundwater in the valley drops into the 30s in midwinter, so your water heater has to work much harder in January than in July. A tank that is borderline in fall often gives out in the first cold snap. If yours is over 10 years old, plan the swap before it plans one for you.',
    },
    related: ['drain-cleaning', 'emergency-service', 'heat-pumps'],
  },
  {
    slug: 'drain-cleaning',
    name: 'Drain & Sewer Cleaning',
    icon: 'drain',
    blurb: 'Clogs, main-line backups, tree roots and frozen drain lines, with a camera inspection you get to keep.',
    title: 'Drain & Sewer Line Cleaning in Kalispell',
    description:
      'Drain and sewer cleaning in Kalispell, Lakeside and the Flathead Valley: cabling, hydro jetting, camera inspections and thawing of frozen drain lines.',
    intro:
      'A slow sink is an annoyance. A floor drain that bubbles up when the washer runs is a warning. We clear kitchen, bath and main sewer lines, cut out cottonwood roots, and run a camera down the line so you can see what caused the clog instead of guessing. You get the video.',
    signsHeading: 'Signs of a drain or sewer problem',
    signs: [
      'Several drains running slow at the same time',
      'Toilets gurgling when another fixture drains',
      'Water coming up the basement floor drain',
      'Sewer smell in the basement or yard',
      'The same clog coming back every few months',
      'Drains that stop completely during a deep freeze',
    ],
    included: [
      'Cable or hydro-jet cleaning sized to the pipe and the problem',
      'Camera inspection with a recorded video and written findings',
      'Root, grease and scale removal',
      'Line location and depth marked if repairs are needed',
      'Thawing of frozen drain and sewer lines',
      'Clean-up of the work area before we leave',
    ],
    winter: {
      heading: 'Frozen drain lines thaw safely',
      body: 'Shallow drain lines, cabins on crawlspaces and lines that run under unheated garages can freeze solid. We thaw them from the inside with a hot-water jetter, not a torch, and then find out why the line froze so it does not happen again next winter.',
    },
    related: ['water-heaters', 'winterization', 'emergency-service'],
  },
  {
    slug: 'winterization',
    name: 'Winterization & Frozen Pipes',
    icon: 'winter',
    blurb: 'Cabin and second-home drain-downs, freeze checks for absentee owners, and safe thawing when pipes freeze.',
    title: 'Winterization & Frozen Pipe Repair in the Flathead',
    description:
      'Cabin and second-home winterization in Whitefish, Bigfork and Kalispell, freeze-check visits for absentee owners, and safe frozen pipe thawing.',
    intro:
      'A lake cabin or second home that sits empty for the winter is one power outage away from a burst pipe. We drain and protect the plumbing in the fall, check on the place after cold snaps, and bring it back to life in spring. When a pipe in a lived-in home freezes, we thaw it safely and fix the reason it froze.',
    signsHeading: 'You should winterize or call us if',
    signs: [
      'The house sits empty for more than a few days in winter',
      'Plumbing runs through exterior walls, crawlspaces or an unheated garage',
      'A faucet only trickles, or nothing comes out, during a cold snap',
      'You can see frost on a pipe, or a pipe has frozen before',
      'You own a seasonal cabin that is shut down from October to May',
    ],
    included: [
      'Full drain-down: water off, lines blown out with compressed air, water heater drained',
      'Non-toxic RV antifreeze in every trap, toilet and floor drain',
      'Dishwasher, washer, ice maker and outdoor spigots cleared',
      'Fixtures tagged and a checklist left on the counter for spring',
      'Optional freeze-check visits after cold snaps, with photos texted to you',
      'Spring start-up with a full leak check before you arrive',
      'Frozen pipe thawing without open flame, plus heat cable and insulation where needed',
    ],
    winter: {
      heading: 'If a pipe has already burst',
      body: 'Shut off the main water valve first. In most Flathead homes it is in the basement near the front wall, in the crawlspace where the line enters, or at the well pressure tank. Then shut off the water heater, open a faucet at the lowest point of the house to drain the lines, and call our 24/7 line.',
    },
    related: ['emergency-service', 'drain-cleaning', 'furnace-boiler-repair'],
  },
  {
    slug: 'emergency-service',
    name: '24/7 Emergency Service',
    icon: 'emergency',
    blurb: 'No heat, burst pipes, sewer backups and leaking tanks. A real person answers, day or night.',
    title: '24/7 Emergency Heating & Plumbing in Kalispell',
    description:
      'Around-the-clock emergency heating and plumbing in the Flathead Valley: no-heat calls, burst and frozen pipes, sewer backups and leaking water heaters.',
    intro:
      'Emergencies do not wait for business hours, and neither do we. Our emergency line is answered by an on-call dispatcher 24 hours a day, every day of the year. Tell us what is happening and we will give you an honest arrival window, the after-hours rate up front, and what to do in the meantime to limit the damage.',
    signsHeading: 'Call the emergency line for',
    signs: [
      'No heat when it is below freezing outside',
      'A burst or leaking pipe you cannot stop',
      'Sewage backing up into the house',
      'A water heater leaking from the tank itself',
      'Frozen pipes and no running water',
      'A boiler relief valve discharging hot water',
    ],
    included: [
      'A person answers, not a voicemail box, 24 hours a day',
      'An honest arrival window and the after-hours rate quoted before we dispatch',
      'Damage control first: water shut-off, temporary repairs and loaner space heaters',
      'Photos and a written summary you can send to your insurance company',
      'Permanent repair the same visit when the parts are on the van',
    ],
    winter: {
      heading: 'If you smell gas, leave first',
      body: 'Do not use switches, phones or anything that could spark inside the house. Get everyone outside, then call 911 and your gas or propane supplier from a safe distance. Once the leak is secured, we will find and repair the problem.',
    },
    related: ['furnace-boiler-repair', 'winterization', 'water-heaters'],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
