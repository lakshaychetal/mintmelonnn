import { motion } from "framer-motion";
import { Target, Eye, Award, Users, Lightbulb, Heart } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTA from "@/components/home/CTA";
import TeamSection from "@/components/about/TeamSection";

const values = [
  { icon: Target, title: "Results-Driven", description: "We focus on delivering measurable outcomes that matter to your business." },
  { icon: Lightbulb, title: "Innovation", description: "Constantly evolving our approaches to stay ahead of market trends." },
  { icon: Users, title: "Partnership", description: "We work alongside you as true partners in your success journey." },
  { icon: Heart, title: "Integrity", description: "Honest, transparent, and ethical in all our business dealings." },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-subtle relative overflow-hidden">
          <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-mint-light rounded-full blur-3xl opacity-40" />
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-left md:text-center"
            >
              <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-wider">About Us</span>
              <h1 className="font-serif text-[28px] leading-tight md:text-5xl font-bold mt-4 mb-6">
                Our Story of <span className="text-gradient-mint">Growth</span> & <span className="text-melon">Innovation</span>
              </h1>
              <p className="text-sm md:text-lg text-muted-foreground">
                MintMelon Business Consulting LLP was founded with a vision to empower businesses 
                of all sizes to achieve their full potential through strategic consulting and innovative solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-12 md:py-20 overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-mint-light rounded-3xl p-6 md:p-10"
              >
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-mint flex items-center justify-center mb-4 md:mb-6">
                  <Target className="w-5 h-5 md:w-7 md:h-7 text-primary-foreground" />
                </div>
                <h2 className="font-serif text-xl md:text-2xl font-bold mb-3 md:mb-4">Our Mission</h2>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  To provide comprehensive business consulting, training, and digital marketing solutions 
                  that enable organizations to navigate challenges, seize opportunities, and achieve 
                  sustainable growth in an ever-evolving business landscape.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-melon-light rounded-3xl p-6 md:p-10"
              >
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-melon flex items-center justify-center mb-4 md:mb-6">
                  <Eye className="w-5 h-5 md:w-7 md:h-7 text-accent-foreground" />
                </div>
                <h2 className="font-serif text-xl md:text-2xl font-bold mb-3 md:mb-4">Our Vision</h2>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  To be the most trusted partner for businesses seeking transformation and growth, 
                  recognized for our innovative approaches, exceptional results, and commitment to 
                  empowering leaders and organizations across India and beyond.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-12 md:py-20 bg-secondary/20 overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 md:mb-16"
            >
              <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-wider">Our Values</span>
              <h2 className="font-serif text-2xl md:text-4xl font-bold mt-2 md:mt-3">
                What We Stand For
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-2"
                >
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <value.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-base md:text-lg font-semibold mb-1 md:mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-xs md:text-sm leading-tight md:leading-normal">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-12 md:py-20 overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
            <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-left md:text-left"
              >
                <span className="text-melon font-bold text-xs md:text-sm uppercase tracking-wider">Why Choose Us</span>
                <h2 className="font-serif text-2xl md:text-5xl font-bold mt-3 mb-6 md:mb-8">
                  Experience the <span className="text-melon">MintMelon</span> Difference
                </h2>
                
                <div className="space-y-4 md:space-y-6">
                  {[
                    { title: "Proven Expertise", desc: "Our team brings decades of combined experience across industries." },
                    { title: "Customized Solutions", desc: "No cookie-cutter approaches – every solution is tailored to your needs." },
                    { title: "End-to-End Support", desc: "From strategy to execution, we're with you every step of the way." },
                    { title: "Measurable Results", desc: "We focus on KPIs and metrics that demonstrate real impact." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 md:gap-4 text-left">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-melon-light flex items-center justify-center flex-shrink-0">
                        <Award className="w-4 h-4 md:w-5 md:h-5 text-melon" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-base md:text-lg mb-0.5 md:mb-1">{item.title}</h4>
                        <p className="text-muted-foreground text-xs md:text-base leading-snug md:leading-normal">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative mt-8 lg:mt-0"
              >
                <div className="aspect-square max-w-md mx-auto relative scale-95 md:scale-100">
                  <div className="absolute inset-0 bg-gradient-melon rounded-3xl transform rotate-3 opacity-20" />
                  <div className="absolute inset-4 bg-gradient-mint rounded-3xl transform -rotate-2 opacity-15" />
                  <div className="relative h-full bg-card rounded-3xl border border-melon/20 p-4 md:p-8 flex flex-col justify-center shadow-melon">
                    <div className="grid grid-cols-2 gap-2 md:gap-6 text-center">
                      {[
                        { value: "100+", label: "Happy Clients" },
                        { value: "500+", label: "Training Sessions" },
                        { value: "50+", label: "Team Members" },
                        { value: "5+", label: "Years Experience" },
                      ].map((stat, i) => (
                        <div key={i} className="p-2 md:p-4">
                          <div className="font-serif text-xl md:text-3xl font-bold text-melon">{stat.value}</div>
                          <div className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <TeamSection />

        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
