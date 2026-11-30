import Image from "next/image";

import type { MockImage } from "@/config/mock-images";
import { Section } from "@/components/layout/Section";

function ComingSoon({ title, image }: { title: string; image: MockImage }) {
  return (
    <Section title={title} className="pt-32 sm:pt-40">
      <div className="relative mx-auto aspect-4/3 max-w-5xl overflow-hidden rounded-3xl bg-[#fbeef3] sm:aspect-21/9">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          sizes="(min-width: 1088px) 1024px, 100vw"
          className="object-cover"
        />
      </div>
    </Section>
  );
}

export { ComingSoon };
