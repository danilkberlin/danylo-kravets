window.DATA = {
  profile: {
    name: 'Danylo Kravets',
    initials: 'DK',

    photos: {
      portrait: { jpg: 'img/portrait.jpg', webp: 'img/portrait.webp', w: 760,  h: 950 },
      about:    { jpg: 'img/about.jpg',    webp: 'img/about.webp',    w: 1200, h: 800 }
    },

    links: {
      email:    'danilkravets19@gmail.com',
      github:   'https://github.com/danilkberlin',
      linkedin: 'https://www.linkedin.com/in/danylo-kravets-b29233380',
      telegram: 'https://t.me/danilkravets',
      cv:       'assets/cv.pdf'
    },
    web3formsKey: 'c40f4059-64bd-4ae7-927a-0a26a120f5fd'
  },

  heroTech: ['PHP', 'Laravel', 'Spryker', 'Java', 'Python'],

  skills: [
    { id: 'languages',      items: ['PHP', 'Java', 'Python'] },
    { id: 'frameworks',     items: ['Laravel', 'Filament', 'Spryker'] },
    { id: 'databases',      items: ['MySQL', 'PostgreSQL', 'SQLite', 'Redis'] },
    { id: 'infrastructure', items: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'New Relic', 'RabbitMQ'] },
    { id: 'architecture',   items: ['MVC', 'DDD', 'SOLID', 'Design Patterns'] },
    { id: 'practices',      items: ['Git', 'REST API', 'Unit Tests', 'Functional Tests', 'E2E Tests'] }
  ],

  experience: [
    {
      id: 'tk-trainee',
      company: 'Turbine Kreuzberg',
      role: 'Trainee Software Development · Backend',
      start: '2024-09-01',
      end: null,
      freezeAt: '2027-07-01',
      stack: [
        'PHP', 'Laravel', 'Filament', 'Spryker', 'Redis',
        'Docker', 'Kubernetes', 'Jenkins', 'New Relic', 'CI/CD'
      ],
      placeholder: false
    }

  ],

  education: [
    {
      id: 'edu-1',
      years: '',
      placeholder: true
    }
  ],

  spokenLanguages: [
    { id: 'uk', level: 'native' },
    { id: 'ru', level: 'native' },
    { id: 'de', level: 'B2' },
    { id: 'en', level: 'A2' }
  ],

  projectTags: ['api', 'microservices', 'opensource'],

  projects: [
    {
      id: 'project-1',
      tags: ['api'],
      tech: [],
      links: { repo: '', demo: '' },
      featured: true,
      placeholder: true
    },
    {
      id: 'project-2',
      tags: ['microservices'],
      tech: [],
      links: { repo: '', demo: '' },
      featured: true,
      placeholder: true
    },
    {
      id: 'project-3',
      tags: ['opensource'],
      tech: [],
      links: { repo: '', demo: '' },
      featured: true,
      placeholder: true
    }
  ]
};
