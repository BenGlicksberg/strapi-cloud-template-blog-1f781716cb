import { Video } from "@/components/ui/video";
import { Media } from "@/lib/types";
import { BlocksContent, BlocksRenderer } from "@strapi/blocks-react-renderer";

export function IntroVideo({
  title,
  video,
}: {
  title: BlocksContent;
  video: { video: Media; poster: Media };
}) {
  return (
    <section className="py-20 md:py-36">
      <div className="container">
        <div className="grid grid-cols-12">
          <div className="col-span-12 md:col-span-8 md:col-start-3">
            <div className="flex flex-col gap-25 text-center items-center">
              <h2 className="text-h1 md:text-7xl text-muted-dark [&_strong]:text-primary [&_strong]:font-semibold text-balance">
                <BlocksRenderer content={title} />
              </h2>

              <Video media={video} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
