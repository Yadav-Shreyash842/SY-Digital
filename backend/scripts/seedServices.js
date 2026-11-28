require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const mongoose = require("mongoose");
const connectDB = require("../src/database/connection");
const seedAdmin = require("./seedAdmin");
const Service = require("../src/models/Service");

const services = [
  {
    title: "Web Development",
    slug: "web-development",
    shortDescription: "Scalable, performant web applications built with cutting-edge technologies and best practices.",
    description: "SY Digital delivers enterprise-grade web development tailored to your strategic vision. From complex SaaS architectures to high-converting web applications, our engineering team adheres to modern clean-code standards, rapid deployment pipelines, and bulletproof security protocols.",
    category: "Web Development",
    price: 0,
    duration: "4-12 weeks",
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    features: ["Custom Web Applications", "API Integration", "Performance Optimization", "Cloud Deployment", "Maintenance & Support"],
    isFeatured: true,
    status: "published",
  },
  {
    title: "UI/UX Design",
    slug: "ui-ux-design",
    shortDescription: "Beautiful, intuitive interfaces that delight users and drive conversions across every touchpoint.",
    description: "SY Digital creates user-centered design solutions that bridge the gap between business objectives and user needs. Our design team combines research-driven insights with pixel-perfect execution to deliver interfaces that are both visually stunning and effortlessly functional.",
    category: "UI/UX Design",
    price: 0,
    duration: "2-6 weeks",
    technologies: ["Figma", "Design Tokens", "Storybook", "Prototyping", "User Testing", "Design Systems"],
    features: ["User Research", "Wireframing & Prototyping", "Visual Design", "Design Systems", "Usability Testing"],
    isFeatured: true,
    status: "published",
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    shortDescription: "Data-driven strategies that amplify your brand and accelerate growth across all channels.",
    description: "SY Digital combines creative strategy with data analytics to deliver marketing campaigns that generate real, measurable results. From search engine dominance to social media engagement, our team engineers growth funnels designed to maximize ROI at every touchpoint.",
    category: "Digital Marketing",
    price: 0,
    duration: "Ongoing",
    technologies: ["Google Analytics", "SEMrush", "HubSpot", "Meta Ads", "Mailchimp", "Hotjar"],
    features: ["SEO & Content Strategy", "Paid Advertising", "Social Media Management", "Analytics & Reporting", "Conversion Optimization"],
    isFeatured: true,
    status: "published",
  },
];

