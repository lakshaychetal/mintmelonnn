import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

const testimonials = [
  {
    company: "Clevergene’s",
    quote: "The financial model prepared by MintMelon was extensive, easy to understand, and dynamic. It significantly supported our business planning, fundraising efforts, and investor interactions.",
    author: "Tony Jose",
    role: "CEO",
    avatar: "TJ",
  },
  {
    company: "Hire and Care",
    quote: "The financial plan was comprehensive yet simple to adapt to our requirements. The pitch deck helped us confidently present to potential investors, and the team was always there when we needed support.",
    author: "Sabrish Paniker",
    role: "Co-Founder & CEO",
    avatar: "SP",
  },
  {
    company: "Icubo Designs Pvt. Ltd.",
    quote: "MintMelon created a detailed financial strategy that helped us understand our company’s valuation and funding approach. Their team went above and beyond to ensure a smooth and positive experience.",
    author: "Sales Team",
    role: "",
    avatar: "ST",
  },
  {
    company: "ZappyHire",
    quote: "MintMelon played a vital role in our fundraising journey. The financial plan and deck were extensive, easy to modify, and effective for pitching to KSUM and potential investors.",
    author: "Jyothis KS",
    role: "Co-Founder",
    avatar: "JK",
  },
  {
    company: "Orisys India",
    quote: "The pitch deck prepared by MintMelon was crisp and impactful, helping us position our product effectively. Their market research supported our growth, and today we are an OEM certified by the Quality Council of India.",
    author: "Arun Raj R",
    role: "CEO",
    avatar: "AR",
  },
];

const Testimonials = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!api || isHovered) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [api, isHovered]);

  return (
    <section className="py-12 md:py-20 bg-background overflow-hidden">
      {/* 1440px Grid Alignment */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        
        {/* Header - Consistent with Services spacing */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left md:text-center max-w-2xl md:mx-auto mb-10 md:mb-16"
        >
          <span className="text-primary font-bold text-xs md:text-xs uppercase tracking-[0.2em]">Testimonials</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3 mb-4 tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Don't just take our word for it. Here's what our partners have to say about working with us.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          setApi={setApi}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="w-full"
        >
          <CarouselContent className="-ml-4 md:-ml-8">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-4 md:pl-8 md:basis-1/2 lg:basis-1/3">
                <div
                  /* Updated Card Styling: rounded-3xl, p-10, and smooth hover shadow/border */
                  className="group relative bg-card rounded-3xl p-6 md:p-8 border border-border hover:border-melon/50 transition-all duration-500 hover:shadow-melon h-full flex flex-col"
                >
                   {/* Company Name Badge */}
                   <div className="mb-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-secondary text-primary font-semibold text-[10px] md:text-xs uppercase tracking-wide group-hover:bg-melon-light group-hover:text-melon-dark transition-colors duration-300">
                        {testimonial.company}
                      </span>
                   </div>

                  {/* Quote icon */}
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-secondary flex items-center justify-center mb-4 md:mb-6 group-hover:bg-melon-light transition-colors duration-500">
                    <Quote className="w-4 h-4 md:w-5 md:h-5 text-primary group-hover:text-melon transition-colors duration-500" />
                  </div>

                  {/* Quote text */}
                  <p className="text-foreground text-xs md:text-sm leading-relaxed mb-6 md:mb-8 italic flex-grow">
                    "{testimonial.quote}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 md:gap-4 mt-auto">
                    <div className="relative w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden shadow-md flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-mint transition-opacity duration-500 opacity-100 group-hover:opacity-0" />
                      <div className="absolute inset-0 bg-gradient-melon transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                      <div className="relative z-10 w-full h-full flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-[10px] md:text-xs">
                          {testimonial.avatar}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-xs md:text-sm group-hover:text-melon transition-colors duration-300">
                        {testimonial.author}
                      </h4>
                      <p className="text-muted-foreground text-[10px] md:text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;