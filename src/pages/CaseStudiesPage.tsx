import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Trophy, Zap, Target } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const caseStudies = [
  {
    company: "Evolt Mobility Pvt Ltd",
    industry: "Automobile Services | Kerala",
    snapshot: "Evolt Mobility is a Tata Motors authorized passenger car service centre based in Palakkad, Kerala. MintMelon was associated with the company right from inception.",
    challenge: "The company required a strong business foundation, trained team, and working capital support to scale operations quickly in a competitive service market.",
    approach: "We prepared a detailed business plan with financial projections, supported initial team formation, conducted structured corporate training, and provided ongoing strategic consulting including MIS setup, inventory control, and capital allocation guidance.",
    deliverables: ["Business Plan", "Financial Projections", "Market Analysis", "Training Framework", "MIS Setup"],
    outcome: "Within nine months of operations, Evolt Mobility became the second-best Tata Authorized Service Centre in Kerala based on service load and performance metrics."
  },
  {
    company: "SectorQube",
    industry: "Smart Appliances | Kerala",
    snapshot: "SectorQube is a startup incubated at Kerala Startup Mission and Maker Village, Kerala, developing smart automated roti makers for household and industrial use. MintMelon partnered with SectorQube during the early stages of product development when the company was operating in bootstrapped mode.",
    challenge: "The company required clarity on product-market fit, pricing strategy, and financial feasibility to confidently approach potential investors with limited development capital.",
    approach: "Over a six-month engagement, we analysed the product features, market size, and competitive landscape, developed a pricing strategy, created a comprehensive financial plan, and prepared a high-level project roadmap to support investor pitching. Post prototype development, we further assisted with financial and project planning for subsequent funding rounds.",
    deliverables: ["Business Plan", "Financial Model", "Pricing Strategy", "Project Roadmap", "Investor Pitch Deck"],
    outcome: "With a structured plan in place, SectorQube successfully raised ₹1.8 Cr from a Mumbai-based angel investor and continues to engage with MintMelon on a need basis for future funding rounds."
  },
  {
    company: "OHome",
    industry: "AgriTech | Kerala",
    snapshot: "OHome is a startup recognized by the Government of India and Kerala Startup Mission, working towards improving access to organic farm inputs and produce in Kerala. The company is backed by the founders of NTL Fertilizers, who have been manufacturing organic fertilizers since 2011.",
    challenge: "Despite having an existing mobile app and website, OHome needed to strengthen its customer acquisition and retention strategy while preparing for expansion into food processing and allied businesses.",
    approach: "We evaluated the existing digital platforms, identified key improvement areas for customer growth, and prepared a detailed business plan, financial plan, pitch deck, and project report to support the company’s expansion and funding requirements.",
    deliverables: ["Business Plan", "Financial Plan", "Investor Pitch Deck", "Project Report", "Growth Strategy"],
    outcome: "The project report enabled OHome to acquire leased land from KSIDC, and the company is currently positioned to raise investments for launching its food processing operations."
  },
  {
    company: "Zappyhire",
    industry: "HR Technology | India",
    snapshot: "Zappyhire is an automated recruitment solution led by experts in technology. MintMelon associated with the company at a very early stage when it was bootstrapping with a single employee.",
    challenge: "The company required a structured financial plan and compelling investor pitch to raise early-stage funding and scale its operations in a competitive HR technology market.",
    approach: "We developed a comprehensive financial plan and investor pitch deck, supporting the founders through the angel funding process and enabling a clear growth roadmap.",
    deliverables: ["Financial Plan", "Investor Pitch Deck", "Growth Roadmap"],
    outcome: "Zappyhire successfully raised angel funding, scaled its team to over 20 employees, and today serves large institutional clients across multiple sectors."
  }
];

const CaseStudiesPage = () => {
  const isMobile = useIsMobile();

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
              <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-wider">Case Studies</span>
              <h1 className="font-serif text-[28px] leading-tight md:text-5xl font-bold mt-4 mb-6">
                Real World <span className="text-gradient-mint">Success Stories</span>
              </h1>
              <p className="text-sm md:text-lg text-muted-foreground">
                Discover how we've helped diverse businesses overcome challenges and 
                achieve remarkable growth through our tailored solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Case Studies List */}
        <section className="py-12 md:py-20">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 space-y-12 md:space-y-20">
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
                   {isMobile ? (
                    <div className="flex flex-col">
                        {/* Top Section - Meta Info */}
                        <div className="bg-muted/30 p-6 md:p-8 border-b border-border/50">
                           <div className="mb-4">
                             <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-1.5">{study.company}</h2>
                             <p className="text-primary font-medium text-sm">{study.industry}</p>
                           </div>
                          
                           <div className="mb-6">
                             <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Snapshot</h3>
                             <p className="text-foreground/80 leading-relaxed text-xs md:text-sm">
                               {study.snapshot}
                             </p>
                           </div>
                          
                           <div>
                              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Key Deliverables</h3>
                              <div className="flex flex-wrap gap-1.5">
                                {study.deliverables.map((item, i) => (
                                  <Badge key={i} variant="secondary" className="px-2 py-0.5 text-xs font-medium">
                                    {item}
                                  </Badge>
                                ))}
                              </div>
                           </div>
                        </div>

                        {/* Accordion Section - Main Story */}
                        <div className="p-6 md:p-8">
                          <Accordion type="single" collapsible defaultValue="outcome" className="w-full">
                            {/* Challenge */}
                            <AccordionItem value="challenge">
                            <AccordionTrigger className="text-base md:text-lg font-bold text-foreground hover:no-underline">
                                <div className="flex items-center gap-3">
                                  <Target className="w-4 h-4 text-melon" />
                                  The Challenge
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pt-2">
                                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                                  {study.challenge}
                                </p>
                              </AccordionContent>
                            </AccordionItem>

                            {/* Approach */}
                            <AccordionItem value="approach">
                            <AccordionTrigger className="text-base md:text-lg font-bold text-foreground hover:no-underline">
                                <div className="flex items-center gap-3">
                                  <Zap className="w-4 h-4 text-mint" />
                                  Our Approach
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pt-2">
                                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                                  {study.approach}
                                </p>
                              </AccordionContent>
                            </AccordionItem>

                            {/* Outcome */}
                            <AccordionItem value="outcome">
                            <AccordionTrigger className="text-base md:text-lg font-bold text-foreground hover:no-underline">
                                 <div className="flex items-center gap-3">
                                  <Trophy className="w-4 h-4 text-yellow-500" />
                                  Outcome & Impact
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pt-2">
                                <p className="text-foreground/80 text-sm md:text-base leading-relaxed font-medium">
                                  {study.outcome}
                                </p>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        </div>
                    </div>
                   ) : (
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
                   )}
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
