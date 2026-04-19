import HeroBg from "@assets/Gemini_Generated_Image_khbkzjkhbkzjkhbk_(1)_1776602848456.png";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-black">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105" 
        style={{ backgroundImage: `url(${HeroBg})` }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/80 via-black/45 to-black/80" />
      <div className="absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="container relative z-20 mx-auto px-6 pt-28 flex flex-col items-center text-center">
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both delay-150">
          <span className="text-primary font-semibold tracking-[0.35em] uppercase text-xs sm:text-sm mb-5 block">
            Private Jewelry Salon
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-white mb-7 leading-tight text-balance drop-shadow-2xl">
            Timeless Elegance,<br/>Crafted for You
          </h1>
          <p className="text-base sm:text-lg text-white/82 max-w-2xl mx-auto mb-10 font-light text-balance leading-relaxed">
            Discover signature gold, diamonds, and meaningful gifts selected with care by RG Jewelers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#trending"
              className="px-8 py-4 bg-primary text-primary-foreground text-sm font-bold tracking-widest uppercase hover:bg-primary/90 transition-all w-full sm:w-auto relative overflow-hidden group shadow-[0_0_35px_rgba(212,166,36,0.35)]"
            >
              <span className="relative z-10">Shop Now</span>
              <div className="absolute inset-0 w-full h-full animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="#about"
              className="px-8 py-4 bg-white/5 border border-primary text-primary text-sm font-bold tracking-widest uppercase hover:bg-primary/10 transition-all w-full sm:w-auto backdrop-blur-sm"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
