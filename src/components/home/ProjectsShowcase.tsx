import { mockImages } from "@/config/mock-images";
import { SectionHeading } from "@/components/layout/SectionHeading";
import {
  ProjectPanels,
  type ProjectPanel,
} from "@/components/projects/ProjectPanels";
import { PillLink } from "@/components/ui/PillLink";

// Text is limited to facts in docs/CONTENT_BRIEF.md; the last panel is an
// explicit placeholder. Photos are mock images.
const PROJECTS: ProjectPanel[] = [
  {
    title: "Project Jyoti",
    tag: "Community Service",
    meta: "July 2026 · Kavrepalanchok",
    summary:
      "School-level eye screening to identify vision problems early and improve access to treatment, jointly supported with partners in Nepal and Canada.",
    image: mockImages.schoolChildren,
  },
  {
    title: "Presidents' Night 2026",
    tag: "District event",
    meta: "Pokhara · Co-host",
    summary:
      "The club was announced as a co-host of the Rotaract District 3292 evening for club presidents, district council members and the training team.",
    image: mockImages.audience,
  },
  {
    title: "Club Charter",
    tag: "Milestone",
    meta: "6 January 2026",
    summary:
      "Rotaract Club of Kathmandu Height was chartered in Rotary International District 3292.",
    image: mockImages.friendsSunset,
  },
  {
    title: "Next project",
    tag: "Coming soon",
    meta: "Details to be announced",
    summary: "Follow our socials to hear what the club takes on next.",
    image: mockImages.sapling,
  },
];

/** Our projects: left-aligned heading row above expanding photo panels. */
function ProjectsShowcase() {
  return (
    <section
      id="projects"
      className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24 2xl:px-14"
    >
      <div className="mx-auto max-w-[96rem]">
        <div className="mb-10 flex flex-col items-start gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading title="Our projects." align="left" />
          <PillLink href="/projects">View all projects</PillLink>
        </div>
        <ProjectPanels projects={PROJECTS} />
      </div>
    </section>
  );
}

export { ProjectsShowcase };
