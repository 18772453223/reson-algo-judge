import * as assert from "node:assert/strict";
import { getReviewMarkdownPath } from "../utils/fs";
import { buildReviewMessages } from "../review/prompt";
import { ensureMarkdownStructure, getRequiredSections } from "../review/markdown";

function testFileNameMapping(): void {
  assert.equal(
    getReviewMarkdownPath("/tmp/two_sum.cpp"),
    "/tmp/two_sum.md"
  );
}

function testPromptBuilder(): void {
  const messages = buildReviewMessages({
    fileName: "two_sum.cpp",
    code: "int main() { return 0; }",
    outputLanguage: "zh-CN"
  });

  assert.equal(messages.length, 2);
  assert.equal(messages[0]?.role, "system");
  assert.match(messages[0]?.content ?? "", /Algorithm Judge/);
  assert.match(messages[0]?.content ?? "", /## Verdict/);
  assert.match(messages[1]?.content ?? "", /two_sum\.cpp/);
  assert.match(messages[1]?.content ?? "", /```cpp/);
}

function testMarkdownStructureFallback(): void {
  const markdown = ensureMarkdownStructure("# Incomplete");
  for (const section of getRequiredSections()) {
    assert.match(markdown, new RegExp(section.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
}

function run(): void {
  testFileNameMapping();
  testPromptBuilder();
  testMarkdownStructureFallback();
  console.log("All tests passed.");
}

run();
