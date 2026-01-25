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
    color: "melon",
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
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3 mb-4">
            Three Pillars of Your Growth
          </h2>
          <p className="text-muted-foreground">
            Comprehensive solutions designed to empower your business at every stage of its journey.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  service.color === "melon"
                    ? "bg-melon-light text-melon"
                    : "bg-secondary text-primary"
                }`}
              >
                <service.icon className="w-7 h-7" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <Link
                to="/services"
                className="inline-flex items-center text-sm font-medium text-primary hover:text-melon transition-colors"
              >
                Learn More
                <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
