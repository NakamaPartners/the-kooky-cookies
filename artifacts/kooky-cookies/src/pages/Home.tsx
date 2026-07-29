import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import orangeCranberryImg from "@assets/kooky/cookie_orange_cranberry.jpg";
import chaiLatteImg from "@assets/kooky/cookie_chai_latte.jpg";
import strawberryShortcakeImg from "@assets/kooky/cookie_strawberry_shortcake.jpg";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex items-center pt-14 pb-10 sm:pt-20 sm:pb-20 md:pb-32 overflow-hidden bg-primary/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,_hsl(171_56%_67%_/_0.35)_0%,_transparent_55%)]" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,_hsl(32_60%_51%_/_0.12)_0%,_transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeInUp} className="mb-4">
                <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-foreground font-semibold text-sm border border-primary/30">
                  West Knoxville Proud
                </span>
              </motion.div>
              <motion.h1 
                variants={fadeInUp}
                className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground leading-[1.1] mb-4 sm:mb-6"
              >
                A cookie shop where <span className="text-secondary italic">gluten-free</span> isn't the backup plan.
              </motion.h1>
              <motion.p 
                variants={fadeInUp}
                className="text-lg md:text-xl text-foreground/80 mb-8 max-w-xl"
              >
                Every flavour comes in regular, gluten-free, and vegan. Same baker, same oven, same obsessive love. Because everyone deserves an outrageously stuffed cookie.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="rounded-full text-lg h-14 px-8 bg-foreground text-background hover:bg-foreground/90 hover:scale-105 transition-all">
                  <a href="https://kookycookie.com" target="_blank" rel="noopener noreferrer">
                    Order Nationwide
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full text-lg h-14 px-8 border-foreground/20 hover:bg-foreground/5 hover:border-foreground/40">
                  <Link href="/shop">
                    See the Menu
                  </Link>
                </Button>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="mt-6 sm:mt-10 flex items-center gap-4 text-sm font-medium text-foreground/70">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                      <Star className="w-4 h-4 text-secondary fill-secondary" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-foreground">Over <span className="font-bold text-secondary">5,000+</span> happy bellies</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-secondary rounded-[3rem] rotate-6 scale-95 opacity-20 blur-xl"></div>
              <img 
                src={orangeCranberryImg} 
                alt="Orange Cranberry Cookie" 
                className="relative z-10 w-full h-auto object-cover rounded-[3rem] shadow-2xl border-8 border-background"
              />
              {/* Floating Badge */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 z-20 bg-background p-4 rounded-2xl shadow-xl border border-border rotate-3 animate-[bounce_4s_infinite]">
                <p className="font-display text-xl text-primary font-bold">100% GF Options</p>
                <p className="text-sm font-medium text-foreground/60">Tastes exactly the same.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Flavour / Anatomy */}
      <section className="py-12 md:py-24 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="order-2 lg:order-1"
            >
              <img 
                src={chaiLatteImg} 
                alt="Chai Latte Cookie Anatomy" 
                className="w-full rounded-[2rem] shadow-2xl"
              />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-1 lg:order-2"
            >
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
                Anatomy of a <span className="text-primary font-display tracking-wide">Kooky</span> Cookie
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-xl text-background/80 mb-8 leading-relaxed">
                We don't do flat. We don't do boring. Each cookie is a half-pound masterpiece of contrasting textures, stuffed with fillings that melt when warm.
              </motion.p>
              
              <div className="space-y-6">
                {[
                  { title: "Crispy Edges, Gooey Center", desc: "Baked at high heat to lock in the shape while keeping the inside dangerously soft." },
                  { title: "No Compromise Ingredients", desc: "Premium chocolate, real brown butter, and gluten-free flours that don't taste like sand." },
                  { title: "The Stuffing", desc: "Every flavor hides a secret payload—caramel, ganache, or cream cheese frosting." }
                ].map((feature, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex gap-4">
                    <div className="mt-1 bg-primary/20 p-2 rounded-full h-fit">
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-1 text-primary">{feature.title}</h4>
                      <p className="text-background/70">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Teaser Grid */}
      <section className="py-12 md:py-24 bg-primary/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-16">
            <h2 className="text-4xl font-bold mb-4">Current Obsessions</h2>
            <p className="text-lg text-foreground/70">
              Our flavours rotate, but the obsession remains. Every cookie is available in regular, GF, and Vegan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Strawberry Shortcake", img: strawberryShortcakeImg, tag: "Fan Favorite" },
              { name: "Orange Cranberry", img: orangeCranberryImg, tag: "Seasonal" },
              { name: "Chai Latte", img: chaiLatteImg, tag: "New" }
            ].map((cookie, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative bg-background rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute top-4 left-4 z-10 bg-background/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-foreground">
                    {cookie.tag}
                  </div>
                  <img 
                    src={cookie.img} 
                    alt={cookie.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{cookie.name}</h3>
                  <div className="flex gap-2 mb-4">
                    <span className="text-xs font-bold px-2 py-1 bg-primary text-foreground rounded">GF</span>
                    <span className="text-xs font-bold px-2 py-1 bg-secondary/30 text-foreground rounded">V</span>
                  </div>
                  <Button variant="ghost" className="w-full group-hover:bg-primary group-hover:text-foreground transition-colors">
                    View Details <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" className="rounded-full bg-secondary hover:bg-secondary/90 text-white font-semibold">
              <Link href="/shop">Explore All Flavours</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works / Shipping */}
      <section className="py-12 md:py-24 bg-primary text-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,_rgba(255,255,255,0.4)_0%,_transparent_60%)] pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">How to get your hands on them</h2>
            <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-80">
              We ship nationwide, but we do it right. No stale cookies sitting in a warehouse.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Pick Your Box", desc: "Mix and match your favorites. Choose regular, GF, or Vegan for each." },
              { step: "02", title: "Fresh Baked", desc: "We bake to order. Every single batch is made fresh in West Knoxville." },
              { step: "03", title: "Shipped Mon-Wed", desc: "We ship early in the week so your box doesn't sit in a post office over the weekend." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-background/20 backdrop-blur-sm rounded-3xl p-8 border border-background/30 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="opacity-90 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-16">Don't just take our word for it</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "I legitimately cried. I haven't had a cookie this good since my Celiac diagnosis 5 years ago.", author: "Sarah M.", location: "Nashville, TN" },
              { text: "The fact that they make the exact same crazy stuffed flavors in gluten-free is unheard of. A godsend.", author: "David L.", location: "Austin, TX" },
              { text: "My non-GF husband ate my GF chocolate chunk by mistake and didn't even notice. That's the ultimate test.", author: "Emily R.", location: "Seattle, WA" }
            ].map((review, i) => (
              <div key={i} className="bg-muted/40 p-8 rounded-3xl text-left relative">
                <Star className="text-secondary fill-secondary w-8 h-8 mb-6" />
                <p className="text-lg font-medium mb-6 leading-relaxed">"{review.text}"</p>
                <div>
                  <p className="font-bold">{review.author}</p>
                  <p className="text-sm text-foreground/60">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-12 md:py-24 bg-primary/20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-4">Join the Cult</h2>
            <p className="text-xl text-foreground/70 mb-8">
              Follow us on Instagram for drop announcements, behind-the-scenes baking, and ridiculous cookie pulls.
            </p>
            <Button asChild size="lg" className="rounded-full bg-foreground text-background hover:bg-primary hover:text-foreground transition-colors px-10 h-14 text-lg">
              <a href="https://instagram.com/the_kooky_cookies" target="_blank" rel="noopener noreferrer">
                @the_kooky_cookies
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-16 md:py-32 bg-secondary text-background text-center relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-5 md:mb-8">Ready to get Kooky?</h2>
          <p className="text-lg md:text-2xl mb-8 md:mb-10 max-w-2xl mx-auto opacity-90">
            Join the Kooky Club newsletter to get the drop on new flavours, or order a box today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="rounded-full text-xl h-16 px-12 bg-background text-secondary hover:bg-background/90 hover:scale-105 transition-all shadow-xl">
              <a href="https://kookycookie.com" target="_blank" rel="noopener noreferrer">
                Order Now
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-xl h-16 px-12 border-background/40 hover:bg-background/10 text-background" onClick={() => window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'})}>
              Join Newsletter
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
