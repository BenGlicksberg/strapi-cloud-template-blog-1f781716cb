import { getMediaUrl } from "@/lib/media";
import { Media } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Video({
  media,
  className,
}: {
  media: { video: Media; poster: Media };
  className?: string;
}) {
  return (
    <video
      src={getMediaUrl(media.video.url)}
      poster={getMediaUrl(media.poster.url)}
      className={cn("aspect-video w-full object-cover rounded-2xl", className)}
      muted
      controls={false}
      autoPlay
      loop
      playsInline
    />
  );
}
