/**
 * Single source of truth for homepage content.
 * Every string below is taken from the live site (https://prodeveloper2.com) —
 * homepage, /about-us/, /services/, /faq/, /client-feedback and the service pages.
 */

/**
 * Inner pages are not rebuilt yet, so page links point at the live site.
 * When an inner page is rebuilt in this app, set LIVE_ORIGIN to "" and the
 * same paths become internal routes.
 */
export const LIVE_ORIGIN = "https://prodeveloper2.com";
export const page = (path: string) => `${LIVE_ORIGIN}${path}`;

export const site = {
  name: "Prodeveloper_2",
  owner: "Nizam Uddin",
  domain: "Prodeveloper2.com",
  tagline:
    "A full-stack developer crafting fast, secure, and scalable digital experiences for modern businesses",
  copyright: "© 2026 Nizam Uddin • Crafted with Passion • All Rights Reserved",
  // The live site's logo with its green recoloured to the brand plum (#66444F), as requested.
  logo: { src: "/images/brand/logo-plum.png", width: 1087, height: 356 },
  portrait: "/images/brand/nizam-uddin.png",
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: page("/about-us/") },
  { label: "Services", href: page("/services/") },
  { label: "Project Showcase", href: page("/project-showcase/") },
  { label: "Demo Showcase", href: page("/demo-showcase/") },
  { label: "Blog", href: page("/blog/") },
  { label: "FAQ", href: page("/faq/") },
];

export const links = {
  services: page("/services/"),
  projects: page("/project-showcase/"),
  demos: page("/demo-showcase/"),
  feedback: page("/client-feedback"),
  about: page("/about-us/"),
  faq: page("/faq/"),
  privacy: page("/privacy-policy"),
  terms: page("/terms-and-conditions"),
};

export const rating = { score: "4.9", label: "Avg. Client Rating", reviews: "Based on 593+ Reviews" };

export const hero = {
  eyebrow: "Full-Stack Engineering Master",
  titleTop: "Build the",
  titleAccent: "Future",
  titleBottom: "of Your Business.",
  introName: "I am Nizam Uddin",
  intro:
    ", your partner in building high-performance, scalable web solutions that turn complex ideas into seamless digital experiences.",
  code: [
    "const developer = new Nizam();",
    "developer.init({ status: 'Elite' });",
    "developer.build('Future');",
  ],
  stats: [
    { value: "99%", label: "Deployment Success" },
    { value: "Verified", label: "Result" },
  ],
};

export const industries = [
  "E-commerce", "Real Estate", "Software", "Health", "Food & Drink", "Music",
  "Medical", "Pharma", "Automotive", "Education", "Travel", "Entertainment",
  "Retail", "Business", "Photo & Video", "Startup", "Furniture", "Finance",
];

export type Service = {
  title: string;
  /** Platform name from the title, for compact tabs on small screens. */
  short: string;
  slug: string;
  icon: string;
  /** Image from the service's own page, shown in the service's detail panel. */
  cover?: { src: string; position?: string };
  description: string;
  pillars: { label: string; detail: string }[];
};

