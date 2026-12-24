/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ------------------------------------------------------------------
 * Edit all personal information, links, skills, education placeholders,
 * resume settings, and copy from this single file.
 *
 * Guidelines:
 * - Replace placeholder URLs and text with your real details.
 * - Avoid listing unverified experience, metrics, or certifications.
 */

export const siteConfig = {
  brand: {
    initials: 'SK',
    name: 'Sahil Kumar',
    title: 'Data Analyst & Full Stack Developer',
    experienceLevel: 'Fresher',
    location: 'Vadodara, India',
    availability: 'Open to internships, entry-level roles & collaborations',
  },

  seo: {
    title: 'Sahil Kumar — Data Analyst & Full Stack Developer',
    description:
      'Portfolio of Sahil Kumar, a Data Analyst and Full Stack Developer focused on building modern, responsive, and interactive web applications using React, Node.js, Express, MongoDB, and MySQL.',
  },

  navLinks: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Resume', href: '#resume', id: 'resume' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  hero: {
    badge: 'Available for Entry-Level Opportunities',
    greeting: "Hi, I'm Sahil Kumar",
    headline:
      "I'm a Data Analyst and Full Stack Developer who loves building modern and interactive web applications.",
    intro:
      'I enjoy crafting clean user interfaces on the frontend and reliable APIs on the backend — turning ideas into responsive, accessible, and practical digital products.',
    typingRoles: [
      'Full Stack Developer & Data Analyst',
      'React.js & Frontend Builder',
      'SQL, MongoDB & PowerBI',
      'Node.js & Express API Developer',
      'Problem Solver & Lifelong Learner',
    ],
  },

  // Replace empty strings with your real profile URLs when ready.
  // Empty URLs are safely handled as placeholders in the UI.
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/142sahilchaudhary', // e.g., 'https://github.com/your-username'
      handle: 'Add GitHub URL in config.js',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/sahil-kumar-282b602b0/', // e.g., 'https://linkedin.com/in/your-username'
      handle: 'Add LinkedIn URL in config.js',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:142sahilchauhdhary@gmail.com', // e.g., 'mailto:you@example.com'
      handle: 'Add Email in config.js',
    },
    {
      id: 'twitter',
      label: 'X / Twitter',
      url: 'https://x.com/SahilCh94180979', // e.g., 'https://x.com/your-username'
      handle: 'Add X URL in config.js',
    },
  ],

  about: {
    eyebrow: 'About Me',
    heading: 'Passionate about building useful, thoughtful web software',
    lead: "I'm Sahil Kumar, a fresher in Data Analytics and aspiring Full Stack Developer with a strong curiosity for how modern web applications are designed, engineered, and shipped.",
    paragraphs: [
      'Computer Science Engineering student specializing in Big Data Analytics with interest in data analysis, software development, and problem-solving. Skilled in Java, Python, SQL, and database concepts with knowledge of cloud development, and problem-solving. Skilled in Java, Python, SQL, and database concepts with knowledge of cloud computing and database technologies. Passionate about building scalable applications and continuously learning data-driven technologies.',
      'My focus spans both ends of the stack — creating responsive, visually engaging interfaces with HTML, CSS, JavaScript, and React.js, and pairing them with structured server-side logic using Node.js, Express.js, MongoDB, and MySQL.',
    ],
    highlights: [
      {
        id: 'journey',
        title: 'Development Journey',
        description:
          'Started by mastering core web fundamentals (HTML, CSS, JavaScript) and progressed into building component-driven React frontends backed by RESTful Express APIs and relational/NoSQL databases.',
      },
      {
        id: 'interests',
        title: 'Technical Interests',
        description:
          'Full-stack web architecture, interactive UI/UX design, API design, database modeling, data analysis, and exploring practical AI integrations in web apps.',
      },
      {
        id: 'goals',
        title: 'Learning Goals',
        description:
          'Deepening my understanding of scalable backend patterns, authentication, automated testing, cloud deployment, and real-world collaborative software engineering workflows.',
      },
      {
        id: 'strengths',
        title: 'Key Strengths',
        description:
          'Strong attention to visual detail, structured problem solving, quick adaptability to new tools, clear communication, and consistent hands-on curiosity.',
      },
    ],
  },

  /**
   * Skills organized strictly by category without fake percentage bars.
   */
  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Responsive interfaces & interactive user experiences',
      skills: [
        { name: 'HTML', tag: 'Semantic Markup', icon: 'Code2' },
        { name: 'CSS', tag: 'Responsive Layouts', icon: 'Palette' },
        { name: 'JavaScript', tag: 'ES6+ Logic', icon: 'Braces' },
        { name: 'React.js', tag: 'Component UI', icon: 'Atom' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      subtitle: 'Server-side APIs & application logic',
      skills: [
        { name: 'Node.js', tag: 'Runtime Environment', icon: 'Server' },
        { name: 'Express.js', tag: 'REST APIs', icon: 'Route' },
      ],
    },
    {
      id: 'Languages',
      title: 'Programming Languages',
      subtitle: 'Syntax & Implementation',
      skills: [
        { name: 'Python', tag: 'Data Analysis', icon: 'Programming Language' },
        { name: 'Java', tag: 'Object-Oriented Programming', icon: 'Programming Language' },
      ],
    },
    {
      id: 'Database Management',
      title: 'Database Management',
      subtitle: 'Structured & document data storage',
      skills: [
        { name: 'MongoDB', tag: 'NoSQL Database', icon: 'Database' },
        { name: 'MySQL', tag: 'Relational SQL', icon: 'Table2' },
        { name: 'Power BI', tag: 'Data Analysis', icon: 'BarChart3' },
      ],
    },
    {
      id: 'tools',
      title: 'Programming Tools',
      subtitle: 'Version control & collaboration',
      skills: [
        { name: 'Git and GitHub', tag: 'Version Control', icon: 'GitBranch' },
        { name: 'VS Code', tag: 'Code Editor', icon: 'Code' },
        { name: 'MsExcel', tag: 'Data Analysis', icon: 'Table' },
      ],
    },
    {
      id: 'other',
      title: 'Other Skills',
      subtitle: 'Analytics, creative media & productivity',
      skills: [
        { name: 'Data Analysis', tag: 'Insights & Interpretation', icon: 'BarChart3' },
        { name: 'Poster Designing', tag: 'Visual Design', icon: 'PenTool' },
        { name: 'Video Editing', tag: 'Media Production', icon: 'Film' },
        { name: 'Typing', tag: 'Fast & Accurate Input', icon: 'Keyboard' },
      ],
    },
  ],

  /**
   * Editable education timeline placeholders.
   * Update these entries with your real degree, institution, year, and coursework.
   */
  education: [
    {
      id: 'edu-1',
      degree: '[B.tech in Computer Science]',
      institution: '[Parul University]',
      period: '[2023 – 2027]',
      status: 'Pursuing B.Tech in Computer Science',
      description:
        'Update this entry in frontend/src/data/config.js with your actual academic program, location, and focus area.',
      coursework: [
        'Data Structures & Algorithms',
        'Web Development',
        'Database Management Systems',
        'Computer Networks',
        'Software Engineering',
      ],
    },
    {
      id: 'edu-2',
      degree: '[Science with Mathematics (12th)]',
      institution: '[Lakshya International Academy]',
      period: '[2021 – 2023]',
      status: 'Completed 12th Grade',
      description:
        'Optional: replace with your school details, stream, and subjects of interest.',
      coursework: ['Mathematics', 'Computer Science / IT', 'Physics'],
    },
    {
      id: 'edu-3',
      institution: '[Lakshya International Academy]',
      period: '[2020 – 2021]',
      status: 'Completed 10th Grade',
      description:
        'Optional: replace with your school details, stream, and subjects of interest.',
      coursework: ['Mathematics', 'Computer Science / IT', 'Physics'],
    },
  ],

  resume: {
    fileUrl: '/resume.d',
    downloadFilename: 'Sahil_Kumar_Resume.pdf',
    summary:
      'Motivated Fresher and Full Stack Developer with foundational skills across HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, MySQL, and Git/GitHub. Focused on writing clean, responsive, and maintainable code while continuously expanding practical knowledge through hands-on web development projects.',
    highlights: [
      'Frontend: HTML, CSS, JavaScript (ES6+), React.js, responsive mobile-first layouts',
      'Backend & Databases: Node.js, Express.js REST APIs, MongoDB, MySQL',
      'Workflow & Tools: Git and GitHub version control',
      'Additional Strengths: Data Analysis, Poster Designing, Video Editing, Typing',
    ],
  },

  contact: {
    eyebrow: 'Get In Touch',
    heading: "Let's build something meaningful together",
    description:
      'Have a project idea, entry-level opportunity, internship, or just want to say hello? Send a message using the form and the backend API will validate and process your request.',
    // Display placeholders until you add real details in config.js
    details: [
      {
        label: 'Email',
        value: '142sahilchaudhary@gmail.com',
        href: '142sahilchaudhary@gmail.com',
        icon: 'Mail',
      },
      {
        label: 'Location',
        value: 'Vadodara, India',
        href: 'Vadodara, India',
        icon: 'MapPin',
      },
      {
        label: 'Status',
        value: 'Fresher — Open to Opportunities',
        href: '',
        icon: 'Sparkles',
      },
    ],
  },

  footer: {
    tagline: 'Building modern, responsive web experiences with clean code and thoughtful design.',
    copyrightName: 'Sahil Kumar',
  },
};
