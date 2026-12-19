import bcrypt from "bcrypt";
import prisma from "./configs/db.js";

const DEMO_USER = {
  email: "user@demo.com",
  password: "Demo@123456",
  name: "Alex Morgan",
};

const DEMO_ADMIN = {
  email: "admin@demo.com",
  password: "Demo@123456",
  name: "Admin User",
};

const DEFAULT_THEMES = [
  {
    themeName: "Midnight",
    backgroundColor: "#0a0a0a",
    cardColor: "#171717",
    primaryText: "#fafafa",
    secondaryText: "#a3a3a3",
    borderColor: "#262626",
  },
  {
    themeName: "Deep Purple",
    backgroundColor: "#0f0a14",
    cardColor: "#1a1225",
    primaryText: "#f3eefc",
    secondaryText: "#a895c4",
    borderColor: "#2d1f3d",
  },
  {
    themeName: "Slate Dark",
    backgroundColor: "#0b0d10",
    cardColor: "#14171c",
    primaryText: "#f1f3f5",
    secondaryText: "#8b929a",
    borderColor: "#262a30",
  },
  {
    themeName: "Ocean Blue",
    backgroundColor: "#07131f",
    cardColor: "#0f2233",
    primaryText: "#eaf6ff",
    secondaryText: "#9ec5e6",
    borderColor: "#1f3a52",
  },
];

async function ensureThemes() {
  const existingThemes = await prisma.theme.count();
  if (existingThemes === 0) {
    await prisma.theme.createMany({ data: DEFAULT_THEMES });
    console.log(`Created ${DEFAULT_THEMES.length} default themes`);
  } else {
    console.log(`Themes already exist (${existingThemes})`);
  }
  const themes = await prisma.theme.findMany();
  return themes[0].id;
}

