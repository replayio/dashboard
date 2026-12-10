import { describe, expect, it } from "@jest/globals";
import fs from "fs";
import path from "path";

// every file under src/pages becomes a route, so tests there would ship
function findTestFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return findTestFiles(fullPath);
    }
    return /\.(test|spec)\.[jt]sx?$/.test(entry.name) ? [fullPath] : [];
  });
}

describe("src/pages", () => {
  it("should not contain test files", () => {
    expect(findTestFiles(path.join(__dirname, "../pages"))).toEqual([]);
  });
});
