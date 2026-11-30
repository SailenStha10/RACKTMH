import Image from "next/image";

import { mockImages } from "@/config/mock-images";
import { siteConfig } from "@/config/site";
import { isTodo } from "@/lib/content";
import { getCurrentRotaryYear } from "@/lib/rotary-year";
import { getSiteSettings } from "@/lib/queries/settings";
import { Reveal } from "@/components/motion/Reveal";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { PillLink } from "@/components/ui/PillLink";

interface HeroSettings {
  theme?: string;
  intro?: string;
  charterDate?: string;
}

const SIDE_PHOTOS = [mockImages.beachCleanup, mockImages.handsTogether];

/**
 * Two columns on the same width as the navbar: copy on the left, a photo
 * collage on the right. Every left edge lines up with the navbar pill.
 */
async function Hero() {
  const rotaryYear = getCurrentRotaryYear();
  const settings = await getSiteSettings();
  const hero = (settings.hero ?? {}) as HeroSettings;
  const theme = hero.theme ?? siteConfig.theme;
  const intro = hero.intro ?? siteConfig.intro;
  const charterDate = hero.charterDate ?? siteConfig.charterDate;
  const hasTheme = !isTodo(theme);

  return (
    <section
      id="home"
      className="flex min-h-svh flex-col bg-white px-4 pt-24 pb-5 text-[#0f0f0f] sm:px-6 sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-5xl flex-1 content-center items-center gap-10 py-6 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-4 sm:gap-5">
            <Image
              src="/brand/club-logo.png"
              alt="Rotaract Club of Kathmandu Height logo"
              width={583}
              height={170}
              preload
              className="h-12 w-auto sm:h-16"
            />
            <span className="h-10 w-px bg-black/15" aria-hidden="true" />
            <Image
              src="/brand/theme-logo.png"
              alt="Presidential theme logo: Developing Competent Leaders"
              width={434}
              height={228}
              preload
              className="h-14 w-auto sm:h-[4.5rem]"
            />
          </div>

          <Reveal y={8}>
            <p className="text-brand-primary mt-8 text-xs leading-relaxed font-medium tracking-[0.12em] uppercase">
              Rotary year {rotaryYear} &middot; RID 3292 &middot;{" "}
              <span className="whitespace-nowrap">Chartered {charterDate}</span>
            </p>
          </Reveal>

          <SplitTextReveal
            as="h1"
            text={hasTheme ? theme : "Rotaract Club of\nKathmandu Height"}
            className="mt-3 text-[clamp(2.25rem,9.5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
          />

          <Reveal delay={0.4}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#0f0f0f]/75 sm:text-lg">
              {intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href="/join" tone="pink">
                Join us
              </PillLink>
              <PillLink href="#projects" tone="black">
                Explore our work
              </PillLink>
            </div>
          </Reveal>
        </div>

        <Reveal
          y={32}
          delay={0.2}
          className="grid h-[22rem] grid-cols-5 grid-rows-2 gap-3 sm:h-[30rem] sm:gap-4"
        >
          <div className="relative col-span-3 row-span-2 overflow-hidden rounded-3xl bg-[#fbeef3]">
            <Image
              src={mockImages.youthGroup.src}
              alt={mockImages.youthGroup.alt}
              fill
              preload
              sizes="(min-width: 1024px) 300px, 60vw"
              className="object-cover object-bottom"
            />
          </div>
          {SIDE_PHOTOS.map((image) => (
            <div
              key={image.src}
              className="relative col-span-2 overflow-hidden rounded-3xl bg-[#fbeef3]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 200px, 40vw"
                className="object-cover"
              />
            </div>
          ))}
        </Reveal>
      </div>

      <div className="text-brand-primary mx-auto flex w-full max-w-5xl items-center justify-between gap-4 border-t border-black/10 pt-4 text-xs">
        <p>Service Above Self</p>
        <a
          href="#facts"
          className="focus-visible:outline-ring inline-flex items-center gap-2 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          scroll <span aria-hidden="true">&darr;</span>
        </a>
        <p className="text-right">Fellowship Through Service</p>
      </div>
    </section>
  );
}

export { Hero };
