import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";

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
 * Full-width hero. Copy on the left, a tall photo collage on the right that
 * grows with the viewport. Edges line up with the navbar pill and the shared
 * page container. Stacks on mobile with the collage as a short row.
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
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-white px-4 pt-24 pb-5 text-[#0f0f0f] sm:px-6 sm:pt-28 lg:px-10 lg:pt-32 2xl:px-14"
    >
      {/* Soft brand-tinted backdrop shapes (decorative) */}
      <div
        aria-hidden="true"
        className="bg-brand-primary/10 absolute -top-40 -right-40 -z-10 size-[28rem] rounded-full blur-3xl lg:size-[40rem]"
      />
      <div
        aria-hidden="true"
        className="bg-brand-accent/15 absolute -bottom-40 -left-32 -z-10 size-80 rounded-full blur-3xl lg:size-[30rem]"
      />

      <div className="mx-auto grid w-full max-w-[96rem] flex-1 content-center items-center gap-10 py-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-4 sm:gap-6">
            <Image
              src="/brand/club-logo.png"
              alt="Rotaract Club of Kathmandu Height logo"
              width={583}
              height={170}
              preload
              className="h-12 w-auto sm:h-16 xl:h-20"
            />
            <span
              className="h-10 w-px bg-black/15 xl:h-12"
              aria-hidden="true"
            />
            <Image
              src="/brand/theme-logo.png"
              alt="Presidential theme logo: Developing Competent Leaders"
              width={434}
              height={228}
              preload
              className="h-14 w-auto sm:h-[4.5rem] xl:h-24"
            />
          </div>

          <Reveal y={8}>
            <p className="bg-brand-primary/10 text-brand-primary mt-8 inline-flex flex-wrap items-center gap-x-2 rounded-full px-4 py-2 text-[0.6875rem] leading-snug font-semibold tracking-[0.12em] uppercase sm:text-xs xl:mt-10">
              <span
                aria-hidden="true"
                className="bg-brand-primary size-1.5 rounded-full"
              />
              Rotary year {rotaryYear} &middot; RID 3292
            </p>
          </Reveal>

          <SplitTextReveal
            as="h1"
            text={hasTheme ? theme : "Rotaract Club of\nKathmandu Height"}
            className="mt-4 text-[clamp(2.5rem,8.5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-[clamp(3rem,7vw,4.5rem)] lg:text-[clamp(3.25rem,5.4vw,5.5rem)] 2xl:text-[6.5rem]"
          />

          <Reveal delay={0.4}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0f0f0f]/75 sm:text-lg xl:max-w-2xl xl:text-xl">
              {intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <PillLink
                href="/join"
                tone="pink"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-base"
              >
                Join us
                <ArrowRight className="size-4" aria-hidden="true" />
              </PillLink>
              <PillLink
                href="#projects"
                tone="black"
                className="px-7 py-3.5 text-base"
              >
                Explore our work
              </PillLink>
            </div>
          </Reveal>
        </div>

        <Reveal
          y={32}
          delay={0.2}
          className="relative grid h-[22rem] grid-cols-5 grid-rows-2 gap-3 sm:h-[32rem] sm:gap-4 lg:h-[clamp(30rem,66svh,50rem)]"
        >
          <div className="relative col-span-3 row-span-2 overflow-hidden rounded-3xl bg-[#fbeef3] shadow-[0_30px_60px_-30px_rgba(166,18,79,0.45)]">
            <Image
              src={mockImages.youthGroup.src}
              alt={mockImages.youthGroup.alt}
              fill
              preload
              sizes="(min-width: 1024px) 34vw, 60vw"
              className="object-cover object-bottom"
            />
          </div>
          {SIDE_PHOTOS.map((image) => (
            <div
              key={image.src}
              className="relative col-span-2 overflow-hidden rounded-3xl bg-[#fbeef3] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 24vw, 40vw"
                className="object-cover"
              />
            </div>
          ))}

          {/* Floating fact chip */}
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-xl ring-1 ring-black/5 backdrop-blur sm:bottom-6 sm:left-6 sm:px-5 sm:py-4">
            <span
              aria-hidden="true"
              className="bg-brand-accent size-2.5 shrink-0 rounded-full"
            />
            <div className="text-left">
              <p className="text-[0.625rem] font-medium tracking-wider text-[#0f0f0f]/55 uppercase">
                Chartered
              </p>
              <p className="text-sm font-semibold sm:text-base">
                {charterDate}
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="text-brand-primary mx-auto flex w-full max-w-[96rem] items-center justify-between gap-4 border-t border-black/10 pt-4 text-xs sm:text-sm">
        <p>Service Above Self</p>
        <a
          href="#facts"
          className="focus-visible:outline-ring inline-flex items-center gap-2 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span className="hidden sm:inline">scroll</span>
          <ArrowDown className="size-4" aria-hidden="true" />
          <span className="sr-only sm:hidden">Scroll down</span>
        </a>
        <p className="text-right">Fellowship Through Service</p>
      </div>
    </section>
  );
}

export { Hero };
