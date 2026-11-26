"use client";

import ProjectImage from "@/components/project-image";
import TiltedCard from "@/components/reactbits/TiltedCard";

type ProjectShowcaseProps = {
  src: string | null;
  alt: string;
  name: string;
  priority?: boolean;
};

/**
 * The project hero: a real screenshot inside React Bits' TiltedCard.
 * ProjectImage keeps the next/image optimisation and the text fallback for
 * projects that do not have a screenshot yet.
 */
export default function ProjectShowcase({
  src,
  alt,
  name,
  priority = false,
}: ProjectShowcaseProps) {
  return (
    <TiltedCard
      className="h-full w-full"
      containerWidth="100%"
      containerHeight="100%"
      imageWidth="100%"
      imageHeight="100%"
      radius="1.6rem"
      rotateAmplitude={7}
      scaleOnHover={1.015}
      shadow={0.3}
      glare={0.25}
      showTooltip={false}
      intro={false}
    >
      <ProjectImage
        src={src}
        alt={alt}
        name={name}
        priority={priority}
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="h-full w-full rounded-[1.6rem]"
      />
    </TiltedCard>
  );
}
