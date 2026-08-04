import { ButtonBlock } from "@/components/ui/button-block";
import Image from "next/image";

export function Hero({
  title,
  actions,
}: {
  title: string;
  actions: { url: string; label: string }[];
}) {
  return (
    <section className="md:h-screen flex items-center bg-primary text-foreground-light pt-43 pb-20 md:py-0">
      <div className="container">
        <div className="grid grid-cols-12 items-center gap-y-15">
          <div className="col-span-12 md:col-span-5">
            <div className="flex flex-col gap-5">
              <h1 className="text-h2 text-balance">{title}</h1>
              <div className="flex items-baseline text-xs gap-1.25">
                Powered by{" "}
                <Image
                  src="/logo-mount-sinai.png"
                  alt="Mount Sinai"
                  width={61}
                  height={21}
                />
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <div className="flex flex-col gap-2">
              {actions.map((action, index) => (
                <ButtonBlock key={index} href={action.url}>
                  {action.label}
                </ButtonBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
