import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const reasons = [
  "Proven track record with 100+ successful clients",
  "Expert team with diverse industry experience",
  "Customized solutions tailored to your needs",
  "Results-driven approach with measurable outcomes",
];

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-16 md:py-24 bg-secondary/30 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-1 relative w-full max-w-[300px] md:max-w-md mx-auto lg:mx-0"
          >
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-gradient-mint rounded-[2rem] transform rotate-3 opacity-20" />
              <div className="absolute inset-4 bg-gradient-melon rounded-[2rem] transform -rotate-2 opacity-15" />
              <div className="relative h-full bg-card rounded-[2rem] border border-border overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-mint-light via-background to-melon-light" />
                <div className="relative h-full flex items-center justify-center p-6 md:p-10">
                  <div className="text-center">
                    <img 
                      src="/favicon.png" 
                      alt="MintMelon" 
                      className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-4 md:mb-6 rounded-3xl shadow-mint object-cover"
                    />
                    <h3 className="font-serif text-xl md:text-2xl font-bold mb-2">
                      <span className="text-primary">Mint</span>
                      <span className="text-melon">Melon</span>
                    </h3>
                    <p className="text-muted-foreground text-sm md:text-lg">Business Consulting LLP</p>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="!absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-card rounded-2xl p-4 md:p-6 shadow-2xl animated-border-card scale-90 md:scale-100"
              >
                <div className="font-serif text-xl md:text-3xl font-bold bg-gradient-to-r from-mint to-melon bg-clip-text text-transparent">5+</div>
                <div className="text-[10px] md:text-xs font-semibold text-muted-foreground uppercase tracking-wider">Years of Excellence</div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-2"
          >
            <span className="text-primary font-bold text-[10px] md:text-xs uppercase tracking-[0.2em]">About Us</span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold mt-3 mb-4 md:mb-6 tracking-tight">
              Your Partner in <span className="text-gradient-mint">Business Excellence</span>
            </h2>
            <div className={`space-y-3 md:space-y-4 mb-5 md:mb-8 text-xs md:text-base leading-relaxed text-muted-foreground ${!isExpanded ? "line-clamp-4 md:line-clamp-none" : ""}`}>
              <p>MintMelon Business Consulting LLP is a dynamic consulting firm dedicated to helping 
              businesses thrive in today's competitive landscape. We combine strategic expertise 
              with innovative solutions to deliver transformative results.</p>
              <p>From startups seeking direction to established enterprises looking for optimization, 
              our team brings the expertise and passion needed to drive meaningful growth.</p>
            </div>
            
             <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="md:hidden text-primary font-semibold text-xs mb-5 underline underline-offset-4"
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>

            <ul className="space-y-2 md:space-y-4 mb-6 md:mb-10">
              {reasons.map((reason, i) => (
                <li key={i} className="flex items-center gap-3 text-xs md:text-base">
                  <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{reason}</span>
                </li>
              ))}
            </ul>

            <Button 
              asChild 
              size="lg" 
              className="bg-gradient-mint button-shine text-primary-foreground shadow-lg shadow-mint/20 hover:shadow-xl hover:shadow-mint/40 hover:-translate-y-1 transition-all duration-300 px-8 h-12 text-sm"
            >
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;