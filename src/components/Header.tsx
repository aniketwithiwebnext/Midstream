import React, { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, Drill } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Safety & Compliance", href: "#safety" },
    { label: "Projects", href: "#projects" },
    { label: "Contact Us", href: "#contact" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // Header height offset
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Top Banner Contact Strip */}
      <div className="bg-primary-dark/80 backdrop-blur-sm border-b border-white/5 text-xs text-slate-400 py-2 px-4 md:px-8 hidden sm:flex justify-between items-center fixed top-0 w-full z-50 h-8">
        <div className="flex items-center space-x-6">
          <a href="tel:3039165910" className="flex items-center space-x-1.5 hover:text-brand-blue-500 transition-colors">
            <Phone size={12} className="text-brand-blue-500" />
            <span className="font-mono">(303) 916-5910</span>
          </a>
          <a href="mailto:funsho.oshunleti@gmail.com" className="flex items-center space-x-1.5 hover:text-brand-blue-500 transition-colors">
            <Mail size={12} className="text-brand-blue-500" />
            <span className="font-mono">funsho.oshunleti@gmail.com</span>
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="font-medium text-[10px] tracking-wider uppercase text-slate-300">Bradenton, FL Headquarters</span>
          </span>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "glass-panel top-0 sm:top-8 py-3 shadow-lg border-b border-white/10" 
            : "bg-transparent top-0 sm:top-8 py-5 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#home" onClick={(e) => scrollToSection(e, "#home")} className="flex items-center space-x-2.5 group">
            <div className="p-2.5 rounded-lg bg-gradient-to-br from-brand-blue-500 to-accent-cyan group-hover:shadow-[0_0_15px_rgba(29,125,220,0.5)] transition-all duration-300">
              <Drill className="text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-display tracking-tight text-white m-0 leading-none">
                MIDSTREAM
              </span>
              <span className="text-[10px] font-medium tracking-[0.25em] text-accent-cyan uppercase m-0 mt-0.5">
                Pipeline Services
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative px-4 py-2 rounded-md font-sans text-sm font-medium transition-all duration-300 ${
                    isActive 
                      ? "text-white" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-brand-blue-500 to-accent-cyan"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand-blue-500 to-brand-blue-600 hover:from-brand-blue-600 hover:to-accent-cyan shadow-[0_4px_14px_rgba(29,125,220,0.25)] hover:shadow-[0_4px_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:-translate-y-0.5"
            >
              Request a Quote
            </a>
          </div>

          {/* Hamburger Menu Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 lg:hidden transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden glass-panel border-t border-white/5 bg-primary-dark/95 w-full absolute left-0 overflow-hidden shadow-2xl"
            >
              <div className="px-4 py-6 space-y-3">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => scrollToSection(e, item.href)}
                      className={`block px-4 py-3 rounded-lg text-base font-medium transition-all ${
                        isActive
                          ? "bg-brand-blue-500/20 text-white border-l-4 border-brand-blue-500 pl-3"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <div className="pt-4 pb-2 border-t border-white/10 flex flex-col space-y-3 px-4">
                  <div className="flex items-center space-x-2 text-slate-400 text-sm font-mono py-1">
                    <Phone size={14} className="text-brand-blue-500" />
                    <span>(303) 916-5910</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400 text-sm font-mono py-1 break-all">
                    <Mail size={14} className="text-brand-blue-500" />
                    <span>funsho.oshunleti@gmail.com</span>
                  </div>
                  <a
                    href="#contact"
                    onClick={(e) => scrollToSection(e, "#contact")}
                    className="w-full text-center px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand-blue-500 to-brand-blue-600 block shadow-md"
                  >
                    Request a Quote
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
