import vitalensLogo from '../assets/vitalens.png';
import vitalensDashboard from '../assets/vitalens-dashboard.png';
import vitalensArchitecture from '../assets/vitalens-architecture.jpg';
import vitalensMobileAnalysis from '../assets/vitalens-mobile-analysis.jpg';
import vitalensMobileSpecialist from '../assets/vitalens-mobile-specialist.jpg';
import axiomerpPreview from '../assets/axiomerp-preview.jpg';
import drivemateFleet from '../assets/drivemate-fleet.png';
import drivemateExpeditions from '../assets/drivemate-expeditions.png';
import drivemateOwner from '../assets/drivemate-owner.png';
import drivemateStaffSos from '../assets/drivemate-staff-sos.png';

export const PROFILE = {
  name: 'Shaikh Mohammed Uzer',
  shortName: 'Uzer',
  role: 'Aspiring Software & AI Engineer',
  heroIntro:
    'I build practical software solutions, exploring full-stack development, artificial intelligence and enterprise systems.',
  academicLine: 'Final-year Integrated MSc IT student',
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
    "I'm a final-year Integrated MSc IT student at LJ University, Ahmedabad, with an interest in software engineering, artificial intelligence and enterprise applications.",
    "Through academic and personal projects, I've gained exposure to full-stack development, backend systems, databases and AI integration. I'm currently seeking an opportunity to strengthen my technical skills and gain professional industry experience.",
  ],
  highlights: [
    { label: 'Education', value: 'Integrated MSc IT (Final Year)' },
    { label: 'Institution', value: 'LJ University, Ahmedabad' },
    { label: 'Focus Areas', value: 'Software Engineering, AI Integration, Enterprise Systems' },
    { label: 'Languages', value: 'English, Hindi, Gujarati' },
  ],
};

export const PROJECTS = [
  {
    id: 'vitalens',
    featured: true,
    title: 'VitaLens',
    category: 'Healthcare AI / Full-Stack Application',
    status: 'Healthcare AI Prototype — V1 Complete',
    problem:
      'Medical lab reports often present dense clinical biomarker values that are hard for patients to interpret and map to the right medical specialty.',
    description:
      'An AI-powered healthcare platform prototype designed to analyze medical reports, identify abnormal biomarkers, provide understandable report insights and recommend appropriate medical specialties.',
    disclaimer:
      'Prototype notice: VitaLens is a technical prototype built for informational report understanding and specialty guidance. It is not a clinically validated diagnostic tool and does not replace qualified medical professionals.',
    capabilities: [
      'Medical report upload and analysis',
      'Medical data extraction',
      'Biomarker identification and abnormality flagging',
      'AI-based medical specialty recommendations',
      'Rule-based safety and emergency interception',
      'Patient dashboard and report history',
      'Doctor discovery and appointment booking',
      'Medical report comparison and biomarker trends',
      'File integrity verification',
      'Administrative management',
    ],
    tech: ['Python', 'FastAPI', 'PyTorch', 'PostgreSQL', 'React Native', 'Expo', 'Docker'],
    contributions:
      'Built as part of Group 16 (LJ University) across the React Native/Expo mobile workflows, React admin portal, FastAPI backend services, and PyTorch specialty triage pipeline.',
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
    status: 'In Active Development',
    problem:
      'Growing businesses managing purchasing, warehouse receiving, inventory, and vendor billing across separate tools face ledger discrepancies and limited access governance.',
    description:
      'An enterprise resource planning platform engineered for multi-tenant business workflows, procurement lifecycles, double-entry ledger accounting, inventory tracking, and accounts payable validation.',
    capabilities: [
      'Multi-tenant data isolation and role-based access control (RBAC)',
      'Double-entry financial ledger accounting with immutable transaction logs',
      'Real-time inventory tracking separating usable and defective stock',
      'Purchase order lifecycle state machine and 3-way invoice matching (PO, GRN, invoice)',
      'Accounts payable payment vouchers and supplier debit note workflows',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL'],
    contributions:
      'Designed ERP workflows, RBAC boundaries, and database architecture for multi-tenant ledger and procurement modules.',
    media: {
      src: axiomerpPreview,
      alt: 'AxiomERP representative dashboard UI styled from its design system showing pending tasks, business overview KPIs, and 3-way matching table',
      caption: 'Representative UI visualization styled from AxiomERP Design System & README',
    },
    githubUrl: 'https://github.com/Uzair-11/AxiomERP',
    demoUrl: null,
  },
  {
    id: 'drivemate',
    featured: false,
    title: 'DriveMate',
    category: 'Vehicle Rental & Fleet Management',
    status: 'Full-Stack Project',
    problem:
      'Vehicle rental operators need a unified system to coordinate daily bookings, longer expedition trips, multi-role staff operations, and conflict-free fleet availability.',
    description:
      'A full-stack vehicle rental management platform designed to manage daily rentals, expedition bookings, fleet operations and customer services through a centralized system.',
    capabilities: [
      'Daily vehicle rentals',
      'Expedition and trip bookings',
      'Fleet management',
      'Customer, staff, admin and owner roles',
      'Booking availability and overlap prevention',
      'Booking cancellation and refund workflows',
      'Roadside assistance and vehicle replacement workflows',
    ],
    tech: ['Angular', 'Node.js', 'Express.js', 'MongoDB'],
    contributions:
      'Team Lead (3-member team) — developed Angular customer, staff, and owner portal views, fleet and hub logistics, expedition booking hold-state flows, Razorpay payment verification, and owner analytics.',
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
    items: ['Odoo development', 'Python development'],
  },
];

export const EDUCATION = {
  institution: 'LJ University, Ahmedabad',
  program: 'Integrated Master of Science in Information Technology (Integrated MSc IT)',
  status: 'Final Year',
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