export const services = {
  eyebrow: "What I Offer",
  description:
    "Helping businesses scale with high-end development and design solutions tailored to your unique digital goals.",
  items: [
    {
      title: "WordPress Website Development",
      short: "WordPress",
      slug: "wordpress-website-development",
      cover: { src: "/images/services/covers/wordpress-website-development.webp", position: "55% 50%" },
      icon: "/images/services/wordpress.png",
      description:
        "WordPress is a powerful platform for building modern and flexible websites. I develop fast, secure, and fully responsive WordPress websites tailored to your business needs. From custom design to plugin integration, every website is optimized for performance, usability, and long-term growth.",
      pillars: [
        { label: "Build", detail: "WordPress Development" },
        { label: "Design", detail: "UI/UX & Theme Design" },
        { label: "Optimize", detail: "SEO & Performance" },
        { label: "Support", detail: "Maintenance & Security" },
      ],
    },
    {
      title: "Shopify Website Development",
      short: "Shopify",
      slug: "shopify-website-development",
      cover: { src: "/images/services/covers/shopify-website-development.webp", position: "50% 50%" },
      icon: "/images/services/shopify.webp",
      description:
        "From planning to launch, I follow a structured process to build Shopify stores that are fast, conversion-focused, and ready for real customers.",
      pillars: [
        { label: "Build", detail: "Shopify Development" },
        { label: "Design", detail: "Shopify Store Design" },
        { label: "Grow", detail: "SEO & Marketing" },
        { label: "Solve", detail: "Shopify Apps & Customization" },
      ],
    },
    {
      title: "Webflow Website Development",
      short: "Webflow",
      slug: "webflow-website-development",
      cover: { src: "/images/services/covers/webflow-website-development.webp", position: "45% 50%" },
      icon: "/images/services/webflow.webp",
      description:
        "Webflow is a powerful platform for building modern and visually engaging websites. I develop responsive Webflow websites that combine clean design, smooth interactions, and strong performance. Each website is built with a scalable structure and CMS support so you can easily manage and update your content as your business grows.",
      pillars: [
        { label: "Build", detail: "Webflow Development" },
        { label: "Design", detail: "Modern UI/UX Design" },
        { label: "Optimize", detail: "Performance & SEO" },
        { label: "Scale", detail: "CMS & Site Management" },
      ],
    },
    {
      title: "Wix Website Development",
      short: "Wix",
      slug: "wix-website-development",
      cover: { src: "/images/services/covers/wix-website-development.webp", position: "40% 50%" },
      icon: "/images/services/wix.png",
      description:
        "Wix is a flexible platform for creating modern and visually appealing websites. I build professional Wix websites that are responsive, easy to manage, and designed to represent your brand effectively. From layout design to feature integration, each website is optimized for performance, user experience, and long-term scalability.",
      pillars: [
        { label: "Build", detail: "Wix Website Development" },
        { label: "Design", detail: "Modern UI/UX Design" },
        { label: "Optimize", detail: "SEO & Performance" },
        { label: "Manage", detail: "Content & Site Management" },
      ],
    },
    {
      title: "Squarespace Website Development",
      short: "Squarespace",
      slug: "squarespace-website-development",
      cover: { src: "/images/services/covers/squarespace-website-development.webp", position: "50% 50%" },
      icon: "/images/services/squarespace.png",
      description:
        "Squarespace is a powerful platform for creating elegant and visually engaging websites. I build professional Squarespace websites that are responsive, easy to manage, and designed to showcase your brand effectively. Each website is optimized for performance, clean design, and smooth user experience to help your business establish a strong online presence.",
      pillars: [
        { label: "Build", detail: "Squarespace Development" },
        { label: "Design", detail: "Modern UI/UX Design" },
        { label: "Optimize", detail: "SEO & Performance" },
        { label: "Manage", detail: "Content & Site Management" },
      ],
    },
    {
      title: "Full Stack Web Application Development (Next.js)",
      short: "Next.js",
      slug: "full-stack-web-application-development-next-js",
      cover: { src: "/images/services/covers/full-stack-web-application-development-next-js.webp", position: "45% 50%" },
      icon: "/images/services/nextjs.png",
      description:
        "Next.js is one of the most powerful frameworks for building modern web applications. I develop scalable full-stack web applications using Next.js that deliver high performance, secure architecture, and seamless user experience.",
      pillars: [
        { label: "Plan", detail: "Application Architecture" },
        { label: "Design", detail: "UI & User Experience" },
        { label: "Develop", detail: "Full Stack Development" },
        { label: "Deploy", detail: "Scalable Application Launch" },
      ],
    },
  ] satisfies Service[],
};

export const serviceHref = (slug: string) => page(`/service/${slug}/`);

export type Project = {
  name: string;
  /** Full-page screenshot; width/height are the file's intrinsic size. */
  image: { src: string; width: number; height: number };
  url?: string;
  tags: string[];
  /** Theme and plugins, from the project's "Popular Theme / Plugin" fields on the live site. */
  stack: string[];
};

