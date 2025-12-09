import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { List, X } from "@phosphor-icons/react";
import { LanguageToggle } from "./LanguageToggle";
import logo from "@/assets/logo-transparent.png";
import type { Language } from "@/lib/i18n";

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  nav: {
    features: string;
    screenshots: string;
    testimonials: string;
    products: string;
    faq: string;
    contact: string;
  };
}

export function Header({ language, onLanguageChange, nav }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    const sections = [
      "features",
      "screenshots",
      "testimonials",
      "products",
      "faq",
    ];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: nav.features, id: "features" },
    { label: nav.screenshots, id: "screenshots" },
    { label: nav.testimonials, id: "testimonials" },
    { label: nav.products, id: "products" },
    { label: nav.faq, id: "faq" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-white/70 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.08)] border-b border-white/40"
            : "bg-white/40 backdrop-blur-md border-b border-white/20"
        }`}
      >
        <div className="container max-w-7xl px-6 py-0">
          <div className="flex items-center justify-between">

            {/* LOGO */}
            <img
              src={logo}
              alt="Onorya Logo"
              className="w-[80px] h-auto cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            />

            {/* NAVIGATION */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors relative ${
                    activeSection === item.id
                      ? "text-accent"
                      : "text-foreground/70 hover:text-accent"
                  }`}
                >
                  {item.label}

                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* RIGHT CONTROLS */}
            <div className="flex items-center gap-4">

              {/* NEW BUTTON — BOOK A DEMO */}
              <Button
                onClick={() => {
                  const el = document.getElementById("demo-form");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="hidden md:block bg-accent text-accent-foreground px-5 py-2 rounded-lg hover:bg-accent/90 transition"
              >
                Book a Demo
              </Button>

              <LanguageToggle language={language} onToggle={onLanguageChange} />

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <List size={24} />}
              </Button>
            </div>
          </div>

          {/* MOBILE MENU */}
          {isMobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden pt-4 pb-2 space-y-2"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left py-2 text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "text-accent border-l-2 border-accent pl-3"
                      : "text-foreground/70 hover:text-accent pl-4"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              {/* BOOK A DEMO also in mobile menu */}
              <button
                onClick={() => scrollToSection("demo-form")}
                className="block w-full text-left py-2 text-sm font-semibold text-accent pl-4"
              >
                Book a Demo
              </button>
            </motion.nav>
          )}
        </div>
      </div>
    </motion.header>
  );
}
