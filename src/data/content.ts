export const profile = {
  name: 'Francis B M',
  role: 'Laravel Backend Developer',
  location: 'Thiruvananthapuram, Kerala',
  phone: '+91 8138847698',
  email: 'francisfr007@gmail.com',
  github: 'https://github.com/Francis-hiworth',
  linkedin: 'https://www.linkedin.com/in/francisbm1',
  photo: '/francis.jpg',
  photoAlt: 'Francis B M — Laravel Backend Developer',

  headline:
    'Laravel Backend Developer | React | REST APIs | MySQL | AWS',

  summary:
    'Laravel Backend Developer with 2.5+ years of experience building production applications, including marketplace platforms, e-commerce systems, map-based solutions, and enterprise CMS applications. Experienced in designing REST APIs, integrating payment gateways, optimizing databases, and collaborating with Flutter and frontend teams. Currently expanding my expertise in React, Tailwind CSS, TypeScript, and modern SaaS architecture.',
}

export const experience = [
  {
    title: 'PHP / Laravel Developer',
    company: 'Hiworth Solutions Pvt Ltd',
    place: 'Thiruvananthapuram, Kerala',
    period: 'July 2025 – Present',
    points: [
      'Developed and maintained scalable Laravel backend APIs for production web and Flutter applications.',
      'Built and maintained CAZA, a multi-role hunting marketplace featuring authentication, bookings, Stripe Connect, messaging, digital waivers, and notifications.',
      'Customized the MaddParts Bagisto e-commerce platform with vehicle fitment, advanced product filtering, and admin catalog management.',
      'Developed map-based property listing features for The Land App using GeoJSON, interactive maps, and location-based search.',
      'Migrated Blessed Sacrament Church and Osceola Housing Authority from PyroCMS to Laravel AceOne CMS with new themes, enhanced functionality, and improved content management.',
      'Integrated third-party services including Stripe, Authorize.Net, Firebase, Mailgun, and Google Maps APIs.',
      'Optimized backend performance, improved database queries, and collaborated closely with Flutter and frontend developers to deliver production-ready features.',
    ],
  },
  {
    title: 'Web Developer',
    company: 'Cisoft Technologies',
    place: 'Kannur, Kerala',
    period: 'November 2023 – May 2025',
    points: [
      'Developed dynamic websites and form-based web applications using PHP and MySQL.',
      'Built responsive user interfaces with HTML, CSS, JavaScript, jQuery, and Bootstrap.',
      'Implemented AJAX-based features to improve user experience and application performance.',
      'Worked closely with clients to deliver custom business solutions and maintain existing applications.',
    ],
  },
]

export type Project = {
  name: string
  title: string
  tag: string
  role: string
  description: string
  highlights: string[]
  stack: string[]
  github?: string
  live?: string
  image?: string
}

