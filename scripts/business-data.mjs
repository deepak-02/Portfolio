export const services = [
  {
    label: 'Digital menus',
    name: 'Restaurant & Hospitality Websites',
    text: 'Digital menus, QR-based customer experiences, promotional pages and custom business workflows.',
    icon: `<path d="M3 16a9 9 0 0 1 18 0Z"/>
      <path d="M10 4h4m-2 0v3M2 16h20M3 19l1 1q.5.5 1.5.5h13q1 0 1.5-.5l1-1M7 13q.7-1.6 2.4-2.3"/>`,
  },
  {
    label: 'Travel websites',
    name: 'Travel & Tourism Websites',
    text: 'Travel package showcases, destination galleries, accommodation websites and booking enquiry experiences.',
    icon: `<path d="M3.7 20Q1 20 2.3 17.6L8 7.5q1.2-2.2 2.5 0l5.8 10.1Q17.6 20 15 20Z"/>
      <path d="m6 11 2.1 1.7q1.1.9 2.2 0l2.1-1.7m1.6 2.5 1.6-2.4q1.2-1.9 2.4.1l3.7 6.4Q23 20 20.3 20H15"/>
      <circle cx="17.5" cy="5" r="2.4"/>`,
  },
  {
    id: 'flutter',
    label: 'Mobile apps',
    name: 'Mobile Application Development',
    text: 'I build Flutter apps that connect to your backend, from sign-in and data entry to live map updates.',
    icon: `<rect x="4.5" y="2" width="15" height="20" rx="4.2"/>
      <path d="M10 5h4m-3 13.8h2M10 9l-2.5 2.5L10 14m4-5 2.5 2.5L14 14"/>`,
  },
  {
    label: 'Web applications',
    name: 'Custom Web Applications',
    text: 'Responsive web applications, administrative dashboards and business management solutions.',
    icon: `<rect x="2" y="3.5" width="20" height="17" rx="4"/>
      <path d="M2 9h20M9 9v11.5M6 6.3h.1m2.7 0h.1M12.5 13h6m-6 3.5H16"/>`,
  },
  {
    label: 'Online stores',
    name: 'E-commerce Solutions',
    text: 'Custom online storefronts, product catalogues and payment integrations.',
    icon: `<path d="M7 7h10q3.1 0 3.4 3.1l.7 7Q21.5 21.5 17 21.5H7q-4.5 0-4.1-4.4l.7-7Q3.9 7 7 7Z"/>
      <path d="M8 9V6a4 4 0 0 1 8 0v3m-7.5 5a3.8 3.8 0 0 0 7 0"/>`,
  },
  {
    label: 'Backend & APIs',
    name: 'Backend & API Development',
    text: 'Scalable APIs, database architecture, real-time systems and third-party service integrations.',
    icon: `<rect x="2.5" y="3" width="19" height="7.5" rx="3"/>
      <rect x="2.5" y="13.5" width="19" height="7.5" rx="3"/>
      <path d="M6.5 6.75h.1m6.4 0h4.5m-11 10.5h.1m6.4 0h4.5"/>`,
  },
];

export const capabilities = [
  'QR menus', 'Table service', 'Special offers', 'Destination galleries', 'Trip enquiries',
  'Booking flows', 'Flutter apps', 'React websites', 'Admin dashboards', 'Product catalogues',
  'Payments', 'Real-time updates', 'API integrations', 'Database design', 'Custom workflows',
];

export const questions = [
  {
    question: 'Can my restaurant staff update the menu?',
    answer: 'Yes. I can build a dashboard where staff can change prices, mark dishes as sold out and schedule offers. Malabar Table shows how those controls work in a local prototype.',
  },
  {
    question: 'Can guests enquire about a specific travel package?',
    answer: 'Yes. A guest can select a package and start an enquiry with the trip details already filled in. Roamwild previews that message. It does not send a booking or take payment.',
  },
  {
    question: 'What determines the cost and timeline?',
    answer: 'The number of pages, the content you already have and features such as payments or staff accounts affect the estimate. Send your priorities and target launch date so we can agree on a scope.',
  },
  {
    question: 'What happens after launch?',
    answer: 'We agree on the support you need before launch. Tell me who will update the content and which parts of the website or app you want help maintaining.',
  },
];

