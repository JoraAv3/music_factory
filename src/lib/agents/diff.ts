/**
 * Simple line-oriented diff for ContentDraft preview (not a full unified diff).
 */
export function computeLineDiff(
  previousContent: string | undefined | null,
  newContent: string
): string {
  const before = (previousContent ?? "").split("\n");
  const after = newContent.split("\n");
  const lines: string[] = [];

  const maxLen = Math.max(before.length, after.length);
  for (let i = 0; i < maxLen; i++) {
    const oldLine = before[i];
    const newLine = after[i];
    if (oldLine === newLine) {
      if (oldLine !== undefined) lines.push(`  ${oldLine}`);
    } else {
      if (oldLine !== undefined) lines.push(`- ${oldLine}`);
      if (newLine !== undefined) lines.push(`+ ${newLine}`);
    }
  }

  return lines.join("\n");
}
