export interface CourseCurriculumModule {
  moduleTitle: string;
  topics: string[];
}

export interface TrainingCourseData {
  id: number;
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  shortDescription: string;
  fullDescription: string;
  overview: string;
  learningObjectives: string[];
  curriculum: CourseCurriculumModule[];
  technologies: string[];
  duration: string;
  learningMode: 'Classroom' | 'Online' | 'Hybrid' | string;
  eligibility: string;
  batchInfo: string;
  certificationDetails: string;
  image: string;
  banner: string;
  isFeatured: boolean;
  isTrending: boolean;
  isPublished: boolean;
  order: number;
  faqs: { question: string; answer: string }[];
}

export interface TrainingInquiryData {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  course: string;
  preferredMode: string;
  message?: string;
  status: 'New' | 'Contacted' | 'Enrolled' | 'Archived';
  createdAt: string;
}

export interface TrainingGalleryItem {
  id: number;
  title: string;
  category: 'Graduation' | 'Training';
  imageUrl: string;
  caption: string;
  date: string;
}

export const trainingCategories = [
  { id: 'all', name: 'All Courses', slug: 'all' },
  { id: 'web', name: 'Web Design & Development', slug: 'web-development' },
  { id: 'mern', name: 'MERN / MEAN Stack', slug: 'mern-mean-stack' },
  { id: 'fullstack', name: 'Full Stack Development', slug: 'full-stack-development' },
  { id: 'mobile', name: 'Mobile App Development', slug: 'mobile-app-development' },
  { id: 'python', name: 'Python & AI', slug: 'python-ai' },
  { id: 'frontend', name: 'Frontend Development', slug: 'frontend-development' },
  { id: 'backend', name: 'Backend Development', slug: 'backend-development' },
];

