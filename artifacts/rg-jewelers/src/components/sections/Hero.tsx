import { Button } from "@/components/ui/button";
import HeroBg from "@assets/Gemini_Generated_Image_8cti9z8cti9z8cti_1776602848456.png";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background with an overlaid gradient to ensure text readability */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: `url(${HeroBg})` }}
      />
      <div className="absolute inset-0 z-10 bg-background/60 backdrop-blur-[2px]" />

      <div className="container relative z-20 mx-auto px-6 flex flex-col items-center text-center">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both delay-150">
          <span className="text-primary font-semibold tracking-[0.3em] uppercase text-sm mb-4 block">
            Exquisite Craftsmanship
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6 leading-tight text-balance">
            Timeless Elegance,<br/>Crafted for You
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto mb-10 font-light text-balance leading-relaxed">
            Discover a world of luminous beauty. Our high-jewelry salon presents collections that capture light and imagination.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#trending"
              className="px-8 py-4 bg-primary text-primary-foreground text-sm font-bold tracking-widest uppercase hover:bg-primary/90 transition-all w-full sm:w-auto relative overflow-hidden group"
            >
              <span className="relative z-10">Explore Collection</span>
              <div className="absolute inset-0 w-full h-full animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="#about"
              className="px-8 py-4 bg-transparent border border-primary text-primary text-sm font-bold tracking-widest uppercase hover:bg-primary/5 transition-all w-full sm:w-auto"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
