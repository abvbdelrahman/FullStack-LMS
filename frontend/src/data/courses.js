const courses = [
  {
    id: 1,
    title: 'React Fundamentals with Vite',
    description:
      'Build user interfaces with components, props, state and hooks, then bundle them with Vite. The course ends with a small app you can deploy.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee',
    instructor: {
      name: 'Youssef Kamal',
      avatar: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A5C52%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EYK%3C/text%3E%3C/svg%3E',
      role: 'Frontend Engineer',
    },
    duration: '6 hours to complete',
    modules: '24 lessons',
    rating: 4.6,
    reviews: 312,
    price: 0,
    whatYouLearn: [
      'Break a page into components and pass data with props.',
      'Manage local and shared state with hooks and context.',
      'Call a REST API from a component and handle loading and errors.',
      'Build and preview a production bundle with Vite.',
    ],
    materialIncludes: [
      'Downloadable lesson notes',
      'Full lifetime access',
      'Access on mobile and desktop',
      '1 practice project',
    ],
    requirements: [
      'Comfortable with HTML, CSS and basic JavaScript.',
    ],
    tags: ['react', 'frontend', 'javascript'],
    audience: 'Developers who know some JavaScript and want to build interfaces with React.',
    sections: [
      {
        title: 'Getting started',
        items: [
          { label: 'Why components', duration: '08:00' },
          { label: 'Project setup with Vite', duration: '08:00' },
          { label: 'JSX in practice', duration: '08:00' },
        ],
      },
      {
        title: 'State and effects',
        items: [
          { label: 'useState and events', duration: '08:00' },
          { label: 'useEffect and data fetching', duration: '08:00' },
          { label: 'Lifting state up', duration: '08:00' },
        ],
      },
      {
        title: 'Finishing the app',
        items: [
          { label: 'Routing with React Router', duration: '08:00' },
          { label: 'Building for production', duration: '08:00' },
          { label: 'Deploying the app', duration: '08:00' },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Node.js and Express: REST APIs from Scratch',
    description:
      'Write a REST API with Node.js and Express: routing, middleware, validation, error handling and file structure that survives growth.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
    instructor: {
      name: 'Mariam Adel',
      avatar: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A3D3D%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EMA%3C/text%3E%3C/svg%3E',
      role: 'Backend Engineer',
    },
    duration: '8 hours to complete',
    modules: '31 lessons',
    rating: 4.7,
    reviews: 268,
    price: 19,
    whatYouLearn: [
      'Design resource-based routes and status codes.',
      'Write middleware for validation, logging and errors.',
      'Structure an Express project into routes, controllers and models.',
      'Document the API so a frontend team can use it.',
    ],
    materialIncludes: [
      'Downloadable lesson notes',
      'Full lifetime access',
      'API starter repository',
      '3 practice exercises',
    ],
    requirements: [
      'Basic JavaScript, and a terminal you can run Node in.',
    ],
    tags: ['node', 'express', 'backend'],
    audience: 'Developers moving from writing scripts to building a service.',
    sections: [
      {
        title: 'Express basics',
        items: [
          { label: 'The request lifecycle', duration: '08:00' },
          { label: 'Routing and middleware', duration: '08:00' },
          { label: 'Handling errors in one place', duration: '08:00' },
        ],
      },
      {
        title: 'A real API',
        items: [
          { label: 'Controllers and services', duration: '08:00' },
          { label: 'Validating input', duration: '08:00' },
          { label: 'Pagination and filtering', duration: '08:00' },
        ],
      },
      {
        title: 'Shipping it',
        items: [
          { label: 'Environment variables', duration: '08:00' },
          { label: 'Logging', duration: '08:00' },
          { label: 'Documenting the endpoints', duration: '08:00' },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'TypeScript for JavaScript Developers',
    description:
      'Add types to code you already write: interfaces, generics, narrowing and the compiler settings that matter, without rewriting everything.',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea',
    instructor: {
      name: 'Omar Hassan',
      avatar: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%23063B3B%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EOH%3C/text%3E%3C/svg%3E',
      role: 'Software Engineer',
    },
    duration: '5 hours to complete',
    modules: '22 lessons',
    rating: 4.5,
    reviews: 194,
    price: 0,
    whatYouLearn: [
      'Type functions, objects and arrays without fighting the compiler.',
      'Use unions and narrowing instead of any.',
      'Write reusable generic helpers.',
      'Configure tsconfig for a Node project and a React project.',
    ],
    materialIncludes: [
      'Downloadable lesson notes',
      'Full lifetime access',
      'Exercise repository',
      '1 final exercise',
    ],
    requirements: [
      'Working knowledge of JavaScript functions and objects.',
    ],
    tags: ['typescript', 'javascript'],
    audience: 'JavaScript developers who want type safety in existing projects.',
    sections: [
      {
        title: 'The type system',
        items: [
          { label: 'Primitive types', duration: '08:00' },
          { label: 'Objects and interfaces', duration: '08:00' },
          { label: 'Unions and narrowing', duration: '08:00' },
        ],
      },
      {
        title: 'Types in practice',
        items: [
          { label: 'Generics', duration: '08:00' },
          { label: 'Typing async code', duration: '08:00' },
          { label: 'Migrating a file at a time', duration: '08:00' },
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'MongoDB and Mongoose: Modelling Real Data',
    description:
      'Model documents for a real application: schemas, references versus embedding, indexes, validation and queries that stay fast as data grows.',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d',
    instructor: {
      name: 'Nour Ibrahim',
      avatar: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A5C52%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3ENI%3C/text%3E%3C/svg%3E',
      role: 'Database Engineer',
    },
    duration: '6 hours to complete',
    modules: '26 lessons',
    rating: 4.6,
    reviews: 151,
    price: 19,
    whatYouLearn: [
      'Choose between embedding and referencing for a given screen.',
      'Write schema validation that rejects bad data early.',
      'Add indexes and read a query plan.',
      'Shape queries so the API returns only what the UI needs.',
    ],
    materialIncludes: [
      'Downloadable lesson notes',
      'Full lifetime access',
      'Sample dataset',
      '2 practice exercises',
    ],
    requirements: [
      'Basic JavaScript, and MongoDB running locally or on Atlas.',
    ],
    tags: ['mongodb', 'mongoose', 'database'],
    audience: 'Backend developers designing their first production schema.',
    sections: [
      {
        title: 'Documents and schemas',
        items: [
          { label: 'Collections and documents', duration: '08:00' },
          { label: 'Schema design trade-offs', duration: '08:00' },
          { label: 'Validation and defaults', duration: '08:00' },
        ],
      },
      {
        title: 'Queries',
        items: [
          { label: 'Find, sort and paginate', duration: '08:00' },
          { label: 'Indexes and performance', duration: '08:00' },
          { label: 'Aggregation basics', duration: '08:00' },
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'PostgreSQL and Prisma Essentials',
    description:
      'Relational data with PostgreSQL and a typed client: tables, relations, migrations and queries from a Node service.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    instructor: {
      name: 'Karim Fathy',
      avatar: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A3D3D%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EKF%3C/text%3E%3C/svg%3E',
      role: 'Backend Engineer',
    },
    duration: '7 hours to complete',
    modules: '28 lessons',
    rating: 4.7,
    reviews: 176,
    price: 24,
    whatYouLearn: [
      'Model one-to-many and many-to-many relations.',
      'Write migrations you can run forward safely.',
      'Query with Prisma and keep types from the schema.',
      'Use transactions where two writes must succeed together.',
    ],
    materialIncludes: [
      'Downloadable lesson notes',
      'Full lifetime access',
      'Prisma starter project',
      '2 practice exercises',
    ],
    requirements: [
      'Basic JavaScript, and some SQL helps but is not required.',
    ],
    tags: ['postgresql', 'prisma', 'database'],
    audience: 'Developers who have used MongoDB and need relational data.',
    sections: [
      {
        title: 'Relational basics',
        items: [
          { label: 'Tables and relations', duration: '08:00' },
          { label: 'Designing the schema', duration: '08:00' },
          { label: 'Migrations', duration: '08:00' },
        ],
      },
      {
        title: 'Prisma in a Node service',
        items: [
          { label: 'The Prisma client', duration: '08:00' },
          { label: 'Filtering and relations', duration: '08:00' },
          { label: 'Transactions', duration: '08:00' },
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'Authentication and Sessions in Node.js',
    description:
      'Password hashing, JSON Web Tokens, cookie sessions, refresh tokens and the mistakes that turn a login form into a vulnerability.',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c',
    instructor: {
      name: 'Salma Nabil',
      avatar: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%23063B3B%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3ESN%3C/text%3E%3C/svg%3E',
      role: 'Security Engineer',
    },
    duration: '5 hours to complete',
    modules: '20 lessons',
    rating: 4.8,
    reviews: 203,
    price: 29,
    whatYouLearn: [
      'Hash passwords correctly and never store the plain text.',
      'Compare cookie sessions with bearer tokens and pick one.',
      'Protect routes and check roles on the server, not the client.',
      'Handle logout, expiry and password reset safely.',
    ],
    materialIncludes: [
      'Downloadable lesson notes',
      'Full lifetime access',
      'Reference implementation',
      '1 security checklist',
    ],
    requirements: [
      'You have built at least one Express route before.',
    ],
    tags: ['auth', 'security', 'node'],
    audience: 'Backend developers adding accounts to an application.',
    sections: [
      {
        title: 'Credentials',
        items: [
          { label: 'Hashing and salting', duration: '08:00' },
          { label: 'Login and failure handling', duration: '08:00' },
          { label: 'Password reset by email', duration: '08:00' },
        ],
      },
      {
        title: 'Sessions and tokens',
        items: [
          { label: 'Cookies versus bearer tokens', duration: '08:00' },
          { label: 'Refresh and expiry', duration: '08:00' },
          { label: 'Protecting routes', duration: '08:00' },
        ],
      },
    ],
  },
  {
    id: 7,
    title: 'Writing Tests with Node\'s Test Runner',
    description:
      'Test a Node service without a heavy framework: the built-in test runner, assertions, test doubles and what is worth testing first.',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea',
    instructor: {
      name: 'Tarek Mansour',
      avatar: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A5C52%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3ETM%3C/text%3E%3C/svg%3E',
      role: 'QA Engineer',
    },
    duration: '4 hours to complete',
    modules: '18 lessons',
    rating: 4.5,
    reviews: 118,
    price: 0,
    whatYouLearn: [
      'Run tests with node --test and read the output.',
      'Test pure functions, then routes, then the database layer.',
      'Replace slow dependencies with test doubles.',
      'Wire tests into a CI workflow.',
    ],
    materialIncludes: [
      'Downloadable lesson notes',
      'Full lifetime access',
      'Example test suite',
      '1 practice exercise',
    ],
    requirements: [
      'You can write and run a Node.js script.',
    ],
    tags: ['testing', 'node', 'quality'],
    audience: 'Developers whose projects have no automated tests yet.',
    sections: [
      {
        title: 'The basics',
        items: [
          { label: 'node --test and assertions', duration: '08:00' },
          { label: 'Organising test files', duration: '08:00' },
          { label: 'Reading failures', duration: '08:00' },
        ],
      },
      {
        title: 'Beyond unit tests',
        items: [
          { label: 'Test doubles', duration: '08:00' },
          { label: 'Testing HTTP routes', duration: '08:00' },
          { label: 'Tests in CI', duration: '08:00' },
        ],
      },
    ],
  },
  {
    id: 8,
    title: 'Deploying a Full-Stack App on Vercel',
    description:
      'Take a React frontend and an Express API from localhost to a public URL: environment variables, build settings, CORS and what to check after the first deploy.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
    instructor: {
      name: 'Hana Youssef',
      avatar: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A3D3D%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EHY%3C/text%3E%3C/svg%3E',
      role: 'Platform Engineer',
    },
    duration: '3 hours to complete',
    modules: '14 lessons',
    rating: 4.4,
    reviews: 96,
    price: 0,
    whatYouLearn: [
      'Deploy a static frontend and a Node API as two projects.',
      'Set environment variables without committing secrets.',
      'Fix the CORS and rewrite mistakes that break the first deploy.',
      'Check logs and roll back a bad deployment.',
    ],
    materialIncludes: [
      'Downloadable lesson notes',
      'Full lifetime access',
      'Deployment checklist',
    ],
    requirements: [
      'A working full-stack project to deploy.',
    ],
    tags: ['deployment', 'vercel', 'devops'],
    audience: 'Developers who have only run projects on localhost.',
    sections: [
      {
        title: 'Before the first deploy',
        items: [
          { label: 'Build settings', duration: '08:00' },
          { label: 'Environment variables', duration: '08:00' },
          { label: 'Rewrites and CORS', duration: '08:00' },
        ],
      },
      {
        title: 'After the deploy',
        items: [
          { label: 'Reading logs', duration: '08:00' },
          { label: 'Rolling back', duration: '08:00' },
          { label: 'Custom domains', duration: '08:00' },
        ],
      },
    ],
  },
];

export default courses;
