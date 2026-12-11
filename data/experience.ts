export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  isCurrent?: boolean;
}

export const experiences: Experience[] = [
  {
    role: "Quality Engineer (Internship)",
    company: "PT HM Sampoerna Tbk",
    period: "OCTOBER 2026 — PRESENT",
    description: "Worked on an application used by the Sales department, analyzing business requirements and process flows to identify test scenarios and write them as test cases. Executed manual, smoke, regression, system integration (SIT), and end-to-end tests following the full business flow. Reported and tracked defects in Jira, managed test cases and execution results, and used AWS and MySQL to verify data during testing.",
    isCurrent: true,
  },
  {
    role: "Barista (Part Time)",
    company: "Starbucks",
    period: "JULY 2026 — OCTOBER 2026",
    description: "Delivered consistent, high-quality customer service in a fast-paced, high-volume environment, handling multiple orders during peak hours. Prepared beverages accurately under time pressure, monitored stock levels, and kept the cafe area clean and organized.",
    isCurrent: false,
  },
  {
    role: "Project Manager (Apprenticeship) — IT Research Team",
    company: "Universitas Wijaya Kusuma Surabaya",
    period: "JULY 2024 — JANUARY 2025",
    description: "Coordinated the development of a web-based educational game using Unity for academic research. Managed team communication, task distribution, and project progress to align with project requirements and timeline, ensuring the project met client needs and was completed on schedule.",
    isCurrent: false,
  },
  {
    role: "Team Lead — Hackathon",
    company: "Universitas Ciputra",
    period: "MARCH 2024",
    description: "Led a team in analyzing a real-world business case using the Business Model Canvas framework, developing a structured and actionable solution. Facilitated group discussions and presented the final solution to evaluators.",
  },
  {
    role: "Project Manager — Google Solution Challenge",
    company: "Google Developer Student Clubs",
    period: "SEPTEMBER 2023 — JANUARY 2024",
    description: "Coordinated a team in developing an SDG-aligned solution using Flutter and Figma. Organized project discussions, task assignments, and progress tracking using Notion to keep the team aligned and on timeline.",
  },
];
