import React, { useState, useEffect } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  HardHat, 
  Activity, 
  Droplet, 
  FileText, 
  Users, 
  Map, 
  CheckCircle2, 
  Sparkles, 
  ChevronRight, 
  ExternalLink,
  Lock,
  Compass
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";
import Chatbot from "./components/Chatbot";
import { 
  SERVICES_DATA, 
  PROJECTS_DATA, 
  TEAM_MEMBERS, 
  TESTIMONIALS, 
  SAFETY_STATS,
  ServiceItem 
} from "./data";

export default function App() {
  // Navigation & Interactive States
  const [activeSection, setActiveSection] = useState("home");
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES_DATA[0]);
  const [projectFilter, setProjectFilter] = useState<string>("all");
  
  // Contact Form States
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  // Handle active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "safety", "projects", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filtered projects
  const filteredProjects = projectFilter === "all" 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === projectFilter);

  // Contact form submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setFormStatus({
        type: "error",
        message: "Please fill out all required fields (*)."
      });
      return;
    }

    setFormStatus({ type: "submitting", message: "Submitting inquiry..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState)
      });

      const data = await res.json();

      if (res.ok) {
        setFormStatus({
          type: "success",
          message: data.message || "Thank you! Your request was received."
        });
        setFormState({
          name: "",
          company: "",
          email: "",
          phone: "",
          message: ""
        });
      } else {
        throw new Error(data.error || "Failed layout submission.");
      }
    } catch (err: any) {
      setFormStatus({
        type: "error",
        message: err.message || "Something went wrong. Please try calling directly."
      });
    }
  };

  const smoothScrollTo = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans overflow-x-hidden relative bg-primary-dark">
      {/* Background Mesh Gradients (Frosted Glass Theme) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-5%] left-[-10%] w-[600px] h-[600px] bg-brand-blue-600/10 rounded-full blur-[130px] animate-pulse"></div>
        <div className="absolute top-[30%] right-[-10%] w-[550px] h-[550px] bg-accent-cyan/8 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[20%] left-[5%] w-[500px] h-[500px] bg-brand-blue-500/5 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[700px] h-[700px] bg-brand-blue-900/40 rounded-full blur-[120px]"></div>
      </div>

      {/* Persistent Components */}
      <Header activeSection={activeSection} />

      {/* Main Sections */}
      <main className="relative z-10 pt-16">
        
        {/* HERO SECTION */}
        <section id="home" className="relative pt-12 pb-24 md:pt-20 md:pb-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center">
          
          {/* Subtle Decorative Grid Pattern overlay */}
          <div className="absolute inset-0 bg-dot-grid opacity-25 z-0 pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Flaunt Regional Pride Banner */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass-panel-light border border-white/10 text-brand-blue-100 text-xs font-semibold tracking-wider uppercase select-none"
              >
                <span className="h-2 w-2 bg-accent-energy rounded-full animate-ping"></span>
                <span className="text-slate-350">Infrastructure Excellence</span>
                <span className="text-accent-cyan font-bold">• Bradenton, Florida</span>
              </motion.div>

              {/* Bold Dynamic Display Title */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[1.1] mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-400"
              >
                Reliable Pipeline <br />
                <span className="text-white">Infrastructure Solutions</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-10 font-sans"
              >
                Specializing in robust energy corridor solutions, pipeline maintenance, integrity management, and custom engineering. We bring a values-led safety culture, efficiency, and deep Florida-based expert crews to optimize your capital assets.
              </motion.p>

              {/* Double Action Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <button
                  onClick={(e) => smoothScrollTo(e, "#contact")}
                  className="px-8 py-4 rounded-xl text-sm font-bold bg-gradient-to-br from-brand-blue-500 to-brand-blue-600 hover:from-brand-blue-600 hover:to-accent-cyan text-white shadow-lg shadow-brand-blue-500/25 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 text-center flex items-center justify-center gap-2 group"
                >
                  Request a Quote
                  <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={(e) => smoothScrollTo(e, "#contact")}
                  className="px-8 py-4 rounded-xl text-sm font-bold bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-sm transition-all text-center cursor-pointer"
                >
                  Contact Us
                </button>
              </motion.div>

              {/* Bottom Quick Trust Metrics Bar */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-12 pt-8 border-t border-white/10 flex flex-wrap gap-8 text-xs text-slate-405 font-mono text-slate-400"
              >
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-accent-cyan" /> ASME Certified Welders
                </span>
                <span className="flex items-center gap-1.5">
                  <Activity size={14} className="text-accent-energy" /> 0.00 TRIR Safety Baseline
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-brand-blue-500" /> Bradenton HQ Support
                </span>
              </motion.div>
            </div>

            {/* Right Side: Frosted Parallax Information Desk Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative perspective-container"
            >
              {/* Outer Decorative Gradient Backlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue-500/30 via-accent-cyan/10 to-transparent rounded-3xl blur-2xl transform rotate-3 -z-10"></div>
              
              <div className="glass-panel text-slate-200 p-8 rounded-3xl shadow-2xl relative border border-white/10 overflow-hidden card-3d">
                
                {/* Visual Accent Element simulating industrial glass alignment */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue-500/10 rounded-bl-full pointer-events-none transform translate-x-4 -translate-y-4"></div>
                
                <div className="mb-6 flex justify-between items-center">
                  <span className="text-[10px] tracking-[0.2em] font-bold text-accent-cyan uppercase font-mono">Operations Command Desk</span>
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                </div>

                <div className="space-y-6">
                  
                  {/* Stat Card Item 1 */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                    <p className="text-[10px] font-bold text-slate-405 uppercase tracking-wider font-mono">Florida Infrastructure</p>
                    <p className="text-2xl font-bold font-display text-white mt-1">24/7 Deployment Corridor</p>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      Strategically centered in Bradenton, FL, enabling rapid regional mobilization of high-precision heavy machinery crews across Florida and the Southeast.
                    </p>
                  </div>

                  {/* Stat Card Item 2 */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                    <p className="text-[10px] font-bold text-slate-405 uppercase tracking-wider font-mono">Corporate Objective</p>
                    <p className="text-2xl font-bold font-display text-white mt-1">100% Integrity Target</p>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      Employing high-resolution sub-surface inspection, ultrasonic defect testing, and predictive integrity simulations to secure energy continuity.
                    </p>
                  </div>
                  
                  <div className="pt-2 flex justify-between items-center text-xs font-semibold text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <Award size={14} className="text-accent-energy" /> PHMSA & FMCSA Aligned
                    </span>
                    <a 
                      href="#about"
                      onClick={(e) => smoothScrollTo(e, "#about")} 
                      className="text-brand-blue-500 hover:text-accent-cyan flex items-center gap-1 group/link transition-colors"
                    >
                      Read Safety Policy <ArrowRight size={12} className="transform group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* STATISTICAL ASSURANCE COUNTDOWNS */}
        <section className="bg-slate-900/60 border-y border-white/5 py-12 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {SAFETY_STATS.map((stat, i) => (
              <div key={i} className="flex flex-col items-center sm:items-start text-center sm:text-left glass-panel-light p-6 rounded-2xl border border-white/5 hover:border-brand-blue-500/20 transition-all duration-300">
                <span className="text-3xl font-extrabold font-display bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-white">{stat.value}</span>
                <span className="text-sm font-semibold text-white mt-1 uppercase tracking-wide">{stat.label}</span>
                <span className="text-xs text-slate-400 mt-2 leading-relaxed">{stat.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT US SECTION */}
        <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
          
          <div className="absolute top-1/4 right-1/4 h-32 w-1/3 bg-accent-cyan/5 blur-[120px] pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Side Info Graph Card */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              
              <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue-500 via-accent-cyan to-brand-blue-600"></div>
                
                <h3 className="text-lg font-bold font-display text-white mb-6 flex items-center gap-2">
                  <ShieldCheck className="text-accent-cyan" /> Core Operation Directives
                </h3>
                
                <div className="space-y-5">
                  <div className="flex gap-3">
                    <div className="p-1.5 h-6 w-6 rounded-full bg-brand-blue-500/10 text-accent-cyan flex items-center justify-center text-xs font-bold shrink-0">1</div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Absolute Decisive Safety</h4>
                      <p className="text-xs text-slate-400 mt-1">We maintain a rigid, zero-accident compliance safety program aligned with Federal D.O.T. Rules.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="p-1.5 h-6 w-6 rounded-full bg-brand-blue-500/10 text-accent-cyan flex items-center justify-center text-xs font-bold shrink-0">2</div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-display">Elite Welder Certifications</h4>
                      <p className="text-xs text-slate-400 mt-1">Every welder on team is ASNT certified, passing meticulous destructive testing protocols.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="p-1.5 h-6 w-6 rounded-full bg-brand-blue-500/10 text-accent-cyan flex items-center justify-center text-xs font-bold shrink-0">3</div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Ecological Stewardship</h4>
                      <p className="text-xs text-slate-400 mt-1">Carefully localized directional drilling minimizes impact on Florida wildlife aquifers.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Safety Regulatory Compliance Seal banner */}
              <div className="glass-panel-light p-4 rounded-2xl border border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Lock size={14} className="text-emerald-500" /> PHMSA OQ Qualified
                </span>
                <span className="text-white font-bold text-[10px] tracking-widest bg-slate-800 px-2 py-1 rounded">OSHA-30 APPROVED</span>
              </div>
            </div>

            {/* Right Narrative Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-block px-3 py-1 mb-4 rounded-full bg-brand-blue-500/10 border border-brand-blue-500/30 text-accent-cyan text-xs font-bold uppercase tracking-widest">
                Florida-Based, Nationally Scaled
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-[1.2] mb-6 text-white">
                Committed to Safety, Driven by Engineering Precision
              </h2>
              
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                Midstream Pipeline is an established energy infrastructure contractor headquartered in Bradenton, Florida. We deliver comprehensive pipeline construction, rigorous maintenance, and complete integrity management designed for peak asset lifecycle yields.
              </p>

              <div className="p-5 rounded-xl bg-white/5 border-l-4 border-accent-cyan text-slate-300 mb-8 max-w-2xl text-xs sm:text-sm">
                <strong>Our Mission Statement:</strong> "To engineer, construct, and preserve critical midstream conduits with absolute commitment to zero-accident employee protection, maximum energy throughput efficiency, and perfect regulatory alignment."
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full text-slate-300 text-xs sm:text-sm mb-8">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-blue-500 shrink-0" />
                  <span>CFR 49 Parts 192 & 195 compliance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-blue-500 shrink-0" />
                  <span>Licensed General Contractors</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-blue-500 shrink-0" />
                  <span>Advanced NDT Inspection tech</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-blue-500 shrink-0" />
                  <span>Florida Gulf Region rapid response</span>
                </div>
              </div>

              {/* Leadership Spotlight Section */}
              <div className="w-full">
                <h3 className="text-xs tracking-[0.2em] font-bold text-slate-400 uppercase font-mono mb-4">Leadership & Engineering Board</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {TEAM_MEMBERS.map((member, idx) => (
                    <div key={idx} className="glass-panel-light p-4 rounded-xl border border-white/5 hover:border-white/15 transition-all text-left">
                      <img 
                        src={member.imageUrl} 
                        alt={member.name} 
                        className="w-full h-32 object-cover rounded-lg mb-3 filter grayscale hover:grayscale-0 transition-all duration-300"
                        loading="lazy"
                      />
                      <h4 className="text-xs font-bold text-white font-display truncate">{member.name}</h4>
                      <p className="text-[10px] text-accent-cyan font-mono mt-0.5 truncate">{member.role}</p>
                      <p className="text-[10px] text-slate-405 text-slate-400 mt-2 line-clamp-2 leading-relaxed">{member.experience}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* SERVICES EXPLORER SECTION */}
        <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/45 border-y border-white/5 relative">
          <div className="absolute top-0 right-10 w-72 h-72 bg-brand-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto">
            
            {/* Header Content text block */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-3 py-1 mb-4 rounded-full bg-brand-blue-500/10 border border-brand-blue-500/30 text-accent-cyan text-xs font-bold uppercase tracking-widest">
                Our Capabilities
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display mb-4 text-white">
                Comprehensive Pipeline Services
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Offering a wide array of specialized services suited to municipal gas works, industrial producers, chemical plants, and national petrochemical long-haul carriers.
              </p>
            </div>

            {/* Interactive Grid & Detail Desk split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column: Vertical click selector cards representing services */}
              <div className="lg:col-span-5 space-y-3">
                {SERVICES_DATA.map((srv) => {
                  const isSelected = selectedService.id === srv.id;
                  return (
                    <button
                      key={srv.id}
                      onClick={() => setSelectedService(srv)}
                      className={`w-full text-left p-4 rounded-xl transition-all duration-300 border cursor-pointer block relative ${
                        isSelected 
                          ? "bg-slate-800/80 border-accent-cyan shadow-lg pl-6" 
                          : "bg-slate-900/30 hover:bg-slate-800/30 border-white/5 hover:border-white/10"
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute left-0 top-3 bottom-3 w-1 bg-gradient-to-b from-brand-blue-500 to-accent-cyan rounded-r"></div>
                      )}
                      
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-bold font-display transition-colors ${isSelected ? "text-accent-cyan" : "text-slate-350"}`}>
                          {srv.title}
                        </span>
                        <ChevronRight size={14} className={`text-slate-400 transition-transform ${isSelected ? "rotate-90 text-accent-cyan" : ""}`} />
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5 line-clamp-1 leading-relaxed">
                        {srv.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Dynamic Detail Pane representing the selected service */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedService.id}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.35 }}
                    className="glass-panel p-6 sm:p-8 rounded-2.5xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col h-full justify-between"
                  >
                    <div>
                      {/* Interactive Card Background Image overlay */}
                      <div className="h-48 sm:h-56 w-full rounded-2xl overflow-hidden mb-6 relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/20 to-transparent z-10"></div>
                        <img 
                          src={selectedService.imageUrl} 
                          alt={selectedService.title} 
                          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" 
                        />
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan font-bold uppercase mb-2">
                        <Sparkles size={12} /> Midstream Gold Standard
                      </div>
                      
                      <h3 className="text-2xl font-bold font-display text-white mb-4">
                        {selectedService.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                        {selectedService.description}
                      </p>

                      {/* Benefits bullets list */}
                      <div className="mb-6">
                        <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-400 mb-3">Key Benefits & Safety Accents</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedService.benefits.map((benefit, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-slate-305 text-slate-300 leading-normal">
                              <CheckCircle2 size={13} className="text-brand-blue-500 mt-0.5 shrink-0" />
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Industries served */}
                      <div>
                        <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-400 mb-2">Primary Industries Served</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedService.industriesServed.map((ind, i) => (
                            <span key={i} className="text-[10px] font-medium bg-brand-blue-900/40 text-accent-cyan border border-brand-blue-500/20 px-2.5 py-1 rounded-full">
                              {ind}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>

                    <div className="pt-8 border-t border-white/5 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <span className="text-xs text-slate-400 font-mono">
                        Available for nationwide Mobilization from Bradenton, FL.
                      </span>
                      <button
                        onClick={(e) => smoothScrollTo(e, "#contact")}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-brand-blue-500 to-brand-blue-600 hover:from-brand-blue-600 hover:to-accent-cyan select-none shadow transition-all cursor-pointer text-center"
                      >
                        Request Service Quote
                      </button>
                    </div>

                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

          </div>
        </section>

        {/* SAFETY & COMPLIANCE POLICY DETAILS */}
        <section id="safety" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-block px-3 py-1 rounded-full bg-brand-blue-500/10 border border-brand-blue-500/30 text-accent-cyan text-xs font-bold uppercase tracking-widest">
                Our Priority Zero
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight text-white mb-4">
                Uncompromising Safety Culture & Perfect Compliance
              </h2>
              
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                At Midstream Pipeline, safety is not a performance metric—it is our absolute foundation. We believe that every operational incident is preventable. Our zero-injury goal safeguards active engineers, project stakeholders, community partners, and the surrounding environment on every corridor we install.
              </p>

              {/* Grid describing regulatory commitment */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-slate-300">
                <div className="p-4 rounded-xl bg-slate-900/55 border border-white/5 hover:border-brand-blue-500/15 transition-all">
                  <HardHat className="text-accent-energy mb-2" size={24} />
                  <h4 className="text-sm font-bold text-white font-display">Daily Hazard Analysis (JHA)</h4>
                  <p className="text-xs text-slate-400 mt-1">Executing strict field-level risk evaluations and briefing toolbox safety prior to heavy machine ignition.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/55 border border-white/5 hover:border-brand-blue-500/15 transition-all">
                  <Activity className="text-accent-cyan mb-2" size={24} />
                  <h4 className="text-sm font-bold text-white font-display">PHMSA/DOT Operator Qualified</h4>
                  <p className="text-xs text-slate-400 mt-1">Personnel pass rigorous standardized Operator Qualification exams to comply with CFR 49 parts 192/195 rules.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/55 border border-white/5 hover:border-brand-blue-500/15 transition-all">
                  <Award className="text-brand-blue-500 mb-2" size={24} />
                  <h4 className="text-sm font-bold text-white font-display">Continuous QA/QC Oversight</h4>
                  <p className="text-xs text-slate-400 mt-1">Independent inspector reviews, x-ray weld validations, and hydrostatic testing certified with full regulatory logs.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/55 border border-white/5 hover:border-brand-blue-500/15 transition-all">
                  <Droplet className="text-accent-cyan mb-2" size={24} />
                  <h4 className="text-sm font-bold text-white font-display">Environmental Stewardship</h4>
                  <p className="text-xs text-slate-400 mt-1">Carefully managed silt tracking, containment safeguards, and sensitive HDD routing around water tables.</p>
                </div>
              </div>
            </div>

            {/* Right Graphic Column: Interactive Accordion or Visual Quality assurance checklist */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-accent-cyan/10 to-transparent blur-2xl rounded-2xl pointer-events-none -z-10"></div>
              
              <div className="glass-panel text-slate-200 p-8 rounded-2.5xl border border-white/10 shadow-2xl relative overflow-hidden">
                <h3 className="text-lg font-bold font-display text-white mb-4">
                  Regulatory Compliance Checks
                </h3>
                <p className="text-xs text-slate-400 mb-6">
                  Following the highest standard corporate operating procedures (SOP) verified for federal auditors.
                </p>

                <div className="space-y-3.5">
                  {[
                    "ASME B31.8 / B31.4 Pipeline Design Codes",
                    "API 1104 Weld Standards Radiographic checks",
                    "CFR Title 49 Pipeline Safety Compliance Audit",
                    "OSHA 30-Hour Field Leadership Certification",
                    "EPA Aquifer & Wetlands ecological safeguard rules",
                    "Anti-Drug and Alcohol Testing Program (FMCSA)"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-300">
                      <div className="p-1 rounded-full bg-brand-blue-500/20 text-accent-cyan">
                        <CheckCircle2 size={12} />
                      </div>
                      <span className="font-mono">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/5 mt-6 text-center">
                  <p className="text-[10px] text-slate-405 text-slate-400 leading-relaxed font-mono">
                    Midstream Pipeline's safety plans are evaluated quarterly by independent occupational auditors. Last inspection passed: June 2026.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* PROJECTS SHOWCASE SECTION (FILTERABLE) */}
        <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/35 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            
            {/* Title Header text layout block */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <div className="inline-block px-3 py-1 mb-4 rounded-full bg-brand-blue-500/10 border border-brand-blue-500/30 text-accent-cyan text-xs font-bold uppercase tracking-widest">
                  Our Track Record
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
                  Featured Projects & Infrastructure Demands
                </h2>
                <p className="text-sm text-slate-355 text-slate-400 mt-2 max-w-xl">
                  Explore how we safely execute capital layouts on time, within spec limits, and validated with zero recordable physical incidents across Florida.
                </p>
              </div>

              {/* Filter Tabs Pills */}
              <div className="flex flex-wrap gap-2 shrink-0">
                {[
                  { id: "all", label: "Show All" },
                  { id: "construction", label: "Mainline Construction" },
                  { id: "maintenance", label: "Emergency & Anomaly" },
                  { id: "inspection", label: "NDT Inspection" },
                  { id: "support", label: "Terminal Infrastructure" }
                ].map((tab) => {
                  const isActive = projectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setProjectFilter(tab.id)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all select-none cursor-pointer border ${
                        isActive 
                          ? "bg-gradient-to-r from-brand-blue-500 to-brand-blue-600 border-accent-cyan text-white shadow-md shadow-brand-blue-500/15" 
                          : "bg-slate-900/40 hover:bg-slate-800 text-slate-300 border-white/5 hover:border-white/10"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtered Project Cards Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((proj) => (
                  <motion.div
                    key={proj.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="glass-panel rounded-2.5xl border border-white/10 overflow-hidden shadow-xl hover:shadow-[0_0_30px_rgba(29,125,220,0.15)] transition-all duration-500 flex flex-col justify-between"
                  >
                    <div>
                      {/* Project Image block */}
                      <div className="h-56 w-full relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent z-10"></div>
                        <img 
                          src={proj.imageUrl} 
                          alt={proj.title} 
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute top-4 left-4 z-20 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-accent-cyan border border-brand-blue-500/30">
                          {proj.location}
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-6">
                        <span className="text-[10px] font-bold tracking-widest text-[#94a3b8] uppercase font-mono">{proj.category} operation</span>
                        <h3 className="text-xl font-bold font-display text-white mt-1 mb-4">{proj.title}</h3>
                        
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{proj.description}</p>
                        
                        {/* Scope details & validated metrics */}
                        <div className="space-y-3 pt-3 border-t border-white/5 text-xs text-slate-400">
                          <div>
                            <strong className="text-white">Technical Scope:</strong> {proj.scope}
                          </div>
                          <div>
                            <strong className="text-white flex items-center gap-1">
                              <ShieldCheck size={12} className="text-emerald-500" /> Validated Outcome:
                            </strong>
                            <p className="text-slate-300 mt-0.5 max-w-full font-sans italic">{proj.outcome}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-slate-900/40 border-t border-white/5 flex justify-between items-center text-xs">
                      <span className="text-slate-450 text-slate-450 tracking-wider text-slate-400">PHMSA Compliant logs validated</span>
                      <button
                        onClick={(e) => smoothScrollTo(e, "#contact")}
                        className="text-brand-blue-500 hover:text-accent-cyan flex items-center gap-1 group/btn font-bold transition-colors cursor-pointer"
                      >
                        Request similar build <ArrowRight size={12} className="transform group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Testimonials and customer reviews */}
            <div className="mt-20">
              <h3 className="text-xs font-bold tracking-[0.2em] text-slate-400 uppercase font-mono text-center mb-8">Asset Owner Commendations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {TESTIMONIALS.map((t, idx) => (
                  <div key={idx} className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 shadow-lg relative bg-gradient-to-tr from-slate-900/80 to-slate-800/20">
                    <p className="text-slate-300 italic text-xs sm:text-base leading-relaxed mb-6">
                      "{t.quote}"
                    </p>
                    <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-auto">
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-white font-display mb-0.5">{t.author}</h4>
                        <p className="text-[10px] text-accent-cyan font-mono">{t.role}</p>
                      </div>
                      <span className="text-[10px] font-bold text-slate-405 font-mono text-slate-400 uppercase tracking-widest">{t.company}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* CONTACT PAGE SECTION */}
        <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column Info desk */}
            <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
              <div>
                <div className="inline-block px-3 py-1 mb-4 rounded-full bg-brand-blue-500/10 border border-brand-blue-500/30 text-accent-cyan text-xs font-bold uppercase tracking-widest">
                  Let's Connect
                </div>
                
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white mb-6">
                  Initiate Your Project Discussion
                </h2>
                
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
                  Whether requesting a bid estimate, inquiring about regulatory compliance consulting, or seeking rapid response leak-repair assets, our Bradenton-based support center is operating continuously.
                </p>

                {/* Direct info list */}
                <div className="space-y-6 mt-12 text-slate-300">
                  
                  {/* Phone */}
                  <div className="flex gap-4 items-start">
                    <div className="p-3 rounded-xl bg-brand-blue-500/10 text-accent-cyan shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-400">Emergency & General Bid Line</h4>
                      <a href="tel:3039165910" className="text-lg font-bold hover:text-accent-cyan transition-colors font-mono">(303) 916-5910</a>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">Office Hours: 07:00 AM - 05:30 PM EST. Rapid crews on call.</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4 items-start">
                    <div className="p-3 rounded-xl bg-brand-blue-500/10 text-accent-cyan shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-400">Digital Estimates & Audits Desk</h4>
                      <a href="mailto:funsho.oshunleti@gmail.com" className="text-base sm:text-lg font-bold hover:text-accent-cyan transition-colors font-mono divide-y break-all">
                        funsho.oshunleti@gmail.com
                      </a>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">Submit blueprints directly for FEED routing feasibility analysis.</p>
                    </div>
                  </div>

                  {/* Physical Address */}
                  <div className="flex gap-4 items-start">
                    <div className="p-3 rounded-xl bg-brand-blue-500/10 text-accent-cyan shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-400 text-slate-400">Headquarters Location</h4>
                      <p className="text-base font-bold text-white font-display">Bradenton, Florida</p>
                      <p className="text-xs text-slate-400 mt-0.5">Primary mobilization yards strategically ready for fast Florida deployment.</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Dynamic Florida Corridor Map Graphic illustration instead of dull iframe */}
              <div className="glass-panel p-4 rounded-2xl border border-white/5 relative overflow-hidden">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-widest flex items-center gap-1">
                    <Map size={11} className="text-brand-blue-500" /> Southeast Feed Network
                  </span>
                  <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                </div>
                
                {/* SVG Visual map of Florida / Bradenton corridor */}
                <div className="h-40 bg-slate-900/60 rounded-xl relative border border-white/5 overflow-hidden flex items-center justify-center p-3 select-none">
                  {/* Compass decorative element */}
                  <div className="absolute top-2 right-2 text-white/25">
                    <Compass size={24} className="animate-spin-slow animate-slow-spin" />
                  </div>
                  
                  {/* Drawn abstract line layout */}
                  <svg viewBox="0 0 400 200" className="w-full h-full text-slate-650 opacity-70">
                    {/* Abstract coastline path */}
                    <path d="M50,10 Q140,50 180,100 T280,180 L350,190" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                    {/* Pipeline conduits */}
                    <line x1="80" y1="30" x2="160" y2="90" stroke="rgba(6,182,212,0.4)" strokeWidth="4" strokeDasharray="5,2" />
                    <line x1="160" y1="90" x2="220" y2="150" stroke="rgba(29,125,220,0.5)" strokeWidth="3" />
                    <line x1="160" y1="90" x2="280" y2="100" stroke="rgba(245,158,11,0.3)" strokeWidth="3" />
                    
                    {/* Key Hub pointer indicating Bradenton */}
                    <circle cx="160" cy="90" r="10" fill="rgba(6, 182, 212, 0.25)" className="animate-ping" />
                    <circle cx="160" cy="90" r="4.5" fill="#06b6d4" />
                    
                    {/* Tampa pointer */}
                    <circle cx="150" cy="65" r="3" fill="rgba(255,255,255,0.3)" />
                    
                    {/* Miami pointer */}
                    <circle cx="280" cy="170" r="3" fill="rgba(255,255,255,0.3)" />
                  </svg>
                  
                  <div className="absolute bottom-2 left-3 text-[10px] text-slate-400 font-mono tracking-wider bg-slate-950/80 px-2.5 py-1 rounded">
                    Bradenton HQ Coord Corridor
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Contact estimate form panel */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-6 sm:p-10 rounded-2.5xl border border-white/10 shadow-2xl relative">
                <h3 className="text-2xl font-bold font-display text-white mb-2">Request Quote & Scope Info</h3>
                <p className="text-xs text-slate-400 mb-8 leading-relaxed">
                  Fill out the form below or submit custom blueprints. Our regional estimators respond in generally less than 24 hours.
                </p>

                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono" htmlFor="name">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full text-xs sm:text-sm bg-slate-900/60 border border-white/10 hover:border-white/20 focus:border-brand-blue-500 rounded-xl px-4 py-3 placeholder-slate-500 transition-colors focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono" htmlFor="company">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        placeholder="Energy Utility LLC"
                        value={formState.company}
                        onChange={(e) => setFormState(prev => ({ ...prev, company: e.target.value }))}
                        className="w-full text-xs sm:text-sm bg-slate-900/60 border border-white/10 hover:border-white/20 focus:border-brand-blue-500 rounded-xl px-4 py-3 placeholder-slate-500 transition-colors focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono" htmlFor="email">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        placeholder="johndoe@utility.com"
                        value={formState.email}
                        onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full text-xs sm:text-sm bg-slate-900/60 border border-white/10 hover:border-white/20 focus:border-brand-blue-500 rounded-xl px-4 py-3 placeholder-slate-500 transition-colors focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono" htmlFor="phone">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        placeholder="(303) 916-5910"
                        value={formState.phone}
                        onChange={(e) => setFormState(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full text-xs sm:text-sm bg-slate-900/60 border border-white/10 hover:border-white/20 focus:border-brand-blue-500 rounded-xl px-4 py-3 placeholder-slate-500 transition-colors focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono" htmlFor="message">
                      Project Scope & Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Please specify alignment, class location requirements, sizing (in), or inspection targets if known..."
                      value={formState.message}
                      onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full text-xs sm:text-sm bg-slate-900/60 border border-white/10 hover:border-white/20 focus:border-brand-blue-500 rounded-xl px-4 py-3 placeholder-slate-500 transition-colors focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  {/* Form response dialog message banner */}
                  {formStatus.type !== "idle" && (
                    <div className={`p-4 rounded-xl text-xs flex items-center justify-between transition-all ${
                      formStatus.type === "success" 
                        ? "bg-emerald-500/10 text-emerald-350 border border-emerald-500/20" 
                        : formStatus.type === "error" 
                          ? "bg-red-500/10 text-red-300 border border-red-500/20"
                          : "bg-brand-blue-500/10 text-brand-blue-200 border border-brand-blue-500/20"
                    }`}>
                      <p className="font-medium">{formStatus.message}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={formStatus.type === "submitting"}
                    className={`w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest text-white bg-gradient-to-r from-brand-blue-500 to-brand-blue-600 hover:from-brand-blue-600 hover:to-accent-cyan shadow-lg shadow-brand-blue-500/20 transition-all cursor-pointer ${
                      formStatus.type === "submitting" ? "opacity-60 cursor-not-allowed" : "hover:-translate-y-0.5"
                    }`}
                  >
                    {formStatus.type === "submitting" ? "Submitting Inquiry..." : "Submit Project Inquiry"}
                  </button>

                </form>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER SECTION */}
      <footer className="relative z-10 bg-slate-950/80 border-t border-white/10 py-12 px-4 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          <div className="flex items-center space-x-2.5">
            <span className="text-xl font-bold font-display tracking-tight text-white leading-none">
              MIDSTREAM<span className="font-light text-slate-400">PIPELINE</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-8 text-xs text-slate-400">
            <a href="#home" onClick={(e) => smoothScrollTo(e, "#home")} className="hover:text-accent-cyan transition-colors">Home</a>
            <a href="#about" onClick={(e) => smoothScrollTo(e, "#about")} className="hover:text-accent-cyan transition-colors">About Us</a>
            <a href="#services" onClick={(e) => smoothScrollTo(e, "#services")} className="hover:text-accent-cyan transition-colors">Our Services</a>
            <a href="#safety" onClick={(e) => smoothScrollTo(e, "#safety")} className="hover:text-accent-cyan transition-colors">Safety Directive</a>
            <a href="#projects" onClick={(e) => smoothScrollTo(e, "#projects")} className="hover:text-accent-cyan transition-colors">Projects</a>
            <a href="#contact" onClick={(e) => smoothScrollTo(e, "#contact")} className="hover:text-accent-cyan transition-colors">Contact</a>
          </div>

          <div className="text-[11px] font-mono font-medium text-slate-400 hover:text-white transition-colors">
            Developed by <a href="https://iwebnext.com" target="_blank" rel="noopener noreferrer" className="text-brand-blue-500 underline font-bold tracking-wide">iWebNext</a>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p className="font-sans">
            &copy; {new Date().getFullYear()} Midstream Pipeline. All Rights Reserved. Headquartered in Bradenton, Florida. 
          </p>
          <p className="font-mono text-right text-slate-500 uppercase tracking-wider bg-slate-900/35 px-3 py-1 rounded border border-white/5">
            Operational Safety & CFR 49 Pipeline Compliance Certified
          </p>
        </div>
      </footer>

      {/* Floating Interactive Assistants widgets */}
      <ScrollToTop />
      <Chatbot />
    </div>
  );
}
