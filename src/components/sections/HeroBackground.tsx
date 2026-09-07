import Image from "next/image";

interface HeroBackgroundProps {
  image: string;
  objectPosition?: string;
}

export function HeroBackground({ image, objectPosition = "center" }: HeroBackgroundProps) {
  return (
    <>
      {/* Mobile: static image at its real aspect ratio, no crop */}
      <img src={image} alt="" className="block w-full sm:hidden" />

      {/* sm and up: full-bleed background */}
      <div className="absolute inset-0 hidden overflow-hidden sm:block">
        <Image src={image} alt="" fill priority sizes="100vw" style={{ objectPosition }} className="object-cover" />
        <div className="absolute inset-0 bg-black/30" />
      </div>
    </>
  );
}