export interface GithubRepo {
    id: number;
    name: string;
    description: string;
    html_url: string;
    homepage: string;
    language: string;
    stargazers_count: number;
    forks_count: number;
    updated_at: string;
}

export async function fetchGithubRepos(username: string): Promise<GithubRepo[]> {
    try {
        const response = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`,
            { next: { revalidate: 3600 } } // Revalidate every hour
        );

        if (!response.ok) {
            throw new Error(`Failed to fetch GitHub repos: ${response.statusText}`);
        }

        const repos = await response.json();
        return repos;
    } catch (error) {
        console.error("Error fetching GitHub repos:", error);
        return [];
    }
}
