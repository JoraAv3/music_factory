import type { KnowledgeCategory } from "./path-guard";

export type MarkdownEntry = {
  path: string;
  name: string;
  category: KnowledgeCategory;
  dirname: string;
};

export type FileTreeNode = {
  name: string;
  path: string | null;
  type: "file" | "directory";
  children?: FileTreeNode[];
};

export function buildFileTree(entries: MarkdownEntry[]): FileTreeNode[] {
  const root: FileTreeNode[] = [];

  function ensureDir(nodes: FileTreeNode[], parts: string[], fullParts: string[]): FileTreeNode {
    const [head, ...rest] = parts;

    let dir = nodes.find((n) => n.type === "directory" && n.name === head);
    if (!dir) {
      dir = {
        name: head,
        path: rest.length === 0 ? fullParts.join("/") : null,
        type: "directory",
        children: [],
      };
      nodes.push(dir);
    }

    if (rest.length === 0) return dir;
    return ensureDir(dir.children!, rest, fullParts);
  }

  for (const entry of entries) {
    const parts = entry.path.split("/");
    const fileName = parts.pop()!;
    const dirParts = parts;

    let siblings = root;
    if (dirParts.length > 0) {
      const dir = ensureDir(root, dirParts, dirParts);
      siblings = dir.children!;
    }

    siblings.push({
      name: fileName,
      path: entry.path,
      type: "file",
    });
  }

  function sortNodes(nodes: FileTreeNode[]): FileTreeNode[] {
    return nodes
      .sort((a, b) => {
        if (a.type !== b.type) return a.type === "directory" ? -1 : 1;
        return a.name.localeCompare(b.name);
      })
      .map((n) => (n.children ? { ...n, children: sortNodes(n.children) } : n));
  }

  return sortNodes(root);
}

export function filterEntries(
  entries: MarkdownEntry[],
  query?: string,
  category?: KnowledgeCategory
): MarkdownEntry[] {
  let result = entries;

  if (category) {
    result = result.filter((e) => e.category === category);
  }

  if (query?.trim()) {
    const q = query.trim().toLowerCase();
    result = result.filter(
      (e) => e.name.toLowerCase().includes(q) || e.path.toLowerCase().includes(q)
    );
  }

  return result;
}
