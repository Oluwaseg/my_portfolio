export type Project = {
  _id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  githubLink: string;
  liveLink: string;
  images: string[];
  video?: string;
  tags?: string[];
  featured?: boolean;
  status?: "completed" | "in-progress" | "archived";
  createdAt?: string;
  updatedAt?: string;
};