export const work = {
  eyebrow: "Crafted with precision",
  items: [
    {
      name: "Avartek Sourcing",
      image: { src: "/images/projects/avartek-sourcing.png", width: 890, height: 2560 },
      url: "https://avarteksourcing.co.uk/",
      tags: ["ChatBot", "Elementor", "SEO", "User Management"],
      stack: ["Hello Elementor", "Elementor", "Ultimate Member", "Yoast SEO"],
    },
    {
      name: "Sinanisler",
      image: { src: "/images/projects/sinanisler.png", width: 934, height: 2560 },
      tags: ["Agency", "Branding", "Bricks", "Portfolio"],
      stack: ["Bricks"],
    },
    {
      name: "Stinag",
      image: { src: "/images/projects/stinag.png", width: 788, height: 2560 },
      url: "https://www.stinag-ag.de/",
      tags: ["Agency", "Bricks", "Real Estate"],
      stack: ["Bricks", "W3 Total Cache"],
    },
    {
      // Soft hyphens let the long name break cleanly in a narrow card.
      name: "Waggon­fuer­demokratie",
      image: { src: "/images/projects/waggonfuerdemokratie.png", width: 449, height: 2560 },
      url: "https://waggonfuerdemokratie.de/",
      tags: ["Bricks", "Political"],
      stack: ["Bricks", "Site Kit by Google", "W3 Total Cache"],
    },
  ] satisfies Project[],
};

/** "Our Process." workflows, verbatim from the two flagship service pages. */
export const process = {
  eyebrow: "The Workflow",
  description: "From concept to launch, we follow a structured path to ensure your digital success.",
  tracks: [
    {
      id: "wordpress",
      label: "WordPress Website",
      steps: [
        { title: "Project Planning", text: "First, I understand your business goals, target audience, and website requirements. Based on this, I plan the website structure, pages, and functionality." },
        { title: "Design & Layout", text: "Next, I create a clean and modern website layout that reflects your brand and provides a smooth user experience." },
        { title: "WordPress Development", text: "I build the website using WordPress, configure the theme, create pages, and implement the required functionality." },
        { title: "Content & Feature Setup", text: "I add your content, images, and integrate important features like forms, SEO tools, and performance optimization." },
        { title: "Testing & Optimization", text: "Before launch, I test the website on different devices and browsers to ensure speed, responsiveness, and smooth performance." },
        { title: "Launch & Support", text: "Finally, the website goes live. I make sure everything works properly and provide guidance for managing the website." },
      ],
    },
    {
      id: "nextjs",
      label: "Next.js Application",
      steps: [
        { title: "Project Planning", text: "First, I analyze your business requirements, application features, and technical goals to define the system architecture." },
        { title: "UI & UX Design", text: "A clean and user-friendly interface is designed to ensure smooth navigation and an engaging user experience." },
        { title: "Frontend Development", text: "The frontend is developed using Next.js with responsive components and optimized performance." },
        { title: "Backend & API Integration", text: "Backend logic, APIs, and database connections are implemented to ensure secure and efficient application functionality." },
        { title: "Testing & Optimization", text: "The application is tested for performance, responsiveness, and security to ensure a stable user experience." },
        { title: "Deployment & Launch", text: "Finally, the application is deployed to production and configured for scalability, monitoring, and long-term stability." },
      ],
    },
  ],
};

export const trackRecord = {
  eyebrow: "Proven Track Record",
  quote:
    "We believe every pixel and line of code should be perfect. Our mission is to transform your digital vision into a scalable success story.",
  disciplines: ["Strategy", "Design", "Code"],
  story: {
    eyebrow: "The Story Behind The Code",
    title: "Driven by Logic, Defined by Performance.",
    text: "I craft high-end digital experiences where sophisticated development meets intuitive design. Every project is built to scale, ensuring your business stays ahead of the curve.",
  },
  stats: [
    { value: 260, suffix: "+", label: "Happy Clients" },
    { value: 700, suffix: "+", label: "Projects Done" },
    { value: 7, suffix: " Years", label: "Innovation & Experience" },
    { value: 99, suffix: "%", label: "Satisfaction Guaranteed", note: "Quality Assurance & Client Success" },
  ],
  promises: ["Quality First", "Fast Delivery", "Support 24/7"],
};

