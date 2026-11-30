import Image from "next/image";

import { mockImages } from "@/config/mock-images";
import { siteConfig } from "@/config/site";
import { isTodo } from "@/lib/content";
import { getSiteSettings } from "@/lib/queries/settings";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AboutStatement } from "@/components/home/AboutStatement";

interface AboutSettings {
  mission?: string;
  vision?: string;
}

const stripEnds = (text: string) =>
  text.replace(/^To /, "").replace(/\.$/, "").trim();
const lowerFirst = (text: string) =>
  text.charAt(0).toLowerCase() + text.slice(1);

/**
 * About section. The headline has its own band above the photo so it never
 * covers faces; the mission and vision sentence rises from the bottom edge.
 */
async function AboutPreview() {
  const settings = await getSiteSettings();
  const about = (settings.about ?? {}) as AboutSettings;
  const mission = about.mission ?? siteConfig.mission;
  const vision = about.vision ?? siteConfig.vision;

  const statement =
    isTodo(mission) || isTodo(vision)
      ? null
      : `Our mission is to ${lowerFirst(stripEnds(mission))}, guided by our vision of ${lowerFirst(stripEnds(vision))}.`;

  return (
    <section id="about" className="bg-white text-[#0f0f0f]">
      <Container className="relative z-10 pt-32 sm:pt-40">
        <SectionHeading title="A youth-led club serving in Kathmandu." />
      </Container>

      <div className="relative isolate -mt-8 flex min-h-[90svh] items-end overflow-hidden sm:-mt-14">
        <Image
          src={mockImages.friendsSeated.src}
          alt={mockImages.friendsSeated.alt}
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        {/* Soft white fade at the top so the headline reads where it overlaps the photo. */}
        <div
          className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-t from-[#0f0f0f]/70 via-transparent to-transparent"
          aria-hidden="true"
        />

        {statement && (
          <Container className="w-full pt-40">
            <AboutStatement>{statement}</AboutStatement>
          </Container>
        )}
      </div>
    </section>
  );
}

export { AboutPreview };
