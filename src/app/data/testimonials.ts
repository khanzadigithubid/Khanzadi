export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  linkedinUrl?: string;
  date: string;
  avatarUrl?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "René Schildt",
    role: "Business Development & AI Solutions",
    company: "E-Commerce Strategy | Project Management",
    content: "I had the pleasure of hiring Khanzadi Wazir Ali for one of my clients a few months ago to design and develop a new website with a full-featured online shop. From start to finish, Khanzadi impressed both my client and me with her deep expertise in web development, Shopify, and e-commerce strategy. What truly sets her apart is her ability to balance technical mastery with a collaborative mindset — she not only executes flawlessly but also listens carefully to feedback, offers thoughtful suggestions, and finds smart ways to enhance the final product. Her understanding of digital marketing, AI, and automation adds real strategic value. Khanzadi is a reliable professional who delivers excellent results and is a pleasure to work with.",
    linkedinUrl: "https://www.linkedin.com/in/reneschildt/",
    date: "2026-03-20",
  },
  {
    id: 2,
    name: "Flowmingo Team",
    role: "Certified Partner Program",
    company: "Flowmingo",
    content: "Khanzadi has been an outstanding Flowmingo Certified Partner. Her ability to design and deploy automation workflows that actually replace manual business processes — not just connect apps — is rare. She understands the business side as much as the technical side, which makes her solutions genuinely impactful for clients. We highly recommend her for any AI automation or workflow project.",
    linkedinUrl: undefined,
    date: "2026-05-10",
  },
  {
    id: 3,
    name: "Decodelabs Mentors",
    role: "AI & Python Industrial Training",
    company: "Decodelabs",
    content: "Khanzadi stood out during her AI internship at Decodelabs. She approached every task with curiosity and discipline — from building her first Python projects to working on real AI automation workflows. Her problem-solving mindset and ability to learn fast made her one of the most impressive interns in our cohort. She consistently delivered practical, working solutions.",
    linkedinUrl: undefined,
    date: "2026-11-15",
  },
];
