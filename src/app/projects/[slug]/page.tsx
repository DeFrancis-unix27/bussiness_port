import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowRightIcon,
  CodeIcon,
  ExternalLinkIcon,
  WhatsAppIcon,
} from "@/components/icons";
import ProjectImage from "@/components/project-image";
import ProjectShowcase from "@/components/project-showcase";
import { Badge, StatusBadge, TechChips } from "@/components/ui";
import { getProject, projects } from "@/content/projects";
import type { Project } from "@/lib/types";
import { isExternalHttpUrl } from "@/lib/utils";
import { buildProjectWhatsAppUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  const previewImage = project.image ?? "/opengraph-image";

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
      images: [
        {
          url: previewImage,
          width: 1200,
          height: project.image ? 750 : 630,
          alt: `${project.title} project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [previewImage],
    },
  };
}

function descriptionParagraphs(project: Project): string[] {
  return project.description
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const paragraphs = descriptionParagraphs(project);
  const hasLiveUrl = isExternalHttpUrl(project.liveUrl);
  const hasSourceUrl = isExternalHttpUrl(project.sourceUrl);
  const gallery =
    project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [project.image]
        : [];

  return (
    <article>
      <section className="border-b border-ink-900/10 bg-wash">
        <div className="container-page py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-600">
            <Link
              href="/projects"
              className="font-semibold text-accent-700 hover:text-accent-800"
            >
              Projects
            </Link>
            <span className="mx-2 text-ink-500" aria-hidden="true">
              /
            </span>
            <span aria-current="page">{project.title}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="neutral">{project.type}</Badge>
                <StatusBadge status={project.status} />
                {project.kind === "personal" ? (
                  <Badge variant="outline">Personal project</Badge>
                ) : null}
              </div>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-ink-700 sm:text-lg">
                {project.summary}
              </p>

              {project.techStack.length > 0 ? (
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">
                    Tech stack
                  </p>
                  <TechChips items={project.techStack} className="mt-2" />
                </div>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {hasLiveUrl ? (
                  <a
                    href={project.liveUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    View live site
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                ) : null}
                {hasSourceUrl ? (
                  <a
                    href={project.sourceUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    View source
                    <CodeIcon className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="rounded-4xl border border-ink-900/10 bg-white p-2 shadow-soft">
              <div className="aspect-[16/11] w-full">
                <ProjectShowcase
                  src={project.image}
                  alt={`Screenshot of the ${project.title} project`}
                  name={project.title}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-start">
          <div>
            <p className="eyebrow mb-3">About the project</p>
            {paragraphs.length > 0 ? (
              <div className="prose-copy max-w-3xl text-base leading-7 text-ink-700">
                {paragraphs.map((paragraph, index) => (
                  <p key={`${project.slug}-paragraph-${index}`}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="text-base leading-7 text-ink-600">
                There isn&apos;t a longer write-up for this one yet.
              </p>
            )}

            {project.notes.length > 0 ? (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
                  Notes on the build
                </h2>
                <div className="mt-4 grid gap-3">
                  {project.notes.map((note) => (
                    <div
                      key={note.title}
                      className="rounded-3xl border border-ink-900/10 bg-white/70 p-5 sm:p-6"
                    >
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink-950">
                        {note.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-700">
                        {note.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {gallery.length > 1 ? (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
                  Gallery
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {gallery.map((image, index) => (
                    <ProjectImage
                      key={`${image}-${index}`}
                      src={image}
                      alt={`${project.title} gallery image ${index + 1}`}
                      name={project.title}
                      className="aspect-[16/10] w-full rounded-3xl border border-ink-900/10"
                      sizes="(min-width: 640px) 50vw, 100vw"
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-3xl border border-ink-900/10 bg-paper-100/80 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">
                Project details
              </p>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-ink-500">Kind</dt>
                  <dd className="mt-1 font-bold text-ink-950">
                    {project.kind === "personal"
                      ? "Personal project"
                      : "Client project"}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-500">Type</dt>
                  <dd className="mt-1 font-bold text-ink-950">{project.type}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-500">Status</dt>
                  <dd className="mt-1 font-bold text-ink-950">
                    {project.status === "completed"
                      ? "Completed"
                      : "In progress"}
                  </dd>
                </div>
                {project.tags.length > 0 ? (
                  <div>
                    <dt className="font-semibold text-ink-500">Focus</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-600 ring-1 ring-ink-900/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>

            <div className="mt-4 rounded-3xl bg-ink-950 p-6 text-white">
              <h2 className="font-display text-2xl font-semibold leading-tight">
                Want something like this?
              </h2>
              <p className="mt-2 text-sm leading-6 text-paper-200/75">
                Tell me what you&apos;d change for your business and I&apos;ll
                tell you what it takes.
              </p>
              <a
                href={buildProjectWhatsAppUrl(project.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-5 w-full bg-accent-500 hover:bg-accent-400"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp me
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-bold text-accent-700 hover:text-accent-800"
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
          Back to all projects
        </Link>
      </section>
    </article>
  );
}
