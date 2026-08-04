import Image from "next/image";

export function Map() {
  return (
    <div>
      <Image
        src="/map.jpg"
        alt="Map"
        className="object-cover w-full h-auto"
        width={1128}
        height={601}
      />
    </div>
  );
}
