export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  url: string;
  status: string;
  image?: string;
  accent: string;
};
export const projects: Project[] = [
  {
    slug: "urbun-roots",
    name: "Urbun Roots",
    category: "eCommerce",
    description:
      "A grocery shopping experience with product browsing, cart and order workflows. Add verified live URL and screenshots before publishing.",
    stack: ["PHP", "MySQL", "JavaScript", "AJAX"],
    url: "https://urbunroots.com",
    status: "Project showcase",
    image: "/images/urbunroots.png",
    accent: "from-emerald-500 to-lime-400",
  },
  {
    slug: "bidmax",
    name: "BidMax",
    category: "Web Application",
    description:
      "A modern commerce-focused web experience. Add the final project overview and verified links.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    url: "https://bidmax-two.vercel.app/",
    status: "Project showcase",
    image: "/images/bidmax.png",
    accent: "from-blue-600 to-cyan-400",
  },
  {
    slug: "triiply",
    name: "Triiply",
    category: "Business Website",
    description:
      "A travel and agency-style digital experience with subscription-focused pages.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    url: "https://triply-eosin.vercel.app",
    status: "Project showcase",
    image: "/images/triply.png",
    accent: "from-violet-600 to-fuchsia-400",
  },
  {
    slug: "prometallik",
    name: "Prometallik",
    category: "Business Website",
    description: "A corporate website experience for an industrial business.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://prometallik-01.vercel.app/",
    status: "Project showcase",
    image: "/images/promotalik.png",
    accent: "from-slate-700 to-sky-500",
  },
  {
    slug: "krishna-bhakti-ashram",
    name: "Shree Krishna Bhakti Ashram",
    category: "Business Website",
    description:
      "A hospitality and spiritual-stay website with accommodation, gallery and enquiry-focused sections.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://www.shreekrishnabhaktiashram.com/",
    status: "Project showcase",
    image: "/images/ashram.png",
    accent: "from-amber-500 to-orange-400",
  },
];
