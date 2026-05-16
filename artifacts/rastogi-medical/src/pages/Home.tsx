import { motion } from "framer-motion";
import { Link } from "wouter";
import { ShieldCheck, Truck, Stethoscope, Building2, Phone, Mail, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  organization: z.string().min(2, "Organization is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  interest: z.string().min(1, "Please select an interest"),
  message: z.string().min(10, "Please provide more details"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Home() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      organization: "",
      phone: "",
      email: "",
      interest: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    toast.success("Inquiry Submitted", {
      description: "Our team will get back to you within 24 hours.",
    });
    form.reset();
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { staggerChildren: 0.1 }
  };

  const staggerItem = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <div className="font-bold text-xl tracking-tight text-primary">Rastogi Medical</div>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground/80">
            <a href="#about" className="hover:text-primary transition-colors">About Us</a>
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#compliance" className="hover:text-primary transition-colors">Compliance</a>
            <a href="#contact">
              <Button data-testid="button-nav-contact">Partner With Us</Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background"></div>
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Trusted by 500+ Healthcare Facilities
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-6">
              Ensuring the <span className="text-primary">Continuity</span> of Care.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Rastogi Medical Agency is the region's premier pharmaceutical distributor. We bridge the gap between world-class manufacturers and frontline healthcare providers with precision, compliance, and speed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 text-base shadow-lg shadow-primary/25" asChild>
                <a href="#contact" data-testid="link-hero-contact">Request a Supply Quote <ArrowRight className="ml-2 w-5 h-5" /></a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base border-primary/20 hover:bg-primary/5" asChild>
                <a href="#products" data-testid="link-hero-products">Explore Catalog</a>
              </Button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="/images/warehouse.jpg" 
              alt="Modern Pharmaceutical Warehouse" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="flex items-center gap-4 bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="bg-white text-primary p-3 rounded-xl">
                  <Truck className="w-8 h-8" />
                </div>
                <div>
                  <div className="font-bold text-lg">Next-Day Delivery</div>
                  <div className="text-white/80 text-sm">To all major medical centers in the state</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10"
          >
            {[
              { value: "35+", label: "Years of Trust" },
              { value: "10k+", label: "Products Cataloged" },
              { value: "500+", label: "Active Partners" },
              { value: "100%", label: "Compliance Rate" },
            ].map((stat, i) => (
              <motion.div key={i} variants={staggerItem} className="text-center px-4">
                <div className="text-4xl md:text-5xl font-extrabold mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="products" className="py-24 px-4 bg-muted/30">
        <div className="container mx-auto">
          <motion.div {...fadeIn} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Healthcare Supply</h2>
            <p className="text-lg text-muted-foreground">From vital life-saving ethical medicines to everyday surgical consumables, we maintain a robust inventory to ensure you never run out of what matters.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                title: "Ethical Medicines",
                desc: "High-quality prescription medications from top global and domestic manufacturers.",
                icon: Stethoscope,
                img: "/images/doctor.jpg"
              },
              {
                title: "Generic Medicines",
                desc: "Cost-effective, bioequivalent alternatives ensuring affordable healthcare access.",
                icon: ShieldCheck,
                img: "/images/medicines.jpg"
              },
              {
                title: "OTC Products",
                desc: "Fast-moving consumer healthcare goods and over-the-counter essentials.",
                icon: Building2,
                img: "/images/warehouse.jpg"
              },
              {
                title: "Surgical Equipment",
                desc: "Sterile consumables, instruments, and high-grade surgical supplies.",
                icon: Truck,
                img: "/images/surgical.jpg"
              }
            ].map((cat, i) => (
              <motion.div 
                key={i} 
                variants={staggerItem}
                className="group relative bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm">
                    <cat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{cat.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{cat.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Compliance & Certifications */}
      <section id="compliance" className="py-24 px-4 bg-white border-y border-border">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Uncompromising Quality & Compliance</h2>
              <p className="text-lg text-muted-foreground mb-8">
                In healthcare, there is no room for error. We operate under strict regulatory guidelines, maintaining perfect temperature control, batch tracking, and authentic sourcing.
              </p>
              <ul className="space-y-4">
                {[
                  "WHO-GMP Certified Manufacturer Sourcing",
                  "Strict Cold Chain & Temperature Monitoring",
                  "Advanced Batch & Expiry Tracking System",
                  "Licensed Wholesale Drug Distribution",
                  "Regular Internal & Third-Party Audits"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                    <span className="font-medium text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div 
              {...fadeIn}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4 mt-8">
                <div className="bg-muted rounded-2xl p-6 aspect-square flex flex-col items-center justify-center text-center">
                  <ShieldCheck className="w-12 h-12 text-primary mb-4" />
                  <div className="font-bold">100%</div>
                  <div className="text-sm text-muted-foreground">Authentic Source</div>
                </div>
                <div className="bg-primary text-primary-foreground rounded-2xl p-6 aspect-square flex flex-col items-center justify-center text-center shadow-lg">
                  <Truck className="w-12 h-12 mb-4" />
                  <div className="font-bold">24/7</div>
                  <div className="text-sm text-primary-foreground/80">Dispatch Ready</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-secondary text-secondary-foreground rounded-2xl p-6 aspect-square flex flex-col items-center justify-center text-center shadow-lg">
                  <CheckCircle2 className="w-12 h-12 mb-4" />
                  <div className="font-bold">Zero</div>
                  <div className="text-sm text-secondary-foreground/80">Counterfeit Risk</div>
                </div>
                <div className="bg-muted rounded-2xl p-6 aspect-square flex flex-col items-center justify-center text-center">
                  <Building2 className="w-12 h-12 text-primary mb-4" />
                  <div className="font-bold">State-Wide</div>
                  <div className="text-sm text-muted-foreground">Coverage</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-muted/30 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-border grid lg:grid-cols-5">
            {/* Contact Info */}
            <div className="bg-primary p-10 text-primary-foreground lg:col-span-2 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Get in Touch</h3>
                <p className="text-primary-foreground/80 mb-8">
                  Looking for a reliable pharmaceutical supply partner? Fill out the form, and our procurement team will contact you.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-secondary shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Head Office</div>
                      <div className="text-primary-foreground/80 text-sm">
                        123 Healthcare Avenue, Medical District<br />
                        New Delhi, India 110001
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-secondary shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Phone</div>
                      <div className="text-primary-foreground/80 text-sm">+91 98765 43210<br />+91 11 2345 6789</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-secondary shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-primary-foreground/80 text-sm">procurement@rastogimedical.in</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-10 lg:col-span-3">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Dr. Jane Doe" {...field} data-testid="input-contact-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="organization"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Hospital / Clinic Name</FormLabel>
                          <FormControl>
                            <Input placeholder="City General Hospital" {...field} data-testid="input-contact-org" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="jane@hospital.com" {...field} data-testid="input-contact-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+91 98765 43210" {...field} data-testid="input-contact-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="interest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Primary Product Interest</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-contact-interest">
                              <SelectValue placeholder="Select product category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="ethical">Ethical Medicines</SelectItem>
                            <SelectItem value="generic">Generic Medicines</SelectItem>
                            <SelectItem value="otc">OTC Products</SelectItem>
                            <SelectItem value="surgical">Surgical Equipment</SelectItem>
                            <SelectItem value="multiple">Multiple Categories</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message / Requirements</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your estimated volume, specific brands required, or delivery needs..." 
                            className="min-h-[120px]"
                            {...field} 
                            data-testid="input-contact-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" size="lg" className="w-full" data-testid="button-submit-contact">
                    Submit Inquiry
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-foreground-foreground py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8 border-b border-white/10 pb-8 text-white/80">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4 text-white">
                <ShieldCheck className="w-8 h-8 text-primary" />
                <span className="font-bold text-xl tracking-tight">Rastogi Medical</span>
              </div>
              <p className="mb-4 max-w-sm">
                A legacy of trust, reliability, and precision in pharmaceutical distribution. Supporting healthcare providers with the tools they need to save lives.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#products" className="hover:text-primary transition-colors">Products</a></li>
                <li><a href="#compliance" className="hover:text-primary transition-colors">Compliance & Quality</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Drug License Info</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-white/60 text-sm">
            &copy; {new Date().getFullYear()} Rastogi Medical Agency. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
