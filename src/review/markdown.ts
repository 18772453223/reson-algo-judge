const REQUIRED_SECTIONS = [
  "## Verdict",
  "## Why",
  "## Test Cases Checked",
  "## Complexity",
  "## Optimization Suggestions"
];

export function ensureMarkdownStructure(markdown: string): string {
  const normalized = markdown.trim();
  let lastIndex = -1;
  const hasAllSectionsInOrder = REQUIRED_SECTIONS.every((section) => {
    const currentIndex = normalized.indexOf(section);
    if (currentIndex === -1 || currentIndex < lastIndex) {
      return false;
    }

    lastIndex = currentIndex;
    return true;
  });

  if (hasAllSectionsInOrder) {
    return normalized.endsWith("\n") ? normalized : `${normalized}\n`;
  }

  return [
    "# Algorithm Judge Review",
    "",
    "## Verdict",
    "",
    "Pending review.",
    "",
    "## Why",
    "",
    "Pending review.",
    "",
    "## Test Cases Checked",
    "",
    "Pending review.",
    "",
    "## Complexity",
    "",
    "- Time: Pending review.",
    "- Space: Pending review.",
    "",
    "## Optimization Suggestions",
    "",
    "Pending review."
  ].join("\n").trimEnd() + "\n";
}

export function getRequiredSections(): string[] {
  return [...REQUIRED_SECTIONS];
}
