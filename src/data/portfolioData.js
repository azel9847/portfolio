/**
 * Centralized Portfolio Content Configuration
 * -------------------------------------------
 * Edit any section below to update your personal details, skills, projects,
 * experience tracks, education, or external links.
 */

export const portfolioData = {
  brand: {
    logoText: 'AZEL.',
    fullName: 'Azel Keren Arce',
    tagline: 'Designed and developed with creativity and purpose.',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    availabilityLabel: 'Open to OJT / Internship Opportunities.',
    heading: "Hi, I'm Azel Keren Arce.",
    supportingHeadline: 'Computer Science Student | Aspiring Software Developer',
    introduction:
      'I build practical digital solutions through web development, mobile applications, database systems, and machine learning.',
    portraitSrc: './azel-portrait.jpg',
    portraitAlt: 'Portrait of Azel Keren Arce',
    resumeFile: './Azel-Keren-Arce-Resume.pdf',
    resumeDownloadName: 'Azel-Keren-Arce-Resume.pdf',
  },

  about: {
    eyebrow: 'About Me',
    headline: 'Thoughtful software built with structure, curiosity, and purpose.',
    paragraphs: [
      'I am a motivated and detail-oriented 4th-year Bachelor of Science in Computer Science student at Biliran Province State University, actively seeking an On-the-Job Training (OJT) internship to apply and enhance my technical skills.',
      'My hands-on experience spans developing web-based systems, crafting Flutter mobile applications, managing relational and cloud databases with MySQL, Supabase, and Firebase, and training machine learning models for image classification.',
      'I enjoy turning complex problems into reliable, intuitive software solutions—and I am eager to gain practical industry experience, contribute meaningfully to development teams, and continue growing across emerging technologies.',
    ],
    highlights: [
      {
        label: 'Academic Standing',
        value: '4th Year BS Computer Science',
      },
      {
        label: 'University',
        value: 'Biliran Province State University',
      },
      {
        label: 'Core Focus',
        value: 'Web, Mobile, Databases & ML',
      },
      {
        label: 'Availability',
        value: 'Seeking OJT / Internship',
      },
    ],
  },

  skills: {
    eyebrow: 'Technical Skills',
    headline: 'Tools & disciplines I work with.',
    description:
      'A focused toolkit developed through academic coursework, system building, and applied machine learning projects.',
    categories: [
      {
        id: 'languages',
        index: '01',
        title: 'Programming Languages',
        subtitle: 'Core languages for backend logic, mobile UI, and web scripting.',
        items: ['Python', 'Dart', 'PHP', 'JavaScript'],
      },
      {
        id: 'frameworks',
        index: '02',
        title: 'Frameworks & Technologies',
        subtitle: 'Modern interfaces, cross-platform mobile apps, and API backends.',
        items: ['Flutter', 'FastAPI', 'HTML', 'CSS', 'React'],
      },
      {
        id: 'databases',
        index: '03',
        title: 'Databases',
        subtitle: 'Structured data modeling, persistence, and real-time storage.',
        items: ['MySQL', 'Supabase', 'Firebase'],
      },
      {
        id: 'specializations',
        index: '04',
        title: 'Specializations',
        subtitle: 'End-to-end engineering practices from preprocessing to testing.',
        items: [
          'Web Application Development',
          'Mobile Application Development',
          'Machine Learning and Image Processing',
          'Model Training and Evaluation',
          'Database Management',
          'System Testing and Debugging',
        ],
      },
    ],
  },

  projects: {
    eyebrow: 'Featured Projects',
    headline: 'Selected systems & applied builds.',
    description:
      'Deployed web platforms and an AI-powered mobile application spanning scholarship management, campus operations, and plant nutrient diagnostics.',
    items: [
      {
        id: 'scholarseek',
        number: '01',
        kind: 'web',
        title: 'ScholarSeek',
        subtitle: 'Scholarship Management System',
        category: 'Deployed Web Application · Information System',
        description:
          'A live web-based platform designed to connect students with scholarship opportunities and streamline scholarship-related information and processes.',
        highlights: [
          'Centralized discovery and organization of scholarship information',
          'Structured user workflows for browsing opportunities, registration, and login',
          'Deployed web interface focused on clarity and accessibility',
        ],
        tags: ['Web Application', 'HTML & CSS', 'JavaScript', 'PHP', 'MySQL'],
        displayHost: 'scholarseek.infinityfreeapp.com',
        screenshot: './projects/scholarseek.png',
        screenshotAlt:
          'ScholarSeek deployed website homepage showing Find Your Perfect Scholarship Match',
        liveUrl: 'https://scholarseek.infinityfreeapp.com/?i=1',
        // Replace `null` with the verified GitHub repository URL when ready:
        repoUrl: null,
      },
      {
        id: 'campuscare',
        number: '02',
        kind: 'web',
        title: 'CampusCare',
        subtitle: 'Campus Maintenance Management System',
        category: 'Deployed Web System · Workflow Tracking',
        description:
          'A centralized maintenance hub designed to report facility issues, coordinate repair workflows, and follow maintenance activities and work orders.',
        highlights: [
          'Centralized intake for campus facility and maintenance requests',
          'Structured coordination of repair workflows across one shared hub',
          'End-to-end tracking of work orders and ongoing maintenance activities',
        ],
        tags: ['Web Application', 'Workflow Management', 'Database Management', 'System Testing'],
        displayHost: 'campus-care-5m42.vercel.app',
        screenshot: './projects/campuscare.png',
        screenshotAlt:
          'CampusCare deployed web application sign-in and maintenance hub interface',
        liveUrl: 'https://campus-care-5m42.vercel.app',
        // Replace `null` with the verified GitHub repository URL when ready:
        repoUrl: null,
      },
      {
        id: 'nutrileaf',
        number: '03',
        kind: 'mobile',
        title: 'NutriLeaf',
        subtitle: 'AI-Powered Plant Nutrient Detection',
        category: 'AI-Powered Mobile Application · Flutter & ML',
        description:
          'A Flutter mobile application that uses machine learning and image classification (CNN and Transformer-based models with a FastAPI inference backend) to identify macronutrient deficiencies in plant leaves and provide actionable treatment plans.',
        highlights: [
          'Supports 5 vegetable crops: Ampalaya, Kalabasa, Okra, Sitaw, and Talong',
          'Camera leaf scanning, gallery upload, and two-stage AI nutrient deficiency diagnosis',
          'Scan history tracking and bilingual (English & Filipino) fertilizer recommendations',
        ],
        tags: ['Flutter', 'Dart', 'Python', 'FastAPI', 'CNN & Transformers', 'Supabase'],
        screenshots: [
          {
            id: 'home',
            label: 'Home & Crops',
            title: 'Home Screen & Supported Crops',
            caption:
              'Quick leaf scanner hero, scan summary metrics, 3-step workflow, and 5 supported vegetable crops.',
            src: './projects/nutrileaf/01-home.jpg',
          },
          {
            id: 'scan',
            label: 'Leaf Scan',
            title: 'Leaf Scanning & Image Upload',
            caption:
              'Two-stage capture interface supporting real-time camera scanning or gallery image upload.',
            src: './projects/nutrileaf/02-scan.jpg',
          },
          {
            id: 'results',
            label: 'Results',
            title: 'Nutrient Detection Results & History',
            caption:
              'Filterable scan history displaying detected macronutrient deficiencies and confidence percentages.',
            src: './projects/nutrileaf/03-results.jpg',
          },
          {
            id: 'fertilizer',
            label: 'Fertilizer',
            title: 'Treatment Plan & Fertilizer Recommendations',
            caption:
              'Actionable nutrient recovery plan with English and Filipino fertilizer application guidelines.',
            src: './projects/nutrileaf/04-fertilizer.jpg',
          },
          {
            id: 'analyzing',
            label: 'AI Analysis',
            title: 'Two-Stage AI Classification Progress',
            caption:
              'Real-time progress overlay while identifying the vegetable crop and diagnosing deficiencies.',
            src: './projects/nutrileaf/05-analyzing.jpg',
          },
          {
            id: 'guide',
            label: 'Scan Tips',
            title: 'Before You Scan Guidance',
            caption:
              'Interactive capture checklist guiding lighting, focus, and single-leaf framing.',
            src: './projects/nutrileaf/06-guide.jpg',
          },
          {
            id: 'settings',
            label: 'Settings',
            title: 'Workflow & Bilingual Settings',
            caption:
              'Dark Mode toggle and English/Filipino localization controls for accessibility in the field.',
            src: './projects/nutrileaf/07-settings.jpg',
          },
        ],
        // Replace `null` with verified URLs when ready:
        liveUrl: null,
        repoUrl: null,
      },
    ],
  },

  experience: {
    eyebrow: 'Experience & Development Journey',
    headline: 'Hands-on software & ML practice.',
    description:
      'Practical technical experience across full-stack web systems, database architecture, mobile integration, and computer vision models.',
    tracks: [
      {
        id: 'web-dev',
        index: 'Track 01',
        title: 'Web Application Development',
        focus: 'Full-Stack Web & Database Engineering',
        points: [
          'Developed web applications using HTML, CSS, JavaScript, PHP, and MySQL.',
          'Managed databases and implemented CRUD operations.',
          'Integrated authentication and tested system functionality.',
        ],
        tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      },
      {
        id: 'ml-mobile',
        index: 'Track 02',
        title: 'Machine Learning Development & Mobile Application',
        focus: 'Cross-Platform Mobile & Computer Vision',
        points: [
          'Developed a Flutter mobile app with FastAPI and Supabase integration.',
          'Trained CNN and Transformer models for leaf image classification.',
          'Performed image preprocessing, model evaluation, and system testing.',
        ],
        tags: ['Flutter', 'FastAPI', 'Supabase', 'Python', 'CNN & Transformers'],
      },
    ],
  },

  education: {
    eyebrow: 'Education',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Biliran Province State University',
    status: 'Currently 4th Year College',
    note: 'Focused on software development, mobile application engineering, database systems, and applied machine learning.',
  },

  contact: {
    eyebrow: 'Contact',
    headline: "Have a project in mind? Let's connect.",
    description:
      'I am currently open to On-the-Job Training (OJT) and internship opportunities, collaborative builds, and software development roles. Feel free to reach out directly or send a message below.',
    email: 'azel9847@gmail.com',
    phone: '+63 9285703821',
    phoneHref: 'tel:+639285703821',
    githubUrl: 'https://github.com/azel9847',
    githubHandle: 'github.com/azel9847',
    // Add your LinkedIn URL below when ready (leave empty string to show editable placeholder):
    linkedinUrl: '',
    linkedinPlaceholder: 'LinkedIn Profile (Editable — Add URL in portfolioData.js)',
  },
};
