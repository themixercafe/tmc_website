import heroImage from "@assets/hero_professional_tags.jpg";

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Background Image — balanced framing so the French painting, evil eye, and all pastries are visible */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Table spread with Brazilian, Turkish and French food"
          className="w-full h-full object-cover object-[center_72%] brightness-[1.12] contrast-[1.03] saturate-[1.06]"
        />
        {/* Soft fog band focused on the dining tables only — leaves the French frame & evil eye above and pastries below clear */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            background: "rgba(255, 250, 242, 0.08)",
            maskImage: "linear-gradient(to bottom, transparent 0%, transparent 32%, black 44%, black 52%, transparent 62%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, transparent 32%, black 44%, black 52%, transparent 62%)",
          }}
        />
        {/* Subtle top gradient for navbar legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative -translate-y-16 md:-translate-y-24 z-10 container mx-auto px-4 text-center text-white max-w-4xl">
        <div className="animate-in slide-in-from-bottom-10 fade-in duration-1000">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight text-white"
            style={{ textShadow: "0 3px 18px rgba(0, 0, 0, 0.85), 0 1px 4px rgba(0, 0, 0, 0.9)" }}
          >
            Where Cultures Meet <br />
            <span className="text-secondary italic">&amp; Flavors Blend!!</span>
          </h1>
        </div>
      </div>
      
    </section>
  );
}
