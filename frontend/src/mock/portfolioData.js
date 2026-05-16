// Mock data for Prajeeth H's portfolio
export const portfolioData = {
  personal: {
    name: "Prajeeth H",
    title: "AI & ML Engineer | Python Developer",
    location: "Tamil Nadu, India",
    email: "prajeeth12121@gmail.com",
    intro: "Hi, I'm Prajeeth — an AI/ML enthusiast and full-stack developer exploring the future of technology.",
    about: "Passionate about AI, ML, and programming. Currently pursuing B.Tech in Artificial Intelligence at St. Joseph's College of Engineering (2024–2028). Skilled in Python, C++, HTML, SQL, and active in competitive programming on HackerRank, LeetCode, and SkillRack. Currently serving as Internshala Student Partner.",
    resumeUrl: "/Prajeeth_Resume.pdf"
  },
  
  skills: {
    technical: [
      { name: "Python", level: 90, icon: "🐍" },
      { name: "C++", level: 85, icon: "⚡" },
      { name: "HTML/CSS", level: 88, icon: "🌐" },
      { name: "SQL", level: 80, icon: "🗃️" },
      { name: "Java", level: 75, icon: "☕" },
      { name: "Cloud Computing", level: 70, icon: "☁️" }
    ],
    tools: [
      { name: "Git & GitHub", icon: "🔧" },
      { name: "VS Code", icon: "💻" },
      { name: "Azure", icon: "🔵" },
      { name: "GCP", icon: "🟢" },
      { name: "No-code platforms", icon: "🏗️" },
      { name: "Video Editing Tools", icon: "🎬" }
    ]
  },
  
  certifications: [
    {
      id: 1,
      title: "Applied Software Engineering Fundamentals",
      issuer: "IBM / Coursera",
      date: "2025",
      icon: "🧠",
      color: "#00FFFF",
      url: "https://www.coursera.org/account/accomplishments/specialization/certificate/DKHPM974I94H",
      verified: true
    },
    {
      id: 3,
      title: "Introduction to Data Science Specialization",
      issuer: "IBM / Coursera",
      date: "2025",
      icon: "🔍",
      color: "#00FF7F",
      url: "https://coursera.org/share/cbd3700bdb903734c7fadafbb9e65d8f",
      verified: true
    },
    {
      id: 4,
      title: "Microsoft IT Support Specialist Professional Certificate",
      issuer: "Microsoft / Coursera",
      date: "2025",
      icon: "💻",
      color: "#00BFFF",
      url: "https://www.coursera.org/account/accomplishments/specialization/certificate/995HRZ5X0W5X",
      verified: true
    },
    {
      id: 5,
      title: "Snowflake Data Engineering Professional Certificate",
      issuer: "Snowflake / Coursera",
      date: "2025",
      icon: "❄️",
      color: "#87CEEB",
      url: "https://coursera.org/share/1512156ef4b8d50097be6ed3e323a8aa",
      verified: true
    },
    {
      id: 7,
      title: "Python for Data Science",
      issuer: "NPTEL",
      date: "2025",
      icon: "🐍",
      color: "#32CD32",
      url: "/Python_Data_Science_NPTEL.pdf",
      verified: true
    },
    {
      id: 9,
      title: "Cybersecurity and Privacy",
      issuer: "University of London / Coursera",
      date: "2025",
      icon: "🔒",
      color: "#FF4500",
      url: "https://coursera.org/share/b841de2b0fa1ded78b969b669f43870e",
      verified: true
    },
    {
      id: 10,
      title: "Ethical Hacking with Kali Linux",
      issuer: "Coursera",
      date: "2025",
      icon: "🛡️",
      color: "#8B0000",
      url: "https://coursera.org/share/f606f396ce4ed01f717d896d5d38ccb5",
      verified: true
    },
    {
      id: 11,
      title: "The Microsoft 365 Ecosystem",
      issuer: "Microsoft / Coursera",
      date: "2025",
      icon: "📧",
      color: "#0078D4",
      url: "https://coursera.org/share/e07fcc845fc9775e38e7cdd5772d661d",
      verified: true
    },
    {
      id: 12,
      title: "Problem Solving (Intermediate)",
      issuer: "HackerRank",
      date: "2024",
      icon: "🧩",
      color: "#00EA64",
      url: "https://www.hackerrank.com/certificates/ce6ed3c33283",
      verified: true
    },
    {
      id: 13,
      title: "Introduction to Front-End Development",
      issuer: "Meta / Coursera",
      date: "2025",
      icon: "🌐",
      color: "#1877F2",
      url: "https://www.coursera.org/account/accomplishments/verify/V9CLL69CFKPI",
      verified: true
    }
  ],
  
  projects: [
    {
      id: 1,
      title: "AI Chatbot Assistant",
      description: "Advanced AI chatbot with natural language processing for automated customer support.",
      problem: "Traditional rule-based chatbots struggle with complex queries and lack natural conversational flow.",
      solution: "Implemented a transformer-based NLP model to understand context and provide human-like responses.",
      impact: "Reduced response time by 60% and improved user satisfaction scores during testing.",
      status: "coming-soon",
      tech: ["Python", "TensorFlow", "NLP", "FastAPI"],
      links: { github: "#", demo: "#" }
    },
    {
      id: 2,
      title: "ML Stock Predictor",
      description: "Machine learning model for stock price prediction using historical market data.",
      problem: "Market volatility makes it difficult for retail investors to identify long-term trends effectively.",
      solution: "Developed an LSTM neural network that analyzes historical price patterns and technical indicators.",
      impact: "Achieved an 85% accuracy rate on historical backtesting data.",
      status: "to-be-lived",
      tech: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
      links: { github: "#", demo: "#" }
    },
    {
      id: 3,
      title: "Computer Vision App",
      description: "Real-time object detection and classification for industrial safety monitoring.",
      problem: "Manual monitoring of safety protocols in industrial environments is prone to human error.",
      solution: "Used YOLOv8 for real-time detection of safety gear and hazardous area encroachment.",
      impact: "Automated alert system provides instant notification of safety violations.",
      status: "coming-soon",
      tech: ["Python", "OpenCV", "YOLO", "PyTorch"],
      links: { github: "#", demo: "#" }
    },
    {
      id: 4,
      title: "Data Analytics Dashboard",
      description: "Interactive dashboard for visualizing complex datasets for business intelligence.",
      problem: "Stakeholders often struggle to extract actionable insights from raw, unstructured data.",
      solution: "Created an interactive dashboard using Plotly and Streamlit for real-time data exploration.",
      impact: "Enabled business teams to identify key performance drivers in minutes instead of hours.",
      status: "to-be-lived",
      tech: ["Python", "Streamlit", "Plotly", "PostgreSQL"],
      links: { github: "#", demo: "#" }
    }
  ],
  
  experience: [
    {
      id: 1,
      title: "Internshala Student Partner",
      company: "Internshala",
      duration: "Nov 2024 – Present",
      description: "Leading student engagement initiatives and promoting career development opportunities.",
      current: true
    }
  ],
  
  education: {
    degree: "B.Tech in Artificial Intelligence",
    institution: "St. Joseph's College of Engineering",
    duration: "2024 – 2028",
    location: "Tamil Nadu, India"
  },
  
  socialLinks: {
    email: "prajeeth12121@gmail.com",
    linkedin: "https://linkedin.com/in/prajeeth-h-12046032a",
    github: "https://github.com/Prajeeth-12",
    leetcode: "https://leetcode.com/u/Prajeeth-12",
    hackerrank: "https://hackerrank.com/prajeeth12121"
  },
  
  testimonials: [
    {
      id: 1,
      name: "Future Colleague",
      role: "To be added",
      content: "Prajeeth's dedication to AI and machine learning is truly inspiring...",
      avatar: "https://via.placeholder.com/100"
    }
  ],
  
  blogPosts: [
    {
      id: 1,
      title: "Getting Started with Machine Learning",
      excerpt: "Coming soon - My journey into the world of AI and ML...",
      date: "2024-12-01",
      status: "coming-soon"
    }
  ]
};