export const projects = [
  {
    id: "chronox",
    slug: "chronox",
    aliases: ["chronox-watches"],
    number: "01",
    title: "ChronoX Watches",
    category: "Full-Stack E-Commerce",
    role: "Full Stack Developer",
    shortDescription: "A full-stack luxury watch e-commerce platform with catalog browsing, persistent cart sessions, and Razorpay payment integration.",
    image: "/project-chronox.jpg",
    about: "ChronoX is a full-stack luxury watch e-commerce application built with Node.js, Express, MongoDB, and EJS. Engineered with an MVC architecture, it provides an end-to-end shopping experience from product discovery and cart management to checkout, payment verification, and order fulfillment.",
    keyFeatures: [
      "Curated luxury watch catalog with filtering by brand, mechanism, and price range.",
      "Persistent user cart with real-time stock validation and coupon discounts.",
      "Integrated Razorpay payment gateway with server-side signature verification.",
      "Customer account authentication with Google OAuth 2.0 and session management.",
      "Admin control dashboard for product inventory, order tracking, and sales management."
    ],
    myContribution: [
      "Engineered the complete Node.js & Express server following the MVC design pattern.",
      "Designed and optimized MongoDB schemas with Mongoose for products, orders, carts, and users.",
      "Implemented authentication using Passport.js with Google OAuth 2.0 and bcrypt password hashing.",
      "Integrated the Razorpay payment API with backend signature validation for secure checkout.",
      "Configured Cloudinary CDN for cloud media storage and optimized image delivery.",
      "Deployed and configured the production application on Render and MongoDB Atlas."
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "JavaScript (ES6+)",
      "Passport.js",
      "Razorpay",
      "Cloudinary"
    ],
    liveUrl: "https://chronox-watches.onrender.com",
    githubUrl: "https://github.com/deepu964/ChronoX-Watches"
  },
  {
    id: "sedx",
    slug: "sedx",
    aliases: ["sedex-b2b", "sedex"],
    number: "02",
    title: "Sedx B2B Partner Portal",
    category: "B2B Partner Portal",
    role: "Frontend Implementation Engineer",
    shortDescription: "An enterprise B2B partner portal for freight booking, automated recurring shipment schedules, and real-time fleet corridor tracking.",
    image: "/sedx-dashboard.jpg",
    about: "Sedx is a B2B transportation and logistics management platform developed for high-volume enterprise cargo operations. My work focused specifically on the B2B Client Partner Portal, implementing client-facing workflows for recurring cargo schedules, dispatch rescheduling negotiations, and live corridor map telemetry.",
    keyFeatures: [
      "B2B self-service cargo booking with cargo specifications and pickup/dropoff requirements.",
      "Recurring booking engine creating structured master schedules with independent daily occurrences.",
      "B2B rescheduling negotiation flow allowing clients to request delivery window modifications.",
      "Real-time fleet corridor tracking using Leaflet GIS maps and live WebSocket telemetry.",
      "Company-level tenant isolation ensuring client privacy and data boundaries."
    ],
    myContribution: [
      "Implemented core B2B portal modules (HIRE-013, HIRE-014, HIRE-015) in coordination with backend engineers.",
      "Engineered the client-side rescheduling request state machine with explicit backend validation.",
      "Built the recurring booking UI supporting master schedules and individual occurrence status management.",
      "Integrated real-time Leaflet corridor map tracking and fixed API telemetry contract routes.",
      "Enforced tenant data isolation in frontend views, ensuring company-level data privacy.",
      "Wrote unit and integration tests with Vitest to guarantee deterministic order status transitions."
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Leaflet GIS",
      "Socket.IO",
      "REST APIs",
      "Vitest"
    ],
    liveUrl: null, // Internal enterprise system
    githubUrl: "https://github.com/Buildathon-HireD-Brototype-2026/SEDx"
  },
  {
    id: "collabs",
    slug: "collabs",
    aliases: ["collab-s"],
    number: "03",
    title: "CollabS",
    category: "Real-Time Collaboration",
    role: "Frontend Developer",
    shortDescription: "A multi-role team workspace featuring live MQTT audio voice notes, in-browser docx/markdown PRD parsing, and visual asset reviews.",
    image: "/collabs-admin-cover.jpg",
    about: "CollabS is a real-time team collaboration platform engineered to connect product managers, developers, and QA engineers in a centralized environment. It eliminates tool fragmentation by combining live audio/text communication with native browser document parsing and design asset management.",
    keyFeatures: [
      "Role-gated workspaces tailored for Admin, B2B Client, Backend Engineer, Driver, and QA roles.",
      "Real-time audio voice notes and instant text messaging powered by HiveMQ MQTT brokers.",
      "Native in-browser PRD document viewer supporting Word (.docx) and Markdown (.md) formats without server roundtrips.",
      "Visual design asset gallery with Cloudinary CDN sync, lightbox inspection, and reference categorizations.",
      "Cross-tab synchronization using the browser BroadcastChannel API."
    ],
    myContribution: [
      "Developed the role-based state machine and navigation system in React 19.",
      "Integrated MQTT communication using paho-mqtt connecting to HiveMQ message brokers.",
      "Integrated Mammoth.js and Marked.js to parse and format uploaded PRD files client-side.",
      "Designed the Cloudinary asset upload workflow and fullscreen reference lightbox.",
      "Implemented low-latency audio playback and recording for instant team voice memos."
    ],
    technologies: [
      "React 19",
      "Vite",
      "Paho MQTT",
      "WebSockets",
      "Mammoth.js",
      "Marked.js",
      "Cloudinary",
      "Tailwind CSS"
    ],
    liveUrl: "https://collab-s.vercel.app/",
    githubUrl: "https://github.com/deepu964/CollabS"
  },
  {
    id: "smart-money",
    slug: "smart-money-manager",
    aliases: ["smart-money"],
    number: "04",
    title: "Smart Money Manager",
    category: "Personal Finance",
    role: "Full Stack Developer",
    shortDescription: "A personal finance web application with automatic 50/30/20 budget allocations, expense tracking, and dynamic spending insights.",
    image: "/smart-money-home.jpg",
    about: "Smart Money Manager is a modern personal finance and expense analytics web application built with React 19, Node.js, Express, and Firebase. It provides an intuitive 50/30/20 budgeting system (50% Needs, 30% Wants, 20% Savings) to give users transparent visibility into daily spending and cashflow trends.",
    keyFeatures: [
      "Automated 50/30/20 budgeting framework calculating Needs, Wants, and Savings targets from monthly income.",
      "Fast transaction logging with category tagging (food, utilities, transit, entertainment).",
      "Personalized financial analytics displaying savings trajectories and spending warning thresholds.",
      "Secure cloud user authentication and session management via Firebase Authentication.",
      "Mobile-first responsive interface designed for fast daily expense logging."
    ],
    myContribution: [
      "Architected the React 19 frontend application utilizing a feature-layered directory structure.",
      "Implemented the 50/30/20 budgeting calculation engine and real-time cashflow analytics.",
      "Integrated Firebase Authentication with protected routes and persistent user sessions.",
      "Created responsive visual budgeting progress bars and financial health indicators.",
      "Designed the transaction data models and RESTful API endpoints in Node.js and Express."
    ],
    technologies: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Auth",
      "Tailwind CSS",
      "Vite"
    ],
    liveUrl: "https://smart-money-management-nine.vercel.app/",
    githubUrl: "https://github.com/deepu964/Smart-Money-Management"
  }
];
