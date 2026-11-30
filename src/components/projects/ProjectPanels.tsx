"use client";

import * as React from "react";
import Image from "next/image";

import type { MockImage } from "@/config/mock-images";
import { cn } from "@/lib/utils";

interface ProjectPanel {
  title: string;
  tag: string;
  meta: string;
  summary: string;
  image: MockImage;
}

/**
 * Wide screens: a row of tall photo panels where the hovered, focused or tapped
 * one opens to show its details. Smaller screens: stacked cards, all open.
 */
function ProjectPanels({ projects }: { projects: readonly ProjectPanel[] }) {
  const [active, setActive] = React.useState(0);

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:flex lg:h-[32rem] lg:gap-3">
      {projects.map((project, i) => {
        const open = i === active;
        return (
          <li
            key={project.title}
            onMouseEnter={() => setActive(i)}
            className={cn(
              "relative h-96 min-w-0 overflow-hidden rounded-3xl bg-[#0f0f0f] text-white lg:h-auto lg:basis-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-out motion-reduce:lg:transition-none",
              open ? "lg:grow-[5]" : "lg:grow",
            )}
          >
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 1024px) 640px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/5"
            />

            <span
              aria-hidden="true"
              className="absolute top-5 left-5 flex size-9 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#0f0f0f]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* Sideways title shown while a panel is closed. */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 text-lg font-semibold whitespace-nowrap transition-opacity duration-300 [writing-mode:vertical-rl] lg:block",
                open ? "opacity-0" : "opacity-100 delay-200",
              )}
            >
              {project.title}
            </span>

            {/* Fixed width on wide screens so text does not reflow while the panel grows. */}
            <div
              className={cn(
                "absolute bottom-0 left-0 w-full p-6 transition-opacity duration-300 lg:w-[28rem] lg:p-8",
                open ? "lg:opacity-100 lg:delay-200" : "lg:opacity-0",
              )}
            >
              <span className="bg-brand-primary inline-block rounded-full px-3 py-1 text-xs font-medium">
                {project.tag}
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight lg:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-white/70">{project.meta}</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/90">
                {project.summary}
              </p>
            </div>

            {/* Covers a closed panel so it can be opened by tap or keyboard. */}
            <button
              type="button"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-pressed={open}
              className="absolute inset-0 hidden rounded-3xl focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white lg:block"
            >
              <span className="sr-only">Show {project.title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export { ProjectPanels };
export type { ProjectPanel };
