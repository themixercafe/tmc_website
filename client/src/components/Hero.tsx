import heroImage from "@assets/IMG_8811_1786632258425.jpg";

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[560px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Clean Contrast Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Table spread with Brazilian, Turkish and French food"
          className="w-full h-full object-cover object-center brightness-105 contrast-[1.04] saturate-[1.06]"
        />
        {/* Smooth gradient scrim so both the cafe interior/pastries and the headline stay crisp and readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative -translate-y-10 md:-translate-y-16 z-10 container mx-auto px-4 text-center text-white max-w-4xl">
        <div className="animate-in slide-in-from-bottom-10 fade-in duration-1000">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight text-white"
            style={{ textShadow: "0 4px 24px rgba(0, 0, 0, 0.75)" }}
          >
            Where Cultures Meet <br />
            <span className="text-secondary italic">&amp; Flavors Blend!!</span>
          </h1>
        </div>
      </div>
      
    </section>
  );
}
