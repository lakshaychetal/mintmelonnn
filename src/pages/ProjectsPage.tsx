import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layers, Building2, BarChart3, Briefcase } from "lucide-react";

const projectCategories = [
  {
    title: "Digital Strategy & Marketing",
    description: "Branding, digital strategy, campaign management, promotion, effectiveness analysis",
    icon: Layers,
    color: "mint",
    projects: [
      { client: "CoGun", title: "Digital Strategy for Marketing & Sales", description: "Developed an integrated digital marketing and sales strategy to improve lead acquisition, brand visibility, and conversion performance." },
      { client: "Kalyan", title: "Digital Sales Promotion & E-Commerce Strategy", description: "Planned and executed digital sales campaigns focused on e-commerce growth, customer engagement, and online conversion optimization." },
      { client: "Face Shield (V Shield)", title: "B2B Marketing Strategy", description: "Designed a B2B marketing strategy including positioning, communication planning, and product promotion during high-demand periods." },
      { client: "Brand Building", title: "Brand Identity Development", description: "Created brand identity and logo concepts aligned with business vision and market positioning." },
      { client: "Pix Dynamics", title: "Brochure & Marketing Content Development", description: "Developed brochure content and marketing collaterals to support brand communication and product promotion." }
    ]
  },
  {
    title: "Government Projects",
    description: "Strategy documentation, perception management, public initiatives",
    icon: Building2,
    color: "melon",
    projects: [
      { client: "Ad India – KRail", title: "Perception Management Strategy Document", description: "Prepared a strategic communication and perception management document for KRail, supporting public awareness and stakeholder alignment." },
      { client: "Kottur Elephant Project", title: "Strategic Support for Conservation Initiative", description: "Contributed strategic insights and documentation for a government-led environmental and conservation project." }
    ]
  },
  {
    title: "Business Data Analytics",
    description: "BI dashboards, data management, insights for operations & marketing",
    icon: BarChart3,
    color: "mint",
    projects: [
      { client: "Heat Craft", title: "Exploratory Data Analysis", description: "Performed exploratory data analysis to uncover trends, patterns, and actionable insights supporting business decision-making." }
    ]
  },
  {
    title: "Business Strategy & Consulting",
    description: "Business planning, pitch decks, financial planning, funding support",
    icon: Briefcase,
    color: "melon",
    projects: [
      { client: "Sector Qube", title: "Business Strategy & Planning", description: "Developed strategic frameworks and planning documents to support business growth and positioning." },
      { client: "O Home", title: "Business & Financial Planning", description: "Prepared tailored business plans and financial projections aligned with market opportunities." },
      { client: "Zappy Hire", title: "Pitch Deck & Strategy Development", description: "Created investor-focused pitch decks and strategic narratives for fundraising and growth initiatives." },
      { client: "Mark Garments", title: "Business Planning & Market Strategy", description: "Supported strategic planning and market positioning for the apparel sector." },
      { client: "E Yogi", title: "Business Strategy & Content Development", description: "Developed business content and strategic documentation for brand and growth initiatives." },
      { client: "Evolt Mobility", title: "Strategy & Market Entry Support", description: "Provided strategic guidance and planning for mobility and EV-focused solutions." },
      { client: "Pattern Maker Robot", title: "Product Strategy & Business Planning", description: "Designed strategic and business planning documents for an innovative automation product." },
      { client: "Ayruz Data Marketing", title: "Marketing Strategy & Business Consulting", description: "Supported marketing strategy development and business planning initiatives." },
      { client: "Orisys", title: "Marketing Deck Development", description: "Created structured marketing and corporate decks aligned with branding and corporate goals." },
      { client: "Pix Dynamics", title: "Business & Marketing Strategy Support", description: "Provided strategic consulting and content development for marketing initiatives." }
    ]
  }
];

const ProjectsPage = () => {
  return (
    <div className="min-h-screen bg-background">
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
              <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-wider">Our Projects</span>
              <h1 className="font-serif text-[28px] leading-tight md:text-5xl font-bold mt-4 mb-6">
                Signature <span className="text-gradient-mint">Engagements</span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">
                Explore the breadth of our work across industries, where we've partnered with visionary leaders to build, scale, and transform businesses.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects Sections */}
        <section className="py-12 md:py-20 space-y-16 md:space-y-24">
          {projectCategories.map((category, catIndex) => (
            <div key={catIndex} className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`mb-8 md:mb-12 border-l-4 ${category.color === 'melon' ? 'border-melon' : 'border-primary'} pl-4 md:pl-6`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <category.icon className={`w-5 h-5 md:w-6 md:h-6 ${category.color === 'melon' ? 'text-melon' : 'text-mint'}`} />
                  <h2 className="text-2xl md:text-3xl font-serif font-bold">{category.title}</h2>
                </div>
                <p className="text-muted-foreground text-sm md:text-lg">{category.description}</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                {category.projects.map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full border border-border/50 bg-card hover:shadow-lg transition-all duration-300 group overflow-hidden">
                      <div className={`h-1.5 w-full ${category.color === 'melon' ? 'bg-gradient-melon' : 'bg-gradient-mint'}`} />
                      <div className="p-6 md:p-8 flex flex-col h-full">
                        <div className="mb-4">
                          <h3 className={`font-bold text-lg md:text-xl text-foreground mb-2 transition-colors ${category.color === 'melon' ? 'group-hover:text-melon' : 'group-hover:text-primary'}`}>{project.client}</h3>
                          <Badge variant="secondary" className={`font-medium text-xs ${category.color === 'melon' ? 'bg-melon-light text-melon-dark' : 'bg-secondary/50 text-secondary-foreground'}`}>
                             {project.title}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                          {project.description}
                        </p>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectsPage;
