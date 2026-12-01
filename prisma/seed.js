const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Aarnik Technology database via Prisma...');

  // 1. Admin
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@aarniktechnology.com' },
    update: {},
    create: {
      email: 'admin@aarniktechnology.com',
      password: 'aarnik@2026',
      name: 'System Administrator',
      role: 'ADMIN',
    },
  });
  console.log('✔ Admin account seeded:', admin.email);

  // 2. Site Settings
  const settingsCount = await prisma.siteSettings.count();
  if (settingsCount === 0) {
    await prisma.siteSettings.create({
      data: {
        companyName: "Aarnik Technology",
        logoUrl: "/images/logo.png",
        primaryPhone: "+91 95862 48516",
        secondaryPhone: "+91 98765 43210",
        email: "info@aarniktechnology.com",
        supportEmail: "support@aarniktechnology.com",
        address: "K8 Shree Krishna Center, Navrangpura, Ahmedabad, Gujarat 380009",
        facebookUrl: "https://facebook.com/aarniktechnology",
        twitterUrl: "https://twitter.com/aarniktech",
        linkedinUrl: "https://linkedin.com/company/aarnik-technology",
        instagramUrl: "https://instagram.com/aarniktechnology",
        githubUrl: "https://github.com/aarniktechnology",
        footerText: "Aarnik Technology delivers innovative web, mobile and software solutions that help businesses grow, transform and succeed in the digital world. Based in Ahmedabad, India.",
        copyrightText: "Copyright © 2026 Aarnik Technology. All Rights Reserved.",
        metaTitle: "Aarnik Technology - Leading Software Development & IT Solutions",
        metaDescription: "Aarnik Technology delivers enterprise-grade web development, mobile apps, custom software, UI/UX design, and digital marketing services to empower businesses worldwide.",
      },
    });
    console.log('✔ Site Settings seeded');
  }

  // 3. Company Information
  const compCount = await prisma.companyInformation.count();
  if (compCount === 0) {
    await prisma.companyInformation.create({
      data: {
        tagline: "Building Digital Solutions That Move Businesses Forward",
        aboutHeading: "Architecting Modern Digital Products with Engineering Excellence",
        aboutDescription: "Founded with a vision to deliver world-class digital innovation, Aarnik Technology has emerged as a trusted technology partner for startups, enterprises, and visionary brands across the globe. We combine strategic product thinking, cutting-edge software engineering, and customer-first agility to turn ambitious concepts into scalable, revenue-generating software.",
        missionHeading: "Our Mission",
        missionDescription: "To empower forward-looking businesses by engineering robust, scalable, and intuitive digital solutions that solve real-world problems and drive sustainable competitive advantage.",
        visionHeading: "Our Vision",
        visionDescription: "To be recognized globally as a benchmark of technology craftsmanship, delivering next-generation software architectures, frictionless user experiences, and measurable ROI for our partners.",
        yearsExperience: 8,
        projectsDelivered: 250,
        happyClients: 180,
        supportMaintenance: "24/7 Dedicated Support",
      },
    });
    console.log('✔ Company Information seeded');
  }

  // 4. Homepage Content
  const hpCount = await prisma.homepageContent.count();
  if (hpCount === 0) {
    await prisma.homepageContent.create({
      data: {
        heroBadge: "Trusted Technology & Software Engineering Partner",
        heroHeading: "Building Digital Solutions That Move Businesses Forward",
        heroSubheading: "Aarnik Technology delivers innovative web, mobile and software solutions that help businesses grow, transform and succeed in the digital world.",
        heroCtaText: "Let's Talk",
        heroCtaLink: "/contact",
        heroSecondaryCtaText: "Explore Our Work",
        heroSecondaryCtaLink: "/portfolio",
        whyChooseHeading: "Why Choose Aarnik Technology?",
        whyChooseSubheading: "We deliver more than just code. We provide strategic partnership, rigorous quality assurance, and engineering precision tailored to your business goals.",
        processHeading: "Our Development Process",
        processSubheading: "A battle-tested 7-stage workflow designed to ensure complete transparency, predictable timelines, and flawless execution.",
      },
    });
    console.log('✔ Homepage Content seeded');
  }

  // 5. Services
  const services = [
    {
      slug: "website-development",
      title: "Website Development",
      subtitle: "High-Performance, Responsive & Scalable Web Solutions",
      shortDescription: "Custom responsive websites built with modern frameworks to deliver lightning-fast loading speeds, superior SEO performance, and engaging user journeys.",
      fullDescription: "At Aarnik Technology, we craft custom corporate websites, interactive landing pages, and enterprise web portals designed to captivate your audience and convert visitors into loyal clients. Leveraging Next.js, React, and Tailwind CSS, we deliver pixel-perfect responsiveness.",
      icon: "Globe",
      featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      order: 1,
    },
    {
      slug: "mobile-app-development",
      title: "Mobile App Development",
      subtitle: "Native & Cross-Platform iOS and Android Applications",
      shortDescription: "Intuitive, high-performance mobile apps built with Flutter, React Native, iOS (Swift), and Android (Kotlin) that users love.",
      fullDescription: "From early-stage MVPs to mission-critical enterprise mobile solutions, Aarnik Technology develops feature-rich iOS and Android applications.",
      icon: "Smartphone",
      featuredImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
      order: 2,
    },
    {
      slug: "custom-software-development",
      title: "Custom Software Development",
      subtitle: "Tailored Enterprise Systems Engineered for Your Exact Needs",
      shortDescription: "Bespoke software systems, ERPs, CRMs, and automation workflows engineered to streamline operational bottlenecks and fuel company growth.",
      fullDescription: "Off-the-shelf software rarely fits intricate business workflows. Aarnik Technology engineers tailor-made software architectures from scratch.",
      icon: "Layers",
      featuredImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
      order: 3,
    },
    {
      slug: "ui-ux-design",
      title: "UI/UX Design",
      subtitle: "Human-Centered Product Design & Interactive Prototyping",
      shortDescription: "Research-backed user interfaces and delightful digital experiences that drive engagement, user retention, and conversion rates.",
      fullDescription: "Great software begins with empathetic user understanding. Our UI/UX design team combines deep qualitative user research, wireframing, and Figma prototyping.",
      icon: "Palette",
      featuredImage: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80",
      order: 4,
    },
    {
      slug: "ecommerce-solutions",
      title: "E-Commerce Solutions",
      subtitle: "Scalable Online Stores Engineered for High Conversions",
      shortDescription: "Robust omnichannel e-commerce platforms featuring frictionless checkout, automated inventory tracking, and multi-currency payments.",
      fullDescription: "Whether launching a D2C brand or an enterprise B2B marketplace, Aarnik Technology builds secure, high-conversion online shopping systems.",
      icon: "ShoppingCart",
      featuredImage: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80",
      order: 5,
    },
    {
      slug: "digital-marketing",
      title: "Digital Marketing",
      subtitle: "Data-Driven Growth Strategies & Performance Marketing",
      shortDescription: "Result-driven digital marketing campaigns encompassing SEO, Google Ads, social media marketing, and targeted lead generation.",
      fullDescription: "A great product needs the right audience. Aarnik Technology creates multi-channel digital marketing campaigns that position your brand in front of high-intent buyers.",
      icon: "TrendingUp",
      featuredImage: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80",
      order: 6,
    },
    {
      slug: "web-application-development",
      title: "Web Application Development",
      subtitle: "Cloud-Native SaaS Platforms & Complex Web Portals",
      shortDescription: "Dynamic, scalable SaaS products and complex web applications built with modern microservices and real-time architectures.",
      fullDescription: "We engineer cloud-native web applications engineered for heavy concurrent loads, rapid data processing, and seamless user experiences.",
      icon: "Monitor",
      featuredImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
      order: 7,
    },
    {
      slug: "website-maintenance",
      title: "Website Maintenance & Support",
      subtitle: "24/7 Monitoring, Security Hardening & Regular Updates",
      shortDescription: "Proactive website maintenance, 24/7 uptime monitoring, security patching, and on-demand engineering support to keep your assets peak-performing.",
      fullDescription: "Ensure your digital assets stay secure, up-to-date, and fast with our dedicated maintenance retainers.",
      icon: "ShieldCheck",
      featuredImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
      order: 8,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`✔ ${services.length} Services seeded`);

  // 6. Technologies
  const technologies = [
    { name: "React.js", category: "Frontend", icon: "Code2", order: 1 },
    { name: "Next.js", category: "Frontend", icon: "Boxes", order: 2 },
    { name: "Node.js", category: "Backend", icon: "Server", order: 3 },
    { name: "PHP", category: "Backend", icon: "FileCode", order: 4 },
    { name: "Laravel", category: "Backend", icon: "Cpu", order: 5 },
    { name: "Python", category: "Backend", icon: "Terminal", order: 6 },
    { name: "Flutter", category: "Mobile", icon: "Smartphone", order: 7 },
    { name: "Android", category: "Mobile", icon: "Smartphone", order: 8 },
    { name: "iOS", category: "Mobile", icon: "Smartphone", order: 9 },
    { name: "MySQL", category: "Database", icon: "Database", order: 10 },
    { name: "MongoDB", category: "Database", icon: "Database", order: 11 },
    { name: "AWS", category: "Cloud & DevOps", icon: "Cloud", order: 12 },
    { name: "Firebase", category: "Cloud & DevOps", icon: "Zap", order: 13 },
    { name: "Tailwind CSS", category: "Frontend", icon: "Wind", order: 14 },
  ];

  for (const t of technologies) {
    const existing = await prisma.technology.findFirst({ where: { name: t.name } });
    if (!existing) {
      await prisma.technology.create({ data: t });
    }
  }
  console.log('✔ Technologies seeded');

  // 7. Project Categories & Projects
  const cat = await prisma.projectCategory.upsert({
    where: { slug: "custom-software" },
    update: {},
    create: { name: "Custom Software", slug: "custom-software" },
  });

  const catWeb = await prisma.projectCategory.upsert({
    where: { slug: "web-applications" },
    update: {},
    create: { name: "Web Applications", slug: "web-applications" },
  });

  await prisma.project.upsert({
    where: { slug: "enterprise-fleet-management-system" },
    update: {},
    create: {
      slug: "enterprise-fleet-management-system",
      title: "Enterprise Fleet & Driver Management System",
      categoryId: cat.id,
      shortDescription: "A comprehensive IoT-enabled fleet tracking, route optimization, and driver performance platform for logistics operators.",
      fullDescription: "Aarnik Technology engineered a real-time fleet analytics and logistics management platform. It combines telematics GPS telemetry, automated maintenance alerts, fuel usage diagnostics, and driver shift scheduling in a centralized dashboard.",
      clientName: "TransLogix Logistics Ltd.",
      duration: "4 Months",
      liveUrl: "https://fleet.aarniktechnology.com",
      thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
      technologies: JSON.stringify(["React.js", "Node.js", "MySQL", "Socket.io", "AWS IoT"]),
      isFeatured: true,
      order: 1,
    },
  });

  await prisma.project.upsert({
    where: { slug: "omnichannel-retail-ecommerce-hub" },
    update: {},
    create: {
      slug: "omnichannel-retail-ecommerce-hub",
      title: "Omnichannel Retail E-Commerce Platform",
      categoryId: catWeb.id,
      shortDescription: "High-conversion D2C fashion storefront with integrated payment gateway and automated warehouse fulfillment.",
      fullDescription: "Built for an emerging Indian lifestyle brand, this marketplace handles 50,000+ monthly active shoppers with sub-second page loads.",
      clientName: "Aura Trends India",
      duration: "3.5 Months",
      liveUrl: "https://auratrends.example.com",
      thumbnail: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
      technologies: JSON.stringify(["Next.js", "Laravel", "MySQL", "Razorpay", "Tailwind CSS"]),
      isFeatured: true,
      order: 2,
    },
  });
  console.log('✔ Projects seeded');

  // 8. Testimonials
  const testCount = await prisma.testimonial.count();
  if (testCount === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          clientName: "Deep Bagadiya",
          designation: "Founder & Product Lead",
          companyName: "Innovate Digital Solutions",
          rating: 5,
          review: "I had a wonderful experience with Aarnik Technology. The development team gave me amazing ideas to improve my product and design. Their quick response and query solving techniques helped me build my product within the exact given timeline.",
          avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
          order: 1,
        },
        {
          clientName: "Saras",
          designation: "Marketing Director",
          companyName: "Apex Global Ventures",
          rating: 5,
          review: "Our company needed a perfect brand awareness program and custom web presence to sell our product in the market. We found Aarnik Technology best in technical execution and digital strategy. Their designing, content, and tech expertise helped us expand widely in India.",
          avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
          order: 2,
        },
      ],
    });
    console.log('✔ Testimonials seeded');
  }

  // 9. Blog Categories & Blog Posts
  const blogCat = await prisma.blogCategory.upsert({
    where: { slug: "web-development" },
    update: {},
    create: { name: "Web Development", slug: "web-development" },
  });

  await prisma.blogPost.upsert({
    where: { slug: "why-nextjs-is-the-premier-choice-for-enterprise-web-development" },
    update: {},
    create: {
      slug: "why-nextjs-is-the-premier-choice-for-enterprise-web-development",
      title: "Why Next.js is the Premier Choice for Modern Enterprise Web Applications",
      categoryId: blogCat.id,
      authorName: "Aarnik Tech Team",
      authorRole: "Senior Solutions Architect",
      excerpt: "Discover how Next.js App Router, Server Components, and edge rendering enable lightning-fast page speeds, flawless SEO, and developer productivity.",
      content: "# Why Next.js is the Premier Choice for Enterprise Web\n\nIn today's digital economy, speed and scalability are everything...",
      featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      readTime: "6 min read",
      publishedAt: new Date(),
    },
  });
  console.log('✔ Blog Posts seeded');

  // 10. Job Openings
  await prisma.jobOpening.upsert({
    where: { slug: "full-stack-nextjs-developer" },
    update: {},
    create: {
      slug: "full-stack-nextjs-developer",
      title: "Full Stack Next.js / TypeScript Developer",
      department: "Engineering",
      location: "Ahmedabad, Gujarat (On-site / Hybrid)",
      type: "Full-Time",
      experienceLevel: "2 - 4 Years",
      description: "We are seeking a talented Full Stack Developer proficient in Next.js, React, Node.js, and relational databases.",
      requirements: "2+ years experience with Next.js, React, TypeScript, Tailwind CSS, and MySQL.",
      responsibilities: "Develop responsive, accessible, high-performance web applications.",
    },
  });
  console.log('✔ Job Openings seeded');

  // 11. Internship Categories
  const internshipCategories = [
    { name: "Python Internship", slug: "python-internship", description: "Master Python programming, backend scripting, automation & frameworks", icon: "Terminal" },
    { name: "MERN Stack Internship", slug: "mern-stack-internship", description: "MongoDB, Express.js, React.js & Node.js full stack development", icon: "Layers" },
    { name: "React.js Internship", slug: "reactjs-internship", description: "Build scalable client-side web apps with React 19, Redux & Tailwind CSS", icon: "Code2" },
    { name: "Flutter Internship", slug: "flutter-internship", description: "Cross-platform mobile application engineering for Android and iOS", icon: "Smartphone" },
    { name: "Django Internship", slug: "django-internship", description: "Robust Python web development with Django, ORM & REST APIs", icon: "Server" },
    { name: "Angular Internship", slug: "angular-internship", description: "Enterprise single-page web app architecture using TypeScript & Angular", icon: "Boxes" },
    { name: "Node.js Internship", slug: "nodejs-internship", description: "Asynchronous backend engineering, microservices & REST APIs", icon: "Cpu" },
    { name: "PHP Internship", slug: "php-internship", description: "Modern PHP 8, Laravel framework & relational database engineering", icon: "FileCode" },
    { name: "Java Internship", slug: "java-internship", description: "Core Java, Spring Boot, microservices architecture & enterprise OOP", icon: "FileCode2" },
    { name: "UI/UX Design Internship", slug: "ui-ux-design-internship", description: "Human-centered UX research, wireframing & high-fidelity Figma prototypes", icon: "Palette" },
    { name: "Data Science Internship", slug: "data-science-internship", description: "Data analytics, Pandas, NumPy, statistical modeling & visualization", icon: "Database" },
    { name: "Machine Learning Internship", slug: "machine-learning-internship", description: "Supervised & unsupervised ML algorithms, Scikit-Learn & neural networks", icon: "Sparkles" },
    { name: "Web Development Internship", slug: "web-development-internship", description: "Modern responsive web development with HTML5, CSS3, JS & Next.js", icon: "Globe" },
    { name: "Full Stack Development Internship", slug: "full-stack-development-internship", description: "Complete end-to-end web & mobile product architecture and deployment", icon: "Monitor" },
  ];

  const catMap = {};
  for (const c of internshipCategories) {
    const createdCat = await prisma.internshipCategory.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
    catMap[c.slug] = createdCat.id;
  }
  console.log(`✔ ${internshipCategories.length} Internship Categories seeded`);

  // 12. Internships
  const internships = [
    {
      title: "React.js & Next.js Frontend Developer Internship",
      slug: "reactjs-nextjs-frontend-developer-internship",
      companyName: "Aarnik Technology",
      companyLogo: "/images/logo.png",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
      categoryId: catMap["reactjs-internship"] || 1,
      shortDescription: "Work on live enterprise web dashboards, server components, and responsive customer-facing interfaces using React 19, Next.js App Router, and Tailwind CSS.",
      description: "### Internship Overview\nAarnik Technology is offering a high-impact, hands-on React.js & Next.js Frontend Developer Internship at our Ahmedabad engineering facility (with Hybrid flexibility).\n\n### What You Will Learn\n- Modern React 19 and Next.js App Router architecture.\n- Component libraries and state management with Zustand.\n- REST & WebSocket API integration.",
      responsibilities: JSON.stringify([
        "Translate Figma designs into pixel-perfect React & Next.js components",
        "Collaborate with backend engineers to integrate REST APIs",
        "Write clean, modular TypeScript code with strict type-safety",
        "Ensure cross-browser compatibility and mobile responsiveness",
        "Participate in daily agile standups and code reviews"
      ]),
      requirements: JSON.stringify([
        "Strong grasp of JavaScript (ES6+), HTML5, and CSS3",
        "Hands-on familiarity with React components, props, state, and hooks",
        "Understanding of Git version control",
        "Eagerness to learn Next.js and Tailwind CSS"
      ]),
      eligibility: JSON.stringify([
        "B.Tech / B.E. (CSE, IT), BCA, MCA, or related degree",
        "Final year students or recent graduates",
        "Available for 3 to 6 months duration"
      ]),
      duration: "3 Months",
      mode: "Hybrid",
      location: "Ahmedabad, Gujarat",
      internshipType: "Paid",
      stipend: "₹8,000 - ₹12,000 / month",
      availablePositions: 5,
      applicationDeadline: new Date("2026-12-15"),
      selectionProcess: JSON.stringify([
        "Technical Screening & Resume Review",
        "Component Coding Challenge",
        "Interview with Tech Lead",
        "Offer Letter"
      ]),
      benefits: JSON.stringify([
        "Live Industry Project Experience",
        "Mentorship from Senior Solutions Architects",
        "Authorized Internship Certificate & LOR",
        "Pre-Placement Offer (PPO) Opportunity"
      ]),
      certificateDetails: "Official Verified Internship Experience Certificate with Project Verification ID issued by Aarnik Technology.",
      status: "Active",
      isPublished: true,
    },
    {
      title: "Flutter Cross-Platform Mobile App Development Internship",
      slug: "flutter-cross-platform-mobile-app-internship",
      companyName: "Aarnik Technology",
      companyLogo: "/images/logo.png",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
      categoryId: catMap["flutter-internship"] || 1,
      shortDescription: "Build smooth 60fps native iOS and Android mobile apps from a single codebase using Flutter, Dart, BLoC state management, and Firebase.",
      description: "### Internship Overview\nJoin our mobile division to develop high-performance iOS and Android applications. As a Flutter intern at Aarnik Technology, you will engineer native-feeling UI components, implement offline caching, and publish builds to real test devices.",
      responsibilities: JSON.stringify([
        "Develop responsive mobile UI widgets adhering to Material 3 & Cupertino",
        "Implement state management using BLoC or Riverpod",
        "Integrate cloud backends via Firebase and custom RESTful APIs",
        "Perform cross-device testing on Android and iOS hardware"
      ]),
      requirements: JSON.stringify([
        "Basic understanding of Dart and Object-Oriented Programming (OOP)",
        "Experience with Flutter widgets and layout trees",
        "Familiarity with consuming JSON APIs",
        "Experience with Android Studio or VS Code"
      ]),
      eligibility: JSON.stringify([
        "Students pursuing B.E., B.Tech, MCA, or MSc IT",
        "Candidates looking for final-semester mandatory academic internship"
      ]),
      duration: "6 Months",
      mode: "Offline",
      location: "Ahmedabad, Gujarat",
      internshipType: "Paid",
      stipend: "₹10,000 - ₹15,000 / month",
      availablePositions: 4,
      applicationDeadline: new Date("2026-12-20"),
      selectionProcess: JSON.stringify([
        "GitHub & Project Review",
        "Practical Mobile UI Task",
        "Technical Discussion"
      ]),
      benefits: JSON.stringify([
        "Deploy applications to Google Play Store & Apple TestFlight",
        "1-on-1 mentorship from senior Flutter leads",
        "Pre-Placement Offer (PPO) opportunity"
      ]),
      certificateDetails: "Industry-accredited Mobile Engineering Internship Certificate by Aarnik Technology.",
      status: "Active",
      isPublished: true,
    },
    {
      title: "Python & Django Backend Engineering Internship",
      slug: "python-django-backend-engineering-internship",
      companyName: "Aarnik Technology",
      companyLogo: "/images/logo.png",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
      categoryId: catMap["django-internship"] || catMap["python-internship"] || 1,
      shortDescription: "Master Python backend development, Django REST Framework (DRF), relational database modeling in MySQL, and secure authentication.",
      description: "### Internship Overview\nStep into the world of scalable backend systems. You will engineer database models, write optimized SQL queries, create RESTful API endpoints, and implement JWT authorization.",
      responsibilities: JSON.stringify([
        "Design clean relational models and migrations for enterprise database schemas",
        "Develop secure REST APIs using Django REST Framework",
        "Implement role-based authorization (RBAC) and data sanitization",
        "Write automated unit tests with PyTest"
      ]),
      requirements: JSON.stringify([
        "Proficient in Python core syntax: data structures, OOP, decorators",
        "Familiarity with Django MVT or web backend fundamentals",
        "Basic SQL understanding: SELECT, JOIN, GROUP BY",
        "Experience with Git version control"
      ]),
      eligibility: JSON.stringify([
        "Computer Engineering, IT, or MCA students / graduates",
        "Available for 3 or 6 months"
      ]),
      duration: "3 Months",
      mode: "Hybrid",
      location: "Ahmedabad, Gujarat",
      internshipType: "Paid",
      stipend: "₹8,000 - ₹12,000 / month",
      availablePositions: 3,
      applicationDeadline: new Date("2026-12-10"),
      selectionProcess: JSON.stringify([
        "Resume Screening",
        "Python Coding Assessment",
        "Technical Interview"
      ]),
      benefits: JSON.stringify([
        "Production MySQL database experience with high concurrent users",
        "Official certificate & LinkedIn recommendation",
        "PPO consideration for Full-Time role"
      ]),
      certificateDetails: "Backend Software Engineering Internship Certificate.",
      status: "Active",
      isPublished: true,
    },
    {
      title: "MERN Stack Full Stack Development Internship",
      slug: "mern-stack-full-stack-development-internship",
      companyName: "Aarnik Technology",
      companyLogo: "/images/logo.png",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      categoryId: catMap["mern-stack-internship"] || 1,
      shortDescription: "End-to-end full stack web engineering covering MongoDB, Express.js, React.js, Node.js, and real-time socket communication.",
      description: "### Internship Overview\nBecome a versatile full-stack software engineer. This comprehensive internship covers client-side UI in React and server-side logic in Node.js & Express.",
      responsibilities: JSON.stringify([
        "Build dynamic React user interfaces connected to Express.js REST APIs",
        "Implement secure JWT user authentication and password hashing with bcrypt",
        "Design document schemas in MongoDB and relational tables in MySQL",
        "Deploy full-stack applications to cloud platforms"
      ]),
      requirements: JSON.stringify([
        "Solid foundation in modern JavaScript (ES6+), async/await, and Promises",
        "Practice building apps using React and Node.js",
        "Familiarity with NPM, Express routing, and MongoDB"
      ]),
      eligibility: JSON.stringify([
        "B.Tech / B.E. / MCA / BCA students or career transitioners",
        "Available for 3 to 6 months"
      ]),
      duration: "6 Months",
      mode: "Hybrid",
      location: "Ahmedabad, Gujarat",
      internshipType: "Paid",
      stipend: "₹10,000 - ₹14,000 / month",
      availablePositions: 6,
      applicationDeadline: new Date("2026-12-25"),
      selectionProcess: JSON.stringify([
        "Application Screening",
        "Full-Stack Mini App Coding Challenge",
        "Technical Review"
      ]),
      benefits: JSON.stringify([
        "Enterprise codebase contribution experience",
        "Weekly code review feedback from seasoned tech leads",
        "Verified Certificate & Employment Assistance"
      ]),
      certificateDetails: "Full Stack Web Engineering Credential issued by Aarnik Technology.",
      status: "Active",
      isPublished: true,
    },
    {
      title: "UI/UX Product Design & Figma Prototyping Internship",
      slug: "ui-ux-product-design-figma-internship",
      companyName: "Aarnik Technology",
      companyLogo: "/images/logo.png",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80",
      categoryId: catMap["ui-ux-design-internship"] || 1,
      shortDescription: "Conduct user research, design wireframes, build responsive Figma design systems, and craft micro-animations for enterprise applications.",
      description: "### Internship Overview\nPassionate about human-centered product design? You will collaborate with product managers and engineers to craft intuitive, accessible, and aesthetically pleasing digital experiences.",
      responsibilities: JSON.stringify([
        "Create wireframes and interactive Figma prototypes",
        "Build and maintain reusable UI design systems and component libraries",
        "Conduct usability tests and iterate based on user feedback",
        "Collaborate with developers for pixel-perfect implementation"
      ]),
      requirements: JSON.stringify([
        "Proficient in Figma (Auto-layout, Components, Variants)",
        "Understanding of typography, color theory, and visual hierarchy",
        "Strong portfolio demonstrating web or mobile UI/UX design case studies"
      ]),
      eligibility: JSON.stringify([
        "Design students (B.Des, M.Des), engineering graduates, or self-taught UI/UX designers",
        "Portfolio with at least 2 case studies"
      ]),
      duration: "3 Months",
      mode: "Online",
      location: "Remote / Ahmedabad",
      internshipType: "Paid",
      stipend: "₹8,000 - ₹12,000 / month",
      availablePositions: 2,
      applicationDeadline: new Date("2026-12-18"),
      selectionProcess: JSON.stringify([
        "Portfolio Review",
        "Design Thinking Task",
        "Culture Fit Discussion"
      ]),
      benefits: JSON.stringify([
        "Designs shipped to thousands of real enterprise users",
        "1-on-1 mentorship from Lead Product Designers",
        "Endorsement on Behance and LinkedIn"
      ]),
      certificateDetails: "Professional UI/UX Product Design Certificate.",
      status: "Active",
      isPublished: true,
    },
    {
      title: "PHP & Laravel Web Systems Development Internship",
      slug: "php-laravel-web-systems-internship",
      companyName: "Aarnik Technology",
      companyLogo: "/images/logo.png",
      image: "https://images.unsplash.com/photo-1599507593499-a3f7f7d97667?auto=format&fit=crop&w=1200&q=80",
      categoryId: catMap["php-internship"] || 1,
      shortDescription: "Build robust enterprise ERP systems, relational database models, and web applications utilizing PHP 8, Laravel, and MySQL.",
      description: "### Internship Overview\nMaster the enterprise PHP ecosystem. You will architect database schemas, write Eloquent ORM queries, manage background queues, and engineer robust web portals.",
      responsibilities: JSON.stringify([
        "Develop modular web applications using Laravel 11",
        "Design normalized relational database schemas in MySQL",
        "Integrate payment gateways and third-party APIs",
        "Optimize SQL queries and database indexes"
      ]),
      requirements: JSON.stringify([
        "Good understanding of PHP OOP principles and MVC architecture",
        "Familiarity with Laravel fundamentals",
        "Basic SQL proficiency (MySQL)"
      ]),
      eligibility: JSON.stringify([
        "IT, Computer Engineering, BCA, or MCA students",
        "Available for 3 to 6 months"
      ]),
      duration: "3 Months",
      mode: "Offline",
      location: "Ahmedabad, Gujarat",
      internshipType: "Paid",
      stipend: "₹7,500 - ₹11,000 / month",
      availablePositions: 4,
      applicationDeadline: new Date("2026-12-22"),
      selectionProcess: JSON.stringify([
        "Resume Screening",
        "PHP/SQL Assessment",
        "Personal Interview"
      ]),
      benefits: JSON.stringify([
        "Work on live commercial software systems",
        "Guidance from senior Laravel architects",
        "PPO Opportunity for Full-Time Conversion"
      ]),
      certificateDetails: "Enterprise PHP & Laravel Development Certificate.",
      status: "Active",
      isPublished: true,
    },
    {
      title: "Data Science & Machine Learning Internship",
      slug: "data-science-machine-learning-internship",
      companyName: "Aarnik Technology",
      companyLogo: "/images/logo.png",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      categoryId: catMap["data-science-internship"] || catMap["machine-learning-internship"] || 1,
      shortDescription: "Analyze datasets, build predictive machine learning models, and engineer data pipelines using Python, Pandas, Scikit-Learn, and SQL.",
      description: "### Internship Overview\nDelve into data engineering and applied machine learning. Work with structured business datasets to perform exploratory data analysis, train predictive models, and deploy inferences.",
      responsibilities: JSON.stringify([
        "Clean, normalize, and preprocess raw relational datasets",
        "Build and evaluate regression, classification, and clustering models",
        "Create interactive data visualization dashboards",
        "Deploy trained models using FastAPI for production inferences"
      ]),
      requirements: JSON.stringify([
        "Strong Python programming and mathematical/statistical foundations",
        "Experience with Pandas, NumPy, and Scikit-Learn in Jupyter notebooks",
        "Familiarity with SQL data extraction"
      ]),
      eligibility: JSON.stringify([
        "B.Tech/M.Tech, BCA/MCA, or MSc Data Science students",
        "Available for 3 to 6 months"
      ]),
      duration: "6 Months",
      mode: "Hybrid",
      location: "Ahmedabad, Gujarat",
      internshipType: "Paid",
      stipend: "₹10,000 - ₹15,000 / month",
      availablePositions: 3,
      applicationDeadline: new Date("2026-12-30"),
      selectionProcess: JSON.stringify([
        "Data Analysis Portfolio Review",
        "Technical Python & Stats Interview",
        "Final Selection"
      ]),
      benefits: JSON.stringify([
        "Real-world business data science project portfolio pieces",
        "Guidance on building production AI/ML pipelines",
        "Recognized Internship Certificate & Placement Support"
      ]),
      certificateDetails: "Applied Data Science & Machine Learning Engineering Certificate.",
      status: "Active",
      isPublished: true,
    },
    {
      title: "Node.js & Cloud Microservices Backend Internship",
      slug: "nodejs-cloud-microservices-backend-internship",
      companyName: "Aarnik Technology",
      companyLogo: "/images/logo.png",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
      categoryId: catMap["nodejs-internship"] || 1,
      shortDescription: "Architect event-driven Node.js backend services, Redis caching layers, and high-throughput microservices for modern cloud applications.",
      description: "### Internship Overview\nFocus on high-concurrency backend engineering. You will learn how to design asynchronous architectures in Node.js, implement Redis in-memory caching, and build fault-tolerant microservices.",
      responsibilities: JSON.stringify([
        "Develop performant backend microservices using Node.js and TypeScript",
        "Implement Redis caching to optimize database response times",
        "Write automated integration tests and API documentation",
        "Participate in architecture reviews and database indexing workshops"
      ]),
      requirements: JSON.stringify([
        "Solid knowledge of JavaScript/TypeScript and asynchronous programming",
        "Hands-on experience with Express.js or NestJS",
        "Understanding of relational databases and ORMs"
      ]),
      eligibility: JSON.stringify([
        "Engineering or computer application students in final year / recent graduates",
        "Available for 3 or 6 months"
      ]),
      duration: "3 Months",
      mode: "Hybrid",
      location: "Ahmedabad, Gujarat",
      internshipType: "Paid",
      stipend: "₹9,000 - ₹13,000 / month",
      availablePositions: 4,
      applicationDeadline: new Date("2026-12-28"),
      selectionProcess: JSON.stringify([
        "Technical Resume Screening",
        "Node.js API Coding Task",
        "Technical Interview"
      ]),
      benefits: JSON.stringify([
        "Exposure to cloud microservices and distributed database environments",
        "Direct code mentorship from senior backend architects",
        "Official Verified Internship Experience Certificate"
      ]),
      certificateDetails: "Cloud Backend Systems Engineering Credential by Aarnik Technology.",
      status: "Active",
      isPublished: true,
    },
  ];

  for (const intern of internships) {
    await prisma.internship.upsert({
      where: { slug: intern.slug },
      update: intern,
      create: intern,
    });
  }
  console.log(`✔ ${internships.length} Internships seeded`);

  console.log('🎉 Seeding successfully completed!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
