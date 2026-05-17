import React, { useState, useEffect, useRef } from "react";
import { 
  HeartPulse, 
  CheckCircle2, 
  Truck, 
  ShieldCheck, 
  Award,
  Package,
  Activity,
  Droplet,
  Users,
  Building,
  Briefcase,
  Stethoscope,
  Building2,
  Phone,
  MapPin,
  Menu,
  X,
  Store,
  Pill,
  Syringe,
  Cross
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return [ref, isIntersecting] as const;
}

function AnimatedStat({ value, suffix, label, duration = 2000 }: { value: number, suffix: string, label: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useIntersectionObserver();

  useEffect(() => {
    if (!isVisible) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, value, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-[#c9a84c] mb-2 font-sans">
        {count}{suffix}
      </div>
      <div className="text-sm uppercase tracking-wider text-white/70 font-semibold">{label}</div>
    </div>
  );
}

const BRANDS = [
  "Mankind Pharma", "Macleods Pharmaceuticals", "Ipca Laboratories", "Cipla Ltd", 
  "Lupin", "Win Medicare", "Zydus Healthcare", "Cadila Pharmaceuticals", 
  "GlaxoSmithKline", "Franco Indian Pharmaceuticals", "Jagdale Industries", 
  "Albert David", "Abbott Healthcare", "Shree Dhanwantri Herbals", "Himalaya", 
  "USV", "Alembic", "Dr. Reddy's", "Procter & Gamble", "Aristo Pharma"
];

const SCROLL_BRANDS = [
  "Mankind", "Cipla", "Lupin", "Zydus", "Dr. Reddy's", "Himalaya", "Abbott", 
  "GSK", "Macleods", "Ipca", "USV", "Alembic", "Win Medicare", "Aristo", "P&G"
];

const PHARMA_PARTNERSHIP_OPTS = [
  "C&F Agency", "Stockist / Distributorship", "Monopoly Rights", "General Distribution Tie-up", "Other"
];

const DOCTOR_ENGAGEMENT_OPTS = [
  "Product Sampling & Trials", "Regular Supply Partnership", "Prescription-Based Business", "CME / Medical Events Collaboration", "Other"
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [heroRef, heroVisible] = useIntersectionObserver();
  const [aboutRef, aboutVisible] = useIntersectionObserver();
  const [brandsRef, brandsVisible] = useIntersectionObserver();
  const [servicesRef, servicesVisible] = useIntersectionObserver();
  const [clientsRef, clientsVisible] = useIntersectionObserver();
  const [complianceRef, complianceVisible] = useIntersectionObserver();
  
  const [userType, setUserType] = useState<"pharma" | "doctor" | null>(null);
  const [formData, setFormData] = useState({
    name: "", mobile: "", email: "", location: "", message: "",
    company: "", designation: "", category: "", territories: "",
    qualification: "", specialization: "", clinic: "", interests: ""
  });
  const [pharmaPartnership, setPharmaPartnership] = useState<string[]>([]);
  const [doctorEngagement, setDoctorEngagement] = useState<string[]>([]);
  const [submitStatus, setSubmitStatus] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTogglePill = (type: "pharma" | "doctor", option: string) => {
    if (type === "pharma") {
      setPharmaPartnership(prev => prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]);
    } else {
      setDoctorEngagement(prev => prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const submitForm = () => {
    if (!formData.name || !formData.mobile || !userType) {
      setSubmitStatus("Please fill all required fields.");
      return;
    }

    let text = `*New Inquiry: ${userType === 'pharma' ? 'Pharma / Brand Company' : 'Doctor / Healthcare Professional'}*\n\n`;
    text += `*Name:* ${formData.name}\n`;
    text += `*Mobile:* ${formData.mobile}\n`;
    if(formData.email) text += `*Email:* ${formData.email}\n`;
    if(formData.location) text += `*Location:* ${formData.location}\n\n`;
    
    if (userType === 'pharma') {
      text += `*Company:* ${formData.company}\n`;
      text += `*Designation:* ${formData.designation}\n`;
      text += `*Category:* ${formData.category}\n`;
      text += `*Territories:* ${formData.territories}\n`;
      text += `*Partnership:* ${pharmaPartnership.join(', ')}\n\n`;
    } else if (userType === 'doctor') {
      text += `*Qualification:* ${formData.qualification}\n`;
      text += `*Specialization:* ${formData.specialization}\n`;
      text += `*Clinic:* ${formData.clinic}\n`;
      text += `*Interests:* ${formData.interests}\n`;
      text += `*Engagement:* ${doctorEngagement.join(', ')}\n\n`;
    }
    
    if (formData.message) text += `*Message:* ${formData.message}\n`;
    
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/918931829236?text=${encoded}`, '_blank');
    setSubmitStatus("Redirecting to WhatsApp...");
    setTimeout(() => setSubmitStatus(""), 3000);
  };

  const FadeIn = ({ children, visible, delay = 0 }: { children: React.ReactNode, visible: boolean, delay?: number }) => (
    <div 
      className={`transition-all duration-1000 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* SECTION 1 - NAVBAR */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-[#0a1628] shadow-lg py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HeartPulse className="h-8 w-8 text-[#c9a84c]" />
            <span className="font-serif font-bold text-xl md:text-2xl text-white">
              Rastogi Medical Agency
            </span>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/90">
            <a href="#home" className="hover:text-[#c9a84c] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#c9a84c] transition-colors">About</a>
            <a href="#brands" className="hover:text-[#c9a84c] transition-colors">Brands</a>
            <a href="#services" className="hover:text-[#c9a84c] transition-colors">Services</a>
            <a href="#clients" className="hover:text-[#c9a84c] transition-colors">Clients</a>
            <a href="#connect" className="hover:text-[#c9a84c] transition-colors">Connect With Us</a>
            <a href="#contact" className="hover:text-[#c9a84c] transition-colors">Contact</a>
          </div>
          
          <div className="hidden lg:block">
            <Button 
              className="bg-[#25D366] hover:bg-[#1fae54] text-white border-none rounded-full px-6 font-semibold"
              onClick={() => window.open('https://wa.me/918931829236', '_blank')}
            >
              Order via WhatsApp
            </Button>
          </div>
          
          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 w-full bg-[#0a1628] shadow-xl overflow-hidden transition-all duration-300 ${mobileMenuOpen ? "max-h-[500px] border-t border-white/10" : "max-h-0"}`}>
          <div className="flex flex-col p-4 gap-4">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#c9a84c] py-2 border-b border-white/10">Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#c9a84c] py-2 border-b border-white/10">About</a>
            <a href="#brands" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#c9a84c] py-2 border-b border-white/10">Brands</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#c9a84c] py-2 border-b border-white/10">Services</a>
            <a href="#clients" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#c9a84c] py-2 border-b border-white/10">Clients</a>
            <a href="#connect" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#c9a84c] py-2 border-b border-white/10">Connect With Us</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#c9a84c] py-2 border-b border-white/10">Contact</a>
            <Button 
              className="bg-[#25D366] hover:bg-[#1fae54] text-white w-full mt-2 font-semibold rounded-full"
              onClick={() => window.open('https://wa.me/918931829236', '_blank')}
            >
              Order via WhatsApp
            </Button>
          </div>
        </div>
      </header>

      {/* SECTION 2 - HERO */}
      <section id="home" className="relative min-h-screen flex items-center bg-[#0a1628] overflow-hidden pt-20" ref={heroRef}>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#c9a84c] rounded-full blur-[200px] opacity-10 pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 py-20">
          <div className="max-w-4xl text-white">
            <FadeIn visible={heroVisible} delay={100}>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6">
                Trusted Pharmaceutical Distribution Since 1985
              </h1>
            </FadeIn>
            
            <FadeIn visible={heroVisible} delay={300}>
              <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-light leading-relaxed">
                Connecting healthcare brands with hospitals, clinics, and retailers across Gonda & beyond.
              </p>
            </FadeIn>
            
            <FadeIn visible={heroVisible} delay={500}>
              <div className="flex flex-wrap gap-4 mb-20">
                <Button 
                  size="lg"
                  className="bg-[#25D366] hover:bg-[#1fae54] text-white text-lg px-8 py-7 rounded-full font-semibold border-none"
                  onClick={() => window.open('https://wa.me/918931829236', '_blank')}
                >
                  Order on WhatsApp
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#0a1628] text-lg px-8 py-7 rounded-full bg-transparent font-semibold transition-all"
                  onClick={() => document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Partner With Us
                </Button>
              </div>
            </FadeIn>
            
            <FadeIn visible={heroVisible} delay={700}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <AnimatedStat value={39} suffix="+" label="Years of Service" duration={2000} />
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <AnimatedStat value={20} suffix="+" label="Brands" duration={1500} />
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-[#c9a84c] mb-2 font-sans flex items-center justify-center h-[48px] md:h-[60px]">
                      Gonda
                    </div>
                    <div className="text-sm uppercase tracking-wider text-white/70 font-semibold">& Beyond Coverage</div>
                  </CardContent>
                </Card>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 3 - TRUST BAR */}
      <section className="bg-[#f8f9fb] py-8 border-y border-gray-200 overflow-hidden flex items-center relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#f8f9fb] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#f8f9fb] to-transparent z-10"></div>
        <div className="flex w-[200%] animate-marquee gap-8 whitespace-nowrap px-4">
          {SCROLL_BRANDS.map((brand, i) => (
            <div key={i} className="text-xl font-bold text-gray-400 mx-8 tracking-wide">{brand}</div>
          ))}
          {SCROLL_BRANDS.map((brand, i) => (
            <div key={`dup-${i}`} className="text-xl font-bold text-gray-400 mx-8 tracking-wide">{brand}</div>
          ))}
        </div>
      </section>

      {/* SECTION 4 - ABOUT */}
      <section id="about" className="py-24 bg-white" ref={aboutRef}>
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn visible={aboutVisible}>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1628] mb-4">Our Legacy of Trust</h2>
              <div className="w-20 h-1 bg-[#c9a84c] mx-auto"></div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <FadeIn visible={aboutVisible} delay={200}>
              <Card className="bg-[#0a1628] text-white border-none shadow-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#c9a84c]/10 rounded-full blur-[80px]"></div>
                <CardContent className="p-0 space-y-8 relative z-10">
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-[#c9a84c] z-10"></div>
                      <div className="w-px h-full bg-white/20 my-2"></div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-[#c9a84c] mb-1">1985</div>
                      <p className="text-white/80">Established by the Rastogi family in a single-room operation in Rani Bazaar, Bargaon.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-[#c9a84c] z-10"></div>
                      <div className="w-px h-full bg-white/20 my-2"></div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-[#c9a84c] mb-1">1990s</div>
                      <p className="text-white/80">Expanded distribution network to cover neighboring districts and key hospitals.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-[#c9a84c] z-10"></div>
                      <div className="w-px h-full bg-white/20 my-2"></div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-[#c9a84c] mb-1">2000s</div>
                      <p className="text-white/80">Partnered with top 20 national pharma brands as an authorized stockist.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-[#c9a84c] z-10"></div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-[#c9a84c] mb-1">Present</div>
                      <p className="text-white/80">A backbone of pharmaceutical supply in Gonda, ready to scale further.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
            
            <FadeIn visible={aboutVisible} delay={400}>
              <div className="space-y-6">
                <h3 className="font-serif text-3xl font-bold text-[#0a1628]">Rooted in Reliability</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Established in 1985 by the Rastogi family, we have been a backbone of pharmaceutical supply in Gonda and nearby regions for nearly four decades. 
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  From a single-room operation in Rani Bazaar, Bargaon, we have grown into a trusted name — and we are ready to scale further, maintaining our commitment to quality and service.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { icon: <ShieldCheck className="w-8 h-8 text-[#c9a84c]" />, title: "Reliability", desc: "Trusted since 1985" },
              { icon: <Package className="w-8 h-8 text-[#c9a84c]" />, title: "Wide Portfolio", desc: "20+ Major Brands" },
              { icon: <Truck className="w-8 h-8 text-[#c9a84c]" />, title: "Timely Delivery", desc: "Swift & Secure" },
              { icon: <CheckCircle2 className="w-8 h-8 text-[#c9a84c]" />, title: "Compliance First", desc: "Fully Licensed" }
            ].map((feature, idx) => (
              <FadeIn key={idx} visible={aboutVisible} delay={600 + (idx * 100)}>
                <Card className="bg-[#f8f9fb] border-none hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <h4 className="font-bold text-[#0a1628] text-lg">{feature.title}</h4>
                    <p className="text-gray-500 text-sm">{feature.desc}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 - BRANDS */}
      <section id="brands" className="py-24 bg-[#f8f9fb]" ref={brandsRef}>
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn visible={brandsVisible}>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1628] mb-4">Brands We Deal In</h2>
              <div className="w-20 h-1 bg-[#c9a84c] mx-auto mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">Proudly distributing for India's most respected pharmaceutical manufacturers.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {BRANDS.map((brand, idx) => (
              <FadeIn key={idx} visible={brandsVisible} delay={100 + (idx * 50)}>
                <div className="bg-white border border-gray-100 rounded-xl p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#c9a84c]/50 transition-all duration-300 group h-full flex items-center justify-center">
                  <span className="font-semibold text-[#0a1628] group-hover:text-[#c9a84c] transition-colors">{brand}</span>
                </div>
              </FadeIn>
            ))}
          </div>
          
          <FadeIn visible={brandsVisible} delay={1000}>
            <p className="text-center mt-12 text-gray-500 italic">...and many more — including Generics, Surgicals & IV Fluids</p>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 6 - SERVICES */}
      <section id="services" className="py-24 bg-white" ref={servicesRef}>
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn visible={servicesVisible}>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1628] mb-4">Our Services</h2>
              <div className="w-20 h-1 bg-[#c9a84c] mx-auto"></div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Pill />, title: "Pharmaceutical Distribution", desc: "Authorized distribution of branded medicines to healthcare facilities." },
              { icon: <Activity />, title: "Generic Medicines", desc: "Wide range of high-quality generic alternatives." },
              { icon: <Syringe />, title: "Surgical Supplies", desc: "Essential surgical tools, disposables, and equipment." },
              { icon: <Droplet />, title: "IV Fluids", desc: "Consistent supply of intravenous fluids and critical care solutions." },
              { icon: <Package />, title: "Bulk & Wholesale Orders", desc: "Fulfilling large-scale requirements for institutions and distributors." },
              { icon: <Store />, title: "Retail Supply", desc: "Daily reliable deliveries to retail pharmacies across the region." }
            ].map((svc, idx) => (
              <FadeIn key={idx} visible={servicesVisible} delay={200 + (idx * 100)}>
                <Card className="border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-[#c9a84c]/30 group overflow-hidden">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-[#0a1628]/5 rounded-2xl flex items-center justify-center text-[#0a1628] group-hover:bg-[#c9a84c] group-hover:text-white transition-colors mb-6">
                      {React.cloneElement(svc.icon as React.ReactElement, { className: "w-7 h-7" })}
                    </div>
                    <h3 className="font-bold text-xl text-[#0a1628] mb-3">{svc.title}</h3>
                    <p className="text-gray-600">{svc.desc}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 - CLIENTS */}
      <section id="clients" className="py-24 bg-[#0a1628] text-white relative overflow-hidden" ref={clientsRef}>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#1a2f4c] via-[#0a1628] to-[#0a1628] opacity-80"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn visible={clientsVisible}>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Clients We Serve</h2>
              <div className="w-20 h-1 bg-[#c9a84c] mx-auto"></div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: <Building2 className="w-10 h-10 mb-4 text-[#c9a84c]" />, title: "Hospitals" },
              { icon: <Stethoscope className="w-10 h-10 mb-4 text-[#c9a84c]" />, title: "Private Clinics" },
              { icon: <Cross className="w-10 h-10 mb-4 text-[#c9a84c]" />, title: "Nursing Homes" },
              { icon: <Store className="w-10 h-10 mb-4 text-[#c9a84c]" />, title: "Retailers" },
              { icon: <Truck className="w-10 h-10 mb-4 text-[#c9a84c]" />, title: "Semi-Wholesalers" },
            ].map((client, idx) => (
              <FadeIn key={idx} visible={clientsVisible} delay={200 + (idx * 100)}>
                <div className="flex flex-col items-center p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors h-full justify-center">
                  {client.icon}
                  <h3 className="font-semibold text-lg text-center">{client.title}</h3>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 - COMPLIANCE */}
      <section className="py-24 bg-[#f8f9fb]" ref={complianceRef}>
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn visible={complianceVisible}>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1628] mb-4">Compliance & Licences</h2>
              <div className="w-20 h-1 bg-[#c9a84c] mx-auto mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">We operate with complete transparency and adherence to all regulatory standards.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "GST Number", value: "[To be updated]" },
              { title: "Drug License No. (Retail)", value: "[To be updated]" },
              { title: "Drug License No. (Wholesale)", value: "[To be updated]" },
              { title: "FSSAI (if applicable)", value: "[To be updated]" },
            ].map((doc, idx) => (
              <FadeIn key={idx} visible={complianceVisible} delay={200 + (idx * 100)}>
                <div className="bg-white border-2 border-dashed border-gray-200 rounded-xl p-6 relative overflow-hidden group">
                  <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                    <Award className="w-32 h-32 text-[#0a1628]" />
                  </div>
                  <ShieldCheck className="w-8 h-8 text-[#c9a84c] mb-4" />
                  <h3 className="font-bold text-[#0a1628] text-lg mb-2">{doc.title}</h3>
                  <p className="font-mono text-gray-500 bg-gray-50 p-2 rounded">{doc.value}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          
          <FadeIn visible={complianceVisible} delay={800}>
            <p className="text-center mt-10 text-gray-500 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              Verified documents available on request
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 9 - CONNECT & ENGAGE FORM */}
      <section id="connect" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1628] mb-4">Connect With Rastogi Medical Agency</h2>
            <p className="text-xl text-gray-600">Whether you represent a pharma brand or are a healthcare professional — we'd love to hear from you.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="p-8 md:p-12">
              <h3 className="text-xl font-bold text-[#0a1628] mb-6">Step 1: How can we help you?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <button
                  type="button"
                  onClick={() => setUserType("pharma")}
                  className={`flex flex-col items-center p-8 rounded-xl border-2 transition-all duration-300 ${
                    userType === "pharma" 
                      ? "border-[#c9a84c] bg-[#c9a84c]/10 text-[#0a1628]" 
                      : "border-gray-200 hover:border-[#c9a84c]/50 text-gray-500 hover:text-[#0a1628]"
                  }`}
                >
                  <Briefcase className={`w-12 h-12 mb-4 ${userType === "pharma" ? "text-[#c9a84c]" : ""}`} />
                  <span className="font-bold text-lg text-center">I represent a Pharma / Brand Company</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setUserType("doctor")}
                  className={`flex flex-col items-center p-8 rounded-xl border-2 transition-all duration-300 ${
                    userType === "doctor" 
                      ? "border-[#c9a84c] bg-[#c9a84c]/10 text-[#0a1628]" 
                      : "border-gray-200 hover:border-[#c9a84c]/50 text-gray-500 hover:text-[#0a1628]"
                  }`}
                >
                  <Stethoscope className={`w-12 h-12 mb-4 ${userType === "doctor" ? "text-[#c9a84c]" : ""}`} />
                  <span className="font-bold text-lg text-center">I am a Doctor / Healthcare Professional</span>
                </button>
              </div>

              {/* DYNAMIC FORM */}
              <div className={`transition-all duration-700 overflow-hidden ${userType ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="border-t border-gray-100 pt-10">
                  <h3 className="text-xl font-bold text-[#0a1628] mb-6">Step 2: Provide your details</h3>
                  
                  {/* Common Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Full Name *</label>
                      <Input name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter your full name" className="bg-gray-50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Mobile Number *</label>
                      <Input name="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="Enter your mobile number" className="bg-gray-50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Email Address</label>
                      <Input name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter your email" type="email" className="bg-gray-50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Location / City</label>
                      <Input name="location" value={formData.location} onChange={handleInputChange} placeholder="e.g. Gonda, Lucknow" className="bg-gray-50" />
                    </div>
                  </div>

                  {/* Pharma Conditional */}
                  {userType === "pharma" && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 p-6 bg-blue-50/50 rounded-xl border border-blue-100">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Company / Brand Name *</label>
                          <Input name="company" value={formData.company} onChange={handleInputChange} placeholder="Company Name" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Designation / Role</label>
                          <Input name="designation" value={formData.designation} onChange={handleInputChange} placeholder="Your designation" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Product Category / Division</label>
                          <Input name="category" value={formData.category} onChange={handleInputChange} placeholder="e.g. Generics, Cardio" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Territories Interested In</label>
                          <Input name="territories" value={formData.territories} onChange={handleInputChange} placeholder="e.g. Gonda, Basti" className="bg-white" />
                        </div>
                      </div>

                      <div className="mb-8">
                        <label className="text-sm font-semibold text-gray-700 block mb-3">Nature of Partnership</label>
                        <div className="flex flex-wrap gap-3">
                          {PHARMA_PARTNERSHIP_OPTS.map((opt) => (
                            <div 
                              key={opt}
                              onClick={() => handleTogglePill("pharma", opt)}
                              className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                                pharmaPartnership.includes(opt) 
                                  ? "bg-[#c9a84c] border-[#c9a84c] text-white shadow-md" 
                                  : "bg-white border-gray-200 text-gray-600 hover:border-[#c9a84c]"
                              }`}
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Doctor Conditional */}
                  {userType === "doctor" && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 p-6 bg-green-50/50 rounded-xl border border-green-100">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Qualification / Degree</label>
                          <Input name="qualification" value={formData.qualification} onChange={handleInputChange} placeholder="e.g. MBBS, MD" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Specialization</label>
                          <Input name="specialization" value={formData.specialization} onChange={handleInputChange} placeholder="e.g. Cardiology, General Physician" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Clinic / Hospital Name</label>
                          <Input name="clinic" value={formData.clinic} onChange={handleInputChange} placeholder="Hospital name" className="bg-white" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Brands / Products of Interest</label>
                          <Input name="interests" value={formData.interests} onChange={handleInputChange} placeholder="Specific products" className="bg-white" />
                        </div>
                      </div>

                      <div className="mb-8">
                        <label className="text-sm font-semibold text-gray-700 block mb-3">Nature of Engagement</label>
                        <div className="flex flex-wrap gap-3">
                          {DOCTOR_ENGAGEMENT_OPTS.map((opt) => (
                            <div 
                              key={opt}
                              onClick={() => handleTogglePill("doctor", opt)}
                              className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                                doctorEngagement.includes(opt) 
                                  ? "bg-[#c9a84c] border-[#c9a84c] text-white shadow-md" 
                                  : "bg-white border-gray-200 text-gray-600 hover:border-[#c9a84c]"
                              }`}
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2 mb-8">
                    <label className="text-sm font-semibold text-gray-700">Message / Additional Info</label>
                    <Textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Type your message here..." className="bg-gray-50 min-h-[100px]" />
                  </div>

                  <div className="flex flex-col items-center">
                    <Button 
                      onClick={submitForm}
                      className="bg-[#25D366] hover:bg-[#1fae54] text-white text-lg px-12 py-6 rounded-full font-bold shadow-lg w-full md:w-auto"
                    >
                      Send via WhatsApp
                    </Button>
                    {submitStatus && (
                      <p className={`mt-4 font-medium ${submitStatus.includes("Redirecting") ? "text-green-600" : "text-red-500"}`}>
                        {submitStatus}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 - WHATSAPP CTA */}
      <section className="py-24 bg-[#0a1628] text-white text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-[#25D366] rounded-[100%] blur-[150px] opacity-10 pointer-events-none"></div>
        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Place Your Orders Directly on WhatsApp</h2>
          <p className="text-xl text-white/70 mb-10 max-w-xl mx-auto">Quick, easy, and reliable — no waiting, no middlemen. Just drop a message and our team will handle the rest.</p>
          <div className="inline-block bg-white/5 border border-white/10 rounded-2xl p-8 mb-10 backdrop-blur-sm">
            <div className="text-4xl md:text-5xl font-bold text-[#c9a84c] tracking-wider">+91-8931829236</div>
          </div>
          <br/>
          <Button 
            size="lg"
            className="bg-[#25D366] hover:bg-[#1fae54] text-white text-xl px-12 py-8 rounded-full font-bold shadow-[0_0_40px_rgba(37,211,102,0.4)] transition-all hover:scale-105"
            onClick={() => window.open('https://wa.me/918931829236', '_blank')}
          >
            Chat on WhatsApp
          </Button>
        </div>
      </section>

      {/* SECTION 11 - CONTACT */}
      <section id="contact" className="py-0 bg-white">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          <div className="w-full lg:w-1/2 bg-[#060e1c] text-white p-12 lg:p-24 flex flex-col justify-center">
            <h2 className="font-serif text-4xl font-bold mb-12">Contact Information</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-[#c9a84c]/20 p-3 rounded-full">
                  <Building className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Firm Name</h4>
                  <p className="text-white/70 text-lg">Rastogi Medical Agency</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#c9a84c]/20 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Address</h4>
                  <p className="text-white/70 text-lg">Rani Bazaar, Bargaon<br/>Gonda, U.P. — 271002</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#c9a84c]/20 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone / WhatsApp</h4>
                  <p className="text-white/70 text-lg">+91-8931829236</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#c9a84c]/20 p-3 rounded-full">
                  <Truck className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Jurisdiction Serving</h4>
                  <p className="text-white/70 text-lg">Gonda and nearby jurisdictions</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 h-[500px] lg:h-auto">
            <iframe 
              src="https://maps.google.com/maps?q=Gonda,Uttar+Pradesh,India&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* SECTION 12 - FOOTER */}
      <footer className="bg-[#060e1c] text-white/60 py-16 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <HeartPulse className="h-8 w-8 text-[#c9a84c]" />
                <span className="font-serif font-bold text-2xl text-white">
                  Rastogi Medical Agency
                </span>
              </div>
              <p className="text-lg max-w-sm mb-6">Serving healthcare since 1985. A trusted backbone of pharmaceutical distribution in Gonda and surrounding regions.</p>
              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="rounded-full bg-white/5 border-white/10 text-white hover:bg-white/10" onClick={() => window.open('https://wa.me/918931829236', '_blank')}>
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full bg-white/5 border-white/10 text-white hover:bg-white/10">
                  <MapPin className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#home" className="hover:text-[#c9a84c] transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-[#c9a84c] transition-colors">About Us</a></li>
                <li><a href="#brands" className="hover:text-[#c9a84c] transition-colors">Brands</a></li>
                <li><a href="#services" className="hover:text-[#c9a84c] transition-colors">Services</a></li>
                <li><a href="#connect" className="hover:text-[#c9a84c] transition-colors">Partner With Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#c9a84c]" />
                  <span>+91-8931829236</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#c9a84c] mt-1 shrink-0" />
                  <span>Rani Bazaar, Bargaon, Gonda, U.P. — 271002</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm">&copy; 2025 Rastogi Medical Agency. All rights reserved.</div>
            <div className="text-sm">Designed with trust and precision.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
