import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-mint-light rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-melon-light rounded-full blur-3xl opacity-40" />
      
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-secondary px-5 py-2 rounded-full mb-10"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-secondary-foreground uppercase tracking-wider text-[hsl(150,60%,55%)]">
              Trusted by 100+ Businesses
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8 tracking-tight"
          >
            Empowering <span className="text-gradient-mint">Businesses</span>,{" "}
            <span className="text-melon">Leaders</span>, and Brands for{" "}
            <span className="relative inline-block">
              Growth
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 10C50 2 150 2 198 10" stroke="hsl(var(--melon))" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Strategic consulting, transformative training, and digital marketing solutions 
            that drive measurable results for startups and enterprises alike.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-gradient-mint button-shine text-primary-foreground shadow-lg shadow-mint/20 hover:shadow-xl hover:shadow-mint/40 hover:-translate-y-1 transition-all duration-300 text-base px-10 h-14"
            >
              <Link to="/contact">
                Book a Consultation
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base px-10 h-14 border-2 bg-background/50 hover:bg-background hover:border-melon hover:text-melon transition-all duration-300"
            >
              <Link to="/services">Explore Services</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-3 gap-3 md:gap-12 mt-16 md:mt-32 max-w-3xl mx-auto"
          >
            {[
              { value: "100+", label: "Clients Served" },
              { value: "500+", label: "Training Sessions" },
              { value: "95%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-3 md:p-6 rounded-2xl animated-border-card bg-card/50 flex flex-col justify-center">
                <div className="font-serif text-xl md:text-4xl font-bold bg-gradient-to-r from-mint to-melon bg-clip-text text-transparent">{stat.value}</div>
                <div className="text-[10px] md:text-sm font-medium text-muted-foreground mt-1 md:mt-2 uppercase tracking-wide leading-tight">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;