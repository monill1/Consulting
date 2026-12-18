import type { Profile, Project } from '@/hooks/use-portfolio-data'

export const consultancyName = process.env.CONSULTING_BUSINESS_NAME?.trim() || 'AI Consulting'

export const profile: Profile = {
  id: 'ai-consulting', name: consultancyName, title: 'AI strategy, implementation, and team training',
  tagline: 'We help you decide where AI can help, build tools for everyday work, and train your team to use them with confidence.',
  bio: 'Independent AI consulting for businesses and their teams.',
  bioLong: 'We help businesses use AI to solve practical problems. You might want to answer customer questions faster, make company knowledge easier to find, take repetitive tasks off your team’s plate, or get more from the data you already collect. We start by asking what you want to improve and how the work gets done today.\n\nWe can help you choose a tool, build a solution, or train your team. New hires get guided practice, experienced staff learn to use AI and check its work, and managers get clear ways to coach and track progress.',
  email: process.env.CONSULTING_CONTACT_EMAIL?.trim() || 'panchalmonil22@gmail.com', location: 'Ahmedabad, India', avatarUrl: null,
  resumeUrl: null, githubUrl: '',
  linkedinUrl: '', twitterUrl: '', websiteUrl: '',
  skills: 'Python,FastAPI,Django,REST APIs,RAG,GraphRAG,LangChain,LangGraph,CrewAI,LLM APIs,PostgreSQL,MySQL,Neo4j,Vector Databases,React.js,Scikit-learn,Pandas,NumPy,NLP,Transformers,Power BI,Tableau,AWS,Docker,Azure,Vercel', available: true,
}