export const initialTrainingCourses: TrainingCourseData[] = [
  {
    id: 1,
    slug: 'full-stack-web-development',
    title: 'Full Stack Web Development Masterclass',
    category: 'Full Stack Development',
    categorySlug: 'full-stack-development',
    shortDescription:
      'Master front-to-back web application development with modern React, Node.js, Express, PostgreSQL/MySQL, and cloud deployments.',
    fullDescription:
      'A comprehensive, industry-tailored full stack engineering program designed by senior tech leads at Aarnik Technology. Learn modern HTML5/CSS3, responsive UI frameworks, JavaScript ES2024, TypeScript, React 19, RESTful API design with Node.js/Express, relational databases, Docker fundamentals, and production deployment on AWS/Vercel.',
    overview:
      'This course is crafted for students, fresh graduates, and aspiring software engineers who want to build complete, scalable web applications from scratch. You will work on real client simulation projects and follow professional agile development methodologies.',
    learningObjectives: [
      'Design and build responsive, accessible web frontends using modern React and Tailwind CSS',
      'Architect robust RESTful APIs and microservices using Node.js, Express, and TypeScript',
      'Model and optimize relational databases (MySQL, PostgreSQL) using Prisma ORM',
      'Implement secure authentication (JWT, OAuth2, session management) and role-based access control',
      'Deploy full-stack applications with CI/CD pipelines, Docker containers, and cloud platforms',
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: Modern Frontend Architecture',
        topics: [
          'Semantic HTML5, CSS3, Flexbox, and CSS Grid',
          'Tailwind CSS & Component-Driven UI Engineering',
          'Advanced JavaScript (ES6+), Closures, Async/Await & Event Loop',
          'TypeScript Fundamentals & Type Safety in Applications',
        ],
      },
      {
        moduleTitle: 'Module 2: React.js & State Management',
        topics: [
          'React 19 Components, Props, Custom Hooks, and Lifecycle',
          'Context API, Zustand, and Redux Toolkit',
          'Next.js 15 App Router, Server Components & Server Actions',
          'Client-side Routing, Form Validation (Zod & React Hook Form)',
        ],
      },
      {
        moduleTitle: 'Module 3: Backend & API Engineering with Node.js',
        topics: [
          'Node.js Runtime, Event-Driven Architecture & Streams',
          'Express.js Framework, Middleware Chains & Error Handling',
          'RESTful API Best Practices, API Versioning & Swagger Docs',
          'JWT Authentication, Password Hashing (bcrypt), & Rate Limiting',
        ],
      },
      {
        moduleTitle: 'Module 4: Databases, ORMs & Production Deployment',
        topics: [
          'Relational Database Modeling with MySQL & PostgreSQL',
          'Prisma ORM: Migrations, Relations & Transaction Queries',
          'Dockerizing Web Apps & Multi-Stage Builds',
          'CI/CD Pipelines, GitHub Actions & Vercel / AWS EC2 Deployment',
        ],
      },
    ],
    technologies: ['React 19', 'Next.js 15', 'Node.js', 'Express', 'TypeScript', 'MySQL', 'Prisma', 'Tailwind CSS', 'Docker', 'Git'],
    duration: '4 Months (16 Weeks)',
    learningMode: 'Hybrid (Classroom + Online)',
    eligibility: 'B.Tech/BE (CS/IT/EC), BCA, MCA, B.Sc IT or diploma graduates with basic programming knowledge.',
    batchInfo: 'Weekday & Weekend Batches Available. Max 10 students per batch.',
    certificationDetails:
      'Industry-recognized Certificate of Full Stack Software Development from Aarnik Technology upon successful completion of the capstone project.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80',
    isFeatured: true,
    isTrending: true,
    isPublished: true,
    order: 1,
    faqs: [
      {
        question: 'Do I need prior coding experience to join this course?',
        answer:
          'Basic understanding of programming logic is helpful, but we begin with foundational web principles and ramp up to advanced full-stack concepts with hands-on mentor guidance.',
      },
      {
        question: 'Will I work on live commercial client projects?',
        answer:
          'Yes! During the final 4 weeks, every student participates in a live software project guided by Aarnik Technology senior developers.',
      },
      {
        question: 'What is the schedule of classes?',
        answer:
          'We offer flexible weekday morning/evening batches (2 hours daily) as well as intensive weekend batches for working professionals.',
      },
    ],
  },
  {
    id: 2,
    slug: 'mern-stack-development',
    title: 'MERN Stack Development Intensive',
    category: 'MERN / MEAN Stack',
    categorySlug: 'mern-mean-stack',
    shortDescription:
      'Build scalable JavaScript applications with MongoDB, Express.js, React.js, and Node.js. Focus on real-time web apps and microservices.',
    fullDescription:
      'The MERN Stack course provides end-to-end expertise in modern JavaScript web development. Learn how to architect single-page applications (SPAs), build WebSocket-powered real-time features, integrate payment gateways, and manage complex NoSQL database schemas with MongoDB and Mongoose.',
    overview:
      'Designed for aspiring web engineers who want to become proficient in full JavaScript/TypeScript application stacks. Includes hands-on projects such as an E-commerce platform, Social Dashboard, and Real-Time Chat Engine.',
    learningObjectives: [
      'Master the complete JavaScript/TypeScript ecosystem on frontend and backend',
      'Design scalable MongoDB schemas, indexing strategies, and aggregation pipelines',
      'Build modular, testable REST & GraphQL APIs with Express and Node.js',
      'Develop dynamic single page applications with React, React Query, and Tailwind',
      'Implement real-time features using WebSockets (Socket.io) and Redis Pub/Sub',
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: MongoDB & Data Persistence',
        topics: [
          'NoSQL Principles vs Relational Databases',
          'CRUD Operations & Advanced Aggregation Framework',
          'Mongoose Schema Design, Validation & Virtuals',
          'Database Indexing, Query Optimization & Sharding Concepts',
        ],
      },
      {
        moduleTitle: 'Module 2: Node.js & Express Architecture',
        topics: [
          'Event-Driven Programming & Asynchronous Patterns',
          'Express Router, Controller-Service Architecture',
          'Authentication using JWT & Refresh Token Rotation',
          'File Uploads with Cloudinary / AWS S3',
        ],
      },
      {
        moduleTitle: 'Module 3: React 19 Frontend Engineering',
        topics: [
          'Component Composition & Advanced React Patterns',
          'State Management with TanStack React Query',
          'Form Management, Error Boundaries, and Suspense',
          'Optimizing Web Vitals & Production Bundles',
        ],
      },
      {
        moduleTitle: 'Module 4: Real-time Communication & Capstone',
        topics: [
          'WebSockets Architecture with Socket.io',
          'Payment Gateway Integration (Razorpay / Stripe)',
          'Automated Testing with Jest and Supertest',
          'Full Stack Capstone Project Deployment',
        ],
      },
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io', 'Mongoose', 'Tailwind CSS', 'JWT'],
    duration: '3 Months (12 Weeks)',
    learningMode: 'Hybrid (Classroom + Online)',
    eligibility: 'Knowledge of HTML, CSS, and basic JavaScript fundamentals.',
    batchInfo: 'Morning and Evening batches. 8-10 students per batch.',
    certificationDetails:
      'Aarnik Technology MERN Stack Certified Developer credential and verified project portfolio.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80',
    isFeatured: true,
    isTrending: true,
    isPublished: true,
    order: 2,
    faqs: [
      {
        question: 'Is MERN stack still relevant in 2026?',
        answer:
          'Absolutely. JavaScript and TypeScript remain the most widely used technologies across modern tech startups and enterprise software firms.',
      },
      {
        question: 'Do you provide resume and interview preparation?',
        answer:
          'Yes, our senior engineers review your resume, conduct mock technical interviews, and assist with GitHub portfolio presentation.',
      },
    ],
  },
  {
    id: 3,
    slug: 'flutter-mobile-app-development',
    title: 'Flutter & Dart Cross-Platform Mobile Development',
    category: 'Mobile App Development',
    categorySlug: 'mobile-app-development',
    shortDescription:
      'Build high-performance, beautiful native iOS and Android apps from a single codebase using Google Flutter and Dart.',
    fullDescription:
      'Learn mobile application engineering from the ground up with Google Flutter. Master Dart 3 language features, widget lifecycles, state management with Bloc and Riverpod, local SQLite/Hive persistence, Firebase integration, RESTful API consumption, and deployment to Google Play Store and Apple App Store.',
    overview:
      'Mobile apps require smooth 60fps animations, cross-platform consistency, and clean software architecture. This course gives you real-world mobile development workflows used by top agencies and product companies.',
    learningObjectives: [
      'Master Dart 3: Null safety, OOP principles, Streams, and Futures',
      'Build custom, animated, and responsive mobile UIs with Flutter widgets',
      'Implement enterprise state management using Bloc / Cubit and Riverpod',
      'Integrate device hardware: Camera, Geolocation, Push Notifications, and Biometrics',
      'Deploy production apps to Google Play Console and Apple App Store Connect',
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: Dart 3 & Flutter Foundations',
        topics: [
          'Dart Language: Types, Null Safety, Collections, Async/Await',
          'Flutter Framework Overview, Widget Tree & Element Tree',
          'Stateless vs Stateful Widgets, Build Context, & Lifecycle',
          'Responsive Layouts with MediaQuery, LayoutBuilder & Slivers',
        ],
      },
      {
        moduleTitle: 'Module 2: Advanced State Management & Architecture',
        topics: [
          'State Management with Provider, Riverpod, and BLoC Pattern',
          'Clean Architecture in Flutter: Domain, Data, Presentation layers',
          'Navigation 2.0 & GoRouter declarative routing',
          'Offline Storage with Hive, Isar, and SQLite',
        ],
      },
      {
        moduleTitle: 'Module 3: Hardware, APIs & Firebase Integration',
        topics: [
          'REST API Integration with Dio, Interceptors, and Retrofit',
          'Firebase Authentication, Firestore, and Cloud Functions',
          'Push Notifications with Firebase Cloud Messaging (FCM)',
          'Device Camera, Location, Sensor, and Biometric Auth',
        ],
      },
      {
        moduleTitle: 'Module 4: Testing, Performance & App Store Publishing',
        topics: [
          'Unit Testing, Widget Testing & Integration Testing in Flutter',
          'Profiling App Performance, Reducing APK & IPA bundle size',
          'App Signing, ProGuard, Keystore generation for Android',
          'Publishing workflow for Google Play Store & Apple App Store',
        ],
      },
    ],
    technologies: ['Flutter', 'Dart', 'BLoC', 'Firebase', 'REST APIs', 'SQLite', 'Git', 'Android Studio'],
    duration: '3 Months (12 Weeks)',
    learningMode: 'Hybrid (Classroom + Online)',
    eligibility: 'Basic knowledge of any object-oriented programming language (Java, C++, C#, Python, or JS).',
    batchInfo: 'Weekday and Weekend options. Max 8 students per batch.',
    certificationDetails:
      'Aarnik Technology Certified Mobile Application Developer credential with published mobile projects.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1600&q=80',
    isFeatured: true,
    isTrending: true,
    isPublished: true,
    order: 3,
    faqs: [
      {
        question: 'Do I need a Mac to learn Flutter?',
        answer:
          'No! You can develop Android applications seamlessly on Windows/Linux. For iOS testing, our in-house lab provides Mac workstations for building and simulator testing.',
      },
      {
        question: 'How many apps will I build during the course?',
        answer:
          'You will build at least 4 practical apps, including a finished Capstone Application ready for submission to app stores.',
      },
    ],
  },
  {
    id: 4,
    slug: 'python-programming-django',
    title: 'Python Programming, Django & Backend Engineering',
    category: 'Python & AI',
    categorySlug: 'python-ai',
    shortDescription:
      'From core Python programming to enterprise web backends with Django, REST Framework, PostgreSQL, and Celery asynchronous tasks.',
    fullDescription:
      'Python is the world’s most versatile programming language. This in-depth course teaches Python from fundamental data structures to advanced concepts (decorators, generators, concurrency), followed by production backend engineering using Django, Django REST Framework (DRF), Celery background queues, Redis caching, and automated testing.',
    overview:
      'Ideal for anyone seeking a solid software engineering foundation with Python. Prepares you for roles in backend development, data engineering, and automated cloud systems.',
    learningObjectives: [
      'Master core and advanced Python: OOP, decorators, generators, and multi-threading',
      'Architect robust web applications with the Django MVC / MVT framework',
      'Build enterprise RESTful APIs with Django REST Framework (DRF)',
      'Implement asynchronous processing with Celery, Redis, and WebSockets (Django Channels)',
      'Write comprehensive unit tests with pytest and deploy to cloud Linux servers',
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: Core Python & Object-Oriented Programming',
        topics: [
          'Python Syntax, Control Flow, Lists, Tuples, Dictionaries & Sets',
          'Functions, *args/**kwargs, Lambda, Comprehensions & Iterators',
          'OOP in Python: Classes, Inheritance, Polymorphism, Magic Methods',
          'File I/O, Exception Handling, Logging & Virtual Environments',
        ],
      },
      {
        moduleTitle: 'Module 2: Django Web Framework Mastery',
        topics: [
          'Django Project Architecture, Settings, Apps, and URLs',
          'Django ORM: Models, Migrations, QuerySets & Relationships',
          'Views, Class-Based Views (CBVs), Forms & Template Engine',
          'Built-in Admin Customization, Signals, and Middleware',
        ],
      },
      {
        moduleTitle: 'Module 3: Django REST Framework (DRF)',
        topics: [
          'Serializers, ModelSerializers & Nested Data Validation',
          'ViewSets, Generic Views & Routers',
          'JWT Authentication, Permissions & Custom Throttling',
          'API Documentation with Swagger / OpenAPI',
        ],
      },
      {
        moduleTitle: 'Module 4: Asynchronous Architecture & Deployment',
        topics: [
          'Background Tasks with Celery & Redis Message Broker',
          'Real-time Communication using Django Channels & WebSockets',
          'Automated Testing with pytest and Coverage Reports',
          'Deploying with Gunicorn, Nginx & PostgreSQL on Ubuntu Linux',
        ],
      },
    ],
    technologies: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'Linux'],
    duration: '3.5 Months (14 Weeks)',
    learningMode: 'Hybrid (Classroom + Online)',
    eligibility: 'Open to all graduates and undergraduates with an interest in backend programming.',
    batchInfo: 'Batches starting 1st and 15th of every month. Limited seats.',
    certificationDetails:
      'Certificate in Professional Python & Django Backend Engineering from Aarnik Technology.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&q=80',
    isFeatured: true,
    isTrending: true,
    isPublished: true,
    order: 4,
    faqs: [
      {
        question: 'Does this course cover artificial intelligence or data science?',
        answer:
          'This course focuses on professional backend software engineering with Python and Django. We also introduce Python data handling libraries (NumPy, Pandas) as a bridge to data engineering.',
      },
      {
        question: 'Will I learn how to deploy on a real Linux server?',
        answer:
          'Yes, you will set up a live VPS with Ubuntu, Nginx, Gunicorn, SSL certificates, and PostgreSQL.',
      },
    ],
  },
  {
    id: 5,
    slug: 'reactjs-frontend-development',
    title: 'Advanced React.js & Modern Frontend Engineering',
    category: 'Frontend Development',
    categorySlug: 'frontend-development',
    shortDescription:
      'Specialize in high-performance frontend interfaces with React 19, Next.js, TypeScript, Tailwind CSS, and TanStack tools.',
    fullDescription:
      'Become an elite frontend engineer. Learn modern component composition, render optimization, React 19 hooks (useActionState, useOptimistic), TypeScript interfaces, responsive design principles, web accessibility (WCAG), and state orchestration with TanStack Query and Zustand.',
    overview:
      'Frontend engineering has evolved into a sophisticated discipline. This course focuses on building fast, resilient, and beautifully designed user interfaces that provide seamless digital experiences.',
    learningObjectives: [
      'Write type-safe, maintainable frontend applications using TypeScript and React',
      'Optimize web performance: Core Web Vitals, code-splitting, and memoization',
      'Build reusable design systems with Tailwind CSS, Radix UI, and Shadcn UI',
      'Manage server and client state seamlessly with TanStack Query and Zustand',
      'Automate unit testing for UI components using Vitest and React Testing Library',
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: Advanced TypeScript & Modern React',
        topics: [
          'TypeScript Generics, Utility Types, and Discriminated Unions',
          'React 19 Architecture: Concurrent Mode, Actions, and Server Components',
          'Custom Hooks Pattern & Reusable Logic Extraction',
          'Component Composition and Headless UI primitives',
        ],
      },
      {
        moduleTitle: 'Module 2: State Management & Data Fetching',
        topics: [
          'Server State with TanStack Query: Caching, Invalidations, Optimistic Updates',
          'Client State with Zustand: Stores, Selectors, and Persist Middleware',
          'Form Architecture with React Hook Form & Zod schema validation',
          'Complex Tables, Filtering, and Pagination using TanStack Table',
        ],
      },
      {
        moduleTitle: 'Module 3: Styling Systems & Motion',
        topics: [
          'Tailwind CSS v4 Configuration & Design Tokens',
          'Animations with Framer Motion: Layout animations & Gestures',
          'Accessibility (a11y) Guidelines, Screen Readers & Keyboard Nav',
          'Dark Mode, Theme switching & CSS Variables',
        ],
      },
      {
        moduleTitle: 'Module 4: Testing & Production Deployment',
        topics: [
          'Component Unit Testing with Vitest and React Testing Library',
          'End-to-End Testing with Playwright',
          'Bundle Analysis, Tree-shaking & Lighthouse 100/100 Audits',
          'Deploying to Vercel, Netlify, and Cloudflare Pages',
        ],
      },
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Next.js', 'TanStack Query', 'Zustand', 'Vitest', 'Framer Motion'],
    duration: '2.5 Months (10 Weeks)',
    learningMode: 'Hybrid (Classroom + Online)',
    eligibility: 'Knowledge of HTML, CSS, and intermediate JavaScript.',
    batchInfo: 'Weekday Morning & Evening batches.',
    certificationDetails:
      'Certificate in Advanced Frontend Engineering from Aarnik Technology.',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&q=80',
    isFeatured: false,
    isTrending: true,
    isPublished: true,
    order: 5,
    faqs: [
      {
        question: 'Is this course suitable for beginners?',
        answer:
          'This course is best suited for individuals who already understand basic HTML, CSS, and JavaScript. For absolute beginners, we recommend our Full Stack Web Development program.',
      },
    ],
  },
  {
    id: 6,
    slug: 'nodejs-backend-development',
    title: 'Node.js, Express & Microservices Engineering',
    category: 'Backend Development',
    categorySlug: 'backend-development',
    shortDescription:
      'Deep dive into Node.js internals, asynchronous architectures, event streams, microservices, and database clustering.',
    fullDescription:
      'Learn how high-traffic platforms engineer their backend systems. Understand the Node.js event loop, libuv, worker threads, microservices architecture, message queues with RabbitMQ/Kafka, Redis caching layers, and database sharding with PostgreSQL/MongoDB.',
    overview:
      'Focuses on backend performance, scalability, concurrency, and security. Designed for developers who want to specialize as backend engineers.',
    learningObjectives: [
      'Understand the Node.js runtime, Event Loop, Buffer, and Streams deeply',
      'Build resilient microservices using Docker, gRPC, and RabbitMQ',
      'Implement caching, session stores, and rate limiting with Redis',
      'Design high-throughput APIs with monitoring, metrics (Prometheus), and logging',
      'Master SQL and NoSQL database query profiling and optimization',
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: Node.js Internals & Core Modules',
        topics: [
          'V8 Engine, Event Loop phases, Microtasks, and Macrotasks',
          'Buffers, Binary Data, Readable & Writable Streams',
          'Child Processes, Cluster module, and Worker Threads',
          'Custom Event Emitters & Error Handling Best Practices',
        ],
      },
      {
        moduleTitle: 'Module 2: Microservices & Message Queues',
        topics: [
          'Monolithic vs Microservices Architecture',
          'Asynchronous Messaging with RabbitMQ and Apache Kafka',
          'gRPC and Protocol Buffers for fast internal service communication',
          'Service Discovery, API Gateways, and Reverse Proxies',
        ],
      },
      {
        moduleTitle: 'Module 3: Caching, Security & Performance',
        topics: [
          'Redis Data Structures: Hashes, Sets, Sorted Sets, Pub/Sub',
          'Distributed Caching strategies & Cache Invalidation',
          'OWASP Top 10 Security mitigations for Node.js APIs',
          'Load Testing with k6 & Performance profiling with Clinic.js',
        ],
      },
    ],
    technologies: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker', 'Jest'],
    duration: '2.5 Months (10 Weeks)',
    learningMode: 'Hybrid (Classroom + Online)',
    eligibility: 'Prior JavaScript/TypeScript programming knowledge.',
    batchInfo: 'Batches available. Small groups.',
    certificationDetails:
      'Aarnik Technology Certified Node.js Backend Specialist credential.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1600&q=80',
    isFeatured: false,
    isTrending: true,
    isPublished: true,
    order: 6,
    faqs: [
      {
        question: 'Will we build real microservices?',
        answer:
          'Yes, you will architect a complete distributed multi-service system with an API Gateway, Auth Service, and Order Processing Service.',
      },
    ],
  },
  {
    id: 7,
    slug: 'ui-ux-design-figma',
    title: 'UI/UX Design Masterclass with Figma & Design Systems',
    category: 'Web Design & Development',
    categorySlug: 'web-development',
    shortDescription:
      'Design intuitive, modern web and mobile product interfaces. Learn wireframing, prototyping, design systems, and user research.',
    fullDescription:
      'Master user experience (UX) research and user interface (UI) craft. Learn design thinking, user personas, journey mapping, wireframing, interactive prototyping in Figma, token-based design systems, responsive layout grids, and developer handoff workflows.',
    overview:
      'Product companies value designers who understand user psychology as well as engineering constraints. Build a standout design portfolio of 3 real-world case studies.',
    learningObjectives: [
      'Conduct user research, usability audits, and competitor benchmarking',
      'Create high-fidelity responsive wireframes and interactive prototypes in Figma',
      'Build scalable design systems with auto-layout, components, and variables',
      'Prepare comprehensive design tokens and developer handoff documentation',
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: UX Fundamentals & User Research',
        topics: [
          'Design Thinking Process: Empathize, Define, Ideate, Prototype, Test',
          'User Interviews, Personas, and Empathy Mapping',
          'Information Architecture (IA), User Flows & Sitemap Creation',
          'Accessibility (WCAG 2.1) and Usability Heuristics',
        ],
      },
      {
        moduleTitle: 'Module 2: Figma Mastery & UI Craft',
        topics: [
          'Figma Interface, Frames, Shapes, Vector Networks, and Pen Tool',
          'Auto Layout 5.0, Constraints, and Responsive Grid Systems',
          'Color Theory, Typography Scales, and Visual Hierarchy',
          'Micro-Interactions, Smart Animate, and Interactive Components',
        ],
      },
      {
        moduleTitle: 'Module 3: Design Systems & Portfolio Building',
        topics: [
          'Atomic Design Methodology (Atoms, Molecules, Organisms)',
          'Figma Variables, Design Tokens (Spacing, Color, Radius)',
          'Developer Handoff with Figma Dev Mode & Specs',
          'Creating a Professional UI/UX Case Study on Behance/Dribbble',
        ],
      },
    ],
    technologies: ['Figma', 'FigJam', 'Design Systems', 'Auto Layout', 'Prototyping', 'User Research'],
    duration: '2 Months (8 Weeks)',
    learningMode: 'Classroom & Online',
    eligibility: 'No coding required. Open to creative thinkers, graduates, and professionals.',
    batchInfo: 'Weekend & Weekday batches available.',
    certificationDetails:
      'Certificate of UI/UX Design Professional from Aarnik Technology.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1600&q=80',
    isFeatured: false,
    isTrending: false,
    isPublished: true,
    order: 7,
    faqs: [
      {
        question: 'Do I need a coding background for this course?',
        answer: 'No coding is required! This course focuses entirely on user experience design, wireframing, Figma craft, and visual design principles.',
      },
    ],
  },
  {
    id: 8,
    slug: 'ai-machine-learning-python',
    title: 'Applied AI & Machine Learning with Python',
    category: 'Python & AI',
    categorySlug: 'python-ai',
    shortDescription:
      'Practical artificial intelligence, machine learning algorithms, deep learning with PyTorch, and deploying LLM applications.',
    fullDescription:
      'Explore applied modern AI engineering. Cover exploratory data analysis with Pandas/NumPy, classical machine learning algorithms with Scikit-Learn, neural networks with PyTorch, computer vision, and building real-world AI applications using LangChain and OpenAI/Gemini APIs.',
    overview:
      'A practical, project-centric artificial intelligence course for software engineers who want to integrate AI capabilities into production applications.',
    learningObjectives: [
      'Manipulate and visualize datasets using Pandas, NumPy, Matplotlib, and Seaborn',
      'Train, evaluate, and tune supervised and unsupervised ML models',
      'Understand Deep Learning concepts and build neural networks with PyTorch',
      'Build generative AI applications using LangChain, RAG architecture, and Vector DBs',
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: Data Analysis & Scientific Computing',
        topics: [
          'NumPy Arrays, Vectorized Operations, and Linear Algebra basics',
          'Pandas DataFrames, Data Cleaning, Wrangling, and Feature Engineering',
          'Data Visualization with Matplotlib, Seaborn, and Plotly',
          'Exploratory Data Analysis (EDA) Best Practices',
        ],
      },
      {
        moduleTitle: 'Module 2: Machine Learning Algorithms',
        topics: [
          'Supervised Learning: Linear & Logistic Regression, Decision Trees, Random Forests',
          'Unsupervised Learning: K-Means Clustering, PCA Dimensionality Reduction',
          'Model Evaluation: Cross-Validation, Confusion Matrix, ROC-AUC',
          'Hyperparameter Tuning with GridSearchCV and Optuna',
        ],
      },
      {
        moduleTitle: 'Module 3: Deep Learning & Generative AI',
        topics: [
          'Neural Networks Foundations, Activation Functions, and Backpropagation',
          'Introduction to PyTorch: Tensors, Autograd, and Model Training Loops',
          'Retrieval-Augmented Generation (RAG) Architecture with Vector Databases (Chroma/Pinecone)',
          'Building AI Assistants with LangChain and Modern LLM APIs',
        ],
      },
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'PyTorch', 'LangChain', 'FastAPI', 'ChromaDB'],
    duration: '3.5 Months (14 Weeks)',
    learningMode: 'Hybrid (Classroom + Online)',
    eligibility: 'Prior Python programming and basic mathematics (linear algebra/statistics) knowledge.',
    batchInfo: 'Limited batch size. Weekend & Weekday schedules.',
    certificationDetails:
      'Certificate in Applied AI & Machine Learning Engineering from Aarnik Technology.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1600&q=80',
    isFeatured: false,
    isTrending: false,
    isPublished: true,
    order: 8,
    faqs: [
      {
        question: 'Is this course theoretical or hands-on?',
        answer: 'Over 75% of the course consists of hands-on coding labs, Kaggle datasets, and end-to-end deployed AI projects.',
      },
    ],
  },
];

