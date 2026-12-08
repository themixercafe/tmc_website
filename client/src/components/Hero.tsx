import heroImage from "@assets/IMG_8811_1786632258425.jpg";

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[580px] flex items-center justify-center overflow-hidden">
      {/* Background Image — framed from bottom so all pastries are fully visible and brightened */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Table spread with Brazilian, Turkish and French food"
          className="w-full h-full object-cover object-bottom brightness-[1.14] contrast-[1.03] saturate-[1.08]"
        />
        {/* Smooth feathered fog over the tables/background — fades seamlessly into the sharp pastry counter */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            background: "rgba(255, 250, 242, 0.14)",
            maskImage: "linear-gradient(to bottom, black 0%, black 52%, transparent 67%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 52%, transparent 67%)",
          }}
        />
        {/* Subtle top gradient for navbar legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative -translate-y-24 md:-translate-y-32 z-10 container mx-auto px-4 text-center text-white max-w-4xl">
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
