import * as fs from "node:fs/promises";
import * as path from "node:path";
import * as vscode from "vscode";

export function isCppDocument(document: vscode.TextDocument): boolean {
  if (document.languageId === "cpp") {
    return true;
  }

  const extension = path.extname(document.fileName).toLowerCase();
  return [".cpp", ".cc", ".cxx"].includes(extension);
}

export function getReviewMarkdownPath(filePath: string): string {
  const parsed = path.parse(filePath);
  return path.join(parsed.dir, `${parsed.name}.md`);
}

export async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function writeTextFile(filePath: string, content: string): Promise<void> {
  await fs.writeFile(filePath, content, "utf8");
}
