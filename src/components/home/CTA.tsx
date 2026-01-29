import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="relative overflow-hidden bg-slate-light py-32">
      <div className="absolute top-0 left-0 w-64 h-64 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.05),transparent_60%)]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.05),transparent_70%)]" />
      
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-[3rem] p-12 lg:p-20 border shadow-2xl"
        >
          <div className="grid lg:grid-cols-5 items-center gap-12">
            <div className="lg:col-span-3 text-center lg:text-left">
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
                Ready to Transform Your Business?
              </h2>
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
                Let's discuss how MintMelon can help you achieve your business goals. 
                Schedule a free consultation with our experts today.
              </p>
            </div>
            
            <div className="lg:col-span-2 flex flex-col sm:flex-row gap-5 justify-center lg:justify-end">
              <Button
                asChild
                className="bg-gradient-mint text-primary-foreground shadow-lg shadow-mint/20 hover:shadow-xl hover:shadow-mint/40 hover:-translate-y-1 transition-all duration-300 h-16 px-10 text-lg rounded-2xl"
              >
                <Link to="/contact">
                  Schedule Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-2 border-border hover:border-melon hover:text-melon hover:bg-melon/5 transition-all duration-300 h-16 px-10 text-lg rounded-2xl"
              >
                <Link to="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;