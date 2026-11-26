import Link from "next/link";

import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { ArrowRightIcon } from "@/components/icons";
import ProjectImage from "@/components/project-image";
import { Badge, StatusBadge, TechChips } from "@/components/ui";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard
      theme="light"
      className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-soft"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
        tabIndex={-1}
      >
        <ProjectImage
          src={project.image}
          alt={`Preview of ${project.title}`}
          name={project.title}
          className="h-full w-full"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">{project.type}</Badge>
          <StatusBadge status={project.status} />
          {project.kind === "personal" ? (
            <Badge variant="outline">Personal project</Badge>
          ) : null}
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold leading-tight tracking-tight text-ink-950">
          <Link
            href={`/projects/${project.slug}`}
            className="transition hover:text-brand-700"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-700">
          {project.summary}
        </p>

        <div className="mt-auto pt-5">
          <TechChips items={project.techStack} limit={3} />
          <Link
            href={`/projects/${project.slug}`}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:text-brand-800"
          >
            View project
            <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}
