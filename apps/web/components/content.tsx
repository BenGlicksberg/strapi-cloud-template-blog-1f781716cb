import { Featured } from "@/components/sections/featured";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { IntroVideo } from "@/components/sections/intro-video";
import { Profile } from "@/components/sections/profile";
import { Team } from "@/components/sections/team";
import { Page } from "@/lib/types";
import React from "react";

const blocksMap = {
  "sections.hero": Hero,
  "sections.intro-video": IntroVideo,
  "sections.highlights": Highlights,
  "sections.profile": Profile,
  "sections.featured": Featured,
  "sections.team": Team,
} as const;

interface Props {
  blocks: Page["body"];
}

export function Content({ blocks }: Props) {
  return blocks?.map((block) => {
    const Component = blocksMap[block.__component as keyof typeof blocksMap];

    if (!Component) {
      console.warn(`No component found for: ${block.__component}`);
      return null;
    }

    return (
      <React.Suspense key={block.id || block.__component} fallback={null}>
        {/* @ts-expect-error block.__component guarantees the right shape here */}
        <Component {...block} />
      </React.Suspense>
    );
  });
}
