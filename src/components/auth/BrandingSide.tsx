import Image from "next/image";

// <======< Branding Left Side >======>
export default function BrandingSide() {
  return (
    <div className="relative w-full lg:w-[58%] min-h-65 sm:min-h-80 lg:min-h-screen lg:h-screen flex flex-col justify-between overflow-hidden bg-stone-100 shrink-0">
      {/* Background Banner */}
      <Image
        src="/login/banner.avif"
        alt="AL Jabal Technical Services"
        fill
        priority
        className="object-cover object-center"
        sizes="(max-width: 1024px) 100vw, 58vw"
      />

      {/* Top Branding Content */}
      <div className="relative z-10 pt-5 sm:pt-7 lg:pt-8 pb-6 sm:pb-8 px-5 sm:px-8 lg:px-12 flex flex-col items-start max-w-lg">
        {/* Logo Badge */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 mb-3 sm:mb-4 drop-shadow-md transition-transform duration-300 hover:scale-105">
          <Image
            src="/logo.svg"
            alt="AL Jabal Technical Services Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Text Block with Subtle Soft White Effect */}
        <div className="relative">
          {/* Subtle ambient white glow on text background */}
          <div className="absolute -inset-3 sm:-inset-4 bg-white/65 rounded-2xl blur-xl pointer-events-none -z-10" />

          {/* Heading */}
          <h1 className="text-xl sm:text-2xl lg:text-[34px] font-semibold leading-tight text-[#1a1a1a] font-playfair">
            Crafting Excellence.
            <span className="block text-[#b3802b] font-playfair mt-0.5">Creating Experiences.</span>
          </h1>

          {/* Small Accent Line */}
          <div className="w-10 h-0.5 bg-[#b3802b] rounded-full my-2.5 sm:my-3" />

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-black max-w-sm leading-relaxed font-normal">
            Technical services, premium quality and modern solutions for your space.
          </p>
        </div>
      </div>

      {/* Bottom spacer for clean layout balance */}
      <div className="relative z-10 p-4 sm:p-6 hidden lg:block" />
    </div>
  );
}
