import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

import orangeCranberryImg from "@assets/kooky/cookie_orange_cranberry.jpg";
import chaiLatteImg from "@assets/kooky/cookie_chai_latte.jpg";
import strawberryShortcakeImg from "@assets/kooky/cookie_strawberry_shortcake.jpg";
import chocolateChunkImg from "@assets/kooky/cookie_chocolate_chunk.jpg";
import caramelCookiesCreamImg from "@assets/kooky/cookie_caramel_cookies_cream.jpg";

export default function Shop() {
  const flavours = [
    {
      id: 1,
      name: "Chocolate Chunk",
      description: "The classic, elevated. Brown butter dough stuffed with massive chunks of semi-sweet and dark chocolate. Melts perfectly when warmed.",
      img: chocolateChunkImg,
      tags: ["GF", "Vegan", "Classic"],
    },
    {
      id: 2,
      name: "Orange Cranberry",
      description: "Zesty orange infused dough folded with tart dried cranberries. A bright, punchy, and surprisingly comforting bite.",
      img: orangeCranberryImg,
      tags: ["GF", "Vegan", "Seasonal"],
    },
    {
      id: 3,
      name: "Chai Latte",
      description: "Warm spices woven through a soft dough, stuffed with a creamy, melt-in-your-mouth white chocolate core.",
      img: chaiLatteImg,
      tags: ["GF", "New"],
    },
    {
      id: 4,
      name: "Strawberry Shortcake",
      description: "Vanilla bean dough speckled with real freeze-dried strawberries and stuffed with a velvety cream cheese center.",
      img: strawberryShortcakeImg,
      tags: ["GF", "Fan Favorite"],
    },
    {
      id: 5,
      name: "Caramel Cookies & Cream",
      description: "Dark chocolate crumb dough filled with a luscious caramel core. Sweet, salty, and incredibly decadent.",
      img: caramelCookiesCreamImg,
      tags: ["GF", "Indulgent"],
    }
  ];

  return (
    <div className="w-full min-h-screen bg-primary/5 pt-8 pb-12 md:pb-24">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="max-w-3xl mb-8 md:mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 text-foreground"
          >
            The <span className="text-secondary italic">Menu</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-foreground/70"
          >
            Our flavors rotate, but our standards don't. Every cookie below is available in regular, gluten-free, or vegan. Choose your fighter.
          </motion.p>
        </div>

        {/* Filters (Visual only for this static demo) */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          <Button variant="secondary" className="rounded-full bg-foreground text-background hover:bg-foreground/90">All Flavours</Button>
          <Button variant="outline" className="rounded-full">Gluten-Free Available</Button>
          <Button variant="outline" className="rounded-full">Vegan Available</Button>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {flavours.map((flavour, i) => (
            <motion.div
              key={flavour.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="group flex flex-col bg-card rounded-[2rem] border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                {flavour.tags.includes("New") && (
                  <div className="absolute top-4 right-4 z-10 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    NEW
                  </div>
                )}
                <img 
                  src={flavour.img} 
                  alt={flavour.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback if generated image isn't ready or fails
                    (e.target as HTMLImageElement).src = orangeCranberryImg;
                  }}
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {flavour.tags.filter(t => t === 'GF' || t === 'Vegan').map(tag => (
                    <span 
                      key={tag} 
                      className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                        tag === 'GF' ? 'bg-primary text-foreground' : 'bg-secondary/30 text-foreground'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-foreground">{flavour.name}</h3>
                <p className="text-foreground/70 mb-8 flex-grow leading-relaxed">
                  {flavour.description}
                </p>
                
                <Button asChild className="w-full rounded-xl py-6 text-lg bg-foreground text-background hover:bg-primary hover:text-foreground transition-all">
                  <a href="https://kookycookie.com" target="_blank" rel="noopener noreferrer">
                    Order Now
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 md:mt-24 bg-primary/30 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 text-center border border-primary/40"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Can't decide?</h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-xl mx-auto">
            Build a custom assortment box. Mix regular, gluten-free, and vegan cookies in one box to make everyone happy.
          </p>
          <Button asChild size="lg" className="rounded-full bg-secondary text-background hover:bg-secondary/90 h-14 px-8 text-lg">
            <a href="https://kookycookie.com" target="_blank" rel="noopener noreferrer">
              Build a Box
            </a>
          </Button>
        </motion.div>

      </div>
    </div>
  );
}
