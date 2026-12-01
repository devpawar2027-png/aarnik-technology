const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seedPythonInternship() {
  console.log('Seeding Python Internship in Ahmedabad matching AkashSir reference...');

  try {
    // 1. Ensure Python category exists
    let category = await prisma.internshipCategory.findFirst({
      where: {
        OR: [
          { slug: 'python-internship' },
          { name: { contains: 'Python' } },
        ],
      },
    });

    if (!category) {
      category = await prisma.internshipCategory.create({
        data: {
          name: 'Python Internship',
          slug: 'python-internship',
          description: 'Comprehensive Python programming, Django web framework, and live client project training in Ahmedabad.',
          icon: 'Code2',
          isActive: true,
        },
      });
      console.log('✔ Created category: Python Internship');
    } else {
      console.log('✔ Found existing category:', category.name, category.id);
    }

    // 2. Structured Description JSON (storing all tabs, meta details, banner, brochure, youtube)
    const structuredDescription = JSON.stringify({
      metaTitle: 'Python Internship in Ahmedabad | Live Project Training - Aarnik Technology',
      metaDescription: 'Join the premier Python Internship in Ahmedabad at Aarnik Technology. Learn Core Python, OOP, Django, MySQL, and REST APIs with live client projects and 100% placement support.',
      metaKeywords: 'python internship in ahmedabad, python training ahmedabad, django internship, python live project training, python certification ahmedabad, gtu python project',
      banner: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
      brochure: 'https://www.aarniktechnology.com/brochures/python-internship-curriculum.pdf',
      youtubeImage: 'https://img.youtube.com/vi/jf4-3x7ybNc/maxresdefault.jpg',
      youtubeLink: 'https://youtu.be/jf4-3x7ybNc',
      overview: `Welcome to the most comprehensive and practical Python Internship Program in Ahmedabad by Aarnik Technology.

Python is recognized as the world's fastest-growing and most versatile programming language, dominating web development, data engineering, artificial intelligence, and cloud automation. Our internship program is specifically engineered to bridge the gap between academic theory and enterprise software development standards.

### Who Should Apply?
• Students pursuing BE / B.Tech (Computer Engineering, IT), MCA, MSc IT, BCA, or Diploma.
• Final-year engineering students seeking authorized GTU / University live capstone projects.
• Fresh graduates looking to kickstart high-paying careers as Python Developers, Backend Engineers, and Full-Stack Specialists.

### Program Highlights:
• 100% Practical & Live Project-Driven Learning.
• 1-on-1 Mentorship from Senior Software Engineers with 10+ years of enterprise experience.
• Real-world database architecture with MySQL, PostgreSQL, and SQLite.
• Modern Web Frameworks: In-depth Django MVT Architecture and Flask Microframework.
• Industry-standard Git workflows, Agile sprints, and automated code review processes.
• Flexible training modes available in Classroom (Navrangpura, Ahmedabad) and Hybrid options.`,

      section1Title: 'Course Curriculum & Syllabus',
      section1Content: `### Module 1: Python Foundations & Core Fundamentals
• Introduction to Python, Python Interpreter, and Virtual Environments (venv)
• Variables, Dynamic Typing, Operators, and String Manipulation
• Control Flow: If-Else Conditionals, Match-Case, While & For Loops
• Built-in Data Structures: Lists, Tuples, Sets, and Dictionaries with Comprehensions
• Functions: Positional/Keyword Arguments, *args, **kwargs, Lambda functions, and Scope

### Module 2: Object-Oriented Programming (OOPs) in Python
• Classes, Objects, Attributes, and Constructors (__init__)
• Inheritance (Single, Multiple, Multi-level, Hierarchical)
• Polymorphism, Method Overriding, and Operator Overloading
• Encapsulation, Data Hiding, and Public/Private Member conventions
• Abstract Classes, Interfaces, and Magic/Dunder Methods (__str__, __repr__, __len__)

### Module 3: Advanced Python & Error Handling
• Exception Handling: try, except, else, finally blocks and Custom Exceptions
• File I/O: Reading and Writing Text, JSON, and CSV Files
• Regular Expressions (re module) for Data Validation & Pattern Matching
• Functional Programming: map(), filter(), reduce(), and Generators (yield)
• Decorators and Context Managers (with statement)

### Module 4: Relational Database Architecture & MySQL Integration
• Database Design: Tables, Primary Keys, Foreign Keys, Normalization
• MySQL Connectivity with Python (mysql-connector-python / PyMySQL)
• CRUD Operations (Create, Read, Update, Delete) with parameterized queries
• SQL Transactions, Commit, Rollback, and Connection Pooling

### Module 5: Enterprise Web Development with Django Framework
• Django Architecture: Model-View-Template (MVT) Pattern
• Django Settings, Applications, URL Routing, and Static Assets
• Django ORM: Defining Models, Migrations, QuerySets, Relationships (OneToOne, ForeignKey, ManyToMany)
• Django Forms, ModelForms, and Server-Side CSRF Validation
• User Authentication System: Signup, Login, Password Reset, and Role-Based Permissions
• Django Built-in Admin Interface Customization

### Module 6: RESTful API Development (Django REST Framework - DRF)
• Principles of REST Architecture and HTTP Methods (GET, POST, PUT, PATCH, DELETE)
• Serializers and ModelSerializers in DRF
• API Views, ViewSets, and Routers
• Token Authentication, JWT (JSON Web Tokens), and Permissions
• Postman API Testing, Documentation, and Response Status Codes

### Module 7: Version Control, Testing & Cloud Deployment
• Git Fundamentals: Branching, Merging, Resolving Conflicts, and Pull Requests
• GitHub Collaboration: Managing issues, code reviews, and releases
• Unit Testing with unittest and PyTest
• Production Deployment: WSGI/ASGI servers (Gunicorn, Uvicorn), Nginx reverse proxy, and Linux VPS hosting`,

      section2Title: 'Live Industry Projects',
      section2Content: `During the internship, every student develops and deploys production-ready software applications:

### 1. Enterprise E-Commerce Platform
A full-stack online shopping marketplace featuring:
• Product catalogs with faceted category search and filtering
• Dynamic shopping cart, wishlist, and session management
• Secure checkout with Razorpay / Stripe payment gateway integration
• Admin dashboard for inventory tracking, order management, and automated sales reporting

### 2. ERP & Inventory Management System
A robust business management suite featuring:
• Role-based access control (Admin, Manager, Staff)
• Stock in/out workflows, vendor tracking, and barcode scanning support
• Automated PDF invoice generation and email receipt notifications
• Multi-branch warehouse analytics with chart visualizations

### 3. AI-Powered Customer Analytics & Microservices
A modern Python microservice featuring:
• Background tasks and asynchronous processing
• REST API endpoints serving customer sentiment and behavioral telemetry
• Clean Docker containerization and continuous integration (CI) workflows

### 4. University / GTU Final Semester Capstone Project
• Complete documentation support, including System Requirement Specification (SRS), Entity-Relationship (ER) Diagrams, Data Flow Diagrams (DFD), and UML class diagrams for university submission.`,

      section3Title: 'Certification & Career Support',
      section3Content: `### 1. Authorized Corporate Certificate
Upon completion, you will receive an official, verifiable Internship Experience Letter and Certificate from Aarnik Technology recognizing your technical contributions on live production projects.

### 2. 100% Placement & Career Assistance
• Dedicated HR and placement team providing interview opportunities at leading IT firms across Ahmedabad, Gandhinagar, and pan-India.
• Professional Resume and LinkedIn Profile Optimization highlighting real-world tech stacks.
• Technical Mock Interviews replicating actual hiring rounds of product and service companies.
• Coding challenge evaluations covering Data Structures and Algorithms (DSA) in Python.

### 3. College & University Project Approvals
• Official Internship Joining Letter on Aarnik Technology corporate letterhead for your college/university.
• Bi-weekly progress review sign-offs and Mid-term evaluation approvals.
• Final project completion sign-off and recommendation letters from technical leads.`,
    });

    const slug = 'python-internship-in-ahmedabad';
    const payload = {
      title: 'Python Internship in Ahmedabad',
      slug,
      companyName: 'Aarnik Technology',
      companyLogo: '/images/logo.png',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
      categoryId: category.id,
      shortDescription: 'Comprehensive industry-oriented Python internship in Ahmedabad covering Core Python, OOPs, Django web framework, relational database design, and hands-on live client project training with 100% placement support.',
      description: structuredDescription,
      responsibilities: JSON.stringify([
        'Develop real-world web applications and backend APIs using Python and Django.',
        'Architect relational database schemas, write SQL queries, and optimize performance in MySQL.',
        'Collaborate with senior technical leads and mentors in an Agile software development environment.',
        'Conduct code reviews, write automated unit tests, and maintain version-controlled code on GitHub.'
      ]),
      requirements: JSON.stringify([
        'Basic familiarity with programming logic, variables, and problem-solving.',
        'Basic knowledge of HTML, CSS, and web fundamentals is advantageous.',
        'Passion for software development, backend architectures, and enterprise technology.',
        'Willingness to learn, code daily, and collaborate in team environments.'
      ]),
      eligibility: JSON.stringify([
        'BE / B.Tech / BCA / MCA / MSc IT / Diploma engineering students and fresh graduates.',
        'Final-year students seeking 6th/8th semester live industrial project training (GTU & private universities).',
        'Available for 3 to 6 months in Ahmedabad (Navrangpura) or Hybrid.'
      ]),
      duration: '3 - 6 Months',
      mode: 'Hybrid',
      location: 'Ahmedabad, Gujarat',
      internshipType: 'Paid',
      stipend: '₹10,000 - ₹15,000 / month (Performance-based)',
      availablePositions: 8,
      applicationDeadline: new Date('2026-12-31'),
      selectionProcess: JSON.stringify([
        'Online / In-person Application Review',
        'Basic Python / Technical Aptitude Screening',
        'Interactive Technical & Mentorship Discussion',
        'Internship Offer Letter & Project Allocation'
      ]),
      benefits: JSON.stringify([
        'Live client project development experience on enterprise-grade codebases',
        '1-on-1 mentorship by senior engineers with 10+ years industry experience',
        'Authorized Internship Completion Certificate from Aarnik Technology',
        '100% Placement Assistance with resume optimization & mock technical interviews',
        'University / GTU Capstone Project Report guidance and approval'
      ]),
      certificateDetails: 'Official Verified Experience Certificate & Letter of Recommendation by Aarnik Technology.',
      status: 'Active',
      isPublished: true,
    };

    const existing = await prisma.internship.findUnique({
      where: { slug },
    });

    if (existing) {
      const updated = await prisma.internship.update({
        where: { slug },
        data: payload,
      });
      console.log('✔ Updated existing Python internship (ID:', updated.id, updated.slug, ')');
    } else {
      const created = await prisma.internship.create({
        data: payload,
      });
      console.log('✔ Created new Python internship (ID:', created.id, created.slug, ')');
    }

    console.log('Seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding Python internship:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedPythonInternship();

