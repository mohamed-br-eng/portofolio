import { profile } from "./site-content";

export type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
};

function extractGithubUsername(url: string): string | null {
  const match = url.match(/github\.com\/([^/?#]+)/i);
  if (!match) return null;
  const username = match[1]?.trim();
  if (!username || username === "your-username") return null;
  return username;
}

export async function getTopGithubRepos(): Promise<{
  repos: GithubRepo[];
  username: string | null;
  error?: string;
}> {
  const username = extractGithubUsername(profile.githubUrl);
  if (!username) {
    return { repos: [], username: null, error: "Set your GitHub URL in site-content.ts" };
  }

  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12&type=owner`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return { repos: [], username, error: `GitHub API error: ${response.status}` };
    }

    const data = (await response.json()) as GithubRepo[];
    const repos = data
      .filter((repo) => !repo.name.toLowerCase().includes(".github.io"))
      .sort((a, b) => b.stargazers_count - a.stargazers_count || Date.parse(b.updated_at) - Date.parse(a.updated_at))
      .slice(0, 6);

    return { repos, username };
  } catch {
    return { repos: [], username, error: "Could not load GitHub repositories right now" };
  }
}
