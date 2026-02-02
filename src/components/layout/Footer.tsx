import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background border-t border-background/5">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16">
          <div className="space-y-6 md:space-y-8 text-center md:text-left">
            <Link to="/" className="flex items-center justify-center md:justify-start gap-2">
              <img src="/final.png" alt="MintMelon Logo" className="h-14 w-auto object-contain" />
            </Link>
            <p className="text-background/60 text-base leading-relaxed max-w-xs mx-auto md:mx-0">
              Empowering businesses, leaders, and brands for sustainable growth through strategic consulting and innovative solutions.
            </p>
          </div>

          {/* Desktop/Tablet Layout */}
          <div className="hidden md:block">
            <h4 className="font-serif font-bold text-xl mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About", "Services", "Case Studies", "Projects", "Contact"].map((link) => (
                <li key={link}>
                  <Link to={link === "Home" ? "/" : link === "Case Studies" ? "/case-studies" : link === "Projects" ? "/projects" : `/${link.toLowerCase()}`} className="text-background/60 hover:text-melon transition-colors text-base font-medium">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:block">
            <h4 className="font-serif font-bold text-xl mb-8">Our Services</h4>
            <ul className="space-y-4">
              {["Business Consulting", "Corporate Training", "Digital Marketing"].map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-background/60 hover:text-melon transition-colors text-base font-medium">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Accordion */}
          <div className="md:hidden border-t border-background/10">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="quick-links" className="border-b border-background/10">
                <AccordionTrigger className="text-lg font-bold font-serif hover:no-underline hover:text-melon py-4">Quick Links</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-3 pb-4">
                    {["Home", "About", "Services", "Case Studies", "Projects", "Contact"].map((link) => (
                      <li key={link}>
                        <Link to={link === "Home" ? "/" : link === "Case Studies" ? "/case-studies" : link === "Projects" ? "/projects" : `/${link.toLowerCase()}`} className="text-background/60 block py-1 text-base">
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="services" className="border-b border-background/10">
                <AccordionTrigger className="text-lg font-bold font-serif hover:no-underline hover:text-melon py-4">Our Services</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-3 pb-4">
                    {["Business Consulting", "Corporate Training", "Digital Marketing"].map((service) => (
                      <li key={service}>
                        <Link to="/services" className="text-background/60 block py-1 text-base">
                          {service}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-serif font-bold text-xl mb-6 md:mb-8 md:block hidden">Contact Us</h4>
             <h4 className="font-serif font-bold text-xl mb-6 md:hidden mt-8">Contact Us</h4>
            <ul className="space-y-5 flex flex-col items-center md:items-start">
              <li className="flex items-center gap-4 text-background/60 text-base">
                <Mail className="w-5 h-5 text-melon" />
                hello@mintmelon.in
              </li>
              <li className="flex items-center gap-4 text-background/60 text-base">
                <Phone className="w-5 h-5 text-melon" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-4 text-background/60 text-base text-center md:text-left">
                <MapPin className="w-5 h-5 text-melon shrink-0" />
                Mumbai, Maharashtra, India
              </li>
            </ul>
            <div className="flex gap-4 mt-8 md:mt-10 justify-center md:justify-start">
              {[
                { Icon: Linkedin, href: "https://www.linkedin.com/company/mintmelon" },
                { Icon: Twitter, href: "#" },
                { Icon: Instagram, href: "https://www.instagram.com/mintmelon.consulting?igsh=MzVucXc4bjI5ZTVj" }
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-background/5 border border-background/10 flex items-center justify-center hover:bg-melon transition-all group">
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-24 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-6 text-background/40 text-sm font-medium text-center md:text-left">
          <p>© {new Date().getFullYear()} MintMelon Business Consulting LLP. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-melon cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-melon cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;