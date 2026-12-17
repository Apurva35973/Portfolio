export interface HighlightItem {
  label: string;
  value: string;
  numericValue?: number;
  suffix?: string;
  decimals?: number;
  detail: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface ProjectDetailBullet {
  label: string;
  text: string;
}

export interface ProjectDetailsObject {
  overview: string;
  features: ProjectDetailBullet[];
  implementation: ProjectDetailBullet[];
  contribution: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  role: string;
  summary: string;
  details: string | ProjectDetailsObject;
  stack: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  repoUrl: string;
  todo?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  type: string;
  todo?: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    shortName: string;
    initials: string;
    role: string;
    rotatingRoles: string[];
    headline: string;
    location: string;
    email: string;
    phone: string;
    githubUsername: string;
    githubUrl: string;
    linkedinUrl: string;
    resumePath: string;
    avatarPath: string;
    availability: string;
  };
  about: {
    summary: string;
    highlights: HighlightItem[];
  };
  skills: SkillGroup[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  contacts: {
    email: string;
    phone: string;
    location: string;
    github: string;
    linkedin: string;
  };
}

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Apurva Rajiv Shinde',
    shortName: 'Apurva Shinde',
    initials: 'AS',
    role: 'Backend Developer',
    rotatingRoles: [
      'Backend Developer',
      'Python Full-Stack Developer',
      'REST API & AI Systems Builder',
    ],
    headline:
      'Engineering modular Python backends with Flask & FastAPI, optimized MySQL data layers, and applied AI architectures.',
    location: 'Udagaon, Maharashtra',
    email: 'shindeapurva84@gmail.com',
    phone: '+91 8177883514',
    githubUsername: 'Apurva35973',
    githubUrl: 'https://github.com/Apurva35973',
    linkedinUrl: 'https://www.linkedin.com/in/apurva-shinde-6125ba320/',
    resumePath: './assets/resume.pdf',
    avatarPath: './assets/avatar-placeholder.png',
    availability: 'Open to Backend & Python Full-Stack Developer roles',
  },
  about: {
    summary:
      'I am a Backend & Python full-stack developer and B.Tech student in Artificial Intelligence and Data Science (8.9 CGPA) experienced in building REST APIs with Flask and FastAPI, handling relational data in SQL and MySQL, and integrating React.js frontends. Across my internship at SunBeam Infotech and my AI/full-stack projects, I focus on modular backend design, JWT-secured role-based access control, and practical debugging.',
    highlights: [
      {
        label: 'Academic CGPA',
        value: '8.9',
        numericValue: 8.9,
        decimals: 1,
        detail: 'B.Tech in AI & Data Science (2023–2027)',
      },
      {
        label: 'Internship APIs',
        value: '5+',
        numericValue: 5,
        suffix: '+',
        detail: 'Flask REST APIs shipped at SunBeam Infotech',
      },
      {
        label: 'Featured Builds',
        value: '3',
        numericValue: 3,
        detail: 'Full-stack & multimodal AI platforms',
      },
      {
        label: 'Research & IP',
        value: '1 Patent',
        numericValue: 1,
        suffix: ' Patent',
        detail: 'AquaVision AI granted + ICMMDU 2026 paper',
      },
    ],
  },

  skills: [
    {
      category: 'Languages',
      icon: 'code',
      items: ['Python', 'Java', 'C', 'JavaScript'],
    },
    {
      category: 'Backend & APIs',
      icon: 'server',
      items: ['Flask', 'FastAPI', 'REST APIs', 'JSON', 'JWT Authentication'],
    },
    {
      category: 'Frontend',
      icon: 'layout',
      items: ['React.js', 'HTML', 'CSS'],
    },
    {
      category: 'Databases',
      icon: 'database',
      items: ['MySQL', 'SQL', 'PostgreSQL'],
    },
    {
      category: 'AI / ML',
      icon: 'brain',
      items: ['Machine Learning', 'Deep Learning', 'Generative AI', 'Agentic AI', 'NLP'],
    },
    {
      category: 'Tools',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Selenium', 'LM Studio', 'Postman', 'Canva', 'Figma'],
    },
    {
      category: 'Soft Skills',
      icon: 'users',
      items: ['Problem-Solving', 'Debugging', 'Teamwork', 'Adaptability', 'Time Management'],
    },
  ],
  experience: [
    {
      role: 'Python Developer Intern',
      organization: 'SunBeam Infotech Pvt. Ltd.',
      location: 'Pune',
      period: 'Dec 2025 – Jan 2026',
      type: 'Internship',
      bullets: [
        'Engineered and tested 5+ RESTful APIs in Python (Flask) covering authentication, course/video management, enrollment, and progress tracking, exchanging JSON data with the React frontend and MySQL; integrated them with React.js components, props, and state to support course browsing, video access, and progress tracking.',
        'Enforced JWT-based authentication and role-based access control for students and administrators, applying object-oriented and modular Python design for maintainable code, with a scalable backend and optimized SQL queries for efficient data handling.',
        'Debugged issues across the API and database layers and used Git and GitHub for version control while collaborating with the team to integrate new features and improve overall application usability.',
      ],
    },
    {
      role: 'Event Lead',
      organization: 'Data Science Association (DSA) Club',
      location: 'DKTE Society\'s Textile & Engineering Institute,Ichalkaranji',
      period: '2025 – 2026',
      type: 'Leadership',
      bullets: [
        'Planned, coordinated, and executed 4+ technical workshops, hackathons, and data science events for student participants.',
        'Led cross-functional student teams to manage event logistics, speaker coordination, technical setups, and participant engagement.',
        'Fostered peer learning and community growth in AI, machine learning, and data analytics across the department.',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech in Artificial Intelligence and Data Science',
      institution: "D.K.T.E. Society's Textile & Engineering Institute, Ichalkaranji",
      period: '2023–2027',
      score: '8.9 CGPA',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Modern College of Arts, Science & Commerce, Pune',
      period: '2021–2022',
      score: '69.00%',
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Jayprabha English Medium School, Jaysingpur',
      period: '2019–2020',
      score: '95.40%',
    },
  ],
  projects: [
    {
      id: 'sunbeam-course-portal',
      title: 'SunBeam Online Course Portal',
      category: 'Full-Stack',
      role: 'Full-Stack Developer (Backend & API Lead)',
      summary:
        'Built a full-stack course management platform using Python (Flask), MySQL, and React that allows users to register, authenticate via JWT, explore courses, and manage course activities. Designed 5+ RESTful APIs with full CRUD functionality and integrated the React frontend with the Flask backend for end-to-end deployment.',
      details: {
        overview:
          'The SunBeam Online Course Portal is a full-stack web application built to simplify online learning and course administration. It provides a responsive interface where users can register, log in, browse available courses, and manage course-related activities.',
        features: [
          { label: 'User Authentication', text: 'Implemented secure, stateless authentication using JSON Web Tokens (JWT).' },
          { label: 'Course Management', text: 'Built end-to-end workflows for managing course listings and user activities.' },
          { label: 'RESTful APIs & CRUD', text: 'Developed 5+ REST API endpoints supporting full Create, Read, Update, and Delete operations.' },
          { label: 'Database Integration', text: 'Designed and connected a relational MySQL database for persistent data storage.' },
          { label: 'Frontend-Backend Integration', text: 'Connected the React UI to Flask backend services with seamless JSON data exchange.' },
        ],
        implementation: [
          { label: 'Backend', text: 'Built with Python and Flask, handling business logic, REST API routing, and JWT token verification.' },
          { label: 'Database', text: 'Used MySQL to structure and manage user and course records.' },
          { label: 'Frontend', text: 'Developed with React to deliver a responsive, interactive user experience.' },
          { label: 'Deployment & Workflow', text: 'Managed version control and team collaboration via Git and GitHub, deploying the frontend and backend services independently.' },
        ],
        contribution:
          'Led backend architecture, REST API development, MySQL integration, and JWT authentication, while collaborating on React frontend API integration and deployment.',
      },
      stack: ['Python (Flask)', 'MySQL', 'React', 'REST APIs', 'JWT Authentication', 'Postman', 'Git', 'GitHub'],
      image: './assets/project-sunbeam.svg',
      imageAlt: 'SunBeam Online Course Portal system diagram',
      liveUrl: 'https://classy-jelly-543740.netlify.app/',
      repoUrl: 'https://github.com/aditya764k/Sunbeam-Course-Portal-Group-6.git',
    },

    {
      id: 'poultry-guard-ai',
      title: 'Poultry Guard AI – Multimodal Poultry Disease Detection & Early Warning System',
      category: 'AI / Full-Stack',
      role: 'TODO: Confirm exact project role title',
      summary:
        'Designed a multimodal poultry health system using ResNet18 and XGBoost to detect Fowlpox and Infectious Coryza from images and environmental data. Applied probability-level ensemble fusion for early disease alerts and real-time farm health monitoring.',
      details:
      {
        overview:
          'PoultryGuard AI is an intelligent poultry farm management platform designed to help farmers monitor bird health, identify potential disease risks at an early stage, and manage farm operations through a centralized digital system. By integrating deep learning, machine learning, IoT sensors, and role-based web dashboards, it replaces manual observation with continuous automated monitoring.',
        features: [
          {
            label: 'AI-Based Disease Detection',
            text: 'Uses a ResNet18 deep learning model (PyTorch) to classify poultry diseases from uploaded or ESP32-CAM captured images.',
          },
          {
            label: 'Environmental Risk Prediction',
            text: 'Uses an XGBoost machine learning model to analyze temperature, humidity, ammonia levels, mortality rate, egg production, and feed consumption to estimate disease risk.',
          },
          {
            label: 'IoT Data Monitoring & Storage',
            text: 'Integrates ESP8266/ESP32-CAM hardware, ThingSpeak for real-time environmental telemetry, and Supabase Storage for cloud image processing.',
          },
          {
            label: 'Farmer Dashboard',
            text: 'Enables farmers to monitor farm conditions, view disease-risk alerts, upload poultry images, and manage daily farm operations.',
          },
          {
            label: 'Veterinarian Dashboard',
            text: 'Allows veterinarians to manage consultation requests, review reported disease cases, and provide medical advice and treatment recommendations.',
          },
          {
            label: 'Vendor & Admin Dashboards',
            text: 'Connects nearby vendors with farmers via location discovery while giving admins centralized control over users, devices, verification, and platform alerts.',
          },
        ],
        implementation: [
          {
            label: 'Backend & Caching',
            text: 'Built RESTful APIs with Python and Flask, using Redis for low-latency caching and MySQL for relational data management.',
          },
          {
            label: 'AI & Machine Learning',
            text: 'Trained and integrated ResNet18 (PyTorch) for image classification and XGBoost (Scikit-learn) for tabular environmental risk scoring.',
          },
          {
            label: 'IoT & Cloud Pipeline',
            text: 'Connected ESP8266/ESP32-CAM edge devices to ThingSpeak telemetry feeds and Supabase Storage buckets for automated inference.',
          },
          {
            label: 'Frontend',
            text: 'Developed a responsive React.js web application tailored to four distinct user roles (Farmer, Veterinarian, Vendor, and Admin).',
          },
        ],
        contribution:
          'Developed and integrated the backend REST APIs, MySQL database schema, AI/ML inference pipelines (ResNet18 & XGBoost), and multi-role dashboard workflows.',
      },
      stack: [
        'Python',
        'PyTorch',
        'ResNet18',
        'XGBoost',
        'Scikit-learn',
        'OpenCV',
        'ESP32-CAM',
        'IoT Sensors',
        'Flask',
        'React.js',
        'MySQL',
        'Supabase',
        'REST APIs',
      ],
      image: './assets/project-poultry-guard.svg',
      imageAlt: 'Poultry Guard AI multimodal disease detection architecture',
      liveUrl: 'https://super-moxie-bf2daf.netlify.app/',
      repoUrl: 'https://github.com/Apurva35973/Polutry-Guard-AI-Web-Application',
    },
    {
      id: 'seculense',
      title: 'SecuLense – AI-Powered Financial Risk Analysis Platform',
      category: 'AI / Full-Stack',
      role: 'TODO: Confirm exact project role title',
      summary:
        'Developed a financial research platform that analyzes SEC company filings using NLP and machine learning to identify financial risks, evaluate sentiment, and estimate potential stock downside risk. Integrated historical market data, risk scoring, and an interactive dashboard for evidence-based financial analysis.',
      details:
        'Built with FastAPI, React.js, Scikit-learn, FinBERT, NLP, and Pandas to extract risk factors and sentiment from SEC company filings, merge historical market indicators for risk scoring, and surface evidence in an interactive dashboard.',
      stack: ['Python', 'FastAPI', 'React.js', 'Scikit-learn', 'FinBERT', 'NLP', 'Pandas'],
      image: './assets/project-seculense.svg',
      imageAlt: 'SecuLense financial risk analysis dashboard diagram',
      liveUrl: 'https://seculense.onrender.com/',
      repoUrl: 'https://github.com/Apurva35973/SecueLense',
      todo: 'TODO: Add liveUrl, repoUrl, and real screenshot from /data/projects.md',
    },
  ],
  certifications: [
    {
      title: 'First Prize – 2nd Global Interdisciplinary AI Student Competition (GI-AI-SC 2026)',
      issuer: 'Institute of Artificial Intelligence, MIT World Peace University, Pune',
      date: '2026',
      type: 'Award',
    },
    {
      title:
        'Poultry Guard: An AI and IoT-Based Intelligent System for Real-Time Poultry Health Monitoring and Disease Detection',
      issuer:
        'International Conference on Machine Intelligence, Modeling, Digitalization and Ubiquity (ICMMDU 2026) — to be published by Atlantis Press (Springer Nature), Paper ID: 58',
      date: '2026',
      type: 'Publication',
    },
    {
      title: 'AquaVision AI – Groundwater Forecasting System',
      issuer: 'Patent Granted',
      date: '',
      type: 'Patent',
      todo: 'TODO: Add patent number/grant date if desired',
    },
    {
      title: 'Hackathons – ADUCET Hackathon, RIT 24-Hour Hackathon, Smart India Hackathon',
      issuer: 'Various Organizers',
      date: 'Dec 2024 – Jul 2027',
      type: 'Hackathon',
      todo: 'TODO: Verify whether Jul 2027 in resume PDF is intentional',
    },
    {
      title: 'Practical Training Program on Python for Data Analytics',
      issuer: 'Mitu Technology',
      date: 'Jan 2025 – Mar 2026',
      type: 'Training',
    },
    {
      title:
        'IBM SkillsBuild – Introduction to Artificial Intelligence (MDL-211) & Mastering the Art of Prompting (MDL-298)',
      issuer: 'IBM SkillsBuild',
      date: 'Dec 2024',
      type: 'Certification',
    },
  ],
  contacts: {
    email: 'shindeapurva84@gmail.com',
    phone: '+91 8177883514',
    location: 'Udagaon, Maharashtra',
    github: 'https://github.com/Apurva35973',
    linkedin: 'https://www.linkedin.com/in/apurva-shinde-6125ba320/',
  },
};
