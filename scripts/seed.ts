import { db } from '../src/lib/db'

async function main() {
  // Ensure profile exists
  let profile = await db.profile.findUnique({ where: { id: 'default' } })
  if (!profile) {
    profile = await db.profile.create({
      data: {
        id: 'default',
        name: 'Alex Carter',
        title: 'Full-Stack Developer & UI Engineer',
        tagline: 'I craft delightful digital experiences with code & care',
        bio: 'Passionate full-stack developer who blends clean engineering with thoughtful design. I love building products that feel effortless and look stunning.',
        bioLong:
          "Hi! I'm Alex — a developer who believes great software sits at the intersection of solid engineering and beautiful design. Over the past few years I've shipped products across fintech, productivity, and developer tools, learning that the best experiences are the ones users don't have to think about.\n\nWhen I'm not coding, you'll find me sketching UI ideas in a notebook, contributing to open source, or chasing the perfect cup of coffee. I'm always excited to collaborate on ambitious projects with kind, curious people.",
        email: 'alex@example.com',
        location: 'San Francisco, CA',
        githubUrl: 'https://github.com/',
        linkedinUrl: 'https://linkedin.com/',
        twitterUrl: 'https://twitter.com/',
        websiteUrl: 'https://example.com',
        skills:
          'React,Next.js,TypeScript,Node.js,Python,Tailwind CSS,PostgreSQL,Prisma,AWS,Docker,Figma,GraphQL',
        available: true,
      },
    })
  } else {
    profile = await db.profile.update({
      where: { id: 'default' },
      data: {
        name: 'Alex Carter',
        title: 'Full-Stack Developer & UI Engineer',
        tagline: 'I craft delightful digital experiences with code & care',
        bio: 'Passionate full-stack developer who blends clean engineering with thoughtful design. I love building products that feel effortless and look stunning.',
        bioLong:
          "Hi! I'm Alex — a developer who believes great software sits at the intersection of solid engineering and beautiful design. Over the past few years I've shipped products across fintech, productivity, and developer tools, learning that the best experiences are the ones users don't have to think about.\n\nWhen I'm not coding, you'll find me sketching UI ideas in a notebook, contributing to open source, or chasing the perfect cup of coffee. I'm always excited to collaborate on ambitious projects with kind, curious people.",
        email: 'alex@example.com',
        location: 'San Francisco, CA',
        githubUrl: 'https://github.com/',
        linkedinUrl: 'https://linkedin.com/',
        twitterUrl: 'https://twitter.com/',
        websiteUrl: 'https://example.com',
        skills:
          'React,Next.js,TypeScript,Node.js,Python,Tailwind CSS,PostgreSQL,Prisma,AWS,Docker,Figma,GraphQL',
        available: true,
      },
    })
  }

  // Clear existing projects
  await db.project.deleteMany({})

  const projects = [
    {
      title: 'Nebula Analytics Dashboard',
      description:
        'A real-time analytics platform visualizing 10M+ daily events with sub-second queries.',
      longDescription:
        'Nebula is a high-performance analytics platform built for product teams who need answers fast. It ingests millions of events per day, stores them in a columnar format, and serves interactive dashboards with sub-second response times. Built with a focus on developer experience — create custom dashboards in minutes with a drag-and-drop builder.',
      category: 'Web App',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com/',
      tags: 'Next.js,TypeScript,ClickHouse,WebSockets,D3.js',
      featured: true,
      year: '2025',
      order: 0,
    },
    {
      title: 'Pulse Fitness AI',
      description:
        'An AI-powered workout companion that adapts routines in real-time to your form and energy.',
      longDescription:
        'Pulse uses computer vision to track exercise form through your phone camera and adjusts your workout plan on the fly. The ML model runs on-device for privacy, and the app syncs seamlessly across devices. Includes social challenges, progress tracking, and adaptive coaching.',
      category: 'Mobile',
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com/',
      tags: 'React Native,TensorFlow,Expo,Python',
      featured: true,
      year: '2024',
      order: 1,
    },
    {
      title: 'Orbit Design System',
      description:
        'A open-source component library with 80+ accessible React components used by 5k+ developers.',
      longDescription:
        'Orbit is a comprehensive design system built for speed and accessibility. Every component is fully keyboard navigable, screen-reader tested, and themeable. The library powers products at multiple startups and has been starred 2k+ times on GitHub.',
      category: 'Open Source',
      imageUrl: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=1200&q=80',
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com/',
      tags: 'React,Tailwind CSS,Radix UI,Storybook',
      featured: true,
      year: '2024',
      order: 2,
    },
    {
      title: 'Cascade Notebooks',
      description:
        'A collaborative notebook for data scientists with real-time editing and one-click cloud compute.',
      longDescription:
        'Cascade brings the best of Jupyter, Notion, and Google Docs into one tool. Multiple users can edit the same notebook simultaneously, run cells on managed cloud GPUs, and share interactive reports with stakeholders. Built for teams that ship models faster.',
      category: 'Web App',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com/',
      tags: 'Next.js,WebSockets,Python,Kubernetes,PostgreSQL',
      featured: false,
      year: '2024',
      order: 3,
    },
    {
      title: 'Tideline CLI',
      description:
        'A delightful terminal tool for managing Git workflows with interactive prompts and AI commit messages.',
      longDescription:
        'Tideline makes Git feel human. It replaces cryptic commands with friendly interactive prompts, generates commit messages with AI, and visualizes branch history as a clean timeline. Loved by developers who want to think less about Git and more about code.',
      category: 'Developer Tool',
      imageUrl: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200&q=80',
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com/',
      tags: 'TypeScript,Node.js,Ink,OpenAI',
      featured: false,
      year: '2023',
      order: 4,
    },
    {
      title: 'Verdant — Plant Care App',
      description:
        'A calming plant care companion with smart reminders, disease detection, and a beautiful care journal.',
      longDescription:
        'Verdant helps you keep your plants alive and thriving. Snap a photo to identify any plant and detect common diseases, get personalized care schedules, and document growth in a beautiful journal. The interface is intentionally calm — no dark patterns, just helpful nudges.',
      category: 'Mobile',
      imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=1200&q=80',
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com/',
      tags: 'React Native,Expo,TensorFlow,Supabase',
      featured: false,
      year: '2023',
      order: 5,
    },
  ]

  for (const p of projects) {
    await db.project.create({ data: p })
  }

  console.log('Seed complete. Profile + 6 projects created.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
