export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  icon: string;
  image?: string;
  isLive?: boolean;
}

export const projects: Project[] = [
  {
    title: "Indo Nusa Company Profile",
    description: "Company profile website for Indo Nusa Ekspor, an Indonesian export and distribution partner offering labeling, repacking, and OEM services. Built and deployed solo for a real client: 8+ pages and a 50+ item product catalog in 6 weeks, with a CMS, filterable catalog, quote request system, SEO, and analytics, from database design to launch.",
    tags: ["SILVERSTRIPE CMS", "PHP", "MYSQL"],
    liveUrl: "https://indonusaglobal.com/",
    icon: "storefront",
    image: "/assets/images/projects/indonusa.webp",
    isLive: true,
  },
  {
    title: "Hiu E-Commerce Website",
    description: "Frontend of an e-commerce platform focused on product discovery and a smooth purchasing flow. Built with Next.js, with a responsive UI covering product listings, category navigation, and a shopping cart.",
    tags: ["NEXT.JS", "HTML", "CSS"],
    githubUrl: "https://github.com/ManuelYosia/hiustore.ui",
    liveUrl: "https://hiustore-ui.onrender.com",
    icon: "shopping_cart",
    isLive: true,
  },
  {
    title: "Chemistry Adventure Game",
    description: "Web-based educational game built with Unity for academic IT research, teaching chemistry concepts through interactive gameplay. I coordinated the team as Project Manager, handling task distribution, communication, and timeline.",
    tags: ["UNITY", "C#", "WEBGL"],
    githubUrl: "https://github.com/ManuelYosia/chemistry-adventure-game",
    icon: "sports_esports",
  },
  {
    title: "Solution Challenge SDG App",
    description: "Solution aligned with the UN Sustainable Development Goals for the Google Solution Challenge, built with Flutter and Figma. As Project Manager, I organized discussions, task assignments, and progress tracking in Notion.",
    tags: ["FLUTTER", "FIGMA", "NOTION"],
    icon: "public",
  },
  {
    title: "Business Model Analysis",
    description: "Real-world business case analyzed with the Business Model Canvas framework at the Universitas Ciputra hackathon. I led the team, facilitated discussions, and presented the final solution to evaluators.",
    tags: ["RESEARCH", "STRATEGY"],
    icon: "business_center",
  },
];
