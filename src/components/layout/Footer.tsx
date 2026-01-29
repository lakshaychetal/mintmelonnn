import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background border-t border-background/5">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-mint flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-lg">M</span>
              </div>
              <span className="font-serif font-bold text-xl tracking-tight">
                Mint<span className="text-melon">Melon</span>
              </span>
            </Link>
            <p className="text-background/60 text-sm leading-relaxed max-w-xs">
              Empowering businesses, leaders, and brands for sustainable growth through strategic consulting and innovative solutions.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Contact"].map((link) => (
                <li key={link}>
                  <Link to={link === "Home" ? "/" : `/${link.toLowerCase()}`} className="text-background/60 hover:text-melon transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {["Business Consulting", "Corporate Training", "Digital Marketing"].map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-background/60 hover:text-melon transition-colors text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-background/60 text-sm">
                <Mail className="w-4 h-4 text-melon" />
                hello@mintmelon.in
              </li>
              <li className="flex items-center gap-3 text-background/60 text-sm">
                <Phone className="w-4 h-4 text-melon" />
                +91 98765 43210
              </li>
              <li className="flex items-start gap-3 text-background/60 text-sm">
                <MapPin className="w-4 h-4 text-melon mt-0.5" />
                Mumbai, India
              </li>
            </ul>
            <div className="flex gap-3.5 mt-8">
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-background/5 border border-background/10 flex items-center justify-center hover:bg-melon transition-all group">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-background/40 text-xs">
          <p>© {new Date().getFullYear()} MintMelon Business Consulting LLP.</p>
          <div className="flex gap-6">
            <span className="hover:text-melon cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-melon cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;