export const projects: Project[] = [
  {
    name: 'CAZA',
  title: 'Multi-Role Hunting Marketplace',
  tag: 'Laravel Product',
  role: 'Laravel Backend Developer',

  description:
    'Primary backend developer for a multi-role hunting marketplace. Built and maintained production Laravel APIs for Flutter applications, covering authentication, bookings, payments, messaging, hunt management, and notifications.',

  highlights: [
    'Developed REST APIs for Flutter mobile application',
    'Implemented booking, hunt management, and notification features',
    'Integrated Stripe Connect and Authorize.Net payment gateways',
    'Built authentication, messaging, and digital waiver workflows',
  ],
    stack: [
      'Laravel 12',
      'REST APIs',
      'Sanctum',
      'Stripe Connect',
      'Authorize.Net',
      'Laravel Reverb',
      'Blade',
      'Alpine.js',
      'Tailwind CSS',
    ],
  },

  {
    name: 'MaddParts',
  title: 'Vehicle Parts E-Commerce Platform',
  tag: 'Bagisto',
  role: 'Laravel Developer',

  description:
    'Contributed to the development of a Bagisto-based e-commerce platform by implementing admin features, product management improvements, image handling, search functionality, and product import workflows.',

  highlights: [
    'Developed admin-side product management features',
    'Implemented image upload and display functionality',
    'Enhanced search functionality',
    'Worked on product import features with the development team',
  ],
    stack: [
      'Bagisto',
      'Laravel 11',
      'Vue.js',
      'MySQL',
      'Redis',
      'Elasticsearch',
      'Stripe',
      'PayPal',
      'AWS S3',
    ],
  },

  {
    name: 'The Land App',
    title: 'Map-Based Property Listing Platform',
    tag: 'Laravel Product',
    role: 'Laravel Backend Developer',
   description:
    'Contributed to the development of a map-based property platform by working on map UI, backend APIs, and property listing features.',
    highlights: [
    'Designed map listing pages',
    'Developed backend APIs for property data',
    'Implemented map markers and location display',
    'Worked with the team on property listing functionality',
  ],
    stack: [
      'Laravel 11',
      'Sanctum',
      'Laravel Breeze',
      'Tailwind CSS',
      'Alpine.js',
      'GeoJSON',
      'Google Maps APIs',
      'Firebase FCM',
      'Mailgun',
    ],
  },

  {
    name: 'Blessed Sacrament Church',
    title: 'CMS Migration & Website Modernization',
    tag: 'AceOne CMS',
    role: 'Laravel Developer',
    description:
    'Contributed to migrating the website from PyroCMS to Laravel AceOne CMS and developed backend APIs for the mobile application.',
    highlights: [
    'Migrated legacy CMS features',
    'Developed mobile APIs',
    'Implemented admin enhancements',
    'Maintained Laravel backend features',
  ],
    stack: [
      'Laravel 13',
      'AceOne CMS',
      'Blade',
      'Tailwind CSS',
      'Vite',
      'DomPDF',
      'Mailgun',
      'OneSignal',
    ],
  },

  {
    name: 'Osceola Housing Authority',
    title: 'Housing Authority CMS Migration',
    tag: 'AceOne CMS',
    role: 'Laravel Developer',
    description:
    'Contributed to the migration of a legacy PyroCMS website to Laravel AceOne CMS, implementing new admin functionality and improving content management.',
    highlights: [
    'Migrated PyroCMS modules',
    'Developed new admin features',
    'Implemented content management improvements',
    'Fixed migration-related issues',
  ],
    stack: [
      'Laravel 12',
      'AceOne CMS',
      'Blade',
      'DomPDF',
      'Mailgun',
      'Google reCAPTCHA',
    ],
  },

  {
    name: 'ProjectFlow',
    title: 'Project Management SaaS',
    tag: 'Personal Project',
    role: 'Full Stack Developer',
    description:
      'A Laravel and React-based project management application built to learn modern full-stack development, REST APIs, authentication, and SaaS architecture.',
    highlights: [
      'Built REST APIs with Laravel',
      'Developed a React frontend using Tailwind CSS',
      'Implemented JWT authentication and protected routes',
      'Integrated Laravel backend with React frontend',
    ],
    stack: [
      'Laravel',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'JWT',
      'MySQL',
    ],
  },
]

export const skills = {
  backend: [
    'Laravel',
    'PHP',
    'REST APIs',
    'MySQL',
    'Laravel Sanctum',
    'JWT Authentication',
    'Stripe',
    'Authorize.Net',
    'Firebase',
    'Mailgun',
    'GeoJSON',
    'Google Maps APIs',
    'CMS Migration',
  ],

  frontend: [
    'React',
    'TypeScript',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Bootstrap',
    'Blade',
    'Alpine.js',
  ],

  database: [
    'MySQL',
    'Redis',
    'Elasticsearch',
  ],

  tools: [
    'Git',
    'GitHub',
    'Postman',
    'AWS EC2',
    'Linux',
    'Vite',
    'Cursor AI',
    'VS Code',
  ],

  currentlyLearning: [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'AWS',
    'SaaS Architecture',
  ],
}

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Federal Institute of Science and Technology (FISAT), Angamaly, Kerala',
    detail:
      'APJ Abdul Kalam Technological University (KTU) · 2021 – 2023 · CGPA/Percentage: 72%',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'IHRD College, Chelakkara, Kerala',
    detail:
      'University of Calicut · 2018 – 2021 · CGPA/Percentage: 68.4%',
  },
]