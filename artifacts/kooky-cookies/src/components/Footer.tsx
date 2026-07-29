import { Link } from "wouter";
import { Instagram, MapPin, Mail, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-16">
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <span className="font-display font-semibold text-3xl tracking-tight text-background block mb-6">
                kooky cookies
              </span>
            </Link>
            <p className="text-background/80 text-sm mb-6 max-w-sm">
              A cookie shop where gluten-free isn't the backup plan. Small-batch, hand-crafted, and completely obsessive.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/the_kooky_cookies"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-primary">Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/shop">
                  <span className="text-background/80 hover:text-background transition-colors cursor-pointer text-sm">
                    Our Flavours
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <span className="text-background/80 hover:text-background transition-colors cursor-pointer text-sm">
                    Our Story
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/corporate">
                  <span className="text-background/80 hover:text-background transition-colors cursor-pointer text-sm">
                    Corporate Gifts
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/faq">
                  <span className="text-background/80 hover:text-background transition-colors cursor-pointer text-sm">
                    FAQ
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-primary">Visit & Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-background/80 text-sm">
                  West Knoxville<br />
                  Kingston Pike<br />
                  Knoxville, TN
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <a href="mailto:hello@kookycookie.com" className="text-background/80 hover:text-background text-sm">
                  hello@kookycookie.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-primary">Join the Kooky Club</h4>
            <p className="text-background/80 text-sm mb-4">
              Get the drop on new flavours before they sell out.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="bg-background/10 border border-background/20 rounded-full px-4 py-2 text-sm text-background w-full focus:outline-none focus:border-primary placeholder:text-background/40"
              />
              <Button type="button" size="icon" className="rounded-full bg-secondary hover:bg-secondary/90 text-background shrink-0">
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} Kooky Cookies. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-background/60">
            <span className="hover:text-background cursor-pointer">Privacy Policy</span>
            <span className="hover:text-background cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
