import type { Metadata } from "next";

import ProjectsExplorer from "@/components/projects-explorer";
import { Badge, CtaBand, PageHero } from "@/components/ui";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Personal web projects built by Francis Prevail David. Most have a live link and a public repo you can open and read.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Projects I built and shipped."
        description="These are my own builds, not client work. Most have a live link and a public repo, so you can open the site and read the code."
        aside={
          <div className="rounded-4xl border border-ink-900/10 bg-white/80 p-6 shadow-soft sm:p-8">
            <p className="eyebrow">How to read this page</p>
            <ul className="mt-4 space-y-4 text-sm leading-6 text-ink-700">
              <li>
                <Badge variant="outline">Personal project</Badge>
                <p className="mt-2">
                  Built by me on my own time. None of these are client projects.
                </p>
              </li>
              <li>
                <Badge variant="accent">Completed</Badge>
                <p className="mt-2">
                  The project is live. &ldquo;In progress&rdquo; means it is
                  still being finished.
                </p>
              </li>
              <li>
                <Badge variant="neutral">Tech</Badge>
                <p className="mt-2">
                  The tools used to build it, for anyone who wants the technical
                  detail.
                </p>
              </li>
            </ul>
          </div>
        }
      />

      <section className="section-space">
        <div className="container-page">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>

      <CtaBand
        title="See something close to what you need?"
        description="Tell me which one caught your eye and what you'd change for your business. I'll tell you what's possible."
      />
    </>
  );
}
