import vitalensLogo from '../assets/vitalens.png';
import vitalensDashboard from '../assets/vitalens-dashboard.png';
import vitalensArchitecture from '../assets/vitalens-architecture.jpg';
import vitalensMobileAnalysis from '../assets/vitalens-mobile-analysis.jpg';
import vitalensMobileSpecialist from '../assets/vitalens-mobile-specialist.jpg';
import axiomerpLogo from '../assets/axiomerp-logo.png';
import drivemateFleet from '../assets/drivemate-fleet.png';
import drivemateExpeditions from '../assets/drivemate-expeditions.png';
import drivemateOwner from '../assets/drivemate-owner.png';
import drivemateStaffSos from '../assets/drivemate-staff-sos.png';

export const PROFILE = {
  name: 'Shaikh Mohammed Uzer',
  shortName: 'Uzer',
  role: 'Final-Year IT Student · Software & AI Development',
  heroIntro:
    'I independently design and build full-stack web and mobile applications, combining backend systems, enterprise business workflows, and practical AI integration.',
  academicLine: 'Final-year Integrated M.Sc. IT student',
  institution: 'LJ University, Ahmedabad',
  availability: 'Open to internships and entry-level opportunities',
  location: 'Ahmedabad, Gujarat, India',
  languages: ['English', 'Hindi', 'Gujarati'],
  email: 'shaikhuzer7576@gmail.com',
  githubUrl: 'https://github.com/Uzair-11',
  linkedinUrl: 'https://www.linkedin.com/in/uzershaikh76',
  resumeUrl:
    'https://ik.imagekit.io/8wguvwsuie/certificates/Resumes/Shaikh_Mohammed_Uzer_Resume%20.pdf',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    "I'm a final-year Integrated M.Sc. IT student at LJ University, Ahmedabad, with hands-on experience independently developing software projects across backend systems, databases, frontend applications, and AI integration.",
    "My focus spans software development, enterprise applications, and applied artificial intelligence. I'm seeking an internship or entry-level software engineering role where I can contribute to real systems and continue strengthening my engineering foundation.",
  ],
  highlights: [
    { label: 'Program', value: 'Integrated M.Sc. IT (B.Sc. IT Completed · Final Year)' },
    { label: 'Institution', value: 'LJ University, Ahmedabad' },
    { label: 'Focus Areas', value: 'Software Development, Enterprise Applications, Artificial Intelligence' },
    { label: 'Languages', value: 'English, Hindi, Gujarati' },
  ],
};

