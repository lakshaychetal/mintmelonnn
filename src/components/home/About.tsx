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
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background decorative elements */}
              <div className="absolute inset-0 bg-gradient-mint rounded-3xl transform rotate-3 opacity-20" />
              <div className="absolute inset-4 bg-gradient-melon rounded-3xl transform -rotate-2 opacity-15" />
              
              {/* Main visual container */}
              <div className="relative h-full bg-card rounded-3xl border border-border overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-mint-light via-background to-melon-light" />
                <div className="relative h-full flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-mint flex items-center justify-center shadow-mint">
                      <span className="font-serif text-4xl font-bold text-primary-foreground">M</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-2">MintMelon</h3>
                    <p className="text-muted-foreground">Business Consulting LLP</p>
                  </div>
                </div>
              </div>

              {/* Floating stats card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <div className="font-serif text-3xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Years of Excellence</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3 mb-6">
              Your Partner in <span className="text-gradient-mint">Business Excellence</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              MintMelon Business Consulting LLP is a dynamic consulting firm dedicated to helping 
              businesses thrive in today's competitive landscape. We combine strategic expertise 
              with innovative solutions to deliver transformative results.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              From startups seeking direction to established enterprises looking for optimization, 
              our team brings the expertise and passion needed to drive meaningful growth.
            </p>

            {/* Reasons list */}
            <ul className="space-y-4 mb-8">
              {reasons.map((reason, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{reason}</span>
                </li>
              ))}
            </ul>

            <Button asChild className="bg-gradient-mint shadow-mint hover:opacity-90">
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
