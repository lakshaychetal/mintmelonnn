import { motion } from "framer-motion";
import { Briefcase, Users, Megaphone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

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
    <section className="py-32 bg-background">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">What We Do</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mt-5 mb-6 tracking-tight">
            Three Pillars of Your Growth
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive solutions designed to empower your business at every stage of its journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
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
      </div>
    </section>
  );
};

export default Services;