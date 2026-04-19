import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform origin-top" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
          
          <div>
            <span className="text-primary font-semibold tracking-[0.3em] uppercase text-sm mb-4 block">
              Private Appointments
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Contact Salon
            </h2>
            <p className="text-foreground/70 mb-10 text-lg leading-relaxed font-light">
              Experience the luxury of undivided attention. Request a private viewing of our collections or consult with our master jewelers on a bespoke creation.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-foreground mb-2">Location</h4>
                <p className="text-foreground/70 font-light">125 Fifth Avenue, Suite 14<br/>New York, NY 10003</p>
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-foreground mb-2">Hours</h4>
                <p className="text-foreground/70 font-light">Monday – Saturday: 10am – 7pm<br/>Sunday: By Appointment</p>
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-foreground mb-2">Inquiries</h4>
                <p className="text-foreground/70 font-light">concierge@rgjewelers.com<br/>+1 (212) 555-0199</p>
              </div>
            </div>
          </div>

          <div className="bg-background p-8 md:p-12 shadow-xl border border-border/50">
            <h3 className="text-2xl font-serif font-bold mb-6">Request an Appointment</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-foreground/80">Full Name</label>
                <Input className="border-b-2 border-x-0 border-t-0 rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary shadow-none" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-foreground/80">Email</label>
                <Input type="email" className="border-b-2 border-x-0 border-t-0 rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary shadow-none" placeholder="jane@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-foreground/80">Interest</label>
                <Input className="border-b-2 border-x-0 border-t-0 rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary shadow-none" placeholder="Bridal, Bespoke, Collection Viewing" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-foreground/80">Message</label>
                <Textarea className="border-b-2 border-x-0 border-t-0 rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary shadow-none min-h-[100px] resize-none" placeholder="Please provide any preferences for your visit..." />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-foreground text-background text-sm font-bold tracking-widest uppercase hover:bg-primary transition-all relative overflow-hidden group"
              >
                <span className="relative z-10">Send Request</span>
                <div className="absolute inset-0 w-full h-full animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
