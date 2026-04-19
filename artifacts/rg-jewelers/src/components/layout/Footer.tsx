export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="text-3xl font-serif font-bold tracking-widest text-primary mb-6">
              RG JEWELERS
            </div>
            <p className="text-background/60 font-light max-w-sm mb-6 leading-relaxed">
              Crafting luminous beauty for generations. Discover the ultimate expression of elegance and refinement.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-background mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#trending" className="text-background/60 hover:text-primary transition-colors text-sm">Trending Now</a></li>
              <li><a href="#new" className="text-background/60 hover:text-primary transition-colors text-sm">What's New</a></li>
              <li><a href="#gifting" className="text-background/60 hover:text-primary transition-colors text-sm">Gifting</a></li>
              <li><a href="#about" className="text-background/60 hover:text-primary transition-colors text-sm">Our Story</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-background mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-background/60 hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-background/60 hover:text-primary transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-background/60 hover:text-primary transition-colors text-sm">Shipping & Returns</a></li>
              <li><a href="#" className="text-background/60 hover:text-primary transition-colors text-sm">Care Guide</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-background/40 text-sm">
            &copy; {new Date().getFullYear()} RG Jewelers. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-background/40 hover:text-primary transition-colors text-sm uppercase tracking-widest">Instagram</a>
            <a href="#" className="text-background/40 hover:text-primary transition-colors text-sm uppercase tracking-widest">Pinterest</a>
            <a href="#" className="text-background/40 hover:text-primary transition-colors text-sm uppercase tracking-widest">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
