import { ArrowRight } from "@/components/icons/arrow-right";
import { Divider } from "@/components/ui/divider";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getMediaUrl } from "@/lib/media";
import { Card } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BlocksContent, BlocksRenderer } from "@strapi/blocks-react-renderer";
import Link from "next/link";

export function Highlights({
  eyebrow,
  title,
  cards = [],
}: {
  eyebrow: string;
  title: BlocksContent;
  cards: Card[];
}) {
  return (
    <section>
      <div className="container">
        <Eyebrow>{eyebrow}</Eyebrow>

        <h2 className="text-h1 text-muted-dark mt-15 md:mt-30 max-w-3xl [&_strong]:text-primary [&_strong]:font-semibold">
          <BlocksRenderer content={title} />
        </h2>

        <div className="grid md:grid-cols-12 md:gap-20 py-15 md:py-35">
          <div className="md:col-span-5 order-1 md:order-2">
            <video
              src={getMediaUrl(cards[0].media.url)}
              autoPlay
              muted
              controls={false}
              loop
              className="w-full object-cover aspect-square rounded-xl"
            />
          </div>
          <div className="md:col-span-7 order-2 md:order-1">
            {cards.map((card, index) => {
              return (
                <div key={index}>
                  <div className="flex gap-8 py-10">
                    <div className="text-primary text-4xl md:text-[4rem] font-semibold tracking-[-0.01em] leading-[1] min-w-16">
                      0{index + 1}
                    </div>
                    <div className="pt-4">
                      <h3 className="text-primary font-medium text-xl md:text-2xl leading-[110%]">
                        {card.title}
                      </h3>
                      <div className={cn("pt-4", index !== 0 && "hidden")}>
                        {card.description && (
                          <div className="text-muted mb-11 md:text-lg">
                            <BlocksRenderer content={card.description} />
                          </div>
                        )}

                        {card.action && (
                          <Link
                            href={card.action.url}
                            className="flex items-center gap-2 font-medium text-primary-dark leading-[110%]"
                          >
                            <span>{card.action.label}</span>
                            <ArrowRight />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                  <Divider className="text-foreground-light" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
