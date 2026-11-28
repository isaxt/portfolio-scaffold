/**
 * Work history for the About page, newest first.
 * `current: true` puts an entry under "Currently", otherwise "Previously".
 */
export type Experience = {
  org: string;
  role: string;
  when: string; // "Season Year", or "Since Season Year" for current roles
  type: "Contract" | "Internship" | "Part-time" | "Full-time" | "Fellowship" | "Research";
  current?: boolean;
};

export const EXPERIENCE: Experience[] = [
  {
    org: "CableLabs",
    role: "Web and Digital Designer",
    when: "Since Fall 2026",
    type: "Contract",
    current: true,
  },
  {
    org: "Parsons School of Design",
    role: "DT Study Tutor",
    when: "Since Fall 2025",
    type: "Part-time",
    current: true,
  },
  {
    org: "CableLabs",
    role: "Graphic and Web Design Intern",
    when: "Summer 2026",
    type: "Internship",
  },
  {
    org: "Parsons School of Design",
    role: "Lead XR/AI Lab Assistant",
    when: "Fall 2024 to Spring 2026",
    type: "Part-time",
  },
];