async function seed() {
  try {
    await connectDB();

    const admin = await seedAdmin();

    for (const data of services) {
      const { slug, ...rest } = data;

      const result = await Service.findOneAndUpdate(
        { slug },
        { ...rest, slug, createdBy: admin._id },
        { upsert: true, returnDocument: "after", runValidators: true }
      );

      console.log(`Seeded Service: ${result.title} (${slug})`);
    }

    // Remove old dummy sample projects if present
    const Project = require("../src/models/Project");
    const dummySlugs = [
      "nextgen-ecommerce",
      "saas-analytics-dashboard",
      "fintech-digital-banking",
    ];
    const deleted = await Project.deleteMany({ slug: { $in: dummySlugs } });
    if (deleted.deletedCount > 0) {
      console.log(`Removed ${deleted.deletedCount} dummy project(s).`);
    }

    // Seed real featured projects
    const featuredProjects = [
      {
        title: "Gujaratmitra",
        tagline: "Flagship Digital News & Regional Media Publishing Platform",
        slug: "gujaratmitra",
        shortDescription:
          "Large-scale live digital news and media publishing platform engineered for massive daily readership, rapid article delivery, and regional news coverage.",
        description:
          "Gujaratmitra (gujaratmitra.in) is a massive, production digital media and news publishing platform engineered for scale, speed, and editorial reliability. Serving real-time regional and national news coverage with structured content categories, responsive reading experiences, and high-availability web architecture.",
        challenge:
          "Delivering a massive volume of daily regional and breaking news articles to high-concurrency readers with fast load times, clear editorial hierarchy, and seamless mobile-first readability.",
        solution:
          "Engineered a scalable, SEO-first publishing platform with structured edition and category navigation, high-availability delivery, and a responsive interface tailored for mass readership.",
        category: "Enterprise Web Platform",
        clientName: "Gujaratmitra",
        role: "Lead Full-Stack Developer",
        technologies: [
          "Web Platform",
          "Responsive UI",
          "SEO Architecture",
          "High Availability",
          "Media Publishing",
        ],
        highlights: [
          "Flagship production digital news & publishing platform live at gujaratmitra.in",
          "Built for massive daily readership, rapid article discovery, and multi-device responsiveness",
          "Structured editorial sections and SEO-optimized content delivery across desktop and mobile",
        ],
        features: [
          {
            title: "Live News Publishing",
            description: "High-frequency regional and national news delivery at scale",
            category: "Editorial",
          },
          {
            title: "Responsive Reader UI",
            description: "Clean reading experience optimized for mobile, tablet, and desktop",
            category: "UI/UX",
          },
          {
            title: "SEO & Speed Optimization",
            description: "Structured content pages engineered for rapid indexing and fast loads",
            category: "Architecture",
          },
          {
            title: "Category & Edition Discovery",
            description: "Organized navigation across breaking news, regional editions, and top stories",
            category: "Discovery",
          },
        ],
        metrics: [
          { label: "Status", value: "Live Production" },
          { label: "Spotlight", value: "Main Featured" },
          { label: "Domain", value: "gujaratmitra.in" },
          { label: "Scale", value: "High Traffic" },
        ],
        architecture: {
          frontend: ["Responsive Web UI", "SEO Structured Markup", "Fast Asset Delivery"],
          backend: ["High-Availability Publishing Platform", "Media & Content Delivery"],
          modules: ["Live News Feed", "Regional Editions", "Article Reader", "Category Portals"],
        },
        images: [],
        liveUrl: "https://gujaratmitra.in/",
        isFeatured: true,
        isMainFeatured: true,
        featuredOrder: 1,
        status: "published",
        createdBy: admin._id,
      },
      {
        title: "TheUnitySafar",
        tagline: "Statue of Unity Online Ticket Booking, Tour Packages & Ekta Nagar Travel Platform",
        slug: "theunitysafar",
        shortDescription:
          "Full-stack Next.js travel and ticket booking platform for Ekta Nagar & Statue of Unity featuring 1-day/multi-day passes, 20+ attractions, tour packages, cart checkout, and booking lookup.",
        description:
          "TheUnitySafar (theunitysafar.com) is a full-stack online travel and attraction ticket booking platform designed for visitors exploring Ekta Nagar and the Statue of Unity in Gujarat. Built with Next.js, React.js, Tailwind CSS, Node.js, Next.js API Routes, Supabase, PostgreSQL, and an online payment gateway, the platform streamlines trip planning from attraction discovery to reservation checkout.\n\nTravellers can browse 20+ venues and attractions, compare 1-day and multi-day tour packages, select visit dates and ticket holders, manage passes in a shopping cart, complete online payments, and retrieve reservations anytime via the self-service Find Booking portal.",
        challenge:
          "Simplifying multi-attraction discovery, 1-day vs. multi-day pass configuration, visit-date scheduling, and reliable online checkout for thousands of Statue of Unity and Ekta Nagar visitors.",
        solution:
          "Engineered a fast, SEO-optimized Next.js and Tailwind CSS web platform powered by Next.js API Routes, Supabase/PostgreSQL storage, an interactive cart and booking widget, and integrated online payment processing.",
        category: "Web App",
        clientName: "Rishi",
        role: "Full-Stack Developer",
        technologies: [
          "Next.js",
          "React.js",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "Responsive Design",
          "Node.js",
          "Next.js API Routes",
          "Supabase",
          "PostgreSQL",
          "Online Payment Gateway",
        ],
        highlights: [
          "Built a production Next.js & PostgreSQL travel booking platform live at theunitysafar.com for Ekta Nagar & Statue of Unity visitors",
          "Implemented 1-Day and Multi-Day ticket booking flows with visit-date selection, ticket-holder configuration, and cart checkout (/tickets, /cart)",
          "Engineered attraction discovery (/attractions), tour packages (/packages), trip planning (/plan-your-visit), and booking lookup (/find-booking)",
          "Integrated Supabase/PostgreSQL persistence with Next.js API Routes and an online payment gateway for end-to-end bookings",
        ],
        features: [
          {
            title: "1-Day & Multi-Day Ticketing",
            description: "Interactive visit date, ticket-holder count, and pass category booking flow",
            category: "Booking",
          },
          {
            title: "20+ Attractions Explorer",
            description: "Detailed guides and ticket options for Statue of Unity and Ekta Nagar venues",
            category: "Discovery",
          },
          {
            title: "Curated Tour Packages",
            description: "Bundled sightseeing itineraries and stay options for families and groups",
            category: "Packages",
          },
          {
            title: "Cart & Online Payments",
            description: "Multi-ticket shopping cart integrated with a secure online payment gateway",
            category: "Checkout",
          },
          {
            title: "Find Booking Lookup",
            description: "Instant reservation status and booking confirmation retrieval (/find-booking)",
            category: "Self-Service",
          },
          {
            title: "Plan Your Visit & FAQs",
            description: "Categorized visiting timings, rules, cancellation policy, and travel guidance",
            category: "Guidance",
          },
        ],
        metrics: [
          { label: "Status", value: "Live Production" },
          { label: "Coverage", value: "20+ Attractions" },
          { label: "Backend", value: "Next.js + Supabase" },
          { label: "Domain", value: "theunitysafar.com" },
        ],
        architecture: {
          frontend: [
            "Next.js",
            "React.js",
            "JavaScript",
            "Tailwind CSS",
            "HTML5 & CSS3",
            "Responsive Design",
          ],
          backend: [
            "Node.js",
            "Next.js API Routes",
            "Supabase",
            "PostgreSQL",
            "Online Payment Gateway",
          ],
          modules: [
            "/ (Quick Booking Widget)",
            "/attractions",
            "/packages",
            "/tickets",
            "/plan-your-visit",
            "/find-booking",
            "/cart",
            "/faq",
          ],
        },
        liveUrl: "https://theunitysafar.com/",
        isFeatured: true,
        isMainFeatured: false,
        featuredOrder: 2,
        status: "published",
        createdBy: admin._id,
      },
      {
        title: "Quick Chat App",
        tagline: "Real-Time Messaging & WebRTC Audio/Video Calling Platform",
        slug: "quick-chat-app",
        shortDescription:
          "Full-stack real-time messaging and WebRTC audio/video calling app with JWT auth, Socket.IO instant chat, image sharing, read receipts, and glassmorphism dark UI.",
        description:
          "Quick Chat App (CHAT-APP) is a full-stack real-time communication platform built with React 19, Vite 7, Tailwind CSS 4, Node.js, Express 5, MongoDB, Socket.IO, and WebRTC. It supports JWT-based user authentication, instant bidirectional messaging, Cloudinary-powered image sharing, live online/offline presence, message seen/unseen read receipts, user search & profile management, and peer-to-peer WebRTC audio and video calling with ICE candidate exchange and call controls.",
        challenge:
          "Delivering sub-second real-time messaging alongside reliable peer-to-peer WebRTC audio and video call signaling, live presence tracking, and instant read-receipt synchronization.",
        solution:
          "Built an event-driven Socket.IO messaging and WebRTC signaling server paired with MongoDB persistence, Cloudinary media uploads, JWT-protected Express 5 REST APIs, and a responsive dark glassmorphism React 19 UI.",
        category: "Full-Stack Real-Time App",
        clientName: "Yadav Shreyash",
        role: "Full-Stack Developer",
        technologies: [
          "React 19",
          "Vite 7",
          "Tailwind CSS 4",
          "Socket.IO",
          "WebRTC",
          "Node.js",
          "Express 5",
          "MongoDB",
          "Mongoose",
          "JWT",
          "bcryptjs",
          "Cloudinary",
          "Axios",
          "React Router 7",
        ],
        highlights: [
          "JWT authentication with bcryptjs password hashing and protected REST endpoints (/signup, /login, /check, /update-profile)",
          "Real-time Socket.IO messaging, online/offline status tracking, seen/unseen read receipts, and Cloudinary image sharing",
          "Peer-to-peer WebRTC audio & video calling with incoming call alerts, ICE candidate exchange, mute, and camera toggle",
          "Responsive dark glassmorphism UI with React 19, Tailwind CSS 4, and React Hot Toast notifications",
        ],
        features: [
          {
            title: "JWT Authentication",
            description: "Secure registration, login, session verification, and bcryptjs hashing",
            category: "Security",
          },
          {
            title: "Real-Time Messaging",
            description: "Instant chat delivery and live UI updates over Socket.IO",
            category: "Core",
          },
          {
            title: "WebRTC Audio & Video Calls",
            description: "Peer-to-peer calling with mute, camera toggle, and end-call controls",
            category: "Calling",
          },
          {
            title: "ICE Candidate Signaling",
            description: "Low-latency Socket.IO signaling for incoming calls and ICE exchange",
            category: "Calling",
          },
          {
            title: "Image Sharing",
            description: "In-chat image uploads hosted seamlessly via Cloudinary",
            category: "Media",
          },
          {
            title: "Read Receipts & Presence",
            description: "Live online/offline status and seen/unseen message tracking",
            category: "Core",
          },
          {
            title: "User Search & Profiles",
            description: "Filter contacts in real time and update bio, name, and avatar",
            category: "Core",
          },
          {
            title: "Glassmorphism Dark UI",
            description: "Responsive React 19 + Tailwind CSS 4 interface across all devices",
            category: "UI/UX",
          },
        ],
        metrics: [
          { label: "Frontend", value: "React 19 + Vite 7" },
          { label: "Real-Time", value: "Socket.IO + WebRTC" },
          { label: "Backend", value: "Express 5 + MongoDB" },
          { label: "Media", value: "Cloudinary CDN" },
        ],
        architecture: {
          frontend: [
            "React 19.1.0",
            "Vite 7.0",
            "Tailwind CSS 4.1.11",
            "Socket.IO Client 4.8.1",
            "Axios 1.11.0",
            "React Router 7.6.3",
            "React Hot Toast 2.6.0",
          ],
          backend: [
            "Node.js (LTS)",
            "Express 5.1.0",
            "Socket.IO 4.8.1",
            "MongoDB & Mongoose 8.18.0",
            "JWT 9.0.2 & bcryptjs 3.0.2",
            "Cloudinary 2.7.0",
          ],
          modules: [
            "POST /signup",
            "POST /login",
            "GET /check",
            "PUT /update-profile",
            "GET /users",
            "GET /:id",
            "POST /send/:id",
            "PUT /mark/:id",
          ],
        },
        images: [],
        liveUrl: "https://quick-chat-client-lilac.vercel.app",
        isFeatured: true,
        isMainFeatured: false,
        featuredOrder: 3,
        status: "published",
        createdBy: admin._id,
      },
      {
        title: "Visitor Pass Management System",
        tagline: "QR-Enabled Visitor Tracking, Pass Generation & Analytics Platform",
        slug: "visitor-pass-management-system",
        shortDescription:
          "Production-ready React visitor pass management platform with JWT RBAC, Recharts analytics, QR code pass generation, live QR check-in/out scanning, and check logs.",
        description:
          "Visitor Pass Management System is a production-ready web platform built with React 18, Vite, Tailwind CSS, Recharts, html5-qrcode, and qrcode.react. It streamlines organizational visitor workflows with JWT-authenticated role-based access (Admin, Security, Employee), real-time dashboard statistics and Line/Bar analytics charts, visitor CRUD and search, automated QR code pass generation, real-time camera & manual QR scanning for check-in/check-out, and audit check logs.",
        challenge:
          "Replacing manual paper visitor logs with a secure, real-time digital system supporting Admin, Security, and Employee roles, instant QR verification, and live check-in/out analytics.",
        solution:
          "Engineered a modular React 18 glassmorphism dashboard with Axios JWT interceptors, Recharts Line & Bar visualizations, qrcode.react pass generation, and html5-qrcode live scanning.",
        category: "SaaS Platform",
        clientName: "Enterprise Security Suite",
        role: "Frontend & Integration Developer",
        technologies: [
          "React 18",
          "Vite",
          "React Router DOM",
          "Tailwind CSS",
          "Axios",
          "Lucide React",
          "Recharts",
          "html5-qrcode",
          "qrcode.react",
          "JWT",
        ],
        highlights: [
          "JWT authentication with protected routes and role-based permissions for Admin, Security, and Employee",
          "Automated visitor pass generation with unique QR codes (qrcode.react) and live QR scanning (html5-qrcode)",
          "Interactive Recharts Line & Bar analytics dashboard with real-time visitor statistics and activity feed",
          "Searchable, sortable data tables for visitor CRUD, pass lifecycle management, and check-in/out audit logs",
        ],
        features: [
          {
            title: "JWT & Role-Based Access",
            description: "Protected routes and permissions for Admin, Security, and Employee roles",
            category: "Security",
          },
          {
            title: "QR Code Pass Generation",
            description: "Generate and manage digital visitor passes using qrcode.react",
            category: "Passes",
          },
          {
            title: "Live QR Scanner",
            description: "Real-time camera check-in/out scanning via html5-qrcode with manual fallback",
            category: "Operations",
          },
          {
            title: "Analytics Dashboard",
            description: "Real-time statistics cards and Recharts Line & Bar charts",
            category: "Analytics",
          },
          {
            title: "Visitor Management",
            description: "Add, edit, delete, search, and sort visitors in professional tables",
            category: "Core",
          },
          {
            title: "Check-In / Out Logs",
            description: "Track complete entry and exit audit trails across all gates",
            category: "Operations",
          },
          {
            title: "Axios Token Interceptors",
            description: "Automatic JWT injection, error handling, and response interceptors",
            category: "Architecture",
          },
          {
            title: "Glassmorphism Responsive UI",
            description: "Animated gradient glass cards optimized for mobile, tablet, and desktop",
            category: "UI/UX",
          },
        ],
        metrics: [
          { label: "User Roles", value: "Admin / Security / Staff" },
          { label: "QR Engine", value: "html5-qrcode + react" },
          { label: "Analytics", value: "Recharts Line & Bar" },
          { label: "UI Stack", value: "React 18 + Tailwind" },
        ],
        architecture: {
          frontend: [
            "React 18",
            "Vite",
            "React Router DOM",
            "Axios",
            "Tailwind CSS",
            "Lucide React",
            "Recharts",
            "html5-qrcode",
            "qrcode.react",
          ],
          backend: [
            "JWT Authentication & Protected Routes",
            "Role-Based Access Control (Admin, Security, Employee)",
            "REST API Integration",
          ],
          modules: [
            "POST /api/auth/login",
            "POST /api/auth/register",
            "GET /api/visitors/all",
            "POST /api/visitors/createVisitor",
            "GET /api/pass",
            "POST /api/checklog/checkin",
            "GET /api/checklog",
          ],
        },
        images: [],
        liveUrl: "https://visitor-pass-client.vercel.app/dashboard",
        isFeatured: true,
        isMainFeatured: false,
        featuredOrder: 4,
        status: "published",
        createdBy: admin._id,
      },
    ];

    for (const p of featuredProjects) {
      const { slug, images, ...rest } = p;
      const updateDoc = { $set: { ...rest, slug, createdBy: admin._id } };
      if (Array.isArray(images) && images.length > 0) {
        updateDoc.$set.images = images;
      } else {
        updateDoc.$setOnInsert = { images: [] };
      }
      const resProj = await Project.findOneAndUpdate(
        { slug },
        updateDoc,
        { upsert: true, returnDocument: "after", runValidators: true }
      );
      console.log(`Seeded Project: ${resProj.title} (${slug})`);
    }

    console.log("\nDone! Services and projects seeded successfully.");
  } catch (err) {
    console.error("Seed failed:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
