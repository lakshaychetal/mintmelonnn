import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="relative overflow-hidden bg-slate-light py-8 md:py-16">
      <div className="absolute top-0 left-0 w-64 h-64 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.05),transparent_60%)]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.05),transparent_70%)]" />
      
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-card rounded-2xl md:rounded-[2.5rem] p-6 md:p-10 border border-melon/20 shadow-melon max-w-3xl mx-auto"
        >
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 bg-mint-light/30 px-3 py-1 rounded-full mb-4 border border-mint/20">
              <Sparkles className="w-3 h-3 text-primary" />
              <span className="text-[10px] md:text-xs font-bold text-primary tracking-[0.15em] uppercase">DIRECT PATH TO GROWTH</span>
            </div>

            <h2 className="font-serif text-xl md:text-3xl font-bold text-foreground mb-3 md:mb-5 tracking-tight leading-tight">
              Ready to <span className="text-primary italic">Transform</span> Your Business?
            </h2>
            
            <p className="text-muted-foreground text-xs md:text-base leading-relaxed max-w-lg mx-auto mb-6 md:mb-8">
              Let's discuss how MintMelon can help you achieve your business goals. 
              Schedule a free consultation with our experts today.
            </p>
            
            <div className="flex flex-col xs:flex-row items-center justify-center gap-3 md:gap-8 w-full xs:w-auto">
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-mint/20 hover:shadow-xl hover:shadow-mint/40 transition-all duration-300 h-9 md:h-11 px-5 md:px-8 text-xs md:text-sm rounded-full w-full xs:w-auto min-w-[160px]"
              >
                <Link to="/contact">
                  Schedule Consultation
                  <ArrowRight className="ml-2 w-3.5 h-3.5" />
                </Link>
              </Button>

              <Link 
                to="/services"
                className="group inline-flex items-center justify-center text-xs md:text-sm font-medium text-foreground hover:text-primary transition-colors duration-300 py-2"
              >
                View Services
                <ArrowRight className="ml-2 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;