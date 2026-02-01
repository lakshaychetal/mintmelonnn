import { motion } from "framer-motion";
import { Briefcase, Users, Megaphone, CheckCircle2, TrendingUp, DollarSign, BarChart3, Target, Zap, Share2, Search, PenTool } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTA from "@/components/home/CTA";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    id: "consulting",
    icon: Briefcase,
    title: "Business Consulting",
    tagline: "Strategic guidance for sustainable growth",
    description: "We help startups and MSMEs navigate complex business challenges with data-driven strategies and hands-on support. From market entry to scaling operations, we're your trusted growth partner.",
    features: [
      { icon: TrendingUp, title: "Strategy Development", desc: "Market analysis, competitive positioning, and growth roadmaps" },
      { icon: BarChart3, title: "Operations Optimization", desc: "Process improvement, efficiency audits, and workflow redesign" },
      { icon: DollarSign, title: "Financial Planning", desc: "Budgeting, forecasting, and investment readiness preparation" },
    ],
    industries: ["Startups", "MSMEs", "E-commerce", "Manufacturing"],
    color: "primary",
  },
  {
    id: "training",
    icon: Users,
    title: "Corporate Employee Training",
    tagline: "Transform your workforce into leaders",
    description: "Our specialized training programs equip your team with the skills and mindset needed to excel. We focus on practical, outcome-oriented learning that delivers lasting impact.",
    features: [
      { icon: Target, title: "Leadership Development", desc: "Executive coaching, management skills, and team leadership" },
      { icon: DollarSign, title: "Wealth Management Workshops", desc: "Financial literacy and investment planning for employees" },
      { icon: Users, title: "Team Building", desc: "Collaborative exercises and communication enhancement" },
    ],
    industries: ["Corporates", "Banks", "IT Companies", "Startups"],
    color: "melon",
  },
  {
    id: "marketing",
    icon: Megaphone,
    title: "Digital Marketing",
    tagline: "Amplify your brand's digital presence",
    description: "End-to-end digital marketing solutions that drive visibility, engagement, and conversions. We combine creativity with analytics to deliver campaigns that generate real results.",
    features: [
      { icon: Share2, title: "Social Media Marketing", desc: "Content strategy, community management, and paid campaigns" },
      { icon: Search, title: "SEO & Content", desc: "Search optimization, content creation, and link building" },
      { icon: PenTool, title: "Branding & Design", desc: "Visual identity, messaging, and brand guidelines" },
    ],
    industries: ["D2C Brands", "Service Providers", "Retail", "Healthcare"],
    color: "primary",
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-subtle relative overflow-hidden">
          <div className="absolute top-20 left-0 w-[400px] h-[400px] bg-melon-light rounded-full blur-3xl opacity-40" />
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-left md:text-center"
            >
              <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-wider">Our Services</span>
              <h1 className="font-serif text-[28px] leading-tight md:text-5xl font-bold mt-4 mb-6">
                Comprehensive Solutions for <span className="text-gradient-mint">Your Success</span>
              </h1>
              <p className="text-sm md:text-lg text-muted-foreground">
                Three powerful domains of expertise designed to empower your business, 
                develop your leaders, and amplify your brand.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Detail */}
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-12 md:py-20 ${index % 2 === 1 ? "bg-secondary/20" : ""}`}
            // className={`py-20 ${index % 2 === 1 ? "bg-secondary/20" : ""}`}
          >
            <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={index % 2 === 1 ? "lg:order-2" : ""}
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                    service.color === "melon" ? "bg-gradient-melon" : "bg-gradient-mint"
                  }`}>
                    <service.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  
                  <h2 className="font-serif text-2xl md:text-4xl font-bold mb-3">{service.title}</h2>
                  <p className="text-base md:text-lg text-melon font-medium mb-4">{service.tagline}</p>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8">{service.description}</p>

                  {/* Features */}
                  <div className="space-y-4 md:space-y-6 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature.title} className="flex gap-3 md:gap-4">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                          <feature.icon className={`w-4 h-4 md:w-5 md:h-5 ${service.color === 'melon' ? 'text-melon' : 'text-primary'}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm md:text-base mb-1">{feature.title}</h4>
                          <p className="text-muted-foreground text-xs md:text-sm">{feature.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Industries */}
                  <div className="mb-8">
                    <p className="text-xs md:text-sm font-medium mb-3">Industries we serve:</p>
                    <div className="flex flex-wrap gap-2">
                      {service.industries.map((industry) => (
                        <span
                          key={industry}
                          className={`px-3 py-1 rounded-full text-xs md:text-sm ${
                            service.color === "melon" 
                              ? "bg-melon-light text-melon-dark" 
                              : "bg-secondary text-secondary-foreground"
                          }`}
                        >
                          {industry}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button 
                    asChild 
                    className={`h-10 px-6 md:h-12 md:px-8 button-shine text-primary-foreground shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                      service.color === "melon"
                        ? "bg-gradient-melon shadow-melon/20 hover:shadow-melon/40"
                        : "bg-gradient-mint shadow-mint/20 hover:shadow-mint/40"
                    }`}
                  >
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </motion.div>

                {/* Visual */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`hidden lg:block relative ${index % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <div className="aspect-square max-w-md mx-auto relative">
                    <div className={`absolute inset-0 rounded-3xl transform rotate-3 opacity-20 ${
                      service.color === "melon" ? "bg-gradient-melon" : "bg-gradient-mint"
                    }`} />
                    <div className="relative h-full bg-card rounded-3xl border border-border p-8 flex items-center justify-center">
                      <div className="text-center">
                        <service.icon className={`w-24 h-24 mx-auto mb-6 ${
                          service.color === "melon" ? "text-melon" : "text-primary"
                        }`} />
                        <h3 className="font-serif text-xl font-semibold">{service.title}</h3>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
