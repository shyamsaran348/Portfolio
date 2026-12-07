export const personalData = {
  name: 'Shyam Saran P',
  // Other forms of the name used on papers; listed in the page's structured data.
  alternateNames: ['P. Shyam Saran', 'P Shyam Saran'],
  // The live address, without a trailing slash, for example 'https://shyamsaran.dev'.
  // Used for the canonical URL, share tags and sitemap. The build also reads the
  // SITE_URL environment variable, and Vercel's and Netlify's own variables.
  siteUrl: '',
  role: 'Software engineer and ML researcher',
  location: 'Chennai, India',
  headline:
    'I build machine-learning systems and the full-stack software that puts them in front of people.',
  bio: 'I’m Shyam Saran P, a final-year B.Tech Information Technology student at SSN College of Engineering, Chennai. I work across applied ML research and production web engineering: five peer-reviewed papers in IEEE, Springer and Elsevier venues, and software shipped for the Highways Department of the Government of Tamil Nadu.',
  availability: 'Open to SDE and ML engineering roles starting 2027.',
  resume: '/Shyam-Saran-P-Resume.pdf',
  education: {
    degree: 'B.Tech, Information Technology',
    college: 'SSN College of Engineering, Chennai',
    graduation: 'Class of 2027',
    cgpa: 'CGPA ~8.0',
    school: 'Doveton Boys Higher Secondary School',
    schoolDetail: 'Higher Secondary, 90.2%'
  },
  experience: [
    {
      title: 'Junior AI Analyst',
      company: 'A2000 Solutions',
      type: 'Part-time',
      period: 'Jun 2026 – Present',
      description: [
        'Fine-tune AI assistant pipelines using synthetic JSONL training datasets and structured prompt templates to improve response quality and task accuracy.',
        'Built a Learning Management System in Flask and PostgreSQL with hierarchical role-based access for students, instructors and administrators.',
        'Implemented JWT authentication, audit logging and REST APIs for user management, assignments and file uploads.'
      ]
    },
    {
      title: 'Software Development Intern',
      company: 'Highways Department, Government of Tamil Nadu',
      type: 'Internship',
      period: 'May – Jun 2026',
      description: [
        'Built a full-stack portal in React, FastAPI and PostgreSQL to run highway tender workflows for a state government department.',
        'Implemented JWT authentication with hierarchical RBAC and audit logging for multi-level approval chains.',
        'Delivered the portal to production for use across the department’s administrative workflows.'
      ]
    },
    {
      title: 'Freelance Web Developer',
      company: 'New India Electricals',
      type: 'Freelance',
      period: '2025 – Present',
      description: [
        'Designed and built the corporate website for an industrial automation firm, from requirements through launch.',
        'Built a responsive React frontend and worked with the client on the product catalogue structure to support lead generation.'
      ]
    },
    {
      title: 'Web Development Intern',
      company: 'A2000 Solutions',
      type: 'Internship',
      period: 'Jun – Jul 2025',
      description: [
        'Developed a full-stack LMS in Flask and SQLAlchemy, including REST APIs for users, assignments and file uploads.',
        'Implemented role-based authentication and optimised database queries.'
      ]
    },
    {
      title: 'Web Development Intern',
      company: 'Infolynix',
      type: 'Internship',
      period: 'Jun 2025',
      description: [
        'Built front-end components in HTML, CSS and JavaScript, and Power BI dashboards for reporting.',
        'Recognised as Best Intern for front-end and analytical reporting work.'
      ]
    }
  ],
  skills: [
    { label: 'Languages', items: ['Python', 'JavaScript', 'Java', 'C'] },
    { label: 'Machine learning', items: ['PyTorch', 'XGBoost', 'LightGBM', 'CatBoost', 'Optuna', 'SHAP', 'OpenCV'] },
    { label: 'Web', items: ['React', 'FastAPI', 'Flask', 'Django', 'SQLAlchemy', 'REST APIs'] },
    { label: 'Data', items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'ChromaDB'] },
    { label: 'Practice', items: ['RAG', 'Vector search (HNSW)', 'JWT auth', 'RBAC', 'System design', 'DSA'] },
    { label: 'Tools', items: ['Git', 'Docker', 'Power BI', 'Supabase'] }
  ],
  // featured: shown as large entries with a headline result.
  // repo: only set when it points to a specific repository, not the profile.
  projects: [
    {
      title: 'Maternal Health Risk Prediction',
      slug: 'maternal-health-risk-prediction',
      featured: true,
      summary:
        'A triage platform that predicts maternal mortality risk so high-risk patients are seen first. Soft-voting ensemble with SHAP explanations for clinicians, trained with iterative SMOTE.',
      metric: { value: '98.18%', label: 'recall on high-risk emergencies' },
      tech: ['Python', 'FastAPI', 'React', 'XGBoost', 'SHAP'],
      repo: 'https://github.com/shyamsaran348/maternal-health-risk-prediction',
      paper: 'https://ieeexplore.ieee.org/document/11688559'
    },
    {
      title: 'ERHIF: Heritage Intelligence Framework',
      slug: 'erhif-heritage-intelligence',
      featured: true,
      // Page title when the default ("<title> case study | <name>") runs past 60 characters.
      seoTitle: 'ERHIF case study: monument classification | Shyam Saran P',
      // Search-result description for the case-study page (160 characters or fewer).
      description:
        'Multi-task DenseNet201 that classifies 23 Indian monuments and their architectural styles, with Grad-CAM explanations. 97.47% monument accuracy.',
      summary:
        'Multi-task DenseNet201 that classifies 23 Indian monuments and their 5 architectural styles at once, with Grad-CAM maps so archaeologists can see why.',
      metric: { value: '97.47%', label: 'monument accuracy, 98.73% on style' },
      tech: ['PyTorch', 'DenseNet201', 'Grad-CAM', 'OpenCV'],
      paper: 'https://doi.org/10.29294/IJASE.12.4.2026.6492-6509'
    },
    {
      title: 'Reddit Rule-Violation Detection',
      slug: 'reddit-rule-violation-detection',
      featured: true,
      summary:
        'Multi-label classifier for subreddit rule violations under scarce, imbalanced labels. LLM-generated synthetic data feeds a CatBoost stacking ensemble.',
      metric: { value: '0.994', label: 'ROC-AUC on real test data' },
      tech: ['Python', 'Transformers', 'CatBoost', 'LLM augmentation'],
      paper: 'https://ieeexplore.ieee.org/abstract/document/11505180'
    },
    {
      title: 'AI Exam Proctoring Portal',
      slug: 'ai-exam-proctoring',
      featured: true,
      description:
        'Online exam portal that flags malpractice in real time with computer vision (ResNet, Bi-LSTM, GRU). 0.9992 validation ROC-AUC for anomaly detection.',
      status: 'In progress',
      summary:
        'Online examination portal that flags malpractice in real time using computer vision: ResNet features with Bi-LSTM and GRU sequence models.',
      metric: { value: '0.9992', label: 'validation ROC-AUC for anomaly detection' },
      tech: ['PyTorch', 'OpenCV', 'Django', 'Bi-LSTM', 'GRU']
    },
    {
      title: 'Neutron Sentinel',
      summary:
        'Network intrusion detection combining autoencoder anomaly detection with ensemble classifiers across 15+ attack types, with a live monitoring dashboard.',
      tech: ['PyTorch', 'scikit-learn', 'FastAPI', 'React'],
      repo: 'https://github.com/shyamsaran348/Neutron-Sentinel'
    },
    {
      title: 'GreenTwin',
      summary:
        'Plant-care app built on a digital twin of each plant: a non-linear stress decay model plus MobileNetV2 disease diagnosis across 14+ species.',
      tech: ['Flutter', 'FastAPI', 'PyTorch', 'Supabase', 'Docker'],
      repo: 'https://github.com/shyamsaran348/Plant-Twin'
    },
    {
      title: 'GGDO: Fire Station Placement',
      summary:
        'Geospatial command centre that models Tamil Nadu road networks to place fire stations against 8-minute urban and 15-minute rural response targets.',
      tech: ['Python', 'Graph algorithms', 'Streamlit', 'Mapbox'],
      repo: 'https://github.com/shyamsaran348/Fire-Station'
    },
    {
      title: 'Faculty Project Management System',
      summary:
        'Platform for tracking academic and social-good projects, with BERT-based SDG mapping and a RAG literature assistant.',
      tech: ['React', 'FastAPI', 'MongoDB', 'BERT', 'RAG'],
      repo: 'https://github.com/shyamsaran348/Project-Management-System'
    },
    {
      title: 'New India Electricals',
      summary: 'Corporate website and product catalogue for an industrial automation firm. Client work.',
      tech: ['React', 'Vite', 'Tailwind CSS'],
      repo: 'https://github.com/shyamsaran348/new-india-electricals',
      demo: 'https://www.newindiaelectricals.xyz'
    },
    {
      title: 'VeriSource AI',
      summary: 'NLP system for detecting misinformation and scoring source credibility.',
      tech: ['Python', 'NLP']
    },
    {
      title: 'System Threat Forecaster',
      summary: 'Machine-learning model for predicting system threats and security vulnerabilities.',
      tech: ['Python', 'scikit-learn']
    }
  ],
  publications: [
    {
      title: 'Breast cancer in the precision oncology era: therapeutic advances, challenges, and future directions',
      journal: 'Cancer Treatment and Research Communications, vol. 49, 101556',
      publisher: 'Elsevier',
      date: '2026',
      link: 'https://www.sciencedirect.com/science/article/pii/S2468294226004661',
      doi: '10.1016/j.ctarc.2026.101556',
      authors: 'Krithikha Sanju Saravanan, Baghavathi Priya S, Abid Shaheer, Shyam Saran P, Nur Haliza H',
      description: 'An open-access review of therapeutic advances in breast cancer treatment in the era of precision oncology, covering the open challenges and future directions for the field.'
    },
    {
      title: 'A Safety-Certified Framework for Maternal Triage: Integrating Conformal Prediction and Cost-Sensitive Objective Optimization',
      journal: '7th International Conference on Computational Vision and Bio Inspired Computing (ICCVBIC)',
      publisher: 'IEEE',
      date: '2026-08-06',
      link: 'https://ieeexplore.ieee.org/document/11688559',
      doi: '10.1109/ICCVBIC71195.2026.11688559',
      authors: 'Kalaichelvi Nallusamy, Krithikha Sanju S, Shyam Saran P, Santhoshkumar R',
      highlight: { label: 'Safety-certified maternal triage', venue: 'IEEE ICCVBIC 2026' },
      description: 'Calibrated CatBoost + LightGBM stacking with cross-conformal prediction. The framework defers 21.67% of uncertain cases to expert review, reaches 91.82% accuracy on accepted cases, and eliminates catastrophic false negatives for high-risk obstetric emergencies across 100 clinically sampled patients.'
    },
    {
      title: 'Explainable and Robust Heritage Intelligence Framework (ERHIF): A Multi-Task Deep Learning Approach for Hierarchical Classification of Indian Monuments',
      journal: 'International Journal of Advanced Science and Engineering (IJASE)',
      publisher: 'Mahendra Publications',
      date: '2026-06-29',
      link: 'https://doi.org/10.29294/IJASE.12.4.2026.6492-6509',
      doi: '10.29294/IJASE.12.4.2026.6492-6509',
      authors: 'Krithikha Sanju Saravanan, S. Baghavathi Priya, S. Kalavathi, P. Shyam Saran, Sanjana Suriyanarayanan',
      description: 'A dataset of 12,000+ images across 23 monuments, mapped hierarchically to five architectural families (Indo-Islamic, Dravidian, Colonial, Ancient, Regional). DenseNet201 reaches 97.47% monument and 98.73% style accuracy, with Grad-CAM visualisations.'
    },
    {
      title: 'Reddit Rule-Violation Classification Using LLM-Assisted Data Augmentation and Multi-Model Evaluation',
      journal: 'International Conference on Data Science, Agents and Artificial Intelligence (ICDSAAI)',
      publisher: 'IEEE',
      date: '2026-05-11',
      link: 'https://ieeexplore.ieee.org/abstract/document/11505180',
      doi: '10.1109/ICDSAAI69492.2026.11505180',
      authors: 'S Krithikha Sanju, R Santhoshkumar, P Shyam Saran',
      description: 'Structured-prompt LLM augmentation increases training-data diversity for rule-violation classification. CatBoost stacking reaches 0.985 accuracy; transformer models exceed 0.994 AUC.'
    },
    {
      title: 'A comprehensive review of deep learning techniques for object detection and image enhancement in marine vision systems',
      journal: 'Marine Systems & Ocean Technology',
      publisher: 'Springer Nature',
      date: '2026-04-14',
      link: 'https://link.springer.com/article/10.1007/s40868-026-00223-1',
      doi: '10.1007/s40868-026-00223-1',
      authors: 'S. Mohanavalli, Krithikha Sanju Saravanan, R. Santhoshkumar, P. Shyam Saran',
      description: 'Reviews 70 peer-reviewed papers (2015–2025) on CNN, transformer and hybrid architectures for underwater detection and enhancement, and outlines directions for edge deployment and self-supervised marine vision.'
    }
  ],
  certifications: [
    { name: 'Google Cloud Data Analytics', issuer: 'Google Cloud', year: '2026', link: '/certifications/google-cloud-data-analytics-certificate.png' },
    { name: 'Data Analysis with Python', issuer: 'IBM Cognitive Class', year: '2025', link: '/certifications/IBM-DA0101EN-Certificate.pdf' },
    { name: 'Introduction to Dark Web, Anonymity and Cryptocurrency', issuer: 'EC-Council', year: '2025', link: '/certifications/EC-Council-Dark-Web-Certificate.pdf' },
    { name: 'Machine Learning Internship', issuer: 'Corizo', year: '2025' },
    { name: 'Programming in Java', issuer: 'NPTEL', year: '2024' },
    { name: 'Python Bootcamp', issuer: 'Udemy', year: '2024' }
  ],
  contact: {
    email: 'shyamsaran348@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shyam-saran-6172442b7',
    github: 'https://github.com/shyamsaran348',
    orcid: 'https://orcid.org/0009-0006-7317-3094'
  }
};
