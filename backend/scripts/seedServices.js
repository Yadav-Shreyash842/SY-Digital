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

    // Remove old dummy/retired projects if present
    const Project = require("../src/models/Project");
    const dummySlugs = [
      "nextgen-ecommerce",
      "saas-analytics-dashboard",
      "fintech-digital-banking",
      "quick-chat-app",
      "visitor-pass-management-system",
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
