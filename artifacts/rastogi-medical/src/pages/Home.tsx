import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ShieldCheck, Truck, Stethoscope, Building2, Phone, Mail, MapPin, CheckCircle2, ArrowRight, X, ChevronRight, Menu } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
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

function BrandTile({ brand }: { brand: { name: string; domain: string; color: string } }) {
  const [imgFailed, setImgFailed] = useState(false);
  return (
    <div className="flex-shrink-0 bg-white border border-border rounded-xl px-6 py-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow min-w-[180px]">
      {!imgFailed ? (
        <img
          src={`https://logo.clearbit.com/${brand.domain}`}
          alt={brand.name}
          className="h-8 w-auto max-w-[80px] object-contain"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div
          className="h-8 w-8 rounded-md flex items-center justify-center text-white text-xs font-extrabold shrink-0"
          style={{ background: brand.color }}
        >
          {brand.name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <span className="text-sm font-semibold text-foreground whitespace-nowrap">{brand.name}</span>
    </div>
  );
}

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  organization: z.string().min(2, "Organization is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  interest: z.string().min(1, "Please select an interest"),
  message: z.string().min(10, "Please provide more details"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const WHATSAPP_NUMBER = "918931829236";
const WHATSAPP_DEFAULT_MSG = encodeURIComponent(
  "Hello Rastogi Medical Agency,\n\nI would like to place an order / enquire about your products.\n\nName:\nOrganization:\nProduct Required:\nQuantity:"
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_DEFAULT_MSG}`;

export default function Home() {
  const [waTooltipOpen, setWaTooltipOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {waTooltipOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl border border-border p-5 w-[calc(100vw-3rem)] max-w-[288px]"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <SiWhatsapp className="text-[#25D366] w-6 h-6" />
                  <span className="font-bold text-foreground text-sm">Order via WhatsApp</span>
                </div>
                <button
                  onClick={() => setWaTooltipOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="button-wa-close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Send us your order requirements directly on WhatsApp. Our team responds within minutes.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-wa-chat"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm"
              >
                <SiWhatsapp className="w-5 h-5" />
                Start WhatsApp Chat
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setWaTooltipOpen((v) => !v)}
          data-testid="button-wa-float"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-16 h-16 rounded-full bg-[#25D366] shadow-xl flex items-center justify-center text-white relative"
          aria-label="Order via WhatsApp"
        >
          <SiWhatsapp className="w-8 h-8" />
          <span className="absolute top-1 right-1 w-3 h-3 bg-green-300 rounded-full border-2 border-white animate-pulse" />
        </motion.button>
      </div>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-[#16A34A] rounded-lg flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 44 44" fill="none">
                <ellipse cx="16" cy="22" rx="10" ry="10" fill="white" />
                <ellipse cx="28" cy="22" rx="10" ry="10" fill="white" opacity="0.55" />
                <line x1="22" y1="12" x2="22" y2="32" stroke="#16A34A" strokeWidth="2.5" />
              </svg>
            </div>
            <div className="font-bold text-lg md:text-xl tracking-tight text-primary flex items-center gap-1">
              <span>Rastogi Medical</span>
              <span className="text-[#16A34A]">Agency</span>
            </div>
          </div>
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground/80">
            <a href="#about" className="hover:text-primary transition-colors">About Us</a>
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#compliance" className="hover:text-primary transition-colors">Compliance</a>
            <a href="#contact">
              <Button data-testid="button-nav-contact">Partner With Us</Button>
            </a>
          </div>
          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors text-foreground"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="md:hidden overflow-hidden bg-white border-t border-border"
            >
              <div className="container mx-auto px-4 py-4 flex flex-col gap-3 font-medium text-sm text-foreground/80">
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-primary transition-colors">About Us</a>
                <a href="#products" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-primary transition-colors">Products</a>
                <a href="#compliance" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-primary transition-colors">Compliance</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full" data-testid="button-nav-contact-mobile">Partner With Us</Button>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-40 md:pb-32 px-4 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background"></div>
        <div className="container mx-auto grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs md:text-sm mb-5 md:mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Serving Gonda Jurisdiction — Open to Scale
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-4">
              Ensuring the <span className="text-primary">Continuity</span> of Care.
            </h1>
            <p className="text-base md:text-xl font-semibold text-[#16A34A] mb-3 md:mb-4">Your Trusted Pharmaceutical Partner</p>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-7 md:mb-8 leading-relaxed">
              Rastogi Medical Agency is Gonda's trusted pharmaceutical distributor with over 42 years of service. We bridge the gap between world-class manufacturers and frontline healthcare providers with precision, compliance, and reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Button size="lg" className="h-12 md:h-14 px-6 md:px-8 text-sm md:text-base shadow-lg shadow-primary/25" asChild>
                <a href="#contact" data-testid="link-hero-contact">Request a Supply Quote <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" /></a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 md:h-14 px-6 md:px-8 text-sm md:text-base border-primary/20 hover:bg-primary/5" asChild>
                <a href="#products" data-testid="link-hero-products">Explore Catalog</a>
              </Button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-[280px] sm:h-[380px] md:h-[520px] lg:h-[600px] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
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
                  <div className="font-bold text-lg">Reliable Local Delivery</div>
                  <div className="text-white/80 text-sm">Serving Gonda & surrounding areas</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-12 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-8 md:divide-x divide-white/10"
          >
            {[
              { value: "42+", label: "Years of Trust" },
              { value: "10k+", label: "Products Cataloged" },
              { value: "100+", label: "Active Clients" },
              { value: "100%", label: "Compliance Rate" },
            ].map((stat, i) => (
              <motion.div key={i} variants={staggerItem} className="text-center px-2 md:px-4">
                <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-1 md:mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80 font-medium text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="products" className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="container mx-auto">
          <motion.div {...fadeIn} className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">Comprehensive Healthcare Supply</h2>
            <p className="text-base md:text-lg text-muted-foreground">From vital life-saving ethical medicines to everyday surgical consumables, we maintain a robust inventory to ensure you never run out of what matters.</p>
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

      {/* Brand Partners — Marquee */}
      <section className="py-16 px-4 bg-white border-y border-border overflow-hidden">
        <div className="container mx-auto mb-8 text-center">
          <motion.p {...fadeIn} className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Authorised Distributor For
          </motion.p>
          <motion.h2 {...fadeIn} className="text-2xl font-bold mt-1 text-foreground">
            India's Most Trusted Pharmaceutical Brands
          </motion.h2>
        </div>

        {/* Scrolling marquee row 1 */}
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-marquee gap-8 w-max">
            {[
              { name: "Mankind Pharma", domain: "mankindpharma.com", color: "#E11D48" },
              { name: "Macleods", domain: "macleodspharma.com", color: "#0284C7" },
              { name: "IPCA", domain: "ipca.com", color: "#0F766E" },
              { name: "Cipla", domain: "cipla.com", color: "#DC2626" },
              { name: "Himalaya", domain: "himalayawellness.com", color: "#16A34A" },
              { name: "Dr. Reddy's", domain: "drreddys.com", color: "#1D4ED8" },
              { name: "Cadila", domain: "cadilapharma.com", color: "#7C3AED" },
              { name: "Zydus", domain: "zyduslife.com", color: "#0369A1" },
              { name: "Mankind Pharma", domain: "mankindpharma.com", color: "#E11D48" },
              { name: "Macleods", domain: "macleodspharma.com", color: "#0284C7" },
              { name: "IPCA", domain: "ipca.com", color: "#0F766E" },
              { name: "Cipla", domain: "cipla.com", color: "#DC2626" },
              { name: "Himalaya", domain: "himalayawellness.com", color: "#16A34A" },
              { name: "Dr. Reddy's", domain: "drreddys.com", color: "#1D4ED8" },
              { name: "Cadila", domain: "cadilapharma.com", color: "#7C3AED" },
              { name: "Zydus", domain: "zyduslife.com", color: "#0369A1" },
            ].map((brand, i) => (
              <BrandTile key={i} brand={brand} />
            ))}
          </div>
        </div>

        {/* Scrolling marquee row 2 — reverse */}
        <div className="relative w-full overflow-hidden mt-4">
          <div className="flex animate-marquee-reverse gap-8 w-max">
            {[
              { name: "P&G", domain: "pg.com", color: "#003DA5" },
              { name: "GSK", domain: "gsk.com", color: "#F97316" },
              { name: "USV", domain: "usvpvtltd.com", color: "#0D9488" },
              { name: "Biological E", domain: "biologicale.com", color: "#7C2D12" },
              { name: "Albert David", domain: "albertdavid.co.in", color: "#064E3B" },
              { name: "Lupin", domain: "lupin.com", color: "#B45309" },
              { name: "Win Medicare", domain: "winmedicare.com", color: "#6D28D9" },
              { name: "East India", domain: "eastindiapharma.in", color: "#1E3A5F" },
              { name: "P&G", domain: "pg.com", color: "#003DA5" },
              { name: "GSK", domain: "gsk.com", color: "#F97316" },
              { name: "USV", domain: "usvpvtltd.com", color: "#0D9488" },
              { name: "Biological E", domain: "biologicale.com", color: "#7C2D12" },
              { name: "Albert David", domain: "albertdavid.co.in", color: "#064E3B" },
              { name: "Lupin", domain: "lupin.com", color: "#B45309" },
              { name: "Win Medicare", domain: "winmedicare.com", color: "#6D28D9" },
              { name: "East India", domain: "eastindiapharma.in", color: "#1E3A5F" },
            ].map((brand, i) => (
              <BrandTile key={i} brand={brand} />
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Quick Order Banner */}
      <section className="py-12 md:py-16 px-4 bg-[#075E54]">
        <div className="container mx-auto">
          <motion.div
            {...fadeIn}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8"
          >
            <div className="flex items-start sm:items-center gap-4 md:gap-6">
              <div className="bg-[#25D366] rounded-2xl p-4 md:p-5 shadow-lg shrink-0">
                <SiWhatsapp className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <div className="text-white">
                <h3 className="text-lg md:text-2xl font-bold mb-1">Place Orders Instantly on WhatsApp</h3>
                <p className="text-white/75 leading-relaxed text-sm md:text-base max-w-lg">
                  No forms. No waiting. Just message us your requirements — medicines, surgical supplies, bulk orders — and our team confirms within minutes.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-wa-banner"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-2xl transition-colors text-sm md:text-base shadow-lg"
              >
                <SiWhatsapp className="w-5 h-5 md:w-6 md:h-6" />
                Order on WhatsApp
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <div className="flex -space-x-2">
                  {["H", "P", "C"].map((l, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-white/20 border-2 border-[#075E54] flex items-center justify-center text-white text-xs font-bold">{l}</div>
                  ))}
                </div>
                <span>500+ partners ordering daily</span>
              </div>
            </div>
          </motion.div>

          {/* How it works */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-10 md:mt-12 pt-10 md:pt-12 border-t border-white/10"
          >
            {[
              { step: "1", label: "Message Us", desc: "Send your product list or requirements" },
              { step: "2", label: "Get a Quote", desc: "We reply with pricing in minutes" },
              { step: "3", label: "Confirm Order", desc: "Approve and confirm your order" },
              { step: "4", label: "Swift Delivery", desc: "Dispatched to your facility next day" },
            ].map((s, i) => (
              <motion.div key={i} variants={staggerItem} className="text-center">
                <div className="w-10 h-10 rounded-full bg-[#25D366] text-white font-extrabold text-lg flex items-center justify-center mx-auto mb-3 shadow-md">{s.step}</div>
                <div className="text-white font-semibold mb-1">{s.label}</div>
                <div className="text-white/60 text-sm">{s.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Compliance & Certifications */}
      <section id="compliance" className="py-16 md:py-24 px-4 bg-white border-y border-border">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6">Uncompromising Quality & Compliance</h2>
              <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8">
                In healthcare, there is no room for error. We operate under strict regulatory guidelines, maintaining perfect temperature control, batch tracking, and authentic sourcing.
              </p>
              <ul className="space-y-4">
                {[
                  "WHO-GMP Certified Manufacturer Sourcing",
                  "Licensed Wholesale Drug Distribution",
                  "Regular Internal & Third-Party Audits",
                  "Authentic & Verified Supply Chain",
                  "Pan-State Distribution Network"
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
                  <div className="font-bold">Gonda</div>
                  <div className="text-sm text-muted-foreground">Jurisdiction</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 px-4 bg-muted/30 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden border border-border grid lg:grid-cols-5">
            {/* Contact Info */}
            <div className="bg-primary p-6 md:p-10 text-primary-foreground lg:col-span-2 flex flex-col justify-between">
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
                        Rani Bazaar, Bargaon<br />
                        Gonda, Uttar Pradesh — 271002
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-secondary shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Phone</div>
                      <div className="text-primary-foreground/80 text-sm">+91 89318 29236</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-secondary shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-primary-foreground/80 text-sm">anmol.rastog238@gmail.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <SiWhatsapp className="w-6 h-6 text-[#25D366] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">WhatsApp Orders</div>
                      <div className="text-primary-foreground/80 text-sm mb-2">+91 89318 29236</div>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="link-wa-contact"
                        className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white text-xs font-semibold py-2 px-4 rounded-lg transition-colors"
                      >
                        <SiWhatsapp className="w-4 h-4" />
                        Chat &amp; Order Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-6 md:p-10 lg:col-span-3">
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
      <footer className="bg-foreground text-foreground-foreground py-10 md:py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8 border-b border-white/10 pb-8 text-white/80">
            <div className="sm:col-span-2">
              <div className="flex items-center gap-2 mb-4 text-white">
                <div className="w-9 h-9 bg-[#16A34A] rounded-lg flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 44 44" fill="none">
                    <ellipse cx="16" cy="22" rx="10" ry="10" fill="white" />
                    <ellipse cx="28" cy="22" rx="10" ry="10" fill="white" opacity="0.55" />
                    <line x1="22" y1="12" x2="22" y2="32" stroke="#16A34A" strokeWidth="2.5" />
                  </svg>
                </div>
                <span className="font-bold text-xl tracking-tight">Rastogi Medical <span className="text-[#16A34A]">Agency</span></span>
              </div>
              <p className="mb-2 max-w-sm">
                42 years of trust, reliability, and precision in pharmaceutical distribution across Gonda, U.P. Supporting healthcare providers with the tools they need to save lives.
              </p>
              <p className="text-white/60 text-sm">
                Rani Bazaar, Bargaon, Gonda, UP — 271002<br />
                +91 89318 29236 · anmol.rastog238@gmail.com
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
