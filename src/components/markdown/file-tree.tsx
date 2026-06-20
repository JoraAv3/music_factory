"use client";

import { Link } from "@/i18n/navigation";
import { FileText, Folder } from "lucide-react";
import type { FileTreeNode } from "@/lib/markdown/file-tree-utils";
import { cn } from "@/lib/utils";

type FileTreeProps = {
  nodes: FileTreeNode[];
  selectedPath?: string | null;
  baseHref?: string;
  className?: string;
};

function encodePath(filePath: string): string {
  return filePath.split("/").map(encodeURIComponent).join("/");
}

function TreeNode({
  node,
  selectedPath,
  baseHref,
  depth,
}: {
  node: FileTreeNode;
  selectedPath?: string | null;
  baseHref: string;
  depth: number;
}) {
  const padding = { paddingLeft: `${depth * 12 + 8}px` };

  if (node.type === "directory") {
    return (
      <div>
        <div
          className="flex items-center gap-2 py-1.5 text-xs font-medium text-muted-foreground"
          style={padding}
        >
          <Folder className="h-3.5 w-3.5 shrink-0" />
          {node.name}
        </div>
        {node.children?.map((child) => (
          <TreeNode
            key={child.path ?? child.name}
            node={child}
            selectedPath={selectedPath}
            baseHref={baseHref}
            depth={depth + 1}
          />
        ))}
      </div>
    );
  }

  if (!node.path) return null;

  const href = `${baseHref}/${encodePath(node.path)}`;
  const active = selectedPath === node.path;

  return (
    <Link
      href={href}
      style={padding}
      className={cn(
        "flex items-center gap-2 rounded-md py-1.5 pr-2 text-xs transition-colors",
        active
          ? "bg-primary/10 font-medium text-primary"
          : "text-foreground/80 hover:bg-accent hover:text-foreground"
      )}
    >
      <FileText className="h-3.5 w-3.5 shrink-0 opacity-60" />
      <span className="truncate">{node.name}</span>
    </Link>
  );
}

export function FileTree({ nodes, selectedPath, baseHref = "/knowledge", className }: FileTreeProps) {
  if (nodes.length === 0) {
    return <p className="text-xs text-muted-foreground">No files</p>;
  }

  return (
    <div className={cn("space-y-0.5", className)}>
      {nodes.map((node) => (
        <TreeNode
          key={node.path ?? node.name}
          node={node}
          selectedPath={selectedPath}
          baseHref={baseHref}
          depth={0}
        />
      ))}
    </div>
  );
}
