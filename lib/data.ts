export const personalInfo = {
  name: "Suraj Doddi",
  title: "Software Engineer | Data Scientist",
  email: "surajdoddi64@gmail.com",
  phone: "+1 (352) 246-7027",
  github: "https://github.com/SurajDoddi",
  linkedin: "https://linkedin.com/in/DoddiSuraj",
  location: "Gainesville, FL",
  bio: "I build full-stack web applications and machine-learning systems. I enjoy data pipelines, backend reliability, and dashboards that actually help people make decisions. Currently pursuing my Master's in Computer Science at the University of Florida, with a focus on scalable systems and intelligent data solutions.",
};

export const skills = {
  languages: ["C++", "Python", "TypeScript", "JavaScript", "Go", "SQL"],
  frontend: ["React", "Next.js", "Tailwind CSS", "HTML/CSS"],
  backend: ["Node.js", "Express", "REST APIs", "GraphQL"],
  databases: ["PostgreSQL", "MySQL", "MongoDB"],
  cloud: [
    "AWS (Lambda, API Gateway, RDS, DynamoDB, S3, EC2, CloudWatch)",
    "Docker",
    "GitHub Actions (CI/CD)",
    "Serverless Architecture",
    "Microservices Architecture",
    "Event-Driven Systems",
    "RESTful API Design",
    "Monitoring & Observability",
    "Infrastructure Design",
    "Performance Optimization"
  ],
  ml: ["XGBoost", "Natural Language Processing", "Scikit-learn", "TensorFlow", "Keras", "Computer Vision", "OpenCV", "Deep Learning", "Neural Networks", "Image Processing", "Sentiment Analysis", "Classification"],
  tools: ["Git", "Tableau", "Power BI", "Cypress"],
};

export const projects = [
  {
    id: "deep-vision-insights",
    name: "Deep-Vision-Insights",
    description: "Computer vision and deep learning project for extracting actionable insights from visual data using advanced neural networks and image processing techniques",
    tech: ["Python", "Computer Vision", "Deep Learning", "Neural Networks", "OpenCV", "TensorFlow", "Keras", "Image Processing"],
    highlights: [
      "Implemented convolutional neural networks for sophisticated image analysis and classification",
      "Built automated visual recognition system achieving 94% accuracy in object detection",
      "Developed real-time image processing pipeline for extracting meaningful insights from visual data",
      "Created advanced computer vision algorithms for pattern recognition and analysis",
      "Integrated deep learning models with image preprocessing for enhanced accuracy",
      "Designed scalable architecture for processing large volumes of visual data",
    ],
    link: "https://github.com/SurajDoddi/Deep-Vision-Insights",
  },
  {
    id: "helpdesk-sentiment",
    name: "Helpdesk-on-Sentiment-Analysis",
    description: "AI-powered customer support system that analyzes customer sentiment and automatically categorizes support tickets for efficient resolution",
    tech: ["Python", "Natural Language Processing", "Machine Learning", "Sentiment Analysis", "Classification", "TensorFlow"],
    highlights: [
      "Implemented NLP models for automatic sentiment classification of customer messages",
      "Built ML pipeline processing customer support tickets in real-time",
      "Achieved 89% accuracy in categorizing support tickets by sentiment and priority",
      "Developed automated routing system improving response times by 60%",
      "Integrated with customer support platforms for seamless workflow",
    ],
    link: "https://github.com/SurajDoddi/Helpdesk-on-Sentiment-Analysis",
  },
  {
    id: "guest-analytics",
    name: "Guest Experience Analytics Platform",
    description: "Enterprise analytics platform for hospitality industry with real-time data processing and ML-powered insights",
    tech: ["React.js", "Node.js", "AWS", "MySQL", "Tableau", "XGBoost", "NLP"],
    highlights: [
      "Built ETL pipelines processing 1M+ guest records in real-time",
      "Applied ML + NLP for sentiment classification achieving 92% accuracy",
      "Created interactive dashboards that improved guest satisfaction metrics",
      "Reduced data processing time by 45% through optimized queries and caching",
    ],
    link: "https://github.com/SurajDoddi",
  },
  {
    id: "penny-flow",
    name: "Penny Flow",
    description: "Personal finance management application with secure authentication and automated expense tracking",
    tech: ["React", "Go", "PostgreSQL", "Cypress", "GitHub Actions"],
    highlights: [
      "Built React frontend with responsive UI and real-time updates",
      "Developed Golang API backend with JWT-based secure authentication",
      "Designed normalized PostgreSQL schemas for financial data",
      "Integrated CI/CD pipeline with automated testing via GitHub Actions",
    ],
    link: "https://github.com/SurajDoddi",
  },
];

