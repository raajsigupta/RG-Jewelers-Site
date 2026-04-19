import HeroImg from "@assets/Gemini_Generated_Image_khbkzjkhbkzjkhbk_(1)_1776602848456.png";

export function About() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative group">
            <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
            <img 
              src={HeroImg} 
              alt="RG Jewelers Craftsmanship" 
              className="relative z-10 w-full h-auto object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
          </div>
          
          <div className="order-1 md:order-2">
            <span className="text-primary font-semibold tracking-[0.3em] uppercase text-sm mb-4 block">
              The Heritage
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              A Legacy of Brilliance
            </h2>
            <p className="text-foreground/70 mb-6 text-lg leading-relaxed font-light">
              Since our founding, RG Jewelers has been dedicated to curating the most exceptional diamonds and precious stones from around the world. We believe that jewelry is more than an accessory—it is a wearable work of art, a marker of life’s most precious moments.
            </p>
            <p className="text-foreground/70 mb-10 text-lg leading-relaxed font-light">
              Our private salon experience ensures that every client receives the utmost attention, allowing us to help you find or create a piece that perfectly reflects your unique story.
            </p>
            
            <a
              href="#contact"
              className="inline-block border-b-2 border-primary text-primary font-bold tracking-wider uppercase text-sm pb-1 hover:text-foreground hover:border-foreground transition-colors"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
