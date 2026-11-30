export const projects = [
  {
    number: "01",
    name: "Onda",
    category: "Brand identity",
    artwork: "onda",
  },
  {
    number: "02",
    name: "Fieldnotes",
    category: "Digital experience",
    artwork: "fieldnotes",
  },
] as const;

export type Project = (typeof projects)[number];