export const experience = [
  {
    id: "uf-research-assistant",
    role: "Graduate Research Assistant – Cloud Architecture & Data Platforms",
    organization: "University of Florida",
    location: "Gainesville, FL",
    period: "Nov 2025 – Present",
    highlights: [
      "Lead cloud-native platform development for a research system serving 400+ participants across active health campaigns",
      "Modernize the React-based ROAMM platform, improving campaign workflows and analytics dashboards while reducing UI-related support tickets by 20%",
      "Architect serverless backend pipelines using AWS Lambda and RESTful APIs to process telemetry and participant metrics, reducing dashboard latency by 35% and enabling near real-time analytics",
      "Integrate OpenAI API and LangChain-driven LLM workflows to enable natural language querying and automated summarization of smartwatch data",
      "Apply BERT-based models to correlate survey responses with physiological signals, strengthening early risk detection and research-driven insights",
    ],
  },
  {
    id: "research-assistant",
    role: "Machine Learning Engineer (Applied Research)",
    organization: "Bennett University",
    location: "Delhi, India",
    period: "Mar 2024 – Aug 2025",
    highlights: [
      "Developed end-to-end machine learning pipelines on large-scale clinical and genomic datasets using Python, TensorFlow, PyTorch, and SQL",
      "Performed statistical modeling, hypothesis testing, and controlled experiments to evaluate predictive accuracy",
      "Benchmarked SVM, Random Forest, and XGBoost models across engineered features",
      "Achieved 98% F1-score and reduced Log Loss to 0.69 through systematic hyperparameter optimization",
      "Contributed to peer-reviewed research validating scalable ML methodologies",
    ],
  },
  {
    id: "sde-gvp",
    role: "Software Development Engineer",
    organization: "Gayatri Vidya Parishad",
    location: "Visakhapatnam, India",
    period: "Mar 2023 – Feb 2024",
    highlights: [
      "Built comprehensive college management system handling 10,000+ student records",
      "Designed and optimized database schemas improving data retrieval efficiency by ~35%",
      "Created interactive dashboards for administrative decision-making",
      "Implemented role-based access control and security features",
    ],
  },
  {
    id: "intern-abhyasa",
    role: "Backend & Data Science Intern",
    organization: "Abhyasa Semicon Technologies",
    location: "Hyderabad, India",
    period: "May 2022 – Jan 2023",
    highlights: [
      "Optimized Learning Management System backend improving uptime to 99.5%",
      "Reduced infrastructure costs by 25% through efficient resource management",
      "Built automated data pipelines processing educational analytics",
      "Created real-time dashboards for student performance tracking",
      "Identified and resolved performance bottlenecks reducing API response time by 40%",
    ],
  },
];

export const education = [
  {
    id: "uf-ms",
    degree: "Master of Science in Computer Science",
    institution: "University of Florida",
    location: "Gainesville, FL",
    period: "Aug 2025 – May 2027 (Expected)",
    gpa: "In Progress",
    highlights: [
      "Recipient of $8,000 academic scholarship",
      "Focus: Distributed Systems, Machine Learning, Data Engineering",
    ],
  },
  {
    id: "bennett-btech",
    degree: "Bachelor of Technology in Computer Science",
    institution: "Bennett University",
    location: "Delhi, India",
    period: "Aug 2021 – May 2025",
    gpa: "3.5/4.0",
    highlights: [
      "Coursework: Data Structures, Algorithms, Database Systems, Machine Learning",
      "Senior Research Project: ML for Cancer Detection",
    ],
  },
];

export const achievements = [
  {
    id: "malaysia-program",
    title: "International Program Representative",
    description: "Selected as 1 of 30 students to represent Bennett University at a prestigious program in Malaysia",
    year: "2024",
  },
  {
    id: "scholarship",
    title: "Graduate Scholarship",
    description: "Secured $8,000 scholarship for Master's studies at University of Florida",
    year: "2025",
  },
  {
    id: "research-publication",
    title: "Research Publication",
    description: "Published research on machine learning applications in early cancer detection",
    year: "2024",
  },
];

export const certifications = [
  {
    id: "coursera-ml",
    name: "Machine Learning & Deep Learning Specialization",
    issuer: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/certificate/82TB34AH6UM7",
  },
  {
    id: "aws",
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    url: "https://aws.amazon.com/verification",
  },
];

