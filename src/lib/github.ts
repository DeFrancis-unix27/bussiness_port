import { siteConfig } from "@/config";

export type GitHubStats = {
  username: string;
  publicRepos: number;
  followers: number;
  profileUrl: string;
};

type GitHubUser = {
  public_repos?: unknown;
  followers?: unknown;
  html_url?: unknown;
};

/**
 * Reads public profile numbers from the GitHub API. If the request fails or
 * is rate-limited, the proof section simply shows no numbers instead of
 * inventing them.
 */
export async function getGitHubStats(): Promise<GitHubStats | null> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${siteConfig.githubUsername}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "francis-business-site",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8_000),
      },
    );

    if (!response.ok) {
      console.error(
        `GitHub stats request failed with status ${response.status}`,
      );
      return null;
    }

    const data = (await response.json()) as GitHubUser;

    if (
      typeof data.public_repos !== "number" ||
      typeof data.followers !== "number"
    ) {
      return null;
    }

    return {
      username: siteConfig.githubUsername,
      publicRepos: data.public_repos,
      followers: data.followers,
      profileUrl:
        typeof data.html_url === "string"
          ? data.html_url
          : siteConfig.githubUrl,
    };
  } catch (error) {
    console.error("GitHub stats request failed", error);
    return null;
  }
}