export type Tech = { name: string; logo: string; wordmark?: boolean };

const t = (name: string, file: string): Tech => ({ name, logo: `/images/tech/${file}` });
/** A wide wordmark padded into a square image: shown cropped and larger so it stays legible. */
const w = (name: string, file: string): Tech => ({ ...t(name, file), wordmark: true });

export const powerhouse = {
  eyebrow: "My Powerhouse",
  rows: [
    [
      t("Salesforce", "salesforce.png"), w("HubSpot", "hubspot.png"), w("Zoho", "zoho.png"),
      w("Pipedrive", "pipedrive.png"), w("Freshsales", "freshsales.png"), w("Monday.com", "monday-com.png"),
      w("Insightly", "insightly.png"), w("Copper", "copper.png"), w("Sugar", "sugar.png"),
      w("Creatio", "creatio.png"), w("ActiveCampaign", "activecampaign.png"), w("Keap", "keap.png"),
      w("Zendesk Sell", "zendesk-sell.png"), t("WordPress", "wordpress.png"), t("HTML", "html.webp"),
      t("CSS", "css.webp"), t("SASS", "sass.webp"), t("Node.JS", "nodejs.webp"),
      t("JavaScript", "javascript.webp"), t("Shopify", "shopify.webp"), t("React.JS", "reactjs.webp"),
      t("MongoDB", "mongodb.webp"), t("Next.JS", "nextjs.webp"), t("Wix", "wix.png"),
    ],
    [
      t("Webflow", "webflow.webp"), t("Duda", "duda.png"), t("Squarespace", "squarespace.png"),
      t("Elementor", "elementor.webp"), t("Firebase", "firebase.webp"), t("PHP", "php.webp"),
      t("MySQL", "mysql.webp"), t("Angular", "angular.webp"), t("Vue.js", "vuejs.webp"),
      t("Laravel", "laravel.webp"), t("PostgreSQL", "postgresql.webp"), t("Redis", "redis.webp"),
      t("Adobe Photoshop", "adobe-photoshop.webp"), t("Postman", "postman.webp"), t("GitHub", "github.webp"),
      t("Figma", "figma.webp"), t("WPML", "wpml.webp"), t("TypeScript", "typescript.webp"),
      t("WooCommerce", "woocommerce.webp"), t("Yoast SEO", "yoast-seo.webp"), t("ACF", "acf.webp"),
      t("Gravity Forms", "gravity-forms.png"), t("Vercel", "vercel.webp"), t("Supabase", "supabase.webp"),
    ],
  ],
  features: [
    { icon: "support", title: "24/7 Support", text: "Round-the-clock technical assistance keeping your platform always online." },
    { icon: "shield", title: "Secure & Scalable", text: "Enterprise-grade security with architecture that grows with your business." },
    { icon: "bolt", title: "High Performance", text: "Optimized code for lightning-fast speeds and global peak performance." },
  ] as const,
};

export type Testimonial = { name: string; role: string; quote: string; avatar?: string };

export const testimonials = {
  eyebrow: "Testimonials",
  items: [
    {
      name: "analyst_bk",
      role: "Global Partner",
      avatar: "/images/clients/analyst-bk.webp",
      quote:
        "Great experience working with Nizam. He did an excellent job on my WordPress site, communicated clearly, and handled everything professionally. The work was completed well and I’m very happy with the outcome.",
    },
    {
      name: "corneliusrowell",
      role: "Global Partner",
      avatar: "/images/clients/corneliusrowell.webp",
      quote:
        "Project was delivered on time! Had to extend it due to things on my end! He’s the best and would definitely be working and referring him out in the future!!!",
    },
    {
      name: "midlandflooring",
      role: "Global Partner",
      avatar: "/images/clients/midlandflooring.webp",
      quote:
        "Excellent service complicated task and was very satisfied with the results would highly recommend and would order again",
    },
    {
      name: "smsalleyne",
      role: "Global Partner",
      avatar: "/images/clients/smsalleyne.webp",
      quote: "Excellent work and communication. The project was completed exactly as described. Thanks!",
    },
  ] satisfies Testimonial[],
};

