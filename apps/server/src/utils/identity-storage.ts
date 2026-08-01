import fs from "fs/promises";
import path from "path";

const FILE = path.join(
  process.cwd(),
  "data",
  "identity.json",
);

export async function loadIdentity() {
  try {
    const text = await fs.readFile(FILE, "utf8");

    return JSON.parse(text);
  } catch {
    return {};
  }
}

export async function saveIdentity(
  identity: Record<string, any>,
) {
  await fs.writeFile(
    FILE,
    JSON.stringify(identity, null, 2),
    "utf8",
  );
}