export const initialTrainingGallery: TrainingGalleryItem[] = [
  {
    id: 1,
    title: 'Full Stack Development Live Coding Workshop',
    category: 'Training',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    caption: 'Students collaborating on live React & Node.js architecture at Aarnik Technology lab.',
    date: '2026-02-15',
  },
  {
    id: 2,
    title: 'Certificate Distribution & Graduation Day',
    category: 'Graduation',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    caption: 'Graduating students receiving their industry project certifications.',
    date: '2026-01-28',
  },
  {
    id: 3,
    title: 'Mobile App Architecture Sprint with Flutter',
    category: 'Training',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    caption: 'Cross-platform mobile application development workshop and UI review.',
    date: '2026-02-04',
  },
  {
    id: 4,
    title: 'Senior Architect 1-on-1 Code Review Session',
    category: 'Training',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    caption: 'Individual mentorship on PRs, clean code, and database optimization.',
    date: '2026-01-18',
  },
  {
    id: 5,
    title: 'Annual Tech Convocation & Milestone Awards',
    category: 'Graduation',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    caption: 'Honoring top project performers and project completion milestones.',
    date: '2025-12-22',
  },
  {
    id: 6,
    title: 'Backend Systems & Docker Deployment Seminar',
    category: 'Training',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    caption: 'Hands-on server provisioning and CI/CD automation session.',
    date: '2025-11-30',
  },
];

export const trainingStatistics = {
  yearsExperience: 8,
  studentsTrained: 1250,
  professionalsTrained: 480,
  workshopsWebinars: 95,
};

