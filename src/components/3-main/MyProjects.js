const repoImage = (repo) =>
  `https://opengraph.githubassets.com/1/hassenkhrouf/${repo}`;

export const projects = [
  {
    title: "Job Board",
    category: "react",
    description:
      "SEO-first job board built with Next.js, PostgreSQL and Prisma, with an admin dashboard and AI-assisted job importing.",
    image: repoImage("job-board"),
    demo: "https://job-board-delta-six.vercel.app",
    repo: "https://github.com/hassenkhrouf/job-board",
  },
  {
    title: "Banking System",
    category: "angular",
    description:
      "Full-stack banking app with JWT auth, accounts, deposits, transfers and transaction history (Angular + Spring Boot + PostgreSQL).",
    image: repoImage("banking-system"),
    demo: "https://banking-system-weld.vercel.app",
    repo: "https://github.com/hassenkhrouf/banking-system",
  },
  {
    title: "React Admin Dashboard",
    category: "react",
    description:
      "Admin dashboard built with Vite, Material UI and Nivo charts, with dark mode, data tables and responsive layout.",
    image: repoImage("React-Admin-Dashboard"),
    demo: "https://react-admin-dashboard-seven-psi.vercel.app",
    repo: "https://github.com/hassenkhrouf/React-Admin-Dashboard",
  },
  {
    title: "Kids Book Explorer",
    category: "angular",
    description:
      "Kid-friendly book reading platform built with Angular standalone components and a Spring Boot API.",
    image: repoImage("kids-book-explorer-frontend"),
    demo: "https://kids-book-explorer-frontend.vercel.app",
    repo: "https://github.com/hassenkhrouf/kids-book-explorer-frontend",
  },
  {
    title: "Shop Art",
    category: "react",
    description:
      "Digital art storefront built with React and Firebase, including an admin dashboard for artworks and orders.",
    image: repoImage("Shop-Art-Project"),
    demo: "https://shop-art-project.vercel.app",
    repo: "https://github.com/hassenkhrouf/Shop-Art-Project",
  },
  {
    title: "Tunisian Cookbook",
    category: "html-css",
    description:
      "Responsive recipe site featuring Tunisian dishes, with Firebase Authentication for login and password reset.",
    image: repoImage("Tunisian-CookBook"),
    demo: "https://tunisian-cookbook.vercel.app",
    repo: "https://github.com/hassenkhrouf/Tunisian-CookBook",
  },
  {
    title: "Breaking Bad Characters",
    category: "javascript",
    description:
      "Character browser built with vanilla JavaScript and Bootstrap, fetching data from a public API.",
    image: repoImage("BREAKING-BAD"),
    demo: "https://breaking-bad-coral.vercel.app",
    repo: "https://github.com/hassenkhrouf/BREAKING-BAD",
  },
  {
    title: "Posts API",
    category: "node-express",
    description:
      "Posts API and interface built with the Next.js App Router, with create, read, update and delete flows.",
    image: repoImage("posts-api-app-nextjs"),
    demo: "https://posts-api-app-nextjs.vercel.app",
    repo: "https://github.com/hassenkhrouf/posts-api-app-nextjs",
  },
];
