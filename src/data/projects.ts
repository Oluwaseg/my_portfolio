import type { Project } from "@/types/project";

const defaultApiUrl =
  "https://project-management-api-5ik5.onrender.com/api/projects";

function isProject(value: unknown): value is Project {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const project = value as Record<string, unknown>;
  const isOptionalString = (key: string) =>
    project[key] === undefined || typeof project[key] === "string";
  const isOptionalStringArray = (key: string) =>
    project[key] === undefined ||
    (Array.isArray(project[key]) &&
      project[key].every((item) => typeof item === "string"));

  return (
    typeof project._id === "string" &&
    typeof project.title === "string" &&
    typeof project.description === "string" &&
    typeof project.category === "string" &&
    Array.isArray(project.technologies) &&
    project.technologies.every((item) => typeof item === "string") &&
    typeof project.githubLink === "string" &&
    typeof project.liveLink === "string" &&
    Array.isArray(project.images) &&
    project.images.every((item) => typeof item === "string") &&
    isOptionalString("video") &&
    isOptionalStringArray("tags") &&
    (project.featured === undefined || typeof project.featured === "boolean") &&
    (project.status === undefined ||
      project.status === "completed" ||
      project.status === "in-progress" ||
      project.status === "archived") &&
    isOptionalString("createdAt") &&
    isOptionalString("updatedAt")
  );
}

export async function getProjects(): Promise<Project[]> {
  const response = await fetch(process.env.PUBLIC_API_URL || defaultApiUrl, {
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Projects API returned HTTP ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isProject)) {
    throw new Error("Projects API returned data in an unsupported format");
  }

  return data;
}
