import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from "bcryptjs";
import * as dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.DATABASE_URL!;

const firstNames = [
  "Alice", "Charlie", "Diana", "Eve", "Frank", "Grace", "Hank", "Ivy", "Jack", "Kate",
  "Leo", "Mia", "Noah", "Olivia", "Paul", "Quinn", "Rose", "Sam", "Tina", "Uma",
  "Victor", "Wendy", "Xander", "Yara", "Zack", "Aiden", "Bella", "Caleb", "Danielle", "Ethan",
  "Faith", "Gabe", "Hannah", "Isaac", "Julia", "Kyle", "Lily", "Mason", "Nora", "Owen",
  "Piper", "Reed", "Sage", "Theo", "Violet", "Wade", "Zara", "Liam", "Emma", "Lucas",
];

const lastNames = [
  "Williams", "Brown", "Davis", "Miller", "Wilson", "Moore", "Taylor", "Anderson", "Thomas", "Jackson",
  "White", "Harris", "Martin", "Garcia", "Martinez", "Robinson", "Clark", "Rodriguez", "Lewis", "Lee",
  "Walker", "Hall", "Allen", "Young", "King", "Wright", "Scott", "Hill", "Green", "Adams",
];

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomPick<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

async function main() {
  const adapter = new PrismaMariaDb(connectionString);
  const prisma = new PrismaClient({ adapter });

  console.log("Cleaning existing data...");
  await prisma.contentProgress.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.content.deleteMany();
  await prisma.chapter.deleteMany();
  await prisma.course.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const hash = await bcrypt.hash("password123", 10);

  // ── Users ──
  const admin = await prisma.user.create({
    data: { user_name: "Admin User", email: "admin@example.com", password: hash, is_verified: true, is_admin: true },
  });

  const users = [admin];
  for (let i = 0; i < 50; i++) {
    const fi = firstNames[i % firstNames.length];
    const li = lastNames[i % lastNames.length];
    const name = `${fi} ${li}`;
    const email = `${fi.toLowerCase()}.${li.toLowerCase()}@example.com`;
    const user = await prisma.user.create({
      data: { user_name: name, email, password: hash, is_verified: true },
    });
    users.push(user);
  }
  console.log(`Users: ${await prisma.user.count()}`);

  // ── Categories ──
  const catWeb = await prisma.category.create({ data: { name: "Web Development", icon: "code" } });
  const catMobile = await prisma.category.create({ data: { name: "Mobile Development", icon: "smartphone" } });
  const catData = await prisma.category.create({ data: { name: "Data Science", icon: "bar-chart" } });
  const catDesign = await prisma.category.create({ data: { name: "UI/UX Design", icon: "palette" } });
  const catBusiness = await prisma.category.create({ data: { name: "Business", icon: "briefcase" } });
  console.log(`Categories: ${await prisma.category.count()}`);

  // ── Courses ──
  const courseJs = await prisma.course.create({
    data: {
      title: "Full Stack JavaScript",
      price: 99900,
      is_free: false,
      is_published: true,
      description:
        "Master JavaScript from front to back in this comprehensive full-stack bootcamp.\n\n" +
        "You'll learn Node.js, Express, React, MongoDB, and modern deployment strategies. Build 5 real-world projects " +
        "including a real-time chat app, an e-commerce API, and a full-stack dashboard. By the end you'll be confident " +
        "shipping production apps from idea to deployment.\n\n" +
        "Includes: 42 hours of video, 200+ coding challenges, 5 portfolio projects, certificate of completion.",
      introduction_vid: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail_img: "/images/courses/fullstack-js.svg",
      resource: "/resources/fullstack-js-curriculum.pdf",
      category_id: catWeb.id,
    },
  });

  const courseReact = await prisma.course.create({
    data: {
      title: "React for Beginners",
      price: 0,
      is_free: true,
      is_published: true,
      description:
        "Start your React journey here — no prior React experience needed.\n\n" +
        "Learn components, JSX, props, state, hooks, effects, context, and routing. Build a todo app, a weather dashboard, " +
        "and a social media feed. Each module ends with a mini-project to cement your skills.\n\n" +
        "Includes: 18 hours of video, 80+ exercises, 3 mini-projects, community access.",
      introduction_vid: "https://www.youtube.com/embed/Ke90Tje7VS0",
      thumbnail_img: "/images/courses/react-beginners.svg",
      resource: "/resources/react-cheatsheet.pdf",
      category_id: catWeb.id,
    },
  });

  const courseIOS = await prisma.course.create({
    data: {
      title: "iOS Development with Swift",
      price: 149900,
      is_free: false,
      is_published: true,
      description:
        "Build beautiful, production-ready iOS apps from scratch.\n\n" +
        "Cover Swift fundamentals, UIKit, Auto Layout, navigation patterns, networking, Core Data, and App Store submission. " +
        "You'll build a food delivery app, a fitness tracker, and a note-taking app with iCloud sync.\n\n" +
        "Includes: 55 hours of video, 150+ challenges, 3 portfolio apps, App Store publishing guide.",
      introduction_vid: "https://www.youtube.com/embed/Ulp1Kimblg0",
      thumbnail_img: "/images/courses/ios-swift.svg",
      resource: "/resources/swift-style-guide.pdf",
      category_id: catMobile.id,
    },
  });

  const coursePython = await prisma.course.create({
    data: {
      title: "Python for Data Science",
      price: 129900,
      is_free: false,
      is_published: true,
      description:
        "Transform data into insights with Python.\n\n" +
        "Master NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn. Work with real datasets — from CSV files to SQL databases. " +
        "Build predictive models, create stunning visualizations, and communicate findings like a pro.\n\n" +
        "Includes: 38 hours of video, 120+ notebooks, 4 real-world projects, Jupyter shortcut guide.",
      introduction_vid: "https://www.youtube.com/embed/r-uOLxNrNk8",
      thumbnail_img: "/images/courses/python-data.svg",
      resource: "/resources/data-science-cheatsheet.pdf",
      category_id: catData.id,
    },
  });

  const courseDesign = await prisma.course.create({
    data: {
      title: "UI/UX Design Fundamentals",
      price: 79900,
      is_free: false,
      is_published: true,
      description:
        "Design digital products people love.\n\n" +
        "Learn design thinking, user research, wireframing, high-fidelity mockups in Figma, prototyping, and usability testing. " +
        "Design a travel app, a fitness dashboard, and a food delivery service from concept to clickable prototype.\n\n" +
        "Includes: 28 hours of video, 50+ design exercises, 3 portfolio projects, Figma community files.",
      introduction_vid: "https://www.youtube.com/embed/c9Wg6Cb_YlU",
      thumbnail_img: "/images/courses/uiux-design.svg",
      resource: "/resources/ux-research-template.pdf",
      category_id: catDesign.id,
    },
  });

  const courseMarketing = await prisma.course.create({
    data: {
      title: "Digital Marketing 101",
      price: 0,
      is_free: true,
      is_published: true,
      description:
        "Kickstart your digital marketing career — completely free.\n\n" +
        "Learn SEO, content marketing, social media strategy, email campaigns, Google Ads, and analytics. " +
        "Build a marketing plan for a real business as your capstone project.\n\n" +
        "Includes: 15 hours of video, 40+ templates, certificate of completion, lifetime access.",
      introduction_vid: "https://www.youtube.com/embed/nU-II7BWKwI",
      thumbnail_img: "/images/courses/digital-marketing.svg",
      resource: "/resources/marketing-plan-template.pdf",
      category_id: catBusiness.id,
    },
  });

  const courses = [courseJs, courseReact, courseIOS, coursePython, courseDesign, courseMarketing];
  console.log(`Courses: ${await prisma.course.count()}`);

  // ── Chapters ──
  const chapterConfigs: { title: string; position: number; course_id: string }[] = [
    // Full Stack JavaScript
    { title: "JavaScript Fundamentals", position: 1, course_id: courseJs.id },
    { title: "Async JavaScript & APIs", position: 2, course_id: courseJs.id },
    { title: "Node.js & Express", position: 3, course_id: courseJs.id },
    { title: "React & State Management", position: 4, course_id: courseJs.id },
    { title: "Databases & MongoDB", position: 5, course_id: courseJs.id },
    { title: "Testing & Deployment", position: 6, course_id: courseJs.id },
    // React for Beginners
    { title: "JSX & Components", position: 1, course_id: courseReact.id },
    { title: "Props & State", position: 2, course_id: courseReact.id },
    { title: "Hooks in Depth", position: 3, course_id: courseReact.id },
    { title: "React Router & Forms", position: 4, course_id: courseReact.id },
    // iOS Development
    { title: "Swift Basics", position: 1, course_id: courseIOS.id },
    { title: "UIKit & Layout", position: 2, course_id: courseIOS.id },
    { title: "Navigation & Data Flow", position: 3, course_id: courseIOS.id },
    { title: "Networking & Persistence", position: 4, course_id: courseIOS.id },
    { title: "App Store Submission", position: 5, course_id: courseIOS.id },
    // Python for Data Science
    { title: "Python Fundamentals", position: 1, course_id: coursePython.id },
    { title: "NumPy & Vectorization", position: 2, course_id: coursePython.id },
    { title: "Pandas for Data Wrangling", position: 3, course_id: coursePython.id },
    { title: "Data Visualization", position: 4, course_id: coursePython.id },
    { title: "Intro to Machine Learning", position: 5, course_id: coursePython.id },
    // UI/UX Design
    { title: "Design Thinking & Research", position: 1, course_id: courseDesign.id },
    { title: "Wireframing & Information Architecture", position: 2, course_id: courseDesign.id },
    { title: "Visual Design & Figma", position: 3, course_id: courseDesign.id },
    { title: "Prototyping & User Testing", position: 4, course_id: courseDesign.id },
    // Digital Marketing
    { title: "Marketing Foundations", position: 1, course_id: courseMarketing.id },
    { title: "Content & Social Media", position: 2, course_id: courseMarketing.id },
    { title: "SEO & Paid Advertising", position: 3, course_id: courseMarketing.id },
    { title: "Analytics & Optimization", position: 4, course_id: courseMarketing.id },
  ];

  const chapters = await Promise.all(
    chapterConfigs.map((ch) => prisma.chapter.create({ data: ch })),
  );
  console.log(`Chapters: ${await prisma.chapter.count()}`);

  // ── Content ──
  const contentData: {
    title: string;
    description: string;
    content_vid: string;
    position: number;
    is_published: boolean;
    chapter_id: string;
  }[] = [];

  const videoTopics: Record<string, string[]> = {
    "JavaScript Fundamentals": ["Variables & Data Types", "Functions & Scope", "Objects & Arrays"],
    "Async JavaScript & APIs": ["Callbacks & Promises", "Async/Await", "Fetch API & AJAX"],
    "Node.js & Express": ["Setting Up Express", "RESTful Routes", "Middleware & Auth"],
    "React & State Management": ["Component Design", "useState & useReducer", "Context API"],
    "Databases & MongoDB": ["Schema Design", "CRUD Operations", "Aggregation Pipeline"],
    "Testing & Deployment": ["Unit Testing with Jest", "Integration Tests", "CI/CD Pipeline"],
    "JSX & Components": ["Your First Component", "JSX Syntax Deep Dive", "Component Composition"],
    "Props & State": ["Passing Props", "State Management", "Lifting State Up"],
    "Hooks in Depth": ["useEffect & Side Effects", "Custom Hooks", "useRef & useMemo"],
    "React Router & Forms": ["Setting Up Routes", "Form Handling", "Validation"],
    "Swift Basics": ["Variables & Constants", "Optionals & Safety", "Functions & Closures"],
    "UIKit & Layout": ["Views & Frames", "Auto Layout", "Stack Views"],
    "Navigation & Data Flow": ["Navigation Controller", "Tab Bar Controller", "Passing Data"],
    "Networking & Persistence": ["URLSession", "Codable & JSON", "Core Data Basics"],
    "App Store Submission": ["Certificates & Profiles", "App Store Connect", "Review Guidelines"],
    "Python Fundamentals": ["Lists & Dicts", "Loops & Comprehensions", "Functions & Modules"],
    "NumPy & Vectorization": ["Arrays & Reshaping", "Broadcasting", "Linear Algebra"],
    "Pandas for Data Wrangling": ["DataFrames Basics", "Grouping & Aggregation", "Merging Datasets"],
    "Data Visualization": ["Matplotlib Basics", "Seaborn for Stats", "Interactive Charts"],
    "Intro to Machine Learning": ["Supervised Learning", "Train/Test Split", "Model Evaluation"],
    "Design Thinking & Research": ["Empathy Mapping", "User Interviews", "Problem Statements"],
    "Wireframing & Information Architecture": ["Sketching Ideas", "Low-Fi Wireframes", "Sitemaps"],
    "Visual Design & Figma": ["Color & Typography", "Auto Layout in Figma", "Design Systems"],
    "Prototyping & User Testing": ["Clickable Prototypes", "Usability Testing", "Iterating"],
    "Marketing Foundations": ["Target Audience", "Value Proposition", "Marketing Channels"],
    "Content & Social Media": ["Content Strategy", "Social Media Calendar", "Viral Tactics"],
    "SEO & Paid Advertising": ["Keyword Research", "Google Ads Setup", "Ad Copywriting"],
    "Analytics & Optimization": ["Google Analytics", "Conversion Tracking", "A/B Testing"],
  };

  function contentVidSlug(chapterTitle: string, part: number): string {
    const slug = chapterTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    return `${slug}-part-${part}`;
  }

  for (const ch of chapters) {
    const topics = videoTopics[ch.title] ?? [`${ch.title} Overview`, `${ch.title} Deep Dive`, `${ch.title} Practice`];
    for (let i = 0; i < topics.length; i++) {
      contentData.push({
        title: topics[i],
        description: `In this lesson we explore ${topics[i].toLowerCase()}. You'll learn through hands-on examples and practical exercises designed to build real skills.`,
        content_vid: `https://www.youtube.com/embed/${contentVidSlug(ch.title, i + 1)}`,
        position: i + 1,
        is_published: true,
        chapter_id: ch.id,
      });
    }
  }

  const contents = await Promise.all(
    contentData.map((c) => prisma.content.create({ data: c })),
  );
  console.log(`Content items: ${await prisma.content.count()}`);

  // ── Transactions (enrollments) ──
  const studentUsers = users.slice(1);
  const transactionCodes: string[] = [];
  let trxCounter = 1;

  for (const user of studentUsers) {
    const numCourses = randomInt(0, 4);
    const shuffled = [...courses].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, numCourses);

    for (const course of selected) {
      const code = `TRX-${String(trxCounter).padStart(4, "0")}`;
      transactionCodes.push(code);
      await prisma.transaction.create({
        data: {
          code,
          is_checkout: true,
          user_id: user.id,
          course_id: course.id,
        },
      });
      trxCounter++;
    }
  }
  console.log(`Transactions: ${await prisma.transaction.count()}`);

  // ── Content Progress ──
  const courseChapters = new Map<string, typeof chapters>();
  for (const course of courses) {
    courseChapters.set(
      course.id,
      chapters.filter((ch) => ch.course_id === course.id),
    );
  }

  const chapterContents = new Map<string, typeof contents>();
  for (const ch of chapters) {
    chapterContents.set(
      ch.id,
      contents.filter((c) => c.chapter_id === ch.id),
    );
  }

  let progressCount = 0;
  const transactions = await prisma.transaction.findMany();

  for (const tx of transactions) {
    if (Math.random() > 0.6) continue;

    const tChapters = courseChapters.get(tx.course_id) ?? [];

    for (const ch of tChapters) {
      if (Math.random() > 0.5) continue;
      const chContents = chapterContents.get(ch.id) ?? [];

      for (const content of chContents) {
        if (Math.random() > 0.4) continue;
        await prisma.contentProgress.create({
          data: {
            user_id: tx.user_id,
            course_id: tx.course_id,
            content_id: content.id,
          },
        });
        progressCount++;
      }
    }
  }
  console.log(`Content progress: ${progressCount}`);

  console.log("\n✓ Seed completed successfully");
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
