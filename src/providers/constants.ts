export const API_URL = "https://api.fake-rest.refine.dev";

export const DEPARTMENTS = [
  "Information Technology",
  "Education Major in Science",
  "Education Major in English",
  "Education Major in Social Studies",
  "Education Major in Mathematics",
  "Business Administration",
  "Accounting",
  "Financial Management",
  "Psychology",
  "Criminal Justice",
];

export const DEPARTMENT_OPTIONS = DEPARTMENTS.map((dept) => ({
  label: dept,
  value: dept.toLowerCase().replace(/\s+/g, "-"),
}));
