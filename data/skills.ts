export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Quality Engineering",
    description: "Making sure software works the way the business expects",
    icon: "fact_check",
    skills: ["Test Case Design", "Jira", "Business Process Mapping", "Manual, Regression & SIT Testing", "End-to-End Testing"],
  },
  {
    title: "Development",
    description: "Building responsive interfaces and data-driven apps",
    icon: "layers",
    skills: ["JavaScript", "React & Next.js", "PHP", "MySQL", "HTML & CSS"],
  },
  {
    title: "Tools & Languages",
    description: "The environment powering my workflow",
    icon: "construction",
    skills: ["AWS", "Git & GitHub", "Teamwork", "English", "Mandarin"],
  },
];
