import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

import storeImg from "@assets/kooky/kooky_cookies_yelp.jpg";

export default function About() {
  return (
    <div className="w-full min-h-screen bg-primary/5 pt-8 pb-12 md:pb-24">
      <div className="container mx-auto px-4 max-w-5xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-10 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 text-foreground leading-tight">
              West Knoxville <br />
              <span className="text-secondary italic">Baked.</span>
            </h1>
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
              <p>
                Kooky Cookies didn't start in a boardroom. It started in a kitchen in West Knoxville because we were tired of the "gluten-free option" being a sad, crumbly afterthought wrapped in plastic at the register.
              </p>
              <p>
                If you have a gluten intolerance or allergy, you know the drill: your friends get the warm, gooey, half-pound stuffed cookies, and you get a cardboard disc. We decided that was unacceptable.
              </p>
              <p className="font-bold text-foreground">
                We believe gluten-free shouldn't be the backup plan. It should be the main event.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/50 rounded-[3rem] rotate-3 translate-x-4 translate-y-4"></div>
            <img 
              src={storeImg} 
              alt="Kooky Cookies Storefront" 
              className="relative z-10 w-full rounded-[3rem] shadow-2xl border-4 border-background object-cover aspect-square"
            />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-foreground text-background rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 text-center mb-12 md:mb-24"
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold mb-5 md:mb-8">
            The Same Baker.<br />The Same Oven.<br />The Same Love.
          </h2>
          <p className="text-xl text-background/80 max-w-2xl mx-auto mb-12 leading-relaxed">
            Every flavor we release is rigorously tested to ensure the gluten-free and vegan versions are completely indistinguishable from the regular ones. We use premium ingredients, bake in small batches, and refuse to compromise on texture or taste.
          </p>
          <Button asChild size="lg" className="rounded-full bg-secondary text-background hover:bg-secondary/90 h-14 px-10 text-lg">
            <Link href="/shop">
              Taste the Difference
            </Link>
          </Button>
        </motion.div>

      </div>
    </div>
  );
}
