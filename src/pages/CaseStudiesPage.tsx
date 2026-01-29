import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Trophy, Zap, Target } from "lucide-react";

const caseStudies = [
  {
    company: "Evolt Mobility Pvt Ltd",
    industry: "Automobile Services | Kerala",
    snapshot: "Evolt Mobility is a Tata Motors authorized passenger car service centre based in Palakkad, Kerala. MintMelon was associated with the company right from inception.",
    challenge: "The company required a strong business foundation, trained team, and working capital support to scale operations quickly in a competitive service market.",
    approach: "We prepared a detailed business plan with financial projections, supported initial team formation, conducted structured corporate training, and provided ongoing strategic consulting including MIS setup, inventory control, and capital allocation guidance.",
    deliverables: ["Business Plan", "Financial Projections", "Market Analysis", "Training Framework", "MIS Setup"],
    outcome: "Within nine months of operations, Evolt Mobility became the second-best Tata Authorized Service Centre in Kerala based on service load and performance metrics."
  }
];

const CaseStudiesPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-subtle relative overflow-hidden">
          <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-mint-light rounded-full blur-3xl opacity-40" />
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Case Studies</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">
                Real World <span className="text-gradient-mint">Success Stories</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover how we've helped diverse businesses overcome challenges and 
                achieve remarkable growth through our tailored solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Case Studies List */}
        <section className="py-20">
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16 space-y-20">
            {caseStudies.map((study, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group"
              >
                <Card className="overflow-hidden border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-card/50 backdrop-blur-sm">
                   <div className="flex flex-col lg:flex-row">
                      {/* Left Sidebar - Meta Info */}
                      <div className="lg:w-1/3 bg-muted/30 p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-border/50 flex flex-col justify-between">
                         <div>
                           <div className="mb-6">
                             <h2 className="text-2xl font-serif font-bold text-foreground mb-2">{study.company}</h2>
                             <p className="text-primary font-medium">{study.industry}</p>
                           </div>
                           
                           <div className="mb-8">
                             <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Snapshot</h3>
                             <p className="text-foreground/80 leading-relaxed text-sm">
                               {study.snapshot}
                             </p>
                           </div>
                         </div>
                         
                         <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Key Deliverables</h3>
                            <div className="flex flex-wrap gap-2">
                              {study.deliverables.map((item, i) => (
                                <Badge key={i} variant="secondary" className="px-3 py-1 font-medium">
                                  {item}
                                </Badge>
                              ))}
                            </div>
                         </div>
                      </div>

                      {/* Right Content - Main Story */}
                      <div className="lg:w-2/3 p-8 lg:p-10 space-y-8">
                          {/* Challenge */}
                          <div className="relative pl-6 border-l-2 border-melon/30">
                            <div className="absolute -left-[9px] top-0 bg-background">
                              <Target className="w-4 h-4 text-melon" />
                            </div>
                            <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                              The Challenge
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                              {study.challenge}
                            </p>
                          </div>

                          {/* Approach */}
                          <div className="relative pl-6 border-l-2 border-mint/30">
                            <div className="absolute -left-[9px] top-0 bg-background">
                              <Zap className="w-4 h-4 text-mint" />
                            </div>
                            <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                              Our Approach
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                              {study.approach}
                            </p>
                          </div>

                          {/* Outcome */}
                          <div className="bg-gradient-subtle rounded-xl p-6 border border-mint/10">
                            <div className="flex items-start gap-4">
                              <div className="p-3 rounded-full bg-white shadow-sm text-mint">
                                <Trophy className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="text-lg font-bold text-foreground mb-2">Outcome & Impact</h3>
                                <p className="text-foreground/80 leading-relaxed font-medium">
                                  {study.outcome}
                                </p>
                              </div>
                            </div>
                          </div>
                      </div>
                   </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudiesPage;
