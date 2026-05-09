export interface Career {
  id: string
  title: string
  domain: string
  description: string
  skills: string[]
  roadmap: {
    title: string
    description: string
    duration: string
  }[]
  salary: {
    india: string
    global: string
  }
  growth: string
  companies: string[]
  courses: {
    name: string
    platform: string
    type: "free" | "paid"
  }[]
  tools: string[]
}

export interface Domain {
  id: string
  name: string
  description: string
  icon: string
  careers: Career[]
}

export const domains: Domain[] = [
  {
    id: "engineering",
    name: "Engineering",
    description: "Build the technology that shapes our world",
    icon: "code",
    careers: [
      {
        id: "web-dev",
        title: "Web Developer",
        domain: "Engineering",
        description: "Create and maintain websites and web applications using modern technologies like React, Next.js, and Node.js. Web developers are in high demand across all industries.",
        skills: ["HTML/CSS", "JavaScript", "React", "Next.js", "Node.js", "Git", "REST APIs", "TypeScript", "Tailwind CSS"],
        roadmap: [
          { title: "Learn HTML & CSS", description: "Master the fundamentals of web structure and styling", duration: "2-3 months" },
          { title: "JavaScript Fundamentals", description: "Learn programming basics, DOM manipulation, and ES6+", duration: "3-4 months" },
          { title: "Frontend Framework", description: "Master React or Vue.js for building interactive UIs", duration: "3-4 months" },
          { title: "Backend Development", description: "Learn Node.js, Express, and database management", duration: "3-4 months" },
          { title: "Build Projects", description: "Create a portfolio with 3-5 real-world projects", duration: "2-3 months" },
        ],
        salary: { india: "₹4L - ₹25L", global: "$60K - $150K" },
        growth: "23% (Much faster than average)",
        companies: ["Google", "Microsoft", "Amazon", "Flipkart", "Infosys", "TCS", "Wipro", "Accenture"],
        courses: [
          { name: "The Odin Project", platform: "theodinproject.com", type: "free" },
          { name: "Full Stack Open", platform: "fullstackopen.com", type: "free" },
          { name: "Complete Web Developer", platform: "Udemy", type: "paid" },
          { name: "Meta Front-End Developer", platform: "Coursera", type: "paid" },
        ],
        tools: ["VS Code", "Chrome DevTools", "Figma", "GitHub", "Postman", "npm/yarn", "Docker"],
      },
      {
        id: "data-analyst",
        title: "Data Analyst",
        domain: "Engineering",
        description: "Transform raw data into actionable insights that drive business decisions using statistical analysis and visualization tools.",
        skills: ["Python", "SQL", "Excel", "Tableau", "Power BI", "Statistics", "Data Visualization", "Pandas", "NumPy"],
        roadmap: [
          { title: "Excel & Statistics", description: "Master spreadsheets and statistical fundamentals", duration: "2-3 months" },
          { title: "SQL Mastery", description: "Learn database querying and data manipulation", duration: "2-3 months" },
          { title: "Python for Data", description: "Learn pandas, numpy, and data cleaning techniques", duration: "3-4 months" },
          { title: "Data Visualization", description: "Master Tableau, Power BI, or similar tools", duration: "2-3 months" },
          { title: "Projects & Portfolio", description: "Complete real-world data analysis projects", duration: "2-3 months" },
        ],
        salary: { india: "₹3L - ₹15L", global: "$55K - $120K" },
        growth: "25% (Much faster than average)",
        companies: ["Deloitte", "McKinsey", "Amazon", "Google", "Flipkart", "Paytm", "Swiggy", "Zomato"],
        courses: [
          { name: "Google Data Analytics", platform: "Coursera", type: "free" },
          { name: "SQL for Data Science", platform: "Coursera", type: "free" },
          { name: "Data Analyst Nanodegree", platform: "Udacity", type: "paid" },
          { name: "Python for Data Analysis", platform: "DataCamp", type: "paid" },
        ],
        tools: ["Python", "SQL", "Tableau", "Power BI", "Excel", "Jupyter Notebook", "Google Analytics"],
      },
      {
        id: "data-scientist",
        title: "Data Scientist",
        domain: "Engineering",
        description: "Build predictive models and machine learning algorithms to solve complex business problems and extract insights from large datasets.",
        skills: ["Python", "Machine Learning", "Deep Learning", "Statistics", "TensorFlow", "PyTorch", "SQL", "Feature Engineering"],
        roadmap: [
          { title: "Math & Statistics", description: "Master linear algebra, calculus, and probability", duration: "3-4 months" },
          { title: "Python Programming", description: "Learn Python with focus on data science libraries", duration: "2-3 months" },
          { title: "Machine Learning", description: "Study ML algorithms, model training, and evaluation", duration: "4-6 months" },
          { title: "Deep Learning", description: "Master neural networks with TensorFlow/PyTorch", duration: "3-4 months" },
          { title: "Real Projects", description: "Build end-to-end ML projects for portfolio", duration: "3-4 months" },
        ],
        salary: { india: "₹6L - ₹30L", global: "$90K - $180K" },
        growth: "36% (Much faster than average)",
        companies: ["Google", "Microsoft", "Amazon", "Netflix", "Uber", "Meta", "Apple", "Spotify"],
        courses: [
          { name: "Machine Learning", platform: "Coursera (Stanford)", type: "free" },
          { name: "Deep Learning Specialization", platform: "Coursera", type: "paid" },
          { name: "Fast.ai", platform: "fast.ai", type: "free" },
          { name: "Data Science Bootcamp", platform: "Udemy", type: "paid" },
        ],
        tools: ["Python", "Jupyter", "TensorFlow", "PyTorch", "Scikit-learn", "AWS SageMaker", "MLflow"],
      },
      {
        id: "ai-engineer",
        title: "AI Engineer",
        domain: "Engineering",
        description: "Design and implement AI solutions including LLMs, computer vision, and NLP systems for real-world applications.",
        skills: ["Python", "LLMs", "Prompt Engineering", "RAG", "Computer Vision", "NLP", "MLOps", "Vector Databases"],
        roadmap: [
          { title: "ML Foundations", description: "Build strong machine learning fundamentals", duration: "3-4 months" },
          { title: "Deep Learning", description: "Master neural networks and architectures", duration: "3-4 months" },
          { title: "LLMs & Transformers", description: "Learn transformer architecture and fine-tuning", duration: "2-3 months" },
          { title: "MLOps & Deployment", description: "Learn to deploy and scale AI systems", duration: "2-3 months" },
          { title: "Specialization", description: "Focus on NLP, CV, or Generative AI", duration: "3-4 months" },
        ],
        salary: { india: "₹10L - ₹50L", global: "$120K - $250K" },
        growth: "40% (Fastest growing field)",
        companies: ["OpenAI", "Google DeepMind", "Anthropic", "Microsoft", "Meta AI", "NVIDIA", "Amazon"],
        courses: [
          { name: "CS231n (Stanford)", platform: "YouTube", type: "free" },
          { name: "Hugging Face Course", platform: "huggingface.co", type: "free" },
          { name: "AI Engineering Bootcamp", platform: "Udacity", type: "paid" },
          { name: "LangChain & LLMs", platform: "DeepLearning.AI", type: "paid" },
        ],
        tools: ["Python", "PyTorch", "LangChain", "Pinecone", "OpenAI API", "Hugging Face", "Docker", "Kubernetes"],
      },
      {
        id: "cyber-security",
        title: "Cyber Security Analyst",
        domain: "Engineering",
        description: "Protect organizations from cyber threats by identifying vulnerabilities, monitoring systems, and implementing security measures.",
        skills: ["Network Security", "Ethical Hacking", "SIEM", "Penetration Testing", "Cryptography", "Linux", "Python", "Compliance"],
        roadmap: [
          { title: "Networking Basics", description: "Learn TCP/IP, protocols, and network architecture", duration: "2-3 months" },
          { title: "Linux & Scripting", description: "Master Linux administration and Python scripting", duration: "2-3 months" },
          { title: "Security Fundamentals", description: "Study security concepts and common vulnerabilities", duration: "3-4 months" },
          { title: "Ethical Hacking", description: "Learn penetration testing and vulnerability assessment", duration: "3-4 months" },
          { title: "Certifications", description: "Pursue CompTIA Security+, CEH, or OSCP", duration: "3-6 months" },
        ],
        salary: { india: "₹5L - ₹25L", global: "$70K - $160K" },
        growth: "32% (Much faster than average)",
        companies: ["Cisco", "Palo Alto Networks", "CrowdStrike", "IBM Security", "Deloitte", "EY", "KPMG"],
        courses: [
          { name: "CompTIA Security+", platform: "CompTIA", type: "paid" },
          { name: "TryHackMe", platform: "tryhackme.com", type: "free" },
          { name: "Cybersecurity Specialization", platform: "Coursera", type: "paid" },
          { name: "HackTheBox", platform: "hackthebox.com", type: "free" },
        ],
        tools: ["Wireshark", "Nmap", "Metasploit", "Burp Suite", "Kali Linux", "Splunk", "SIEM tools"],
      },
      {
        id: "cloud-engineer",
        title: "Cloud Engineer",
        domain: "Engineering",
        description: "Design, implement, and manage cloud infrastructure and services on platforms like AWS, Azure, and Google Cloud.",
        skills: ["AWS", "Azure", "GCP", "Terraform", "Kubernetes", "Docker", "Linux", "Networking", "CI/CD"],
        roadmap: [
          { title: "Linux & Networking", description: "Master Linux administration and networking", duration: "2-3 months" },
          { title: "Cloud Fundamentals", description: "Learn one major cloud platform (AWS recommended)", duration: "3-4 months" },
          { title: "Infrastructure as Code", description: "Master Terraform and CloudFormation", duration: "2-3 months" },
          { title: "Containers & Orchestration", description: "Learn Docker and Kubernetes", duration: "2-3 months" },
          { title: "Cloud Certifications", description: "Pursue AWS Solutions Architect or equivalent", duration: "2-3 months" },
        ],
        salary: { india: "₹6L - ₹30L", global: "$80K - $170K" },
        growth: "28% (Much faster than average)",
        companies: ["Amazon Web Services", "Microsoft Azure", "Google Cloud", "IBM", "Accenture", "Deloitte"],
        courses: [
          { name: "AWS Cloud Practitioner", platform: "AWS", type: "free" },
          { name: "Azure Fundamentals", platform: "Microsoft Learn", type: "free" },
          { name: "Cloud Engineer Nanodegree", platform: "Udacity", type: "paid" },
          { name: "GCP Associate Engineer", platform: "Google Cloud", type: "paid" },
        ],
        tools: ["AWS Console", "Azure Portal", "Terraform", "Docker", "Kubernetes", "Jenkins", "Ansible"],
      },
      {
        id: "devops",
        title: "DevOps Engineer",
        domain: "Engineering",
        description: "Bridge development and operations to streamline software delivery through automation, CI/CD, and infrastructure management.",
        skills: ["Linux", "Docker", "Kubernetes", "CI/CD", "AWS/Azure", "Terraform", "Ansible", "Monitoring", "Git"],
        roadmap: [
          { title: "Linux & Scripting", description: "Master command line and bash/Python scripting", duration: "2-3 months" },
          { title: "Version Control & CI/CD", description: "Learn Git, Jenkins, GitHub Actions", duration: "2-3 months" },
          { title: "Containerization", description: "Master Docker and container orchestration", duration: "2-3 months" },
          { title: "Infrastructure as Code", description: "Learn Terraform and configuration management", duration: "2-3 months" },
          { title: "Cloud & Kubernetes", description: "Deploy and manage cloud infrastructure", duration: "3-4 months" },
        ],
        salary: { india: "₹6L - ₹35L", global: "$80K - $170K" },
        growth: "21% (Much faster than average)",
        companies: ["Google", "Amazon", "Microsoft", "Netflix", "LinkedIn", "Spotify", "Uber"],
        courses: [
          { name: "DevOps Beginners to Advanced", platform: "Udemy", type: "paid" },
          { name: "Linux Foundation DevOps", platform: "edX", type: "free" },
          { name: "Docker & Kubernetes Course", platform: "Udemy", type: "paid" },
          { name: "AWS DevOps Engineer", platform: "AWS", type: "paid" },
        ],
        tools: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Terraform", "Prometheus", "Grafana", "ArgoCD"],
      },
      {
        id: "mobile-dev",
        title: "Mobile App Developer",
        domain: "Engineering",
        description: "Design and build applications for iOS and Android platforms using native or cross-platform technologies like React Native and Flutter.",
        skills: ["React Native", "Flutter", "Swift", "Kotlin", "iOS/Android", "Firebase", "REST APIs", "App Store Deployment"],
        roadmap: [
          { title: "Programming Fundamentals", description: "Learn JavaScript/Dart fundamentals", duration: "2-3 months" },
          { title: "Cross-Platform Framework", description: "Master React Native or Flutter", duration: "3-4 months" },
          { title: "Native Development", description: "Learn iOS (Swift) or Android (Kotlin) basics", duration: "3-4 months" },
          { title: "Backend Integration", description: "Learn Firebase, APIs, and state management", duration: "2-3 months" },
          { title: "App Deployment", description: "Publish apps to App Store and Play Store", duration: "1-2 months" },
        ],
        salary: { india: "₹5L - ₹25L", global: "$70K - $160K" },
        growth: "22% (Much faster than average)",
        companies: ["Google", "Apple", "Meta", "Spotify", "Airbnb", "Uber", "PhonePe", "Swiggy"],
        courses: [
          { name: "Flutter & Dart Complete Guide", platform: "Udemy", type: "paid" },
          { name: "React Native - Practical Guide", platform: "Udemy", type: "paid" },
          { name: "iOS Development with Swift", platform: "Apple Developer", type: "free" },
          { name: "Android Development", platform: "Google Developers", type: "free" },
        ],
        tools: ["Android Studio", "Xcode", "VS Code", "Flutter", "React Native", "Firebase", "Expo"],
      },
      {
        id: "software-engineer",
        title: "Software Engineer",
        domain: "Engineering",
        description: "Design, develop, and maintain software systems using engineering principles and best practices across the full development lifecycle.",
        skills: ["DSA", "System Design", "OOP", "Java/Python/C++", "Databases", "Testing", "Git", "Problem Solving"],
        roadmap: [
          { title: "Programming Language", description: "Master one language (Java/Python/C++)", duration: "3-4 months" },
          { title: "Data Structures & Algorithms", description: "Study DSA and practice on LeetCode", duration: "4-6 months" },
          { title: "System Design", description: "Learn scalable system architecture", duration: "2-3 months" },
          { title: "Software Engineering Practices", description: "Master testing, CI/CD, and agile", duration: "2-3 months" },
          { title: "Interview Preparation", description: "Practice coding interviews and system design", duration: "2-3 months" },
        ],
        salary: { india: "₹5L - ₹40L", global: "$80K - $200K" },
        growth: "25% (Much faster than average)",
        companies: ["Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Goldman Sachs", "Morgan Stanley"],
        courses: [
          { name: "DSA in Java", platform: "GeeksforGeeks", type: "free" },
          { name: "System Design Primer", platform: "GitHub", type: "free" },
          { name: "Grokking Coding Interview", platform: "Educative", type: "paid" },
          { name: "MIT 6.006", platform: "MIT OCW", type: "free" },
        ],
        tools: ["IntelliJ IDEA", "VS Code", "Git", "JIRA", "Docker", "Postman", "AWS"],
      },
      {
        id: "ux-designer",
        title: "UI/UX Designer",
        domain: "Engineering",
        description: "Design user experiences that are intuitive, accessible, and delightful across digital products through research, prototyping, and testing.",
        skills: ["Figma", "User Research", "Wireframing", "Prototyping", "Usability Testing", "Design Systems", "HTML/CSS", "Accessibility"],
        roadmap: [
          { title: "Design Fundamentals", description: "Learn color theory, typography, and layout", duration: "2-3 months" },
          { title: "UX Research", description: "Master user interviews and usability testing", duration: "2-3 months" },
          { title: "Design Tools", description: "Become proficient in Figma and prototyping", duration: "2-3 months" },
          { title: "Case Studies", description: "Complete 2-3 end-to-end UX projects", duration: "3-4 months" },
          { title: "Portfolio Building", description: "Create a compelling design portfolio", duration: "2-3 months" },
        ],
        salary: { india: "₹4L - ₹20L", global: "$60K - $130K" },
        growth: "16% (Much faster than average)",
        companies: ["Google", "Apple", "Microsoft", "Figma", "Adobe", "Airbnb", "Uber", "Swiggy"],
        courses: [
          { name: "Google UX Design", platform: "Coursera", type: "free" },
          { name: "Figma UI/UX Design", platform: "YouTube", type: "free" },
          { name: "Interaction Design Foundation", platform: "IDF", type: "paid" },
          { name: "UX Design Bootcamp", platform: "Designlab", type: "paid" },
        ],
        tools: ["Figma", "Adobe XD", "Sketch", "Framer", "Maze", "Hotjar", "Miro", "Notion"],
      },
    ],
  },
  {
    id: "arts-humanities",
    name: "Arts & Humanities",
    description: "Express creativity and explore human culture",
    icon: "palette",
    careers: [
      {
        id: "graphic-designer",
        title: "Graphic Designer",
        domain: "Arts & Humanities",
        description: "Create visual content to communicate messages using typography, imagery, color, and form for brands, marketing, and digital media.",
        skills: ["Adobe Photoshop", "Illustrator", "InDesign", "Typography", "Color Theory", "Branding", "Print Design"],
        roadmap: [
          { title: "Design Fundamentals", description: "Learn color theory, typography, and composition", duration: "2-3 months" },
          { title: "Adobe Creative Suite", description: "Master Photoshop, Illustrator, and InDesign", duration: "4-6 months" },
          { title: "Digital Design", description: "Learn UI/UX principles and Figma", duration: "2-3 months" },
          { title: "Branding Projects", description: "Create brand identities and style guides", duration: "2-3 months" },
          { title: "Portfolio Building", description: "Curate a professional design portfolio", duration: "2-3 months" },
        ],
        salary: { india: "₹2.5L - ₹12L", global: "$40K - $90K" },
        growth: "3% (Average)",
        companies: ["Adobe", "Canva", "Ogilvy", "Dentsu", "Wieden+Kennedy", "Pentagram"],
        courses: [
          { name: "Graphic Design Specialization", platform: "Coursera", type: "free" },
          { name: "Adobe Creative Suite", platform: "LinkedIn Learning", type: "paid" },
          { name: "Canva Design School", platform: "Canva", type: "free" },
          { name: "Skillshare Graphic Design", platform: "Skillshare", type: "paid" },
        ],
        tools: ["Adobe Photoshop", "Illustrator", "InDesign", "Canva", "Figma", "Procreate"],
      },
      {
        id: "content-writer",
        title: "Content Writer",
        domain: "Arts & Humanities",
        description: "Create compelling written content for websites, blogs, marketing materials, and social media that engages audiences and drives action.",
        skills: ["Writing", "SEO", "Research", "Editing", "Content Strategy", "Copywriting", "WordPress", "Analytics"],
        roadmap: [
          { title: "Writing Fundamentals", description: "Master grammar, style, and storytelling", duration: "2-3 months" },
          { title: "SEO Basics", description: "Learn search engine optimization for content", duration: "1-2 months" },
          { title: "Content Types", description: "Practice blogs, articles, copy, and social media", duration: "3-4 months" },
          { title: "CMS & Tools", description: "Learn WordPress, content calendars, and analytics", duration: "1-2 months" },
          { title: "Portfolio & Freelancing", description: "Build a writing portfolio and find clients", duration: "2-3 months" },
        ],
        salary: { india: "₹2L - ₹10L", global: "$35K - $80K" },
        growth: "9% (Faster than average)",
        companies: ["HubSpot", "Buffer", "Contently", "Times Internet", "YourStory", "Pepper Content"],
        courses: [
          { name: "Content Marketing", platform: "HubSpot Academy", type: "free" },
          { name: "SEO Writing", platform: "Yoast Academy", type: "free" },
          { name: "Copywriting Masterclass", platform: "Udemy", type: "paid" },
          { name: "Content Strategy", platform: "Coursera", type: "paid" },
        ],
        tools: ["Grammarly", "Hemingway", "Google Docs", "WordPress", "Ahrefs", "Semrush", "Notion"],
      },
      {
        id: "video-editor",
        title: "Video Editor",
        domain: "Arts & Humanities",
        description: "Edit and produce video content for films, commercials, social media, and digital platforms using professional editing software.",
        skills: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Color Grading", "Motion Graphics", "Sound Design"],
        roadmap: [
          { title: "Editing Fundamentals", description: "Learn cuts, transitions, and pacing", duration: "2-3 months" },
          { title: "Premiere Pro", description: "Master professional video editing software", duration: "3-4 months" },
          { title: "After Effects", description: "Learn motion graphics and visual effects", duration: "3-4 months" },
          { title: "Color Grading", description: "Master DaVinci Resolve for color correction", duration: "2-3 months" },
          { title: "Portfolio Projects", description: "Create a showreel of your best work", duration: "2-3 months" },
        ],
        salary: { india: "₹2.5L - ₹15L", global: "$40K - $100K" },
        growth: "12% (Faster than average)",
        companies: ["Netflix", "Amazon Prime", "YouTube", "TVF", "Red Chillies", "Yash Raj Films"],
        courses: [
          { name: "Adobe Premiere Pro", platform: "Adobe", type: "free" },
          { name: "DaVinci Resolve Training", platform: "Blackmagic", type: "free" },
          { name: "Video Editing Masterclass", platform: "Skillshare", type: "paid" },
          { name: "After Effects CC", platform: "LinkedIn Learning", type: "paid" },
        ],
        tools: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Final Cut Pro", "Audition"],
      },
      {
        id: "photographer",
        title: "Professional Photographer",
        domain: "Arts & Humanities",
        description: "Capture compelling images for commercial, editorial, portrait, or event photography while building a personal brand.",
        skills: ["Camera Operation", "Lighting", "Composition", "Adobe Lightroom", "Photoshop", "Portrait Photography", "Product Photography"],
        roadmap: [
          { title: "Camera Basics", description: "Learn exposure, aperture, shutter speed, ISO", duration: "2-3 months" },
          { title: "Composition & Lighting", description: "Master visual storytelling techniques", duration: "2-3 months" },
          { title: "Post-Processing", description: "Learn Lightroom and Photoshop editing", duration: "2-3 months" },
          { title: "Specialization", description: "Focus on portrait, product, or event photography", duration: "3-4 months" },
          { title: "Business Skills", description: "Learn client management and marketing", duration: "2-3 months" },
        ],
        salary: { india: "₹2L - ₹15L", global: "$30K - $80K" },
        growth: "4% (Average)",
        companies: ["National Geographic", "Getty Images", "Shutterstock", "Wedding Photography Studios"],
        courses: [
          { name: "Photography Basics", platform: "Coursera", type: "free" },
          { name: "Lightroom Classic", platform: "Adobe", type: "free" },
          { name: "Portrait Photography", platform: "Skillshare", type: "paid" },
          { name: "CreativeLive Photography", platform: "CreativeLive", type: "paid" },
        ],
        tools: ["Adobe Lightroom", "Photoshop", "Capture One", "DSLR/Mirrorless Camera", "Lighting Equipment"],
      },
      {
        id: "animator",
        title: "2D/3D Animator",
        domain: "Arts & Humanities",
        description: "Create animated content for films, games, advertising, and digital media using both traditional and computer animation techniques.",
        skills: ["Maya", "Blender", "After Effects", "Character Animation", "Rigging", "Storyboarding", "Motion Graphics"],
        roadmap: [
          { title: "Animation Principles", description: "Learn the 12 principles of animation", duration: "2-3 months" },
          { title: "2D Animation", description: "Master tools like After Effects or Toon Boom", duration: "3-4 months" },
          { title: "3D Fundamentals", description: "Learn Blender or Maya basics", duration: "4-6 months" },
          { title: "Character Animation", description: "Master rigging and character movement", duration: "3-4 months" },
          { title: "Demo Reel", description: "Create a professional animation portfolio", duration: "2-3 months" },
        ],
        salary: { india: "₹3L - ₹18L", global: "$50K - $120K" },
        growth: "5% (Average)",
        companies: ["Pixar", "DreamWorks", "Disney", "Prime Focus", "Green Gold Animation", "Technicolor"],
        courses: [
          { name: "Blender 3D", platform: "Blender.org", type: "free" },
          { name: "Animation Mentor", platform: "animationmentor.com", type: "paid" },
          { name: "Maya Animation", platform: "LinkedIn Learning", type: "paid" },
          { name: "Motion Design School", platform: "motiondesign.school", type: "paid" },
        ],
        tools: ["Blender", "Maya", "After Effects", "Cinema 4D", "Toon Boom", "Procreate"],
      },
      {
        id: "social-media-manager",
        title: "Social Media Manager",
        domain: "Arts & Humanities",
        description: "Develop and execute social media strategies, create engaging content, and grow brand presence across platforms.",
        skills: ["Content Creation", "Social Strategy", "Analytics", "Copywriting", "Community Management", "Paid Ads", "Influencer Marketing"],
        roadmap: [
          { title: "Platform Knowledge", description: "Understand each social platform deeply", duration: "1-2 months" },
          { title: "Content Creation", description: "Learn to create engaging visual and written content", duration: "2-3 months" },
          { title: "Strategy & Analytics", description: "Master social media strategy and metrics", duration: "2-3 months" },
          { title: "Paid Advertising", description: "Learn Meta Ads, Google Ads basics", duration: "2-3 months" },
          { title: "Tools & Automation", description: "Master scheduling and analytics tools", duration: "1-2 months" },
        ],
        salary: { india: "₹2.5L - ₹12L", global: "$40K - $85K" },
        growth: "10% (Faster than average)",
        companies: ["Hootsuite", "Buffer", "Meta", "TikTok", "Dentsu", "WATConsult", "Schbang"],
        courses: [
          { name: "Social Media Marketing", platform: "HubSpot Academy", type: "free" },
          { name: "Meta Blueprint", platform: "Facebook", type: "free" },
          { name: "Social Media Specialization", platform: "Coursera", type: "paid" },
          { name: "Hootsuite Certification", platform: "Hootsuite", type: "paid" },
        ],
        tools: ["Hootsuite", "Buffer", "Canva", "Meta Business Suite", "Sprout Social", "Later"],
      },
      {
        id: "digital-marketer",
        title: "Digital Marketing Specialist",
        domain: "Arts & Humanities",
        description: "Plan and execute digital marketing campaigns across channels including SEO, PPC, email, and content marketing.",
        skills: ["SEO", "Google Ads", "Meta Ads", "Email Marketing", "Analytics", "Content Marketing", "Marketing Automation"],
        roadmap: [
          { title: "Marketing Fundamentals", description: "Learn core marketing concepts and strategy", duration: "2-3 months" },
          { title: "SEO & Content", description: "Master search engine optimization", duration: "2-3 months" },
          { title: "Paid Advertising", description: "Learn Google Ads and Meta Ads", duration: "2-3 months" },
          { title: "Email & Automation", description: "Master email marketing and tools", duration: "1-2 months" },
          { title: "Analytics & Strategy", description: "Learn to measure and optimize campaigns", duration: "2-3 months" },
        ],
        salary: { india: "₹3L - ₹15L", global: "$45K - $100K" },
        growth: "10% (Faster than average)",
        companies: ["Google", "Meta", "HubSpot", "Mailchimp", "WebEngage", "CleverTap"],
        courses: [
          { name: "Google Digital Marketing", platform: "Google", type: "free" },
          { name: "HubSpot Marketing", platform: "HubSpot Academy", type: "free" },
          { name: "Digital Marketing Nanodegree", platform: "Udacity", type: "paid" },
          { name: "Neil Patel SEO Unlocked", platform: "Ubersuggest", type: "free" },
        ],
        tools: ["Google Analytics", "Google Ads", "Meta Ads Manager", "Semrush", "Mailchimp", "HubSpot"],
      },
      {
        id: "journalist",
        title: "Journalist / Reporter",
        domain: "Arts & Humanities",
        description: "Research, write, and report news stories across print, digital, and broadcast media while maintaining journalistic ethics.",
        skills: ["News Writing", "Research", "Interviewing", "Fact-Checking", "Ethics", "Digital Journalism", "Video Reporting"],
        roadmap: [
          { title: "Writing Skills", description: "Master news writing and AP style", duration: "2-3 months" },
          { title: "Research & Reporting", description: "Learn investigative and research techniques", duration: "2-3 months" },
          { title: "Digital Skills", description: "Learn multimedia storytelling", duration: "2-3 months" },
          { title: "Beat Coverage", description: "Develop expertise in a specific area", duration: "3-6 months" },
          { title: "Portfolio Building", description: "Build clips and published work", duration: "Ongoing" },
        ],
        salary: { india: "₹2.5L - ₹12L", global: "$35K - $80K" },
        growth: "-3% (Declining in traditional media)",
        companies: ["Times of India", "NDTV", "The Hindu", "Reuters", "BBC", "The Ken", "Scroll.in"],
        courses: [
          { name: "Journalism Fundamentals", platform: "Coursera", type: "free" },
          { name: "Reuters Journalism", platform: "Reuters Institute", type: "free" },
          { name: "Data Journalism", platform: "Google News Initiative", type: "free" },
          { name: "Investigative Journalism", platform: "edX", type: "paid" },
        ],
        tools: ["Google Docs", "CMS Platforms", "Audio Recorders", "Video Equipment", "Verification Tools"],
      },
      {
        id: "translator",
        title: "Translator / Interpreter",
        domain: "Arts & Humanities",
        description: "Convert written or spoken content from one language to another while maintaining meaning, context, and cultural nuances.",
        skills: ["Bilingual Fluency", "Cultural Knowledge", "Technical Writing", "Localization", "CAT Tools", "Subject Matter Expertise"],
        roadmap: [
          { title: "Language Mastery", description: "Achieve fluency in source and target languages", duration: "Ongoing" },
          { title: "Translation Basics", description: "Learn translation theory and techniques", duration: "2-3 months" },
          { title: "CAT Tools", description: "Master computer-assisted translation tools", duration: "1-2 months" },
          { title: "Specialization", description: "Focus on legal, medical, or technical translation", duration: "3-6 months" },
          { title: "Certification", description: "Pursue professional translation certifications", duration: "2-3 months" },
        ],
        salary: { india: "₹2L - ₹10L", global: "$40K - $80K" },
        growth: "4% (Average)",
        companies: ["Google", "Microsoft", "Lionbridge", "TransPerfect", "SDL", "Appen"],
        courses: [
          { name: "Translation Studies", platform: "Coursera", type: "free" },
          { name: "SDL Trados Training", platform: "SDL", type: "paid" },
          { name: "Medical Translation", platform: "ATA", type: "paid" },
          { name: "Localization Essentials", platform: "edX", type: "free" },
        ],
        tools: ["SDL Trados", "MemoQ", "Memsource", "Wordfast", "Google Translator Toolkit"],
      },
      {
        id: "voice-artist",
        title: "Voice Over Artist",
        domain: "Arts & Humanities",
        description: "Provide voice recordings for commercials, audiobooks, animations, documentaries, and other media productions.",
        skills: ["Voice Acting", "Pronunciation", "Audio Recording", "Script Reading", "Character Voices", "Home Studio Setup"],
        roadmap: [
          { title: "Voice Training", description: "Develop voice control and range", duration: "3-6 months" },
          { title: "Recording Skills", description: "Learn audio recording and basic editing", duration: "2-3 months" },
          { title: "Home Studio", description: "Set up a professional recording space", duration: "1-2 months" },
          { title: "Demo Reel", description: "Create samples for different voice styles", duration: "1-2 months" },
          { title: "Marketing", description: "Build presence on platforms and agencies", duration: "Ongoing" },
        ],
        salary: { india: "₹1.5L - ₹15L", global: "$30K - $100K" },
        growth: "8% (Average)",
        companies: ["Voices.com", "Voice123", "Audible", "Netflix", "Animation Studios"],
        courses: [
          { name: "Voice Acting 101", platform: "Skillshare", type: "paid" },
          { name: "Audacity Audio Editing", platform: "YouTube", type: "free" },
          { name: "Voice Over Workshop", platform: "Gravy For The Brain", type: "paid" },
          { name: "Character Voice Acting", platform: "Udemy", type: "paid" },
        ],
        tools: ["Audacity", "Adobe Audition", "Blue Yeti Mic", "Acoustic Panels", "Pop Filter"],
      },
    ],
  },
  {
    id: "fashion",
    name: "Fashion",
    description: "Shape style and trends in the fashion industry",
    icon: "shirt",
    careers: [
      {
        id: "fashion-designer",
        title: "Fashion Designer",
        domain: "Fashion",
        description: "Create original clothing, accessories, and footwear designs for various markets, occasions, and target demographics.",
        skills: ["Sketching", "Pattern Making", "Sewing", "Textile Knowledge", "CAD Software", "Trend Analysis", "Draping"],
        roadmap: [
          { title: "Design Basics", description: "Learn sketching, color theory, and fashion history", duration: "3-4 months" },
          { title: "Technical Skills", description: "Master pattern making and garment construction", duration: "4-6 months" },
          { title: "Textile Knowledge", description: "Understand fabrics, materials, and sustainability", duration: "2-3 months" },
          { title: "Digital Tools", description: "Learn CAD software and digital design", duration: "2-3 months" },
          { title: "Collection Development", description: "Create a capsule collection for your portfolio", duration: "3-4 months" },
        ],
        salary: { india: "₹3L - ₹20L", global: "$45K - $100K" },
        growth: "3% (Average)",
        companies: ["Zara", "H&M", "Reliance Brands", "Aditya Birla Fashion", "Raymond", "LVMH"],
        courses: [
          { name: "Fashion Design Basics", platform: "Coursera", type: "free" },
          { name: "Pattern Making", platform: "Skillshare", type: "paid" },
          { name: "CLO 3D Fashion Design", platform: "CLO", type: "paid" },
          { name: "Sustainable Fashion", platform: "edX", type: "free" },
        ],
        tools: ["Adobe Illustrator", "CLO 3D", "Browzwear", "Sewing Machine", "Draping Tools"],
      },
      {
        id: "fashion-merchandiser",
        title: "Fashion Merchandiser",
        domain: "Fashion",
        description: "Plan and oversee the flow of fashion products from design to retail, maximizing sales and profitability through strategic planning.",
        skills: ["Trend Forecasting", "Retail Math", "Visual Merchandising", "Inventory Management", "Marketing", "Buyer Negotiations"],
        roadmap: [
          { title: "Fashion Fundamentals", description: "Understand the fashion industry and retail", duration: "2-3 months" },
          { title: "Retail Math", description: "Learn pricing, margins, and inventory calculations", duration: "2-3 months" },
          { title: "Trend Analysis", description: "Study forecasting and consumer behavior", duration: "2-3 months" },
          { title: "Visual Merchandising", description: "Master store layouts and product presentation", duration: "2-3 months" },
          { title: "Industry Experience", description: "Gain internship or entry-level experience", duration: "3-6 months" },
        ],
        salary: { india: "₹3L - ₹15L", global: "$40K - $85K" },
        growth: "6% (Average)",
        companies: ["Myntra", "Amazon Fashion", "Shoppers Stop", "Lifestyle", "Westside", "Nordstrom"],
        courses: [
          { name: "Fashion Merchandising", platform: "Coursera", type: "free" },
          { name: "Retail Management", platform: "edX", type: "free" },
          { name: "Visual Merchandising", platform: "LinkedIn Learning", type: "paid" },
          { name: "Fashion Buying", platform: "FutureLearn", type: "paid" },
        ],
        tools: ["Excel", "SAP Retail", "PLM Software", "Trend Forecasting Platforms", "POS Systems"],
      },
      {
        id: "fashion-stylist",
        title: "Fashion Stylist",
        domain: "Fashion",
        description: "Create looks and style individuals, brands, or productions for photoshoots, films, events, and personal branding.",
        skills: ["Styling", "Trend Awareness", "Networking", "Photography Knowledge", "Personal Branding", "Wardrobe Planning", "Color Theory"],
        roadmap: [
          { title: "Fashion Knowledge", description: "Study designers, trends, and fashion history", duration: "2-3 months" },
          { title: "Styling Fundamentals", description: "Learn body types, color matching, and composition", duration: "2-3 months" },
          { title: "Industry Networking", description: "Build connections with photographers and brands", duration: "Ongoing" },
          { title: "Assisting Experience", description: "Work with established stylists to learn", duration: "6-12 months" },
          { title: "Portfolio Development", description: "Create styled shoots for your portfolio", duration: "3-4 months" },
        ],
        salary: { india: "₹2L - ₹20L", global: "$30K - $80K" },
        growth: "11% (Faster than average)",
        companies: ["Vogue", "Elle", "Film Productions", "Celebrity Management", "E-commerce Brands"],
        courses: [
          { name: "Fashion Styling", platform: "Skillshare", type: "paid" },
          { name: "Personal Styling", platform: "London Image Institute", type: "paid" },
          { name: "Celebrity Styling", platform: "Masterclass", type: "paid" },
          { name: "Editorial Styling", platform: "Yellow Brick", type: "paid" },
        ],
        tools: ["Mood Boards", "Pinterest", "Style Apps", "Garment Steamers", "Styling Kit"],
      },
      {
        id: "fashion-photographer",
        title: "Fashion Photographer",
        domain: "Fashion",
        description: "Capture fashion products, models, and campaigns for magazines, e-commerce, advertising, and social media.",
        skills: ["Fashion Photography", "Studio Lighting", "Model Direction", "Post-Processing", "Concept Development", "Art Direction"],
        roadmap: [
          { title: "Photography Basics", description: "Master camera settings and composition", duration: "2-3 months" },
          { title: "Studio Lighting", description: "Learn professional lighting setups", duration: "3-4 months" },
          { title: "Fashion Styling Basics", description: "Understand fashion and trends", duration: "2-3 months" },
          { title: "Post-Processing", description: "Master fashion retouching in Lightroom/Photoshop", duration: "2-3 months" },
          { title: "Portfolio Building", description: "Create editorial and commercial portfolio", duration: "3-6 months" },
        ],
        salary: { india: "₹3L - ₹25L", global: "$40K - $120K" },
        growth: "4% (Average)",
        companies: ["Conde Nast", "Vogue", "Harper's Bazaar", "Fashion Brands", "E-commerce Companies"],
        courses: [
          { name: "Fashion Photography", platform: "Skillshare", type: "paid" },
          { name: "Studio Lighting", platform: "CreativeLive", type: "paid" },
          { name: "Fashion Retouching", platform: "Phlearn", type: "paid" },
          { name: "Editorial Photography", platform: "Udemy", type: "paid" },
        ],
        tools: ["Professional Camera", "Studio Lights", "Adobe Lightroom", "Photoshop", "Capture One"],
      },
      {
        id: "fashion-buyer",
        title: "Fashion Buyer",
        domain: "Fashion",
        description: "Select and purchase fashion merchandise for retail stores, analyzing trends and managing vendor relationships.",
        skills: ["Trend Analysis", "Negotiation", "Financial Planning", "Vendor Management", "Market Research", "Retail Strategy"],
        roadmap: [
          { title: "Fashion Industry Knowledge", description: "Learn about brands, designers, and retail", duration: "2-3 months" },
          { title: "Retail & Finance", description: "Understand OTB, margins, and retail math", duration: "2-3 months" },
          { title: "Trend Forecasting", description: "Learn to predict and analyze trends", duration: "2-3 months" },
          { title: "Vendor Relations", description: "Develop negotiation and relationship skills", duration: "2-3 months" },
          { title: "Buying Experience", description: "Start as assistant buyer or merchandiser", duration: "6-12 months" },
        ],
        salary: { india: "₹4L - ₹20L", global: "$50K - $100K" },
        growth: "5% (Average)",
        companies: ["Shoppers Stop", "Lifestyle", "Reliance Retail", "Nordstrom", "Macy's", "Selfridges"],
        courses: [
          { name: "Fashion Buying", platform: "FutureLearn", type: "paid" },
          { name: "Retail Buying", platform: "Coursera", type: "free" },
          { name: "Fashion Merchandising", platform: "edX", type: "free" },
          { name: "Buying & Merchandising", platform: "LinkedIn Learning", type: "paid" },
        ],
        tools: ["PLM Software", "Excel", "Retail Systems", "Trend Platforms", "ERP Systems"],
      },
      {
        id: "fashion-marketer",
        title: "Fashion Marketing Manager",
        domain: "Fashion",
        description: "Develop and execute marketing strategies for fashion brands across digital, social, and traditional channels.",
        skills: ["Brand Strategy", "Digital Marketing", "Social Media", "Influencer Marketing", "PR", "Content Creation", "Analytics"],
        roadmap: [
          { title: "Marketing Fundamentals", description: "Learn core marketing principles", duration: "2-3 months" },
          { title: "Fashion Industry", description: "Understand fashion business and branding", duration: "2-3 months" },
          { title: "Digital & Social", description: "Master digital marketing for fashion", duration: "3-4 months" },
          { title: "Influencer & PR", description: "Learn influencer marketing and PR", duration: "2-3 months" },
          { title: "Campaign Management", description: "Plan and execute fashion campaigns", duration: "3-6 months" },
        ],
        salary: { india: "₹4L - ₹25L", global: "$50K - $110K" },
        growth: "10% (Faster than average)",
        companies: ["Nike", "Adidas", "H&M", "Zara", "LVMH", "Myntra", "AJIO"],
        courses: [
          { name: "Fashion Marketing", platform: "Coursera", type: "paid" },
          { name: "Luxury Brand Management", platform: "edX", type: "paid" },
          { name: "Digital Fashion Marketing", platform: "FutureLearn", type: "paid" },
          { name: "Influencer Marketing", platform: "HubSpot Academy", type: "free" },
        ],
        tools: ["Hootsuite", "Google Analytics", "Influencer Platforms", "Email Marketing Tools", "CRM"],
      },
      {
        id: "textile-designer",
        title: "Textile Designer",
        domain: "Fashion",
        description: "Design patterns, prints, and textures for fabrics used in fashion, interiors, and products.",
        skills: ["Pattern Design", "Print Design", "Textile Knowledge", "CAD", "Color Theory", "Weaving/Knitting Basics", "Sustainable Textiles"],
        roadmap: [
          { title: "Design Fundamentals", description: "Learn pattern, color, and composition", duration: "2-3 months" },
          { title: "Textile Knowledge", description: "Study fabric types, weaves, and finishes", duration: "3-4 months" },
          { title: "Digital Tools", description: "Master textile CAD software", duration: "2-3 months" },
          { title: "Specialization", description: "Focus on print, woven, or knit design", duration: "3-4 months" },
          { title: "Portfolio", description: "Create diverse textile design portfolio", duration: "2-3 months" },
        ],
        salary: { india: "₹2.5L - ₹12L", global: "$40K - $80K" },
        growth: "4% (Average)",
        companies: ["Arvind Limited", "Raymond", "Welspun", "Asian Paints", "IKEA", "Pottery Barn"],
        courses: [
          { name: "Textile Design", platform: "Skillshare", type: "paid" },
          { name: "Surface Pattern Design", platform: "Domestika", type: "paid" },
          { name: "Sustainable Textiles", platform: "FutureLearn", type: "free" },
          { name: "Digital Textile Design", platform: "LinkedIn Learning", type: "paid" },
        ],
        tools: ["Adobe Illustrator", "Photoshop", "NedGraphics", "Lectra", "Pointcarre"],
      },
      {
        id: "costume-designer",
        title: "Costume Designer",
        domain: "Fashion",
        description: "Design and create costumes for film, television, theater, and other performing arts productions.",
        skills: ["Costume History", "Sketching", "Garment Construction", "Period Research", "Collaboration", "Budget Management"],
        roadmap: [
          { title: "Fashion History", description: "Study costume history through eras", duration: "3-4 months" },
          { title: "Design & Sketching", description: "Develop costume illustration skills", duration: "2-3 months" },
          { title: "Construction", description: "Learn garment making and alterations", duration: "4-6 months" },
          { title: "Industry Experience", description: "Assist on productions and build network", duration: "6-12 months" },
          { title: "Portfolio", description: "Document your production work", duration: "Ongoing" },
        ],
        salary: { india: "₹3L - ₹25L", global: "$45K - $150K" },
        growth: "3% (Average)",
        companies: ["Bollywood Productions", "Netflix", "Amazon Prime", "Theater Companies", "Yash Raj Films"],
        courses: [
          { name: "Costume Design", platform: "Coursera", type: "free" },
          { name: "Film Costume Design", platform: "Masterclass", type: "paid" },
          { name: "Period Costuming", platform: "Domestika", type: "paid" },
          { name: "Theater Design", platform: "Yale Online", type: "paid" },
        ],
        tools: ["Sewing Machines", "Dress Forms", "Sketch Pads", "Fabric Stores", "Costume Libraries"],
      },
      {
        id: "fashion-journalist",
        title: "Fashion Journalist",
        domain: "Fashion",
        description: "Write about fashion trends, designers, events, and industry news for magazines, websites, and social media.",
        skills: ["Fashion Writing", "Trend Analysis", "Interviewing", "Social Media", "Photography Basics", "Industry Knowledge"],
        roadmap: [
          { title: "Writing Skills", description: "Develop fashion writing and criticism skills", duration: "2-3 months" },
          { title: "Fashion Knowledge", description: "Study designers, history, and industry", duration: "3-4 months" },
          { title: "Digital Skills", description: "Learn social media and content creation", duration: "2-3 months" },
          { title: "Networking", description: "Attend events and build industry contacts", duration: "Ongoing" },
          { title: "Portfolio", description: "Build published clips and online presence", duration: "3-6 months" },
        ],
        salary: { india: "₹2L - ₹12L", global: "$35K - $80K" },
        growth: "0% (Stable)",
        companies: ["Vogue India", "Elle", "Harper's Bazaar", "GQ", "Grazia", "Fashion Blogs"],
        courses: [
          { name: "Fashion Journalism", platform: "Coursera", type: "paid" },
          { name: "Fashion Writing", platform: "Skillshare", type: "paid" },
          { name: "Digital Content Creation", platform: "HubSpot", type: "free" },
          { name: "Fashion Blogging", platform: "Udemy", type: "paid" },
        ],
        tools: ["WordPress", "Instagram", "Canva", "Google Docs", "Camera/Phone"],
      },
      {
        id: "fashion-influencer",
        title: "Fashion Influencer / Content Creator",
        domain: "Fashion",
        description: "Build a personal brand and audience on social media by creating fashion content and partnering with brands.",
        skills: ["Content Creation", "Personal Branding", "Photography", "Video Editing", "Social Media Strategy", "Brand Partnerships"],
        roadmap: [
          { title: "Niche & Brand", description: "Define your unique style and voice", duration: "1-2 months" },
          { title: "Content Skills", description: "Learn photography and video creation", duration: "2-3 months" },
          { title: "Platform Mastery", description: "Build presence on Instagram/YouTube/TikTok", duration: "6-12 months" },
          { title: "Engagement", description: "Grow and engage your community", duration: "Ongoing" },
          { title: "Monetization", description: "Learn brand deals and revenue streams", duration: "3-6 months" },
        ],
        salary: { india: "₹1L - ₹50L+", global: "$20K - $500K+" },
        growth: "15% (Fast growing)",
        companies: ["Brand Partnerships", "Influencer Agencies", "Fashion Brands", "Self-Employment"],
        courses: [
          { name: "Instagram Marketing", platform: "Skillshare", type: "paid" },
          { name: "Content Creation", platform: "YouTube Creator Academy", type: "free" },
          { name: "Influencer Business", platform: "Udemy", type: "paid" },
          { name: "Personal Branding", platform: "LinkedIn Learning", type: "paid" },
        ],
        tools: ["Camera/Phone", "Lightroom", "VSCO", "CapCut", "Canva", "Instagram", "TikTok"],
      },
    ],
  },
]