async function createDemoUser(defaultThemeId) {
  const existing = await prisma.users.findUnique({
    where: { email: DEMO_USER.email },
  });
  if (existing) {
    console.log(`Demo USER already exists: ${DEMO_USER.email}`);
    return existing.id;
  }

  const hashedPassword = await bcrypt.hash(DEMO_USER.password, 10);
  const user = await prisma.users.create({
    data: {
      name: DEMO_USER.name,
      email: DEMO_USER.email,
      password: hashedPassword,
      role: "USER",
      activeTheme: defaultThemeId,
      picture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
      resume: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      status: "ACTIVE",
      provider: "email",
    },
  });

  await prisma.bio.create({
    data: {
      bioName: DEMO_USER.name,
      jobTitle: "Senior Full Stack Developer",
      bio: "I’m a senior full stack developer with 6+ years of experience building scalable web products from idea to production. I specialize in React, Node.js, TypeScript, and cloud-ready architectures, with a strong focus on clean UX, performance, and maintainable code. I enjoy turning complex business requirements into simple, reliable user experiences.",
      heroImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=800&fit=crop&crop=face",
      usersId: user.id,
    },
  });

  await prisma.contacts.create({
    data: {
      github: "https://github.com/alexmorgan-dev",
      linkedin: "https://www.linkedin.com/in/alexmorgan-dev",
      twitter: "https://x.com/alexmorgan_dev",
      youtube: "https://www.youtube.com/@alexmorgan-dev",
      usersId: user.id,
    },
  });

  await prisma.layouts.create({
    data: {
      heroLayout: "1",
      expLayout: "1",
      skillsLayout: "1",
      projectsLayout: "1",
      usersId: user.id,
    },
  });

  await prisma.experiences.createMany({
    data: [
      {
        cName: "NovaTech Solutions",
        cLogo: "https://logo.clearbit.com/vercel.com",
        position: "Senior Full Stack Developer",
        duration: "Jan 2023 - Present",
        role: "<ul><li>Lead development of a SaaS dashboard used by 50k+ monthly users.</li><li>Designed and shipped Node.js APIs with PostgreSQL/MongoDB and Prisma.</li><li>Improved page load performance by 35% through caching and frontend optimization.</li><li>Mentored 4 developers and introduced code review standards.</li></ul>",
        location: "San Francisco, CA (Remote)",
        usersId: user.id,
      },
      {
        cName: "BrightWave Digital",
        cLogo: "https://logo.clearbit.com/stripe.com",
        position: "Full Stack Developer",
        duration: "Mar 2021 - Dec 2022",
        role: "<ul><li>Built customer-facing React applications with TypeScript and reusable component systems.</li><li>Implemented secure authentication flows and role-based access control.</li><li>Integrated third-party APIs for payments, notifications, and analytics.</li><li>Collaborated with designers to deliver accessible, responsive UI.</li></ul>",
        location: "Austin, TX",
        usersId: user.id,
      },
      {
        cName: "PixelCraft Studio",
        cLogo: "https://logo.clearbit.com/figma.com",
        position: "Frontend Developer",
        duration: "Jul 2019 - Feb 2021",
        role: "<ul><li>Developed responsive landing pages and web apps for startup clients.</li><li>Translated Figma designs into pixel-accurate React interfaces.</li><li>Built reusable UI components and improved design consistency.</li><li>Worked closely with backend teams to integrate REST APIs.</li></ul>",
        location: "Remote",
        usersId: user.id,
      },
      {
        cName: "CodeSpring Labs",
        cLogo: "https://logo.clearbit.com/github.com",
        position: "Junior Web Developer",
        duration: "Jun 2018 - Jun 2019",
        role: "<ul><li>Assisted in building internal tools using JavaScript, HTML, and CSS.</li><li>Fixed bugs and wrote unit-friendly, maintainable code.</li><li>Participated in agile sprints and daily standups.</li><li>Learned production workflows including Git, CI, and code reviews.</li></ul>",
        location: "Cairo, Egypt",
        usersId: user.id,
      },
    ],
  });

  await prisma.skills.createMany({
    data: [
      { skillName: "React", skillLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", usersId: user.id },
      { skillName: "TypeScript", skillLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", usersId: user.id },
      { skillName: "Node.js", skillLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", usersId: user.id },
      { skillName: "Express.js", skillLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", usersId: user.id },
      { skillName: "MongoDB", skillLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", usersId: user.id },
      { skillName: "Prisma", skillLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg", usersId: user.id },
    ],
  });

  const projects = [
    {
      title: "Folio Portfolio Builder",
      description: "A full-stack portfolio CMS that lets developers create and customize a personal portfolio with editable sections, themes, layouts, and project showcases. Includes authentication, admin controls, and media uploads.",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
      source: "https://github.com/alexmorgan-dev/folio-portfolio-builder",
      likes: 128,
      views: 3420,
      tags: ["React", "Node.js", "Prisma", "MongoDB"],
      images: [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop",
      ],
    },
    {
      title: "TaskFlow Team Planner",
      description: "A collaborative task management app with kanban boards, deadlines, and team workspaces. Built for fast daily planning with real-time-friendly UI patterns and clean project organization.",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=800&fit=crop",
      source: "https://github.com/alexmorgan-dev/taskflow-team-planner",
      likes: 96,
      views: 2875,
      tags: ["TypeScript", "React", "Express", "Productivity"],
      images: [
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=1200&h=800&fit=crop",
      ],
    },
    {
      title: "ShopSphere E-commerce Dashboard",
      description: "An admin dashboard for managing products, orders, and customers. Features analytics cards, inventory views, and streamlined CRUD workflows for e-commerce operations.",
      thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop",
      source: "https://github.com/alexmorgan-dev/shopsphere-dashboard",
      likes: 84,
      views: 2310,
      tags: ["Dashboard", "Recharts", "Node.js", "MongoDB"],
      images: [
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=800&fit=crop",
      ],
    },
    {
      title: "DevNotes Markdown Wiki",
      description: "A personal knowledge base for developers to write, organize, and search technical notes. Supports markdown content, tags, and quick filtering for daily engineering workflows.",
      thumbnail: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=1200&h=800&fit=crop",
      source: "https://github.com/alexmorgan-dev/devnotes-markdown-wiki",
      likes: 73,
      views: 1980,
      tags: ["Markdown", "React", "UX", "Knowledge Base"],
      images: [
        "https://images.unsplash.com/photo-1517842645767-c639042777db?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&h=800&fit=crop",
      ],
    },
    {
      title: "API Monitor & Uptime Tracker",
      description: "A lightweight monitoring tool that tracks API health checks, response times, and incident history. Designed to give small teams clear visibility into service reliability.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
      source: "https://github.com/alexmorgan-dev/api-monitor-tracker",
      likes: 65,
      views: 1740,
      tags: ["Monitoring", "Charts", "Express", "TypeScript"],
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
      ],
    },
  ];

  for (const project of projects) {
    await prisma.projects.create({
      data: {
        title: project.title,
        description: project.description,
        thumbnail: project.thumbnail,
        source: project.source,
        likes: project.likes,
        views: project.views,
        usersId: user.id,
        tags: {
          create: project.tags.map((tagName) => ({ tagName })),
        },
        ImagesList: {
          create: project.images.map((url) => ({ url })),
        },
      },
    });
  }

  await prisma.testimonials.createMany({
    data: [
      {
        name: "Sarah Johnson",
        position: "Product Manager at NovaTech",
        profile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
        feedback: "Alex consistently delivered high-quality features ahead of schedule. His ability to break down complex problems and communicate clearly made a huge difference for our team.",
        usersId: user.id,
      },
      {
        name: "Michael Chen",
        position: "Engineering Lead at BrightWave",
        profile: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
        feedback: "A reliable full-stack engineer with strong product instincts. Alex improved our frontend architecture and helped us ship a much faster, more stable application.",
        usersId: user.id,
      },
      {
        name: "Emily Rodriguez",
        position: "UI/UX Designer",
        profile: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
        feedback: "Working with Alex was smooth from start to finish. He translated designs into polished interfaces with great attention to detail and responsiveness.",
        usersId: user.id,
      },
      {
        name: "David Park",
        position: "Founder, StartupX",
        profile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
        feedback: "Alex brought structure and speed to our product development. He took ownership, suggested smart improvements, and delivered a solid end-to-end solution.",
        usersId: user.id,
      },
    ],
  });

  console.log(`Created demo USER: ${DEMO_USER.email} / ${DEMO_USER.password}`);
  return user.id;
}

async function createDemoAdmin(defaultThemeId) {
  const existing = await prisma.users.findUnique({
    where: { email: DEMO_ADMIN.email },
  });
  if (existing) {
    console.log(`Demo ADMIN already exists: ${DEMO_ADMIN.email}`);
    return existing.id;
  }

  const hashedPassword = await bcrypt.hash(DEMO_ADMIN.password, 10);
  const admin = await prisma.users.create({
    data: {
      name: DEMO_ADMIN.name,
      email: DEMO_ADMIN.email,
      password: hashedPassword,
      role: "ADMIN",
      activeTheme: defaultThemeId,
      picture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      resume: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      status: "ACTIVE",
      provider: "email",
    },
  });

  await prisma.bio.create({
    data: {
      bioName: DEMO_ADMIN.name,
      jobTitle: "Platform Administrator",
      bio: "Platform administrator responsible for managing users, content quality, themes, and overall system health across the Folio platform.",
      heroImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=800&fit=crop&crop=face",
      usersId: admin.id,
    },
  });

  await prisma.contacts.create({
    data: {
      github: "https://github.com/folio-admin",
      linkedin: "https://www.linkedin.com/in/folio-admin",
      twitter: "https://x.com/folio_admin",
      youtube: "https://www.youtube.com/@folio-admin",
      usersId: admin.id,
    },
  });

  await prisma.layouts.create({
    data: {
      heroLayout: "1",
      expLayout: "1",
      skillsLayout: "1",
      projectsLayout: "1",
      usersId: admin.id,
    },
  });

  console.log(`Created demo ADMIN: ${DEMO_ADMIN.email} / ${DEMO_ADMIN.password}`);
  return admin.id;
}

async function seed() {
  console.log("Seeding database...");
  const defaultThemeId = await ensureThemes();
  await createDemoUser(defaultThemeId);
  await createDemoAdmin(defaultThemeId);
  console.log("Seeding complete!");
}

seed()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
