import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, ChevronDown } from "lucide-react";
import aneeshPhoto from "@/assets/team/aneesh.jpg";
import dileeprajPhoto from "@/assets/team/dileepraj.jpg";
import mridulPhoto from "@/assets/team/mridul.jpg";
import { Button } from "@/components/ui/button";

const teamMembers = [
  {
    name: "Dileepraj R",
    role: "CEO & Corporate Trainer",
    email: "dileepraj@mintmelon.in",
    linkedin: "https://www.linkedin.com/in/dileepraj-rajgopal/",
    photo: dileeprajPhoto,
    initials: "DR",
    education: [
      "B.E. in Mechanical Engineering",
      "Executive MBA from IIM Kozhikode"
    ],
    expertise: "13 years of automobile industry experience with expertise in Business Development, Marketing & Sales Network Management, Dealer Management, and Advisory Services.",
    skills: [
      "Business Analysis & Research",
      "Market Research & Data Analytics",
      "Marketing Strategy Formulation",
      "Digital Strategy for Business Development",
      "Capital Markets – Certified Research Analyst (NISM)"
    ]
  },
  {
    name: "Aneesh G",
    role: "Business Plan Consultant",
    email: "aneesh@mintmelon.in",
    linkedin: "https://www.linkedin.com/in/aneesh-gopalakrishnan/",
    photo: aneeshPhoto,
    initials: "AG",
    education: [
      "B.E. in Mechanical Engineering",
      "Executive MBA from IIM Kozhikode"
    ],
    expertise: "12 years of software industry experience with expertise in Digitization & Automation of Business Processes, Project Management, Business Analysis, and Data Analytics.",
    skills: [
      "Digitization, Automation & Robotics",
      "Digital Transformation in Manufacturing",
      "Computer Vision & AI for Industrial Applications",
      "Machine Learning for Predictive Analytics",
      "Business Analysis & Market Research"
    ]
  },
  {
    name: "Mridul Vijay",
    role: "Marketing Director",
    email: "mridul@mintmelon.in",
    linkedin: "https://www.linkedin.com/in/mridulvijay/",
    photo: mridulPhoto,
    initials: "MV",
    education: [
      "Masters in Advertising & PR from MICA, Ahmedabad",
      "Executive MBA from IIM Kozhikode"
    ],
    expertise: "Digital Media professional & Brand Communications expert with over 12 years of industry expertise in technology tools, new media, and experiential marketing.",
    skills: [
      "Digital Media Buying & Paid Campaigns",
      "Online Leads Generation & Conversions",
      "Social, Search & Display Advertising",
      "AR/VR & Programmatic Promotions",
      "Brand Strategy & Communications"
    ]
  },
];

const TeamMemberCard = ({ member }: { member: typeof teamMembers[0] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card rounded-2xl md:rounded-3xl border border-border overflow-hidden group hover:shadow-lg transition-shadow h-fit"
    >
      {/* Mobile Layout: Row with Expand Toggle */}
      <div className="md:hidden">
        <div className="p-4 flex items-center gap-4 relative">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-background shadow-md flex-shrink-0">
            <img 
              src={member.photo} 
              alt={member.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          
          <div className="flex-grow pr-8">
            <h3 className="font-serif text-lg font-bold leading-tight">{member.name}</h3>
            <p className="text-primary font-medium text-xs mt-0.5">{member.role}</p>
          </div>

          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 right-4 text-muted-foreground hover:text-[#0077b5] transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        {/* Expand/Collapse Trigger */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-center gap-1.5 py-2 border-t border-border/50 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors bg-secondary/20"
        >
          {isOpen ? "Show Less" : "View Experience"}
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="p-4 pt-0 border-t border-border/50 bg-card">
                 {/* Education */}
                <div className="mb-3 mt-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Education</h4>
                  <ul className="space-y-1">
                    {member.education.map((edu, i) => (
                      <li key={i} className="text-xs text-foreground leading-snug">{edu}</li>
                    ))}
                  </ul>
                </div>

                {/* Expertise */}
                <div className="mb-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Expertise</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{member.expertise}</p>
                </div>

                {/* Key Skills */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Key Skills</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-foreground whitespace-nowrap border border-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop Layout: Standard Column (Unchanged Logic mostly) */}
      <div className="hidden md:block">
        <div className="bg-gradient-subtle p-8 text-center relative">
          <div className="absolute inset-0 bg-gradient-mint opacity-5" />
          <div className="relative">
            <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-background shadow-lg mb-4">
              <img 
                src={member.photo} 
                alt={member.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <h3 className="font-serif text-xl font-bold">{member.name}</h3>
            <p className="text-primary font-medium text-sm">{member.role}</p>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Education</h4>
            <ul className="space-y-1">
              {member.education.map((edu, i) => (
                <li key={i} className="text-sm text-foreground">{edu}</li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Expertise</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{member.expertise}</p>
          </div>

          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Key Skills</h4>
            <div className="flex flex-wrap gap-2">
              {member.skills.slice(0, 4).map((skill, i) => (
                <span 
                  key={i} 
                  className="text-xs bg-secondary px-2 py-1 rounded-full text-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
          >
            <Linkedin className="w-4 h-4" />
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const TeamSection = () => {
  return (
    <section className="py-12 md:py-20 bg-secondary/20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left md:text-center mb-10 md:mb-16"
        >
          <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-wider">Leadership Team</span>
          <h2 className="font-serif text-2xl md:text-4xl font-bold mt-2 md:mt-3 mb-3 md:mb-4">
            Passionate to Work With <span className="text-gradient-mint">Enterprising Minds</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl md:mx-auto">
            Our leadership team brings decades of combined experience across technology, business consulting, and digital marketing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-8">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
