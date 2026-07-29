import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

import corporateBoxImg from "@assets/kooky/corporate_gift_box.jpg";
import chocChunkBoxImg from "@assets/kooky/cookie_chocolate_chunk_box.jpg";

export default function Corporate() {
  return (
    <div className="w-full min-h-screen bg-primary/5 pt-8 pb-12 md:pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Hero */}
        <div className="text-center mb-10 md:mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 md:mb-6 text-foreground"
          >
            Gifts That Don't <br /> <span className="text-primary italic">Suck.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-foreground/70 max-w-2xl mx-auto"
          >
            No more boring branded pens or generic popcorn tins. Send a box of massive, gourmet stuffed cookies that your team or clients will actually fight over.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-12 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl">
              <img 
                src={corporateBoxImg} 
                alt="Corporate Gift Box" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = chocChunkBoxImg;
                }}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-primary/10 p-6 rounded-2xl border border-primary/20">
                <h3 className="text-xl font-bold text-foreground mb-2">Inclusive Gifting</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  We seamlessly integrate Gluten-Free and Vegan options into your order so no one feels left out.
                </p>
              </div>
              <div className="bg-secondary/10 p-6 rounded-2xl border border-secondary/20">
                <h3 className="text-xl font-bold text-foreground mb-2">Custom Notes</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Include a personalized message in every box. We handle the printing and packing.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-card border border-border p-6 md:p-12 rounded-[1.5rem] md:rounded-[2rem] shadow-lg"
          >
            <h2 className="text-3xl font-bold mb-2">Request a Quote</h2>
            <p className="text-foreground/60 mb-6">Fill out the details below and we'll get back to you within 24 hours.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">First Name</label>
                  <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Last Name</label>
                  <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Smith" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Company Email</label>
                <input type="email" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="jane@company.com" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Estimated Volume</label>
                <select className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors">
                  <option>10 - 50 boxes</option>
                  <option>50 - 100 boxes</option>
                  <option>100+ boxes</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Event Date or Deadline</label>
                <input type="date" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Additional Details</label>
                <textarea rows={4} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell us about your event or recipients..."></textarea>
              </div>

              <Button type="submit" className="w-full rounded-xl h-14 text-lg bg-foreground text-background hover:bg-primary hover:text-foreground transition-all">
                Send Inquiry <Send className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
