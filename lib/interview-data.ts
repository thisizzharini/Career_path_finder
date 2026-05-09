export interface Question {
  id: string
  question: string
  category: "hr" | "technical" | "behavioral" | "project"
  difficulty: "easy" | "medium" | "hard"
  sampleAnswer?: string
  tips?: string[]
}

export const interviewQuestions: Question[] = [
  // HR Questions (12 questions)
  {
    id: "hr-1",
    question: "Tell me about yourself.",
    category: "hr",
    difficulty: "easy",
    sampleAnswer: "I'm a [role] with [X years] of experience in [field]. I'm passionate about [interest] and have successfully [achievement]. I'm excited about this opportunity because [reason].",
    tips: [
      "Keep it professional and relevant to the role",
      "Structure: Present, Past, Future",
      "Highlight 2-3 key achievements",
      "Keep it under 2 minutes"
    ]
  },
  {
    id: "hr-2",
    question: "Why do you want to work for our company?",
    category: "hr",
    difficulty: "easy",
    sampleAnswer: "I've been following your company's work in [area] and am impressed by [specific achievement]. Your company culture of [value] aligns with my personal values, and I believe my skills in [skill] can contribute to your goals.",
    tips: [
      "Research the company thoroughly",
      "Mention specific products, values, or achievements",
      "Connect your skills to their needs",
      "Show genuine enthusiasm"
    ]
  },
  {
    id: "hr-3",
    question: "Where do you see yourself in 5 years?",
    category: "hr",
    difficulty: "medium",
    sampleAnswer: "In 5 years, I see myself growing into a senior role where I can lead projects and mentor others. I want to deepen my expertise in [area] while contributing to [company goal].",
    tips: [
      "Show ambition but be realistic",
      "Align your goals with the company",
      "Focus on growth and learning",
      "Avoid mentioning leaving the company"
    ]
  },
  {
    id: "hr-4",
    question: "What are your salary expectations?",
    category: "hr",
    difficulty: "hard",
    sampleAnswer: "Based on my research and experience level, I'm looking for a salary in the range of [X-Y]. However, I'm open to discussion based on the total compensation package and growth opportunities.",
    tips: [
      "Research market rates beforehand",
      "Give a range, not a specific number",
      "Consider total compensation",
      "Be confident but flexible"
    ]
  },
  {
    id: "hr-5",
    question: "Why should we hire you?",
    category: "hr",
    difficulty: "medium",
    sampleAnswer: "You should hire me because I bring a unique combination of [skill 1] and [skill 2]. I've demonstrated success in [achievement], and I'm passionate about [area]. I'm confident I can [specific contribution] for your team.",
    tips: [
      "Highlight your unique value proposition",
      "Reference specific job requirements",
      "Use concrete examples",
      "Show confidence without arrogance"
    ]
  },
  {
    id: "hr-6",
    question: "What are your strengths and weaknesses?",
    category: "hr",
    difficulty: "medium",
    sampleAnswer: "My strength is [strength with example]. For weaknesses, I used to struggle with [weakness], but I've been working on it by [improvement action]. I've seen significant progress in [result].",
    tips: [
      "Use real strengths relevant to the role",
      "Choose a genuine but non-critical weakness",
      "Show self-awareness and growth mindset",
      "Always include how you're improving"
    ]
  },
  {
    id: "hr-7",
    question: "Tell me about your biggest professional failure.",
    category: "hr",
    difficulty: "hard",
    sampleAnswer: "In my previous role, I underestimated the timeline for a project, which caused a delay. I learned the importance of thorough planning and now always add buffer time. Since then, I've delivered all projects on schedule.",
    tips: [
      "Choose a real but not catastrophic failure",
      "Focus heavily on what you learned",
      "Show how you've applied the learning",
      "Demonstrate accountability"
    ]
  },
  {
    id: "hr-8",
    question: "How do you handle work pressure and stress?",
    category: "hr",
    difficulty: "medium",
    sampleAnswer: "I handle pressure by breaking down tasks into manageable pieces, prioritizing effectively, and maintaining clear communication. I also practice healthy habits like regular exercise and taking short breaks to stay focused.",
    tips: [
      "Give specific stress management techniques",
      "Provide an example if possible",
      "Show you remain productive under pressure",
      "Mention healthy coping mechanisms"
    ]
  },
  {
    id: "hr-9",
    question: "Describe your ideal work environment.",
    category: "hr",
    difficulty: "easy",
    sampleAnswer: "I thrive in collaborative environments that value innovation and open communication. I appreciate having autonomy in my work while also being part of a supportive team. A culture of continuous learning is important to me.",
    tips: [
      "Research the company culture first",
      "Align your answer with their environment",
      "Be genuine but flexible",
      "Focus on aspects relevant to the role"
    ]
  },
  {
    id: "hr-10",
    question: "What motivates you in your career?",
    category: "hr",
    difficulty: "easy",
    sampleAnswer: "I'm motivated by solving challenging problems and seeing the impact of my work. I love learning new technologies and contributing to projects that make a real difference. Recognition and growth opportunities also drive me.",
    tips: [
      "Connect motivation to the role",
      "Be authentic and specific",
      "Show intrinsic motivation",
      "Mention both personal and professional drivers"
    ]
  },
  {
    id: "hr-11",
    question: "Do you have any questions for us?",
    category: "hr",
    difficulty: "easy",
    sampleAnswer: "Yes! I'd like to know more about the team structure and how success is measured in this role. I'm also curious about the company's plans for growth in [area] and opportunities for professional development.",
    tips: [
      "Always have 2-3 questions prepared",
      "Ask about team, culture, or growth",
      "Show genuine interest in the role",
      "Avoid questions about salary/benefits initially"
    ]
  },
  {
    id: "hr-12",
    question: "How soon can you join if selected?",
    category: "hr",
    difficulty: "easy",
    sampleAnswer: "I have a notice period of [X weeks/months] at my current organization. I can potentially negotiate this if needed. I want to ensure a smooth transition from my current responsibilities.",
    tips: [
      "Be honest about your notice period",
      "Show willingness to be flexible if possible",
      "Mention handover responsibilities",
      "Don't commit to something you can't deliver"
    ]
  },

  // Technical Questions (12 questions)
  {
    id: "tech-1",
    question: "Explain the difference between SQL and NoSQL databases.",
    category: "technical",
    difficulty: "medium",
    sampleAnswer: "SQL databases are relational, use structured schemas, and are great for complex queries. NoSQL databases are non-relational, offer flexible schemas, and excel at horizontal scaling and handling unstructured data.",
    tips: [
      "Give concrete examples (MySQL vs MongoDB)",
      "Mention use cases for each",
      "Discuss trade-offs",
      "Relate to your experience"
    ]
  },
  {
    id: "tech-2",
    question: "How would you optimize a slow-loading webpage?",
    category: "technical",
    difficulty: "medium",
    sampleAnswer: "I would analyze performance using DevTools, optimize images, minimize CSS/JS, implement lazy loading, use CDNs, enable caching, and consider code splitting for faster initial loads.",
    tips: [
      "Mention tools like Lighthouse",
      "Cover both frontend and backend",
      "Prioritize high-impact changes",
      "Discuss measurement and monitoring"
    ]
  },
  {
    id: "tech-3",
    question: "What is the difference between REST and GraphQL?",
    category: "technical",
    difficulty: "medium",
    sampleAnswer: "REST uses multiple endpoints with fixed data structures, while GraphQL uses a single endpoint where clients specify exactly what data they need. GraphQL reduces over-fetching but adds complexity.",
    tips: [
      "Explain pros and cons of each",
      "Mention when to use which",
      "Discuss real-world experience",
      "Consider caching differences"
    ]
  },
  {
    id: "tech-4",
    question: "Explain the concept of closures in JavaScript.",
    category: "technical",
    difficulty: "hard",
    sampleAnswer: "A closure is a function that has access to variables from its outer scope even after the outer function has returned. It 'closes over' those variables, maintaining their state.",
    tips: [
      "Provide a simple code example",
      "Explain practical use cases",
      "Mention common pitfalls",
      "Connect to real applications"
    ]
  },
  {
    id: "tech-5",
    question: "What is the difference between TCP and UDP?",
    category: "technical",
    difficulty: "medium",
    sampleAnswer: "TCP is connection-oriented, reliable, and ensures ordered delivery through handshaking and acknowledgments. UDP is connectionless, faster, but doesn't guarantee delivery—ideal for streaming and gaming.",
    tips: [
      "Explain when each is appropriate",
      "Give real-world examples",
      "Discuss trade-offs",
      "Mention protocols using each"
    ]
  },
  {
    id: "tech-6",
    question: "Explain the concept of microservices architecture.",
    category: "technical",
    difficulty: "hard",
    sampleAnswer: "Microservices architecture breaks applications into small, independent services that communicate via APIs. Each service is deployable independently, scalable, and can use different technologies. Benefits include flexibility but add complexity in orchestration.",
    tips: [
      "Compare with monolithic architecture",
      "Discuss benefits and challenges",
      "Mention communication patterns",
      "Give examples from experience"
    ]
  },
  {
    id: "tech-7",
    question: "What is the difference between authentication and authorization?",
    category: "technical",
    difficulty: "easy",
    sampleAnswer: "Authentication verifies who you are (identity), typically through credentials. Authorization determines what you can access (permissions) after being authenticated. Authentication comes first, then authorization.",
    tips: [
      "Give examples (login vs. permissions)",
      "Mention common implementations",
      "Discuss security best practices",
      "Keep the explanation clear"
    ]
  },
  {
    id: "tech-8",
    question: "Explain SOLID principles in software design.",
    category: "technical",
    difficulty: "hard",
    sampleAnswer: "SOLID stands for: Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion. These principles guide writing maintainable, scalable, and testable object-oriented code.",
    tips: [
      "Explain each principle briefly",
      "Give a practical example for each",
      "Discuss benefits in real projects",
      "Relate to your coding experience"
    ]
  },
  {
    id: "tech-9",
    question: "What is Docker and why is it useful?",
    category: "technical",
    difficulty: "medium",
    sampleAnswer: "Docker is a containerization platform that packages applications with their dependencies. It ensures consistency across environments, simplifies deployment, enables microservices, and improves resource efficiency compared to VMs.",
    tips: [
      "Explain containers vs. VMs",
      "Mention common Docker commands",
      "Discuss use cases",
      "Share personal experience"
    ]
  },
  {
    id: "tech-10",
    question: "How does Git branching work?",
    category: "technical",
    difficulty: "easy",
    sampleAnswer: "Git branches are independent lines of development. The main branch is usually production-ready. Feature branches isolate work, and merging integrates changes. Common strategies include Git Flow and trunk-based development.",
    tips: [
      "Explain common branching strategies",
      "Discuss merge vs. rebase",
      "Mention conflict resolution",
      "Share team workflow experience"
    ]
  },
  {
    id: "tech-11",
    question: "What is a virtual DOM and how does it work?",
    category: "technical",
    difficulty: "medium",
    sampleAnswer: "Virtual DOM is a lightweight copy of the real DOM. When state changes, React creates a new virtual DOM, compares it with the previous one (diffing), and updates only the changed parts in the real DOM (reconciliation).",
    tips: [
      "Explain the reconciliation process",
      "Discuss performance benefits",
      "Mention when it might not help",
      "Compare with direct DOM manipulation"
    ]
  },
  {
    id: "tech-12",
    question: "Explain the concept of API rate limiting.",
    category: "technical",
    difficulty: "medium",
    sampleAnswer: "API rate limiting controls how many requests a client can make in a given time period. It prevents abuse, ensures fair usage, and protects server resources. Common algorithms include token bucket and sliding window.",
    tips: [
      "Explain why it's needed",
      "Discuss implementation strategies",
      "Mention HTTP status codes (429)",
      "Share how to handle it as a client"
    ]
  },

  // Behavioral Questions (12 questions)
  {
    id: "behav-1",
    question: "Tell me about a time you faced a challenging deadline.",
    category: "behavioral",
    difficulty: "medium",
    sampleAnswer: "At [company], we had a critical feature deadline. I prioritized tasks, communicated with stakeholders about realistic timelines, and worked efficiently to deliver on time while maintaining quality.",
    tips: [
      "Use the STAR method",
      "Be specific about your actions",
      "Highlight the positive outcome",
      "Show what you learned"
    ]
  },
  {
    id: "behav-2",
    question: "Describe a conflict you had with a colleague and how you resolved it.",
    category: "behavioral",
    difficulty: "hard",
    sampleAnswer: "I had a disagreement with a colleague about technical approach. I scheduled a private discussion, listened to their perspective, found common ground, and we agreed on a hybrid solution that worked well.",
    tips: [
      "Focus on resolution, not the conflict",
      "Show emotional intelligence",
      "Emphasize collaboration",
      "Demonstrate professional growth"
    ]
  },
  {
    id: "behav-3",
    question: "Give an example of when you showed leadership.",
    category: "behavioral",
    difficulty: "medium",
    sampleAnswer: "When our team lead was on leave, I stepped up to coordinate daily standups, unblock team members, and ensure we met our sprint goals. The experience taught me valuable leadership skills.",
    tips: [
      "Leadership doesn't require a title",
      "Focus on impact and results",
      "Show initiative and responsibility",
      "Include team collaboration"
    ]
  },
  {
    id: "behav-4",
    question: "Tell me about a time you received critical feedback.",
    category: "behavioral",
    difficulty: "medium",
    sampleAnswer: "My manager told me my documentation needed improvement. Instead of being defensive, I asked for specific examples, took a technical writing course, and created documentation templates. My next review praised my documentation skills.",
    tips: [
      "Show openness to feedback",
      "Describe concrete actions taken",
      "Demonstrate growth mindset",
      "Share the positive outcome"
    ]
  },
  {
    id: "behav-5",
    question: "Describe a situation where you had to learn something quickly.",
    category: "behavioral",
    difficulty: "medium",
    sampleAnswer: "I was assigned to a project using a framework I'd never used. I spent evenings studying documentation, built a small prototype, asked experienced colleagues for tips, and delivered the project successfully within deadline.",
    tips: [
      "Show proactive learning approach",
      "Mention specific learning strategies",
      "Highlight adaptability",
      "Share the successful outcome"
    ]
  },
  {
    id: "behav-6",
    question: "Tell me about a time you disagreed with your manager.",
    category: "behavioral",
    difficulty: "hard",
    sampleAnswer: "I disagreed with my manager's approach to a project timeline. I prepared data to support my concerns, requested a one-on-one meeting, presented my perspective respectfully, and we reached a compromise that worked for everyone.",
    tips: [
      "Show respect for authority",
      "Emphasize data-driven discussion",
      "Focus on professional disagreement",
      "Highlight constructive resolution"
    ]
  },
  {
    id: "behav-7",
    question: "Give an example of when you went above and beyond.",
    category: "behavioral",
    difficulty: "easy",
    sampleAnswer: "A client had an urgent issue on a Friday evening. Even though it wasn't my responsibility, I stayed late to diagnose the problem, coordinated with the on-call team, and ensured resolution. The client specifically thanked me.",
    tips: [
      "Choose a meaningful example",
      "Show initiative and dedication",
      "Mention the impact",
      "Don't sound boastful"
    ]
  },
  {
    id: "behav-8",
    question: "Describe a time you had to work with a difficult team member.",
    category: "behavioral",
    difficulty: "hard",
    sampleAnswer: "I worked with someone who was often unresponsive. I scheduled regular sync-ups, created shared documentation, and found communication methods that worked for them. Eventually, we developed a productive working relationship.",
    tips: [
      "Don't badmouth the person",
      "Focus on your actions and adaptability",
      "Show empathy and understanding",
      "Highlight positive outcome"
    ]
  },
  {
    id: "behav-9",
    question: "Tell me about a time you had to prioritize multiple tasks.",
    category: "behavioral",
    difficulty: "medium",
    sampleAnswer: "I had three projects with competing deadlines. I assessed each by urgency and impact, communicated with stakeholders about realistic timelines, delegated where possible, and delivered all three successfully by focusing on high-priority items first.",
    tips: [
      "Show prioritization framework",
      "Mention stakeholder communication",
      "Discuss delegation if relevant",
      "Share successful outcome"
    ]
  },
  {
    id: "behav-10",
    question: "Describe a situation where you improved a process.",
    category: "behavioral",
    difficulty: "medium",
    sampleAnswer: "I noticed our deployment process was manual and error-prone. I proposed and implemented a CI/CD pipeline that reduced deployment time by 70% and virtually eliminated deployment errors. The team adopted it company-wide.",
    tips: [
      "Identify the problem clearly",
      "Explain your solution",
      "Quantify the impact",
      "Show initiative"
    ]
  },
  {
    id: "behav-11",
    question: "Tell me about a time you had to make a decision with incomplete information.",
    category: "behavioral",
    difficulty: "hard",
    sampleAnswer: "During a production incident, I had to decide whether to rollback without full diagnostics. I weighed the risks, consulted available data, decided to rollback, and it turned out to be the right call. We analyzed the root cause later.",
    tips: [
      "Show analytical thinking",
      "Explain your decision framework",
      "Acknowledge uncertainty",
      "Share the outcome and learning"
    ]
  },
  {
    id: "behav-12",
    question: "Give an example of how you handled a mistake.",
    category: "behavioral",
    difficulty: "medium",
    sampleAnswer: "I accidentally pushed code that caused a brief outage. I immediately alerted the team, led the rollback, documented what happened, and implemented additional safeguards. I took full responsibility and turned it into a learning experience.",
    tips: [
      "Take accountability",
      "Focus on your response actions",
      "Show what you learned",
      "Mention preventive measures"
    ]
  },

  // Project Questions (12 questions)
  {
    id: "proj-1",
    question: "Walk me through your most challenging project.",
    category: "project",
    difficulty: "medium",
    sampleAnswer: "My most challenging project was [name]. The challenges included [challenges]. I solved them by [solutions]. The result was [outcome] and I learned [learning].",
    tips: [
      "Choose a relevant, impressive project",
      "Explain your specific contributions",
      "Discuss technical decisions",
      "Quantify impact when possible"
    ]
  },
  {
    id: "proj-2",
    question: "How did you handle technical decisions in your project?",
    category: "project",
    difficulty: "hard",
    sampleAnswer: "I researched options, created a comparison matrix, discussed with the team, prototyped key features, and made data-driven decisions. I documented the rationale for future reference.",
    tips: [
      "Show systematic decision-making",
      "Mention stakeholder involvement",
      "Discuss trade-offs considered",
      "Explain documentation practices"
    ]
  },
  {
    id: "proj-3",
    question: "What would you do differently if you could redo a project?",
    category: "project",
    difficulty: "medium",
    sampleAnswer: "I would invest more time in initial planning and architecture. While the project succeeded, better upfront design would have saved refactoring time later.",
    tips: [
      "Be honest about improvements",
      "Show continuous improvement mindset",
      "Focus on learnings applied since",
      "Avoid being too self-critical"
    ]
  },
  {
    id: "proj-4",
    question: "How do you ensure code quality in your projects?",
    category: "project",
    difficulty: "medium",
    sampleAnswer: "I use code reviews, automated testing, linting, and CI/CD pipelines. I also follow coding standards, write documentation, and regularly refactor to maintain clean code.",
    tips: [
      "Mention specific tools and practices",
      "Discuss team collaboration",
      "Include testing strategies",
      "Show commitment to quality"
    ]
  },
  {
    id: "proj-5",
    question: "Describe the architecture of a project you built.",
    category: "project",
    difficulty: "hard",
    sampleAnswer: "I built a [type] application using [architecture pattern]. The frontend used [tech], backend was [tech] with [database]. I implemented [key features] and ensured scalability through [approach].",
    tips: [
      "Draw or describe clearly",
      "Explain technology choices",
      "Discuss scalability considerations",
      "Mention security aspects"
    ]
  },
  {
    id: "proj-6",
    question: "How did you handle project deadlines and scope changes?",
    category: "project",
    difficulty: "medium",
    sampleAnswer: "When scope changed mid-project, I reassessed priorities with stakeholders, identified must-have vs nice-to-have features, adjusted the timeline transparently, and delivered core functionality on schedule.",
    tips: [
      "Show flexibility and communication",
      "Discuss prioritization approach",
      "Mention stakeholder management",
      "Highlight successful delivery"
    ]
  },
  {
    id: "proj-7",
    question: "What was the most complex bug you've fixed?",
    category: "project",
    difficulty: "hard",
    sampleAnswer: "I debugged a race condition causing intermittent failures. I used logging, reproduced the issue in isolation, identified the thread synchronization problem, and implemented proper locking. It took 3 days but taught me valuable debugging skills.",
    tips: [
      "Explain your debugging process",
      "Show systematic approach",
      "Discuss tools used",
      "Share what you learned"
    ]
  },
  {
    id: "proj-8",
    question: "How do you document your projects?",
    category: "project",
    difficulty: "easy",
    sampleAnswer: "I maintain README files with setup instructions, use inline comments for complex logic, write API documentation, create architecture diagrams, and document decision rationale in ADRs (Architecture Decision Records).",
    tips: [
      "Mention different documentation types",
      "Discuss audience considerations",
      "Share tools you use",
      "Show commitment to documentation"
    ]
  },
  {
    id: "proj-9",
    question: "Describe a project where you collaborated with multiple teams.",
    category: "project",
    difficulty: "medium",
    sampleAnswer: "I worked on an integration project involving frontend, backend, and DevOps teams. I led cross-team meetings, created shared contracts (API specs), established communication channels, and ensured everyone stayed aligned on goals.",
    tips: [
      "Highlight communication skills",
      "Discuss coordination challenges",
      "Mention tools for collaboration",
      "Show leadership in collaboration"
    ]
  },
  {
    id: "proj-10",
    question: "How did you test your project?",
    category: "project",
    difficulty: "medium",
    sampleAnswer: "I implemented a testing pyramid: unit tests for core logic, integration tests for APIs, and end-to-end tests for critical user flows. I achieved 80% code coverage and set up automated testing in CI/CD.",
    tips: [
      "Explain your testing strategy",
      "Mention different test types",
      "Discuss automation",
      "Share coverage metrics"
    ]
  },
  {
    id: "proj-11",
    question: "Tell me about a project that failed and what you learned.",
    category: "project",
    difficulty: "hard",
    sampleAnswer: "A project I led missed its deadline due to underestimated complexity. I learned to break down work more granularly, add buffer time, and escalate risks early. I now use these practices and haven't missed a major deadline since.",
    tips: [
      "Be honest about failure",
      "Focus on learnings",
      "Show growth from experience",
      "Mention how you apply learnings"
    ]
  },
  {
    id: "proj-12",
    question: "How do you handle legacy code in projects?",
    category: "project",
    difficulty: "medium",
    sampleAnswer: "I approach legacy code by first understanding it through documentation and testing. I add tests before changes, refactor incrementally, document improvements, and prioritize changes by business impact while avoiding large rewrites.",
    tips: [
      "Show respect for existing code",
      "Discuss incremental improvement",
      "Mention testing strategies",
      "Balance pragmatism and quality"
    ]
  },
]

export function getQuestionsByCategory(category: Question["category"]): Question[] {
  return interviewQuestions.filter(q => q.category === category)
}

export function getRandomQuestion(category?: Question["category"]): Question {
  const questions = category 
    ? getQuestionsByCategory(category)
    : interviewQuestions
  return questions[Math.floor(Math.random() * questions.length)]
}

export function getQuestionCount(): Record<Question["category"], number> {
  return {
    hr: getQuestionsByCategory("hr").length,
    technical: getQuestionsByCategory("technical").length,
    behavioral: getQuestionsByCategory("behavioral").length,
    project: getQuestionsByCategory("project").length,
  }
}

export const categoryLabels: Record<Question["category"], string> = {
  hr: "HR Questions",
  technical: "Technical Questions",
  behavioral: "Behavioral Questions",
  project: "Project Explanation",
}

export const categoryDescriptions: Record<Question["category"], string> = {
  hr: "Common questions about your background, motivation, and expectations",
  technical: "Role-specific technical knowledge and problem-solving",
  behavioral: "Past experiences using the STAR method",
  project: "Deep dive into your previous work and contributions",
}
