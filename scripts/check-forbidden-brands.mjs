#!/usr/bin/env node
/**
 * CI-safe guard: fail if forbidden branding reappears in source.
 * Allowlisted docs may discuss the issue intentionally.
 */

import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();

const FORBIDDEN = [
  { id: "747live", pattern: /747live/gi },
  { id: "Marcus Theatre", pattern: /Marcus\s+Theatre/gi },
  { id: "Marcus Theater", pattern: /Marcus\s+Theater/gi },
  { id: "my-v0-project", pattern: /my-v0-project/g },
  { id: "Hosny Learning Platform", pattern: /Hosny\s+Learning\s+Platform/gi },
  { id: "Kanba partner brand", pattern: /\bKanba\b/g },
  { id: "Ideaa partner brand", pattern: /\bIdeaa\b/g },
  { id: "Treva partner brand", pattern: /\bTreva\b/g },
  { id: "Kyan partner brand", pattern: /\bKyan\b/g },
  { id: "Liua partner brand", pattern: /\bLiua\b/g },
];

const SKIP_DIR_NAMES = new Set([
  "node_modules",
  ".next",
  ".git",
  ".vercel",
  "coverage",
  "dist",
  "build",
]);

/** Paths relative to repo root that may mention forbidden brands for documentation. */
const ALLOWLIST_FILES = new Set([
  join("docs", "seo-audit.md"),
  join("docs", "seo-cleanup-report.md"),
  join("docs", "external-canonical-investigation.md"),
  join("docs", "sitelink-targets.md"),
  join("scripts", "check-forbidden-brands.mjs"),
  join("tests", "route-metadata.test.ts"),
  join("tests", "homepage-identity.test.ts"),
  join("tests", "canonical-signal.test.ts"),
  join("scripts", "validate-sitemap.ts"),
]);

const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".md",
  ".mdx",
  ".css",
  ".scss",
  ".html",
  ".txt",
  ".yml",
  ".yaml",
  ".toml",
  ".svg",
  ".env",
  ".example",
]);

function shouldSkipDir(name) {
  return SKIP_DIR_NAMES.has(name) || name.startsWith(".");
}

function collectFiles(dir, out = []) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }

  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (shouldSkipDir(entry.name)) continue;
      collectFiles(full, out);
      continue;
    }
    if (!entry.isFile()) continue;
    const rel = relative(ROOT, full);
    if (ALLOWLIST_FILES.has(rel)) continue;
    const ext = entry.name.includes(".")
      ? `.${entry.name.split(".").pop()?.toLowerCase()}`
      : "";
    const base = entry.name.toLowerCase();
    if (
      !TEXT_EXTENSIONS.has(ext) &&
      !base.endsWith(".env.local") &&
      !base.endsWith(".env.example") &&
      base !== "dockerfile" &&
      base !== "makefile"
    ) {
      continue;
    }
    // Skip lockfiles (large; package name checked via package.json)
    if (base === "package-lock.json" || base === "pnpm-lock.yaml") continue;
    out.push(full);
  }
  return out;
}

function main() {
  const files = collectFiles(ROOT);
  const violations = [];

  for (const file of files) {
    let content;
    try {
      content = readFileSync(file, "utf8");
    } catch {
      continue;
    }

    // Skip binary-looking content
    if (content.includes("\u0000")) continue;

    const rel = relative(ROOT, file);
    for (const rule of FORBIDDEN) {
      rule.pattern.lastIndex = 0;
      let match;
      while ((match = rule.pattern.exec(content)) !== null) {
        const line =
          content.slice(0, match.index).split(/\r?\n/).length;
        violations.push({
          file: rel,
          line,
          rule: rule.id,
          snippet: match[0],
        });
      }
    }
  }

  if (violations.length > 0) {
    console.error("Forbidden branding detected:\n");
    for (const v of violations) {
      console.error(`  ${v.file}:${v.line}  [${v.rule}]  "${v.snippet}"`);
    }
    console.error(`\n${violations.length} violation(s). Fix sources or update allowlist intentionally.`);
    process.exit(1);
  }

  console.log(
    `Brand guard passed (${files.length} files scanned, ${FORBIDDEN.length} rules).`,
  );
}

main();
