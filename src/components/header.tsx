import { Moon, Sun, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { useLocation } from "wouter";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { useEffect, useState } from "react";

const navItems = [
  { name: "Início", path: "/" },
  { name: "Sobre", path: "#about" },
  { name: "Projetos", path: "#projects" },
  { name: "Experiência", path: "#timeline" },
  { name: "Contato", path: "#contact" },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [location, navigate] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("/");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (location === "/" && window.scrollY < 200) {
        setActiveSection("/");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  useEffect(() => {
    if (location !== "/") {
      setActiveSection(location.startsWith("/project/") ? "#projects" : "");
      return;
    }

    const sectionIds = ["about", "projects", "timeline", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        } else if (window.scrollY < 240) {
          setActiveSection("/");
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    if (id.startsWith("#")) {
      if (location !== "/") {
        navigate("/");
        setTimeout(() => {
          const element = document.querySelector(id);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 80);
        return;
      }
      const element = document.querySelector(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      if (location !== "/") {
        navigate("/");
        setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
        return;
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] backdrop-blur-2xl saturate-150 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 shadow-[0_1px_0_0_hsl(var(--border)/0.7)]"
          : "bg-background/60 shadow-[0_1px_0_0_hsl(var(--border)/0.35)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => scrollToSection("/")}
            className="text-xl font-bold font-mono text-primary hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-all"
            data-testid="link-home"
          >
            {"<EM />"}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
            {navItems.map((item) => {
              const isActive = activeSection === item.path;
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.path)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-foreground/80 hover:text-foreground hover-elevate active-elevate-2"
                  }`}
                  data-testid={`link-${item.name.toLowerCase()}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              aria-label={theme === "light" ? "Ativar modo escuro" : "Ativar modo claro"}
              className="ml-2"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle-mobile"
              aria-label={theme === "light" ? "Ativar modo escuro" : "Ativar modo claro"}
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </Button>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Abrir menu">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[340px]">
                <div className="sr-only">
                  <SheetTitle>Menu de Navegação</SheetTitle>
                  <SheetDescription>
                    Navegue pelas seções do portfólio.
                  </SheetDescription>
                </div>
                <div className="font-mono text-lg font-bold text-primary mt-2 mb-6">
                  {"<EM />"}
                </div>
                <nav className="flex flex-col gap-2" aria-label="Navegação mobile">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.path;
                    return (
                      <button
                        key={item.name}
                        onClick={() => scrollToSection(item.path)}
                        className={`text-lg font-medium text-left px-3 py-2.5 rounded-lg transition-colors ${
                          isActive
                            ? "text-primary bg-primary/10"
                            : "text-foreground hover:text-primary hover:bg-muted/60"
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
