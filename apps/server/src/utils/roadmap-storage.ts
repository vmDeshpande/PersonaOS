import fs from "fs/promises";
import path from "path";

const ROADMAP_FILE = path.join(
  process.cwd(),
  "data",
  "roadmap.json",
);

export async function loadRoadmap() {
  try {
    const data = await fs.readFile(ROADMAP_FILE, "utf-8");

    return JSON.parse(data);
  } catch {
    return null;
  }
}

export async function saveRoadmap(roadmap: unknown) {
  await fs.mkdir(path.dirname(ROADMAP_FILE), {
    recursive: true,
  });

  await fs.writeFile(
    ROADMAP_FILE,
    JSON.stringify(roadmap, null, 2),
    "utf-8",
  );
}