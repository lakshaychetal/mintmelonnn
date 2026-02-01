import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock, Linkedin, Twitter, Instagram } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactPage = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-subtle relative overflow-hidden">
          <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-mint-light rounded-full blur-3xl opacity-40" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-wider">Contact Us</span>
              <h1 className="font-serif text-[28px] leading-tight md:text-5xl font-bold mt-4 mb-6">
                Let's Start a{" "}
                <span
                  role="button"
                  tabIndex={0}
                  onClick={() => document.getElementById("name")?.focus()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      document.getElementById("name")?.focus();
                    }
                  }}
                  className="cursor-pointer bg-clip-text text-transparent bg-gradient-mint hover:bg-gradient-melon transition-all duration-500 inline-block"
                >
                  Conversation
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Ready to transform your business? Get in touch with our team to schedule 
                a free consultation and discover how we can help you grow.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-12 md:py-20">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
            <div className="flex flex-col gap-12 md:gap-16">
              
              {/* Row 1: Form & Quick Contact Details */}
              <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
                {/* Form */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="font-serif text-xl md:text-2xl font-bold mb-4 md:mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium mb-2">
                          Phone Number
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium mb-2">
                          Company Name
                        </label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your Company"
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium mb-2">
                        Service Interested In
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground"
                      >
                        <option value="">Select a service</option>
                        <option value="consulting">Business Consulting</option>
                        <option value="training">Corporate Training</option>
                        <option value="marketing">Digital Marketing</option>
                        <option value="multiple">Multiple Services</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Your Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or inquiry..."
                        required
                        rows={5}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-gradient-mint shadow-mint hover:opacity-90"
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </motion.div>

                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="font-serif text-xl md:text-2xl font-bold mb-4 md:mb-6">Get in Touch</h2>
                  
                  <div className="space-y-4 md:space-y-6">
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Email Us</h4>
                        <p className="text-muted-foreground text-sm">hello@mintmelon.in</p>
                        <p className="text-muted-foreground text-sm">info@mintmelon.in</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Call Us</h4>
                        <p className="text-muted-foreground text-sm">+91 98765 43210</p>
                        <p className="text-muted-foreground text-sm">+91 98765 43211</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Visit Us</h4>
                        <p className="text-muted-foreground text-sm">
                          123 Business Park, Andheri East<br />
                          Mumbai, Maharashtra 400059, India
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Business Hours</h4>
                        <p className="text-muted-foreground text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
                        <p className="text-muted-foreground text-sm">Saturday: 10:00 AM - 2:00 PM</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Row 2: Follow Us & Free Consultation */}
              <div className="grid md:grid-cols-2 gap-16 items-start">
                
                {/* Free Consultation Box */}
                <div className="p-8 rounded-2xl bg-gradient-mint text-primary-foreground">
                  <h3 className="font-serif text-xl font-bold mb-2">Schedule a Free Consultation</h3>
                  <p className="text-primary-foreground/90 text-sm mb-6 max-w-sm">
                    Not sure where to start? Book a 30-minute call with our experts 
                    to discuss your needs and explore solutions.
                  </p>
                  <Button 
                    variant="secondary" 
                    className="bg-background text-primary hover:bg-background/90 font-medium px-6"
                    onClick={() => document.getElementById("name")?.focus()}
                  >
                    Book Now
                  </Button>
                </div>

                {/* Social Links */}
                <div>
                  <h4 className="font-serif text-xl font-bold mb-6">Follow Us</h4>
                  <div className="flex gap-4">
                    {[
                      { icon: Linkedin, label: "LinkedIn" },
                      { icon: Twitter, label: "Twitter" },
                      { icon: Instagram, label: "Instagram" },
                    ].map(({ icon: Icon, label }) => (
                      <a
                        key={label}
                        href="#"
                        aria-label={label}
                        className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
                      >
                        <Icon className="w-6 h-6" />
                      </a>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
