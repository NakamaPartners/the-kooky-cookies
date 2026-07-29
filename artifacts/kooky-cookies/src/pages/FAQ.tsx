import { motion } from "framer-motion";
import { Link } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function FAQ() {
  const faqs = [
    {
      q: "Do the gluten-free cookies really taste the same?",
      a: "Yes. Seriously. We spent months developing a proprietary flour blend that behaves identically to regular flour in our recipes. There is no sandy texture, no weird aftertaste, and no crumbling into a million pieces when you take a bite."
    },
    {
      q: "Are the vegan cookies also gluten-free?",
      a: "They can be! Every flavour we launch comes in three distinct variations: Regular, Gluten-Free, and Vegan (which is also dairy-free). Just select the variation you need when adding to your cart."
    },
    {
      q: "When do you ship?",
      a: "We ship nationwide every Monday, Tuesday, and Wednesday. This ensures your cookies are in transit during the week and never sit in a hot postal warehouse over the weekend. All cookies are baked fresh the day they are shipped."
    },
    {
      q: "How long do the cookies stay fresh?",
      a: "They stay fresh and gooey for up to a week in their original packaging at room temperature. Want to save them for later? Pop them in the freezer for up to 3 months. Just microwave for 15-20 seconds to revive that fresh-baked magic."
    },
    {
      q: "Can I order for a large event or wedding?",
      a: "Absolutely. We love catering events. Please visit our Corporate Gifts page to send us an inquiry, or shoot us an email if you need a custom setup for a wedding or party."
    },
    {
      q: "Is there cross-contamination risk?",
      a: "While we take cross-contamination incredibly seriously (using separate equipment, thoroughly sanitizing stations, and baking GF batches separately), we do operate in a shared kitchen space that handles wheat. If you have a severe, life-threatening allergy, please consult your physician before consuming."
    }
  ];

  return (
    <div className="w-full min-h-screen bg-primary/8 pt-8 pb-16 md:pb-32">
      <div className="container mx-auto px-4 max-w-3xl">
        
        <div className="text-center mb-8 md:mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 text-foreground"
          >
            Frequently Asked <span className="text-secondary italic">Questions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-foreground/70"
          >
            Everything you need to know before you take a bite.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-12 shadow-sm border border-primary/20"
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border/50 border bg-background px-6 rounded-2xl">
                <AccordionTrigger className="text-left font-bold text-lg hover:no-underline py-6 data-[state=open]:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 leading-relaxed pb-6 text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-16 text-center"
        >
          <p className="text-foreground/60 mb-6">Still have a question? We're all ears.</p>
          <Button asChild variant="outline" className="rounded-full border-foreground/20 text-foreground hover:bg-foreground hover:text-background h-12 px-8">
            <a href="mailto:hello@kookycookie.com">Email Us</a>
          </Button>
        </motion.div>

      </div>
    </div>
  );
}
