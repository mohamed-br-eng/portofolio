import { ExternalLink, GitFork, Sparkles, Star } from "lucide-react";
import { getTopGithubRepos } from "@/lib/github";

export default async function LabPage() {
  const { repos, username, error } = await getTopGithubRepos();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <section className="glass-panel p-6 md:p-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/30 bg-fuchsia-400/10 px-3 py-1 text-xs text-fuchsia-200">
          <Sparkles className="h-3.5 w-3.5" /> GitHub Lab
        </p>
        <h1 className="mt-4 text-3xl font-semibold md:text-4xl">Live Repositories Dashboard</h1>
        <p className="mt-3 text-white/70">
          A dynamic view of your GitHub work, inspired by modern React portfolio patterns.
        </p>
      </section>

      {error ? (
        <section className="glass-panel mt-8 border border-amber-300/25 p-6 text-amber-100">
          <p className="font-medium">GitHub feed unavailable</p>
          <p className="mt-2 text-sm text-amber-100/80">{error}</p>
          <p className="mt-2 text-sm text-amber-100/80">Update `profile.githubUrl` in `src/lib/site-content.ts`.</p>
        </section>
      ) : (
        <>
          <section className="mt-8 flex items-center justify-between">
            <p className="text-sm text-white/60">
              Showing top repositories for <span className="text-cyan-200">{username}</span>
            </p>
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="fx-button rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs text-white/80 transition hover:bg-white/10"
            >
              Open Profile
            </a>
          </section>

          <section className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {repos.map((repo) => (
              <article key={repo.id} className="glass-panel group p-5 transition hover:border-cyan-300/40">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-lg font-semibold">{repo.name}</h2>
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-white/60 transition hover:text-cyan-200">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <p className="mt-3 min-h-14 text-sm leading-relaxed text-white/65">
                  {repo.description || "High-impact engineering repository with modern architecture patterns."}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-2.5 py-1 text-xs text-cyan-100">
                    {repo.language || "Code"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white/80">
                    <Star className="h-3.5 w-3.5" /> {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white/80">
                    <GitFork className="h-3.5 w-3.5" /> {repo.forks_count}
                  </span>
                </div>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}