export const faq = {
  eyebrow: "Support Centre",
  description: "Everything you need to know about our process, performance, and partnership.",
  items: [
    {
      q: "What development services do you provide?",
      a: "We offer a complete range of web solutions including Custom WordPress Themes, WooCommerce stores, and complex web applications using modern tech stacks like Next.js, React.js, Node.js, and Express.js.",
    },
    {
      q: "How long will my project take?",
      a: "Timeline depends on project scope. A basic site might take 5-7 days, while a complex e-commerce site can take 2-4 weeks.",
    },
    {
      q: "Do you specialize in speed and security optimization?",
      a: "Yes, speed and security are our core priorities. We specialize in deep speed optimization, core web vitals improvement, and advanced WordPress security hardening to protect against vulnerabilities.",
    },
    {
      q: "What industries do you specialize in?",
      a: "We work with a variety of industries, including E-commerce, Real Estate, Retail, Business, Education, Finance, Travel, and Logistics.",
    },
    {
      q: "Can you migrate my website from another platform?",
      a: "Yes, we handle seamless migrations from platforms like Shopify, Wix, Webflow, and Squarespace to WordPress or custom Next.js setups without losing your SEO rankings.",
    },
    {
      q: "Are your websites fully responsive and SEO friendly?",
      a: "Every project we deliver is mobile-first, fully responsive across all devices, and built with clean, semantic code that follows the latest technical SEO best practices.",
    },
    {
      q: "Do you offer post-project support and maintenance?",
      a: "Yes, we provide ongoing support and maintenance packages. This ensures regular updates, security monitoring, and technical assistance long after your website is launched.",
    },
  ],
};

export const inquiry = {
  eyebrow: "Project Inquiries",
  text: "Ready to scale your digital presence? Choose your preferred way to start our professional partnership.",
  quote: "I don't just build websites; I build the digital engine that scales your business vision.",
};

export const footer = {
  columns: [
    {
      title: "Our Services",
      links: [
        { label: "WordPress Website Development", href: serviceHref("wordpress-website-development") },
        { label: "Shopify Website Development", href: serviceHref("shopify-website-development") },
        { label: "Webflow Website Development", href: serviceHref("webflow-website-development") },
        { label: "Wix Website Development", href: serviceHref("wix-website-development") },
        { label: "Full Stack Web Application Development (Next.js)", href: serviceHref("full-stack-web-application-development-next-js") },
      ],
    },
    {
      title: "Project Showcase",
      links: [
        { label: "Ecommerce", href: page("/project-showcase/?filters=industry-type:ecommerce") },
        { label: "Agency & Business", href: page("/project-showcase/?filters=industry-type:agency") },
        { label: "Real Estate", href: page("/project-showcase/?filters=industry-type:real-state") },
        { label: "Hotel & Restaurant", href: page("/project-showcase/?filters=industry-type:hotel-&-restaurant") },
        { label: "Speed Optimization", href: page("/project-showcase/?filters=functionality:speed-optimization") },
      ],
    },
    {
      title: "Demo Showcase",
      links: [
        { label: "Ecommerce", href: page("/demo-showcase/?filters=industry-type:ecommerce") },
        { label: "Business", href: page("/demo-showcase/?filters=industry-type:business,agency") },
        { label: "Real Estate", href: page("/demo-showcase/?filters=industry-type:real-state") },
        { label: "Rental", href: page("/demo-showcase/?filters=industry-type:rental") },
        { label: "Speed Optimization", href: page("/demo-showcase/?filters=functionality:speed-optimization") },
      ],
    },
  ],
};
