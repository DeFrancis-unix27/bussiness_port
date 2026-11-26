import CountUp from "@/components/reactbits/CountUp";
import SocialLinks from "@/components/social-links";
import { SectionHeading } from "@/components/ui";
import { projects } from "@/content/projects";
import { getGitHubStats } from "@/lib/github";

export default async function ProofSection() {
  const stats = await getGitHubStats();
  const liveProjects = projects.filter((project) => project.liveUrl).length;

  return (
    <section className="section-space border-y border-ink-900/10 bg-paper-100/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="Proof, in public"
          title="You can check the work yourself."
          description="I don't publish testimonials I can't back up, or client logos that aren't mine to show. What you can check is here: my public accounts, my GitHub activity and the live sites linked on this page."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="card p-6">
            <p className="font-display text-4xl font-semibold tracking-tight text-ink-950">
              <CountUp to={liveProjects} duration={1.4} />
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-600">
              Live deployments linked on this site
            </p>
          </div>
          <div className="card p-6">
            <p className="font-display text-4xl font-semibold tracking-tight text-ink-950">
              {stats ? <CountUp to={stats.publicRepos} duration={1.4} /> : "—"}
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-600">
              Public repositories on GitHub
            </p>
          </div>
          <div className="card p-6">
            <p className="font-display text-4xl font-semibold tracking-tight text-ink-950">
              {stats ? <CountUp to={stats.followers} duration={1.4} /> : "—"}
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-600">
              GitHub followers
            </p>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">
            Find me and verify the work
          </p>
          <SocialLinks className="mt-3" />
          <p className="mt-3 max-w-2xl text-xs leading-5 text-ink-500">
            The Vercel and Render links open private project dashboards, so
            those services may ask you to sign in. The live project links on
            the Projects page are public and need no account.
          </p>
        </div>
      </div>
    </section>
  );
}