export const projects: Project[] = [
  { id: 'docufig', title: 'DocuFig', description: 'AI document intelligence that turns unstructured files into structured data, answers, analytics, and automated business workflows.', longDescription: 'A production-minded, multi-tenant document intelligence platform built end to end. DocuFig combines schema-driven AI extraction, grounded document Q&A, spreadsheet analytics, invoice automation, inventory workflows, usage-based billing, and secure role-based access in one cohesive product.', category: 'Flagship Product', imageUrl: null, demoUrl: null, codeUrl: null, tags: 'React.js,FastAPI,PostgreSQL,LLM APIs,RAG,SQLite,Docker,JWT', featured: true, year: '2026', order: -1, createdAt: '2026-01-01', updatedAt: '2026-07-26' },
  { id: 'resume-optimizer', title: 'AI Resume Optimizer', description: 'Compares a résumé with a job description and explains the gaps it finds.', longDescription: 'A full-stack AI platform that parses resumes, compares them with job descriptions, and provides context-aware recommendations. It combines sentence-transformer embeddings, cosine similarity, keyword extraction, and skill matching, with scalable APIs for parsing, inference, semantic search, PDF generation, and user management.', category: 'Generative AI', imageUrl: '/projects/resume-optimizer.png', demoUrl: null, codeUrl: null, tags: 'React.js,FastAPI,PostgreSQL,RAG,Sentence Transformers', featured: true, year: '2026', order: 0, createdAt: '2026-01-01', updatedAt: '2026-04-26' },
  { id: 'movie-recommender', title: 'Intelligent Content Recommendation Engine', description: 'Suggests related films using genres, keywords, and cast information.', longDescription: 'A modular recommendation platform using TF-IDF vectorization and cosine similarity across genres, keywords, cast, and movie metadata. A precomputed similarity matrix reduces repeated-query latency, while FastAPI serves the recommendation engine to a React interface.', category: 'Machine Learning', imageUrl: '/projects/movie-recommender.png', demoUrl: null, codeUrl: null, tags: 'Python,FastAPI,React.js,Pandas,Scikit-learn', featured: true, year: '2026', order: 1, createdAt: '2026-01-01', updatedAt: '2026-04-08' },
  { id: 'geely-pricing', title: 'Automotive Pricing Model', description: 'An interpretable regression model that identifies the vehicle attributes driving market price.', longDescription: 'An end-to-end pricing analysis using data preprocessing, feature engineering, exploratory analysis, recursive feature elimination, and variance inflation factor checks. The model supports pricing strategy by quantifying how design and specification choices influence price.', category: 'Data Science', imageUrl: '/projects/geely-pricing.png', demoUrl: null, codeUrl: null, tags: 'Python,Pandas,Scikit-learn,Statsmodels,Seaborn', featured: false, year: '2023', order: 2, createdAt: '2023-01-01', updatedAt: '2023-03-18' },
  { id: 'pizza-sales', title: 'Operations Reporting Dashboard', description: 'Bring revenue, order volume, and product performance into one dashboard.', longDescription: 'This example uses SQL and Power BI to bring sales measures into a single view. An operations team can use the same reporting pattern to track recurring work, monitor changes, and see where to look more closely.', category: 'Analytics example', imageUrl: '/projects/pizza-sales.png', demoUrl: null, codeUrl: null, tags: 'SQL,Power BI,KPI Reporting', featured: true, year: '2024', order: 3, createdAt: '2024-01-01', updatedAt: '2024-08-07' },
  {
    id: 'team-onboarding',
    title: 'AI-Assisted Team Onboarding',
    description: 'Give new hires guided practice and teach existing staff to check AI-assisted work.',
    longDescription: 'A new support hire practices responding to a customer who reports a late order. An AI assistant helps them find the relevant policy, and an experienced colleague shows them how to check it, write a reply, and decide when to ask for help. A manager reviews practice cases to see when the employee is ready to handle similar requests independently.',
    category: 'Illustrative scenario',
    imageUrl: null,
    demoUrl: null,
    codeUrl: null,
    tags: 'Onboarding,Coaching,Exception review',
    featured: true,
    year: null,
    order: 2,
    createdAt: '2026-12-17',
    updatedAt: '2026-12-17',
  },
  { id: 'lead-scoring', title: 'Lead Prioritization Model', description: 'Rank incoming leads so a team can decide where to focus follow-up.', longDescription: 'This modeling example uses historical education-sector data to score leads. A pilot would compare the score with the team’s current follow-up process and check whether it helps staff prioritize enquiries.', category: 'Modeling example', imageUrl: '/projects/lead-scoring.png', demoUrl: null, codeUrl: null, tags: 'Python,Logistic Regression,Lead Scoring', featured: false, year: '2023', order: 4, createdAt: '2023-01-01', updatedAt: '2023-01-02' },
  { id: 'bike-sharing', title: 'Bike Sharing Demand Forecast', description: 'A regression case study forecasting post-quarantine demand for a shared-mobility provider.', longDescription: 'Developed for BoomBikes to understand demand recovery after COVID-19 restrictions, this project identifies the variables most important to shared-bike usage and builds a linear regression model for demand forecasting. Model validation and goodness-of-fit analysis support a more informed market and revenue plan.', category: 'Data Science', imageUrl: '/projects/bike-sharing.png', demoUrl: null, codeUrl: null, tags: 'Python,Linear Regression,EDA,Model Validation', featured: false, year: '2022', order: 5, createdAt: '2022-01-01', updatedAt: '2022-09-02' },
  { id: 'credit-eda', title: 'Credit Risk EDA Case Study', description: 'Exploratory analysis uncovering the applicant patterns and risk factors associated with loan default.', longDescription: 'A banking and financial-services risk analytics case study for a consumer lender serving applicants with limited credit history. The analysis investigates default-driving patterns while balancing two competing risks: financial loss from approving likely defaulters and lost business from rejecting applicants capable of repayment. The findings support more informed loan approval and portfolio-risk decisions.', category: 'Data Analytics', imageUrl: '/projects/credit-eda.png', demoUrl: null, codeUrl: null, tags: 'Python,Pandas,EDA,Risk Analytics,Data Visualization', featured: false, year: '2022', order: 6, createdAt: '2022-01-01', updatedAt: '2022-09-03' },
  { id: 'rsvp-mysql', title: 'RSVP Movies SQL Analysis', description: 'Advanced MySQL analysis translating movie-industry data into production and talent recommendations.', longDescription: 'A decision-intelligence case study spanning roughly 8,000 films and 29 analytical questions. Multi-table joins, CTEs, window functions, rankings, weighted averages, running totals, and moving averages uncover genre trends, audience ratings, top actors and directors, production-house performance, multilingual hits, and worldwide revenue patterns—supporting RSVP Movies’ next production strategy.', category: 'SQL Analytics', imageUrl: '/projects/rsvp-mysql.png', demoUrl: null, codeUrl: null, tags: 'MySQL,SQL,CTEs,Window Functions,Data Analysis', featured: false, year: '2023', order: 7, createdAt: '2023-01-01', updatedAt: '2023-03-23' },
]

const consultingProjectIds = new Set(['docufig', 'team-onboarding', 'pizza-sales', 'lead-scoring'])

export const consultingProjects = projects.filter(({ id }) => consultingProjectIds.has(id))
