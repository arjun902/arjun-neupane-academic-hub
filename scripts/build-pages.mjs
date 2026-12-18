import { spawnSync } from "node:child_process";
import { readdirSync, renameSync, existsSync } from "node:fs";
import { join, sep } from "node:path";

const env = {
  ...process.env,
  GITHUB_PAGES: "true",
  NEXT_OUTPUT: "export",
  NEXT_PUBLIC_BASE_PATH: "/arjun-neupane-academic-hub",
  NEXT_PUBLIC_SITE_URL: "https://arjun902.github.io/arjun-neupane-academic-hub",
};
const result = spawnSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build"],
  { stdio: "inherit", env },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

// On Windows, Next can export a segment as __next.profile/__PAGE__.txt
// while its browser router requests __next.profile.__PAGE__.txt.
// Match the filenames produced by the Linux Pages build.
if (process.platform === "win32") {
  for (const path of readdirSync("out", { recursive: true })) {
    if (!path.endsWith(".txt")) continue;
    const parts = path.split(sep);
    const start = parts.findIndex((part) => part.startsWith("__next."));
    if (start === -1 || start === parts.length - 1) continue;
    const target = join(
      "out",
      ...parts.slice(0, start),
      parts.slice(start).join("."),
    );
    if (existsSync(target))
      throw new Error(`Duplicate Next route payload: ${target}`);
    renameSync(join("out", path), target);
  }
}
