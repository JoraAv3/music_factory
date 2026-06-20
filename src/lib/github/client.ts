import "server-only";

export type GitHubConfig = {
  token: string;
  owner: string;
  repo: string;
  branch: string;
};

export function parseGitHubRepo(repo: string): { owner: string; repo: string } | null {
  const trimmed = repo.trim().replace(/^https:\/\/github\.com\//, "").replace(/\.git$/, "");
  const [owner, name] = trimmed.split("/");
  if (!owner || !name) return null;
  return { owner, repo: name };
}

export function getGitHubConfig(): GitHubConfig | null {
  const token = process.env.GITHUB_TOKEN?.trim();
  const repoRaw = process.env.GITHUB_REPO?.trim();
  if (!token || !repoRaw) return null;

  const parsed = parseGitHubRepo(repoRaw);
  if (!parsed) return null;

  return {
    token,
    owner: parsed.owner,
    repo: parsed.repo,
    branch: process.env.GITHUB_BRANCH?.trim() || "main",
  };
}

export function isGitHubCommitOnApproveEnabled(): boolean {
  return (
    process.env.GITHUB_COMMIT_ON_APPROVE === "true" && getGitHubConfig() !== null
  );
}

export function isGitHubAdminCommitsEnabled(): boolean {
  return process.env.GITHUB_ADMIN_COMMITS === "true";
}

type GitHubJson = Record<string, unknown>;

async function githubFetch<T extends GitHubJson>(
  config: GitHubConfig,
  path: string,
  init?: RequestInit
): Promise<T> {
  const url = path.startsWith("http")
    ? path
    : `https://api.github.com/repos/${config.owner}/${config.repo}${path}`;

  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${config.token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub API ${res.status}: ${body.slice(0, 500)}`);
  }

  if (res.status === 204) return {} as T;
  return (await res.json()) as T;
}

export type MultiFileCommitResult = {
  sha: string;
  htmlUrl: string;
};

/**
 * Create a single commit updating multiple files via Git Data API.
 */
export async function createMultiFileCommit(params: {
  message: string;
  files: { path: string; content: string }[];
}): Promise<MultiFileCommitResult> {
  const config = getGitHubConfig();
  if (!config) throw new Error("GitHub is not configured");

  if (params.files.length === 0) {
    throw new Error("No files to commit");
  }

  const ref = await githubFetch<{ object: { sha: string } }>(
    config,
    `/git/ref/heads/${encodeURIComponent(config.branch)}`
  );
  const baseSha = ref.object.sha;

  const baseCommit = await githubFetch<{ tree: { sha: string } }>(
    config,
    `/git/commits/${baseSha}`
  );

  const treeItems: { path: string; mode: string; type: string; sha: string }[] = [];
  for (const file of params.files) {
    const blob = await githubFetch<{ sha: string }>(config, "/git/blobs", {
      method: "POST",
      body: JSON.stringify({ content: file.content, encoding: "utf-8" }),
    });
    treeItems.push({
      path: file.path,
      mode: "100644",
      type: "blob",
      sha: blob.sha,
    });
  }

  const tree = await githubFetch<{ sha: string }>(config, "/git/trees", {
    method: "POST",
    body: JSON.stringify({
      base_tree: baseCommit.tree.sha,
      tree: treeItems,
    }),
  });

  const commit = await githubFetch<{ sha: string; html_url: string }>(
    config,
    "/git/commits",
    {
      method: "POST",
      body: JSON.stringify({
        message: params.message,
        tree: tree.sha,
        parents: [baseSha],
      }),
    }
  );

  await githubFetch(config, `/git/refs/heads/${encodeURIComponent(config.branch)}`, {
    method: "PATCH",
    body: JSON.stringify({ sha: commit.sha }),
  });

  return {
    sha: commit.sha,
    htmlUrl: commit.html_url,
  };
}
