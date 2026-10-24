require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const mongoose = require("mongoose");
const Service = require("../src/models/Service");
const User = require("../src/models/User");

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
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    let admin = await User.findOne({ role: "admin" });
    if (!admin) {
      console.log("No admin found. Creating default admin...");
      const hashPassword = require("../src/utils/hashPassword");
      const hashedPassword = await hashPassword("Admin@123456");
      admin = await User.create({
        firstName: "SY",
        lastName: "Admin",
        email: "admin@sydigital.com",
        password: hashedPassword,
        role: "admin",
        isVerified: true,
      });
      console.log(`Created default admin: ${admin.email} (password: Admin@123456)`);
    } else {
      console.log(`Using existing admin: ${admin.email} (${admin._id})`);
    }

    for (const data of services) {
      const { slug, ...rest } = data;

      const result = await Service.findOneAndUpdate(
        { slug },
        { ...rest, slug, createdBy: admin._id },
        { upsert: true, returnDocument: "after", runValidators: true }
      );

      console.log(`Seeded Service: ${result.title} (${slug})`);
    }

    // Also seed/update sample projects with images
    const Project = require("../src/models/Project");
    const sampleProjects = [
      {
        title: "NextGen E-Commerce Platform",
        slug: "nextgen-ecommerce",
        shortDescription: "High-performance headless e-commerce built with Next.js, Stripe, and microservices.",
        description: "An enterprise-scale e-commerce platform designed for speed, global reach, and seamless checkout conversions. Built with a headless architecture integrating Next.js on the frontend and Node.js microservices.",
        category: "Web Development",
        clientName: "Aura Global Retail",
        technologies: ["Next.js", "React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
        images: [
          { url: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80", publicId: "sample_ecommerce" }
        ],
        liveUrl: "https://example.com/ecommerce-demo",
        isFeatured: true,
        status: "published",
        createdBy: admin._id,
      },
      {
        title: "SaaS Analytics Dashboard",
        slug: "saas-analytics-dashboard",
        shortDescription: "Real-time analytics engine and executive reporting suite for cloud infrastructure.",
        description: "A comprehensive analytics suite delivering millisecond-latency data visualizations, automated PDF reporting, and multi-tenant team management.",
        category: "UI/UX Design",
        clientName: "DataFlow Systems",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "Express"],
        images: [
          { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80", publicId: "sample_dashboard" }
        ],
        liveUrl: "https://example.com/analytics-demo",
        isFeatured: true,
        status: "published",
        createdBy: admin._id,
      },
      {
        title: "FinTech Digital Banking Platform",
        slug: "fintech-digital-banking",
        shortDescription: "Ultra-secure digital banking experience with biometric login and instant cross-border transfers.",
        description: "An institutional-grade financial portal engineered for high throughput, automated reconciliation, and strict regulatory compliance.",
        category: "Web Development",
        clientName: "Apex Capital Group",
        technologies: ["React", "Node.js", "PostgreSQL", "Docker", "Tailwind CSS"],
        images: [
          { url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80", publicId: "sample_fintech" }
        ],
        liveUrl: "https://example.com/fintech-demo",
        isFeatured: true,
        status: "published",
        createdBy: admin._id,
      }
    ];

    for (const p of sampleProjects) {
      const { slug, ...rest } = p;
      const resProj = await Project.findOneAndUpdate(
        { slug },
        { ...rest, slug, createdBy: admin._id },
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
