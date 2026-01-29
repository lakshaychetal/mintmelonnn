import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "MintMelon transformed our startup's operations. Their strategic insights helped us scale efficiently and secure our Series A funding.",
    author: "Priya Sharma",
    role: "Founder, TechStart Solutions",
    avatar: "PS",
  },
  {
    quote: "The leadership training programs were exceptional. Our management team is now more aligned and effective than ever before.",
    author: "Rajesh Kumar",
    role: "CEO, Innovate Corp",
    avatar: "RK",
  },
  {
    quote: "Their digital marketing expertise doubled our online presence in just 6 months. Highly recommended for any growing business.",
    author: "Anita Desai",
    role: "Marketing Director, RetailMax",
    avatar: "AD",
  },
];

const Testimonials = () => {
  return (
    <section className="py-32 bg-background">
      {/* 1440px Grid Alignment */}
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        
        {/* Header - Consistent with Services spacing */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">Testimonials</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-4 mb-4 tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Don't just take our word for it. Here's what our partners have to say about working with us.
          </p>
        </motion.div>

        {/* Testimonials Grid - Gap-10 for airy spacing */}
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              /* Updated Card Styling: rounded-3xl, p-10, and smooth hover shadow/border */
              className="group relative bg-card rounded-3xl p-10 border border-border hover:border-melon/50 transition-all duration-500 hover:shadow-melon"
            >
              {/* Quote icon - Matched with Services icon size/style */}
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-8 group-hover:bg-melon-light transition-colors duration-500">
                <Quote className="w-7 h-7 text-primary group-hover:text-melon transition-colors duration-500" />
              </div>

              {/* Quote text - Kept standard size as per request */}
              <p className="text-foreground text-sm md:text-base leading-relaxed mb-8 italic">
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-md">
                  <div className="absolute inset-0 bg-gradient-mint transition-opacity duration-500 opacity-100 group-hover:opacity-0" />
                  <div className="absolute inset-0 bg-gradient-melon transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                  <div className="relative z-10 w-full h-full flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">
                      {testimonial.avatar}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm md:text-base">{testimonial.author}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;