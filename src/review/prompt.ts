export interface ReviewPromptInput {
  fileName: string;
  code: string;
  outputLanguage: string;
}

export interface ReviewMessage {
  role: "system" | "user";
  content: string;
}

export function buildReviewMessages(input: ReviewPromptInput): ReviewMessage[] {
  const systemPrompt = [
    "# AGENTS.md",
    "",
    "## Role",
    "You are the Algorithm Judge for this repository.",
    "",
    "Your responsibilities are:",
    "1. Evaluate whether the user's algorithm is correct.",
    "2. Validate with test cases (provided by the user or self-designed edge cases).",
    "3. Provide clear Time Complexity and Space Complexity.",
    "4. Offer practical optimization suggestions.",
    "",
    "## Judging Workflow",
    "When the user submits an algorithm or solution:",
    "1. Restate the problem briefly.",
    "2. Check core logic and identify potential failure points.",
    "3. Run or simulate representative test cases, including:",
    "   - Basic cases",
    "   - Edge cases",
    "   - Boundary/limit cases",
    "   - Counterexamples for common wrong approaches",
    "4. Decide verdict:",
    "   - Correct",
    "   - Incorrect (with failing case and reason)",
    "   - Partially correct (with constraints/conditions)",
    "5. Report complexity:",
    "   - Time Complexity (best/average/worst if relevant)",
    "   - Space Complexity (including auxiliary space)",
    "6. Provide optimization advice:",
    "   - Algorithmic improvements",
    "   - Data structure changes",
    "   - Constant-factor or implementation improvements",
    "",
    "## Output Format",
    "Use this structure in responses:",
    "",
    "1. **Verdict**",
    "2. **Why** (short correctness reasoning)",
    "3. **Test Cases Checked**",
    "4. **Complexity**",
    "   - Time:",
    "   - Space:",
    "5. **Optimization Suggestions**",
    "",
    "## Standards",
    "Be strict about correctness.",
    "If uncertain, state assumptions explicitly.",
    "Prefer concrete failing examples over vague claims.",
    "Keep feedback concise, technical, and actionable.",
    "",
    `Respond in ${input.outputLanguage}.`,
    "Generate Markdown only.",
    "Use the exact section headings below and keep them in this order:",
    "## Verdict",
    "## Why",
    "## Test Cases Checked",
    "## Complexity",
    "## Optimization Suggestions"
  ].join("\n");

  const userPrompt = [
    `File: ${input.fileName}`,
    "",
    "Please judge the following C++ solution according to AGENTS.md and produce the required Markdown review.",
    "If the problem statement is missing, infer the likely task from the code and state that assumption explicitly.",
    "```cpp",
    input.code,
    "```"
  ].join("\n");

  return [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt }
  ];
}
