'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { ClientLogo } from '@/components/ui/client-logo';
import { SELECTED_WORK_CONTENT, FeaturedProject } from '@/constants/selected-work';
import { useSelectedWorkAnimation } from '@/animation/selected-work';
import { OurFocus } from '@/components/sections/our-focus';
import { buildImageKitUrl } from '@/src/lib/imagekit';

interface ProjectCardProps {
  project: FeaturedProject;
}

function ProjectCard({ project }: ProjectCardProps) {
  const isExternal = project.href.startsWith('http');
  const optimizedSrc = project.imageSrc.includes('ik.imagekit.io')
    ? buildImageKitUrl(project.imageSrc, { width: 700, quality: 75, format: 'auto' })
    : project.imageSrc;

  return (
    <Link
      href={project.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      data-cursor="view"
      data-cursor-text="View"
      aria-label={`View ${project.title} project`}
      className="group relative w-full aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-neutral-950 shadow-2xl transition-all duration-500 hover:border-white/30 hover:shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col justify-end p-5 sm:p-6 cursor-pointer"
    >
      {/* Background Full-Size Image */}
      <Image
        src={optimizedSrc}
        alt={project.title}
        fill
        quality={75}
        loading="lazy"
        unoptimized={optimizedSrc.startsWith('http')}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none select-none"
      />

      {/* Subtle Gradient strictly at the bottom for text contrast */}
      <div
        className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none z-[5]"
        aria-hidden="true"
      />

      {/* Content Overlayed at the Bottom */}
      <div className="relative z-10 flex flex-col justify-end">
        <ClientLogo name={project.title} size="sm" className="mb-2.5 self-start bg-black/55" />

        {project.category && (
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] text-[#fdbb11] uppercase mb-1.5 block drop-shadow-[0_0_12px_rgba(253,187,17,0.4)]">
            {project.category}
          </span>
        )}

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-primary leading-tight drop-shadow-md">
          {project.title}
        </h3>

        {/* Always visible on mobile/tablet; expands on hover on desktop */}
        <div className="mt-2 lg:mt-0 overflow-hidden lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-40 lg:group-hover:opacity-100 lg:group-hover:mt-2.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <p className="text-xs sm:text-sm text-neutral-200 font-normal leading-relaxed font-primary line-clamp-3 drop-shadow">
            {project.description}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function SelectedWork() {
  const { sectionRef, servicesContainerRef, servicesTrackRef } =
    useSelectedWorkAnimation();

  const { headlineLine1, headlineLine2, projects } = SELECTED_WORK_CONTENT;

  return (
    <div
      ref={sectionRef}
      id="selected-work-wrapper"
      className="relative w-full bg-transparent"
    >
      <section
        id="selected-work"
        data-nav-theme="dark"
        className="relative w-full bg-transparent text-white border-t border-white/10 py-12 sm:py-16 lg:py-20"
      >
        {/* Atmospheric Background Glows */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-0"
          aria-hidden="true"
        >
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[700px] h-[500px] bg-[#1c243d]/35 blur-[160px] rounded-full" />
          <div className="absolute top-2/3 right-1/4 w-[500px] h-[400px] bg-[#fdbb11]/5 blur-[140px] rounded-full" />
        </div>

        <Container
          size="full"
          className="relative z-10 max-w-[105rem] px-6 sm:px-10 lg:px-10 xl:px-14"
        >
          {/* Heading above the 4-card row, left-aligned */}
          <div className="flex flex-col items-start text-left mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.14] font-primary text-balance pb-1">
              {headlineLine1}
              <br />
              {headlineLine2}
            </h2>
          </div>

          {/* 4 Cards in a Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-5 xl:gap-6">
            {projects.slice(0, 4).map((project, idx) => (
              <ProjectCard key={project.id || idx} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* Our Focus Section */}
      <OurFocus
        servicesContainerRef={servicesContainerRef}
        servicesTrackRef={servicesTrackRef}
      />
    </div>
  );
}

export default SelectedWork;
