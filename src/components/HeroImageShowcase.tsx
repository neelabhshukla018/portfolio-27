import React from "react";
import Image from "next/image";

export function HeroImageShowcase() {
  return (
    <div className="mx-auto flex w-full max-w-[440px] items-start justify-center gap-4 lg:mr-0 lg:ml-auto lg:max-w-[480px] lg:gap-5">
      <div className="w-[48%] shrink-0">
        <Image
          src="/images/phone-left.png"
          alt="Car rental app home screen"
          width={310}
          height={665}
          priority
          className="h-auto w-full"
        />
      </div>
      <div className="mt-8 w-[48%] shrink-0 sm:mt-10">
        <Image
          src="/images/phone-right.png"
          alt="Car rental app BMW M550i details screen"
          width={310}
          height={666}
          priority
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
