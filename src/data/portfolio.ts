import type { Profile, Project } from '@/hooks/use-portfolio-data'

import { site } from './site'

export const consultancyName = site.name

export const profile: Profile = {
  id: 'ai-consulting', name: consultancyName, title: 'AI strategy, implementation, and workforce training',
  tagline: 'We help businesses automate repetitive work, make better use of their data, and equip employees to use AI in their day-to-day jobs.',
  bio: 'Founder-led AI consulting for businesses and their teams.',
  bioLong: 'We are a founder-led AI consultancy. You work directly with the person who designs and builds your solution, with no hand-off to a junior team and no slide decks that never ship. We combine process design, AI engineering, and hands-on training in one engagement.\n\nWe have built AI products end to end, from document extraction to source-grounded assistants and analytics, so we know what it takes to move from a demo to something your team relies on every day. We are honest about where AI fits, and where a simpler fix is the better answer.',
  email: site.email, location: site.location, avatarUrl: null,
  resumeUrl: null, githubUrl: '',
  linkedinUrl: site.linkedinUrl ?? '', twitterUrl: '', websiteUrl: site.url ?? '',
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