export function searchCareers(query: string): Career[] {
  const normalizedQuery = query.toLowerCase().trim()
  if (!normalizedQuery) return []
  
  const results: Career[] = []
  
  for (const domain of domains) {
    for (const career of domain.careers) {
      const matchesTitle = career.title.toLowerCase().includes(normalizedQuery)
      const matchesDomain = career.domain.toLowerCase().includes(normalizedQuery)
      const matchesSkills = career.skills.some(skill => 
        skill.toLowerCase().includes(normalizedQuery)
      )
      const matchesDescription = career.description.toLowerCase().includes(normalizedQuery)
      const matchesTools = career.tools.some(tool =>
        tool.toLowerCase().includes(normalizedQuery)
      )
      
      if (matchesTitle || matchesDomain || matchesSkills || matchesDescription || matchesTools) {
        results.push(career)
      }
    }
  }
  
  return results
}

export function getCareerById(id: string): Career | undefined {
  for (const domain of domains) {
    const career = domain.careers.find(c => c.id === id)
    if (career) return career
  }
  return undefined
}

export function getDomainById(id: string): Domain | undefined {
  return domains.find(d => d.id === id)
}

export function getAISuggestions(query: string): string[] {
  const keywords: Record<string, string[]> = {
    "code": ["Web Developer", "Software Engineer", "Mobile App Developer"],
    "design": ["UI/UX Designer", "Graphic Designer", "Fashion Designer"],
    "data": ["Data Analyst", "Data Scientist", "AI Engineer"],
    "creative": ["Content Writer", "Video Editor", "Animator"],
    "business": ["Digital Marketer", "Fashion Merchandiser", "Social Media Manager"],
    "tech": ["DevOps Engineer", "Cloud Engineer", "Cyber Security Analyst"],
    "fashion": ["Fashion Designer", "Fashion Stylist", "Fashion Photographer"],
    "art": ["Graphic Designer", "Animator", "Photographer"],
    "writing": ["Content Writer", "Journalist", "Fashion Journalist"],
    "marketing": ["Digital Marketer", "Social Media Manager", "Fashion Marketing Manager"],
  }
  
  const normalizedQuery = query.toLowerCase()
  for (const [key, suggestions] of Object.entries(keywords)) {
    if (normalizedQuery.includes(key)) {
      return suggestions
    }
  }
  
  return ["Web Developer", "Data Analyst", "UI/UX Designer"]
}