export const steps = [
  'Understand your business and what your customers need.',
  'Plan the design and agree on the features.',
  'Design and develop your website, app or software.',
  'Review it together and refine the details.',
  'Launch the project and provide the support we agreed on.',
];

export const demos = [
  {
    id: 'malabar-table',
    name: 'Malabar Table',
    title: 'Restaurant & Digital Menu Website',
    category: 'Restaurant & Hospitality',
    url: 'https://malabar-table-demo.vercel.app/',
    description: 'A modern, responsive restaurant website concept combining an elegant digital dining experience with interactive customer features and an administrative dashboard.',
    note: 'The dashboard and table service run as a local prototype for demonstration only.',
    audience: 'Restaurants, cafés, hotels, bakeries and other hospitality businesses.',
    stack: ['React', 'TypeScript', 'Vite', 'GSAP'],
    highlights: ['Digital menu', 'Table QR codes', 'Special offers'],
    features: [
      'Explore Kerala dishes on a rotating platter and search the digital menu in English or Malayalam.',
      'Show promotions, update availability and mark dishes as sold out from the staff dashboard.',
      'Identify tables by QR code and demonstrate how guests can request a waiter.',
      'Browse mobile-first dish pages with individual URLs and descriptive titles for search.',
    ],
    images: {
      homepage: 'Malabar Table homepage with a rotating platter of Kerala dishes',
      mobile: 'Mobile layout with the menu button above the interactive platter',
      menu: 'Digital menu with category tabs, search and dietary filters',
      'prawn-moilee': 'Prawn Moilee with Malayalam name, portion choices and special pricing',
      offers: 'Menu filtered to show the Prawn Moilee promotion',
      dashboard: 'Prototype staff dashboard showing menu visits and dish availability',
    },
  },
  {
    id: 'roamwild',
    name: 'Roamwild',
    title: 'Interactive Website Showcase',
    category: 'Travel & Tourism',
    url: 'https://travel-demo-phi.vercel.app/',
    description: 'A premium, cinematic travel website concept designed for travel organizers, tourism businesses and accommodation providers, featuring immersive animations, destination showcases and direct customer enquiry experiences.',
    note: 'Roamwild is a fictional brand. Its WhatsApp preview lets you copy a sample enquiry without sending a message or booking a trip.',
    audience: 'Travel and group trip organizers, camping providers, resorts, homestays, adventure tourism companies and accommodation booking agencies.',
    stack: ['React', 'TypeScript', 'Vite', 'GSAP', 'Lenis'],
    highlights: ['Package filters', 'Photo galleries', 'Enquiry preview'],
    features: [
      'Explore destinations through cinematic photography and interactive transitions.',
      'Scroll through layered postcard views with depth effects and scroll-triggered animation.',
      'Filter packages by region or experience, then compare stays and trip highlights.',
      'Browse mobile-friendly galleries and try the WhatsApp booking enquiry flow.',
    ],
    images: {
      homepage: 'Roamwild destination selector over misty tea gardens in Munnar',
      mobile: 'Roamwild mobile homepage with circular destination controls',
      destinations: 'Region and experience filters on the destinations page',
      postcards: 'Four interactive destination postcards from the Kerala collection',
      packages: 'Travel package cards for Munnar, forest stays and camping',
      munnar: 'Munnar tea trails itinerary with duration and trip highlights',
      gallery: 'Travel journal with a forest pool and photo filters',
      experiences: 'Gallery of camps, hillside stays and backwater journeys',
      about: 'Roamwild introduction beside a photograph of hikers at a cabin',
    },
  },
];
