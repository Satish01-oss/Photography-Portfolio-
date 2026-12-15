// Wireframe data only. References are linked from the site map.
const pages = {
  home: [
    'Home',
    'maternity_48',
    {
      wall: 'Photo wall',
      about: 'About us',
      studio: 'Studio photos & tour',
      process: 'Our process',
      footer: 'Footer',
    },
  ],
  services: [
    'Services',
    'newborn_38',
    {
      catalogue: 'Choose a service',
      pricing: 'Packages & pricing',
      comparison: 'Before & after',
      films: 'Video comparison',
    },
  ],
  awards: ['Awards', 'kids_43', { recognition: 'Awards & recognition', reviews: 'Client testimonials' }],
  gear: ['Gear', 'fashion_18', { kit: 'Gear & equipment', affiliate: 'Affiliate links' }],
  blog: ['Blog', 'sibling_28', { posts: 'Shoot stories' }],
  careers: ['Careers', 'pre_27', { roles: 'Roles', application: 'Apply & upload a résumé' }],
  contact: [
    'Contact',
    'family_03',
    { inquiry: 'Inquiry form', visit: 'Directions', legal: 'Legal documents' },
  ],
};
const services = [
  ['Maternity', 'maternity_48', 'Pregnancy portraits in the studio, at home or outdoors.'],
  ['Newborn', 'newborn_38', 'Newborn portraits and the family’s first photographs together.'],
  [
    'First 48',
    null,
    'A separate session for the first two days. Ask the team about access and availability.',
  ],
  ['Kids & family', 'sibling_28', 'Infants, toddlers, siblings, cake smashes and family portraits.'],
  [
    'Grow With Me',
    'family_03',
    'Monthly portraits from month one to twelve, maternity to the first birthday, or maternity through twelve months.',
  ],
  [
    'Personal branding',
    'fashion_18',
    'Professional headshots, matrimony portraits, fashion and modelling portfolios.',
  ],
  ['Product & e-commerce', null, 'Jewellery, food, handbags and marketplace photography.'],
  [
    'Wedding & pre-wedding',
    'pre_27',
    'Portraits before and after the wedding, plus coverage of the celebration.',
  ],
  [
    'Events',
    null,
    'Cradle ceremonies, baby showers, Dhoti and Saari functions, first birthdays and corporate events.',
  ],
  [
    'Interiors & architecture',
    null,
    'Hotel, home, villa and commercial interiors, including walkthrough films.',
  ],
];
const packages = [
  ['Photography', 'Portraits and selected, edited photographs.'],
  ['Videography', 'A film of the session or event.'],
  ['Photo + video', 'Still photographs and a film from the same shoot.'],
  ['Reel add-ons', 'Short vertical edits for sharing.'],
];
const wall = [
  ['maternity_48', 'Maternity', 'Red gown, caught mid-throw'],
  ['newborn_07', 'Newborn', 'Held close'],
  ['kids_17', 'Kids', 'A guitar taller than the player'],
  ['wedding_03', 'Couples', 'The nath, up close'],
  ['newborn_38', 'Newborn', 'Twins, wrapped as one'],
  ['kids_43', 'Kids', 'White dress, autumn path'],
  ['fashion_18', 'Portraits', 'The veena player'],
  ['sibling_28', 'Siblings', 'Bubbles on the bench'],
  ['family_03', 'Family', 'Mum and her matching pair'],
  ['pre_27', 'Couples', 'In the pink arches'],
];
const processSteps = [
  ['Talk to us', 'Tell us about the occasion, your ideas and a date that works for you.'],
  ['Choose a package', 'Look through the portfolio together and choose a standard or tailored package.'],
  [
    'Reserve the date',
    'Once we agree on a time, a 50% advance secures your slot. Every session includes a 30-minute buffer.',
  ],
  ['Plan the details', 'We’ll help you choose a theme, outfits and props before shoot day.'],
  ['Come to the shoot', 'Arrive 15 minutes early. The remaining 50% is due when we wrap.'],
  [
    'Select and edit',
    'After payment we edit the selected photographs and films, then deliver them on the agreed timeline.',
  ],
  [
    'Save your files',
    'Download and back up your files within 30 days of delivery. The studio permanently deletes them after that period.',
  ],
];
const policies = {
  privacy: [
    'Privacy policy',
    'privacy-policy',
    'Contact details, inquiry forms and applicant information',
    'How the studio collects, uses and retains personal information.',
  ],
  terms: [
    'Terms & conditions',
    'terms-conditions',
    'Booking, payment and use of photographs',
    'Advance payments, rescheduling, image rights, delivery and the 30-day file retention period.',
  ],
  warranty: [
    'Warranty policy',
    'warranty-policy',
    'Albums and physical products',
    'Coverage, exclusions and how to request help with a delivered product.',
  ],
  cookies: [
    'Cookie policy',
    'cookie-policy',
    'Site preferences and external services',
    'Which cookies are used, why they are needed and how visitors manage their choices.',
  ],
};
const roles = ['Photographer', 'Videographer / cinematographer', 'Photo editor', 'Video editor'];
const reviews = [
  [
    'With a good camera anyone can capture a good image but Shashi knows the right moment to click.',
    'Jinith RS',
    'Baby session',
  ],
  [
    'Right from my maternity to baby infant shoot. Life time best memories',
    'Sampoorna Jagadeesh',
    'Maternity & infant sessions',
  ],
  ['Shashi and Neelam are fun to work with', 'Ankit Bhutoria', 'Baby session'],
];
const posts = [
  {
    title: 'The moment the bubbles took off',
    category: 'Family',
    image: 'sibling_28',
    body: 'Two children, one bench and a handful of bubbles. The photograph catches the instant they both reach up.\n\nFor a family session, bring something the children enjoy doing together. A familiar game gives them somewhere to look and a reason to move.',
    sample: true,
  },
  {
    title: 'Choosing a gown that moves',
    category: 'Maternity',
    image: 'maternity_48',
    body: 'A long train can become the main shape in a portrait. In this frame, the sweep of red draws attention back to the mother.\n\nAsk the team about fabric, space and assistance before selecting an outfit.',
    sample: true,
  },
  {
    title: 'A portrait in the pink arches',
    category: 'Couples',
    image: 'pre_27',
    body: 'The figures occupy a small part of this photograph. The rhythm of the arches gives a sense of the space around them.\n\nInclude a wide view of a meaningful location alongside the close portraits in your album.',
    sample: true,
  },
];
// Retain the studio's published referral tag on identified product links.
// Use model searches for items without a reliable individual listing.
const storeUrl = 'https://www.amazon.in/shop/shashiclicks';
const gear = [
  [
    'Camera',
    'Canon EOS R5 Mark II',
    'Canon-EOS-R5-Mark-II-with-RF-24-105mm-f4L-IS-USM-Lens.jpg',
    'https://link.amazon/B0gNBOWtl',
  ],
  ['Camera', 'Canon EOS R5', 'Canon-R5-camera.jpg', 'B08C68F2DX'],
  ['Camera', 'Canon EOS 5D Mark III', 'Canon-5D-Mark-III.jpg'],
  ['Camera', 'Canon EOS 7D', 'EOS-7D-Canon-Camera-Museum.jpg'],
  [
    'Camera',
    'Nikon Coolpix P100',
    'Nikon-Coolpix-P100-10-MP-Digital-Camera-with-26x-Optical-Vibration-Reduction-VR-Zoom-and-3-Inch-LCD-Black-OLD-MODEL.jpg',
  ],
  ['Lens', 'Canon EF 70–200mm f/2.8L USM', 'Canon-EF-70-200mm-f_2_8L-IS-III-USM-Lens-13803306019_-eBay.jpg'],
  ['Lens', 'Canon RF 70–200mm f/2.8L IS USM', 'download-87.jpg', 'B07ZJGPMBV'],
  ['Lens', 'Canon RF 28–70mm f/2L USM', 'RF28-70mm-F2-L-USM.jpg'],
  ['Lens', 'Canon RF 50mm f/1.4L VCM', 'Canon-RF-50mm-f1_2L-USM.jpg', 'B0DLTNSB3M'],
];
const sources = [
  ['Studio and recognition', ''],
  ['Photography services', 'services/'],
  ['Pricing', 'pricing/'],
  ['Video', 'video/'],
  ['Reviews', 'testimonials/'],
  ['Equipment', 'gear/'],
  ['Blog', 'blog/'],
  ['Careers', 'careers/'],
  ['Contact', 'contact/'],
];