export const PROJECTS = [
  {
    id: 'vitalens',
    featured: true,
    title: 'VitaLens',
    category: 'Healthcare AI / Full-Stack Application',
    status: 'Independent Project · Healthcare AI Prototype (V1 Complete)',
    summary:
      'AI-powered healthcare platform prototype that extracts biomarkers from PDF and photo lab reports, flags out-of-range values in plain language, and recommends appropriate medical specialties.',
    disclaimer:
      'Prototype notice: Built for informational report understanding and specialty guidance — not a clinically validated diagnostic tool or substitute for a qualified physician.',
    highlights: [
      'Multi-tier document parsing & OCR (pdfplumber, pypdf, EasyOCR) to normalize biomarkers, flag abnormal results, and track longitudinal trends.',
      'PyTorch neural specialty recommendation paired with grounded explanations and rule-based emergency safety overrides.',
      'Patient dashboard, report history, doctor directory, and 30-day appointment scheduling via React Native and Expo.',
      'Admin and doctor web portal backed by an async FastAPI REST backend, PostgreSQL, SHA-256/magic-byte file verification, and audit logging.',
    ],
    tech: ['Python', 'FastAPI', 'PyTorch', 'PostgreSQL', 'React Native', 'Expo', 'Docker'],
    implementation:
      'Independently designed and implemented the FastAPI REST backend, SQLAlchemy/PostgreSQL schema, OCR biomarker parsing pipeline, PyTorch triage integration, React Native/Expo mobile client, and React admin portal.',
    logo: vitalensLogo,
    mediaGallery: [
      {
        id: 'dashboard',
        label: 'Admin Portal',
        src: vitalensDashboard,
        alt: 'VitaLens Admin and Doctor Operational Dashboard showing metrics and subsystem health',
        caption: 'Admin & Doctor Web Portal — Operational Dashboard & Subsystem Health',
        fit: 'contain',
      },
      {
        id: 'architecture',
        label: 'Architecture',
        src: vitalensArchitecture,
        alt: 'VitaLens 4-layer system architecture connecting mobile, React web portal, FastAPI gateway, PyTorch pipeline, and PostgreSQL',
        caption: '4-Layer System Architecture — Client, FastAPI Gateway, ML Pipeline & Data Layer',
        fit: 'contain',
      },
      {
        id: 'mobile-analysis',
        label: 'Report UI',
        src: vitalensMobileAnalysis,
        alt: 'VitaLens mobile screen showing extracted clinical findings and biomarker range flags',
        caption: 'Mobile App — Lab Report Analysis & Key Clinical Findings',
        fit: 'contain',
      },
      {
        id: 'mobile-specialist',
        label: 'Specialist UI',
        src: vitalensMobileSpecialist,
        alt: 'VitaLens mobile screen showing specialist recommendation with clinical guidance and safety notice',
        caption: 'Mobile App — AI Specialist Recommendation & Safety Notice',
        fit: 'contain',
      },
    ],
    githubUrl: 'https://github.com/Uzair-11/vitalens',
    demoUrl: null,
  },
  {
    id: 'axiomerp',
    featured: false,
    title: 'AxiomERP',
    category: 'Enterprise Resource Planning (ERP)',
    status: 'Independent Project · Active Development',
    summary:
      'Multi-tenant ERP and procurement application designed for SME business onboarding, catalog and inventory tracking, supplier coordination, and purchasing workflows.',
    highlights: [
      'Multi-tenant business onboarding, workspace switching, email OTP verification, and JWT authentication.',
      'Product catalog, categories and units of measure, supplier directory, and inventory transaction logs.',
      'Purchase-order lifecycle workflows, shipment tracking, goods receipt notes (GRN), and 3-way invoice mismatch validation.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    implementation:
      'Independently designed and built the Express REST APIs, multi-tenant Mongoose data models, business onboarding and procurement workflows, and React workspace views.',
    brandAsset: {
      src: axiomerpLogo,
      alt: 'AxiomERP official brand mark',
      note: 'Official AxiomERP project brand identity (from Uzair-11/AxiomERP) — procurement and multi-tenant workspace in active development.',
    },
    mediaGallery: [],
    githubUrl: 'https://github.com/Uzair-11/AxiomERP',
    demoUrl: null,
  },
  {
    id: 'drivemate',
    featured: false,
    title: 'DriveMate',
    category: 'Vehicle Rental & Fleet Management',
    status: 'Independent Project · Full-Stack System',
    summary:
      'Centralized self-drive vehicle rental and expedition booking platform unifying fleet discovery, multi-role operations, online payments, and highway assistance.',
    highlights: [
      'Daily self-drive rentals and multi-day road expeditions with booking overlap prevention and 10-minute checkout holds.',
      'Role-based workflows across customer booking, field staff dispatches, admin moderation, and executive owner controls.',
      'Booking cancellation and refund workflows, simulated DigiLocker KYC verification, Razorpay payments, and roadside SOS.',
    ],
    tech: ['Angular', 'Node.js', 'Express.js', 'MongoDB'],
    implementation:
      'Independently developed the Angular standalone frontend portals, Express/MongoDB backend APIs, fleet and hub logistics, booking hold-state transitions, and Razorpay payment verification.',
    mediaGallery: [
      {
        id: 'fleet',
        label: 'Fleet Catalog',
        src: drivemateFleet,
        alt: 'DriveMate self-drive fleet catalog with hub, transmission, and drivetrain filters',
        caption: 'Fleet Discovery Catalog — Real-time hub, fuel, and drivetrain filtering',
        fit: 'contain',
      },
      {
        id: 'expeditions',
        label: 'Road Trips',
        src: drivemateExpeditions,
        alt: 'DriveMate curated road trips and multi-day expedition packages',
        caption: 'Curated Expeditions — Multi-day routes, starting hubs, and package itineraries',
        fit: 'contain',
      },
      {
        id: 'owner',
        label: 'Owner Portal',
        src: drivemateOwner,
        alt: 'DriveMate Executive Owner Command Center managing vehicles, hubs, and statuses',
        caption: 'Executive Owner Command Center — Fleet inventory, hubs, and status controls',
        fit: 'contain',
      },
      {
        id: 'staff-sos',
        label: 'Roadside SOS',
        src: drivemateStaffSos,
        alt: 'DriveMate staff portal showing field roadside emergency assistance missions',
        caption: 'Staff Portal — Highway Roadside Emergency SOS & Recovery Dispatches',
        fit: 'contain',
      },
    ],
    githubUrl: 'https://github.com/Uzair-11/DriveMate',
    demoUrl: null,
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code2',
    items: ['Python', 'JavaScript', 'Java', 'C / C++'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    iconName: 'Layout',
    items: ['HTML5', 'CSS3', 'React', 'Angular'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    iconName: 'Server',
    items: ['FastAPI', 'Node.js', 'Express.js', 'Django'],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'Database',
    items: ['PostgreSQL', 'MongoDB'],
  },
  {
    id: 'ai-data',
    title: 'Artificial Intelligence & Data',
    iconName: 'BrainCircuit',
    items: ['PyTorch'],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    iconName: 'Smartphone',
    items: ['React Native', 'Expo'],
  },
  {
    id: 'tools',
    title: 'Development & Testing Tools',
    iconName: 'Wrench',
    items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Jest', 'Playwright'],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    iconName: 'BookOpen',
    isLearning: true,
    items: ['Python Development'],
  },
];

export const EDUCATION = {
  institution: 'LJ University, Ahmedabad',
  program: 'Integrated Master of Science in Information Technology (Integrated M.Sc. IT)',
  status: 'Final Year · Integrated M.Sc. IT',
  stageNote:
    "B.Sc. IT completed as part of the integrated track; currently pursuing the final year of the master's program.",
  expectedCompletion: 'March/April 2027',
};

export const CERTIFICATION_GROUPS = [
  {
    issuer: 'IBM',
    items: [
      {
        title: 'Generative AI - Introduction and Applications',
        issuerLabel: 'IBM',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Generative%20AI-%20Introduction%20and%20Applications.pdf?updatedAt=1768979931274',
        priority: true,
      },
      {
        title: 'Introduction to Relational Databases',
        issuerLabel: 'IBM',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Introduction%20to%20Relational%20Databases.pdf?updatedAt=1766241044744',
        priority: true,
      },
      {
        title: 'Introduction to Data Analytics',
        issuerLabel: 'IBM',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Introduction%20to%20Data%20Analytics.pdf?updatedAt=1768979931391',
        priority: false,
      },
      {
        title: 'Introduction to Cybersecurity Essentials',
        issuerLabel: 'IBM',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Introduction%20to%20Cybersecurity%20Essentials.pdf?updatedAt=1766241044611',
        priority: false,
      },
    ],
  },
  {
    issuer: 'Google',
    items: [
      {
        title: 'Foundations of Cybersecurity',
        issuerLabel: 'Google Career Certificates',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Foundations%20of%20Cybersecurity.pdf?updatedAt=1766241044496',
        priority: true,
      },
      {
        title: 'Data Analysis with R Programming',
        issuerLabel: 'Google Career Certificates',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Data%20Analysis%20with%20R%20Programming.pdf?updatedAt=1766241044646',
        priority: false,
      },
    ],
  },
  {
    issuer: 'University Programs',
    items: [
      {
        title: 'Interactivity with JavaScript',
        issuerLabel: 'University of Michigan',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Interactivity%20with%20JavaScript.pdf?updatedAt=1766241044909',
        priority: true,
      },
      {
        title: 'Web and Mobile Testing with Selenium',
        issuerLabel: 'University of Minnesota',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Web%20and%20Mobile%20Testing%20with%20Selenium.pdf?updatedAt=1766241044751',
        priority: true,
      },
      {
        title: 'C++ For C Programmers, Part A',
        issuerLabel: 'UC Santa Cruz',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/C++%20For%20C%20Programmers,%20Part%20A.pdf?updatedAt=1766241044649',
        priority: false,
      },
      {
        title: 'Blockchain Basics',
        issuerLabel: 'University at Buffalo',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Blockchain%20Basics.pdf?updatedAt=1766241045037',
        priority: false,
      },
      {
        title: 'Build Your First Android App',
        issuerLabel: 'CentraleSupélec',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Build%20Your%20First%20Android%20App.pdf?updatedAt=1766241044627',
        priority: false,
      },
      {
        title: 'Introduction to C# Programming and Unity',
        issuerLabel: 'University of Colorado System',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Introduction%20to%20C_%20Programming%20and%20Unity.pdf?updatedAt=1766241044695',
        priority: false,
      },
    ],
  },
  {
    issuer: 'Coursera Project Network',
    items: [
      {
        title: 'Gen AI for Software Development: Code Generation for Python',
        issuerLabel: 'Coursera Project Network',
        url: 'https://ik.imagekit.io/8wguvwsuie/certificates/Coursera/Gen%20AI%20for%20Software%20Development%20Code%20Generation%20for%20Python.pdf',
        priority: true,
      },
    ],
  },
];
