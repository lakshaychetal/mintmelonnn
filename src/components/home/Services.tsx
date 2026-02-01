import { motion } from "framer-motion";
import { Briefcase, Users, Megaphone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const services = [
  {
    icon: Briefcase,
    title: "Business Consulting",
    description: "Strategic guidance for startups and MSMEs to optimize operations, plan growth, and achieve sustainable success.",
    features: ["Strategy Development", "Operations Optimization", "Financial Planning"],
    color: "primary",
  },
  {
    icon: Users,
    title: "Corporate Training",
    description: "Transform your workforce with leadership development programs and wealth management workshops.",
    features: ["Leadership Development", "Wealth Management", "Team Building"],
    color: "primary",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "End-to-end digital solutions from branding to performance marketing that drive measurable results.",
    features: ["Social Media Marketing", "SEO & Content", "Paid Campaigns"],
    color: "primary",
  },
];

const Services = () => {
  return (
    <section className="pt-8 pb-12 md:py-32 bg-background overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left md:text-center max-w-2xl md:mx-auto mb-10 md:mb-20"
        >
          <span className="text-primary font-bold text-[10px] md:text-xs uppercase tracking-[0.2em]">What We Do</span>
          <h2 className="font-serif text-2xl md:text-5xl font-bold mt-3 mb-4 md:mb-6 tracking-tight">
            Three Pillars of Your Growth
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg">
            Comprehensive solutions designed to empower your business at every stage of its journey.
          </p>
        </motion.div>

        <div className="hidden md:grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-card rounded-3xl p-10 border border-border hover:border-melon/50 transition-all duration-500 hover:shadow-melon"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-500 ${service.color === "melon" ? "bg-melon-light text-melon" : "bg-secondary text-primary group-hover:bg-melon-light group-hover:text-melon"}`}>
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">{service.description}</p>
              <ul className="space-y-3 mb-10">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary group-hover:bg-melon transition-colors duration-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="inline-flex items-center text-base font-bold text-primary group-hover:text-melon transition-colors duration-500">
                Learn More
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {services.map((service, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="group border rounded-2xl px-4 bg-card data-[state=open]:border-melon/50 transition-colors duration-300">
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-center gap-4 text-left">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${service.color === "melon" ? "bg-melon-light text-melon" : "bg-secondary text-primary group-data-[state=open]:bg-melon-light group-data-[state=open]:text-melon"}`}>
                      <service.icon className="w-5 h-5" />
                    </div>
                    <span className="font-serif text-base font-bold">{service.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <p className="text-muted-foreground text-xs leading-relaxed mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-xs font-medium text-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary group-data-[state=open]:bg-melon transition-colors duration-300" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/services" className="group/link inline-flex items-center text-xs font-bold text-primary group-data-[state=open]:text-melon transition-colors duration-300">
                    Learn More
                    <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Services;