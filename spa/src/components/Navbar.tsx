import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const navRef = useRef<HTMLDivElement>(null);
  const [navLetters, setNavLetters] = useState<HTMLSpanElement[]>([]);
  const location = useLocation();

  const navItems = [
    { label: "HOME", href: "/", isRoute: true },
    { label: "PROJECTS", href: "/projects", isRoute: true },
    { label: "ABOUT ME", href: "#about", isRoute: false },
    { label: "CONTACT", href: "#contact", isRoute: false },
  ];

  useEffect(() => {
    const navElement = navRef.current;
    if (!navElement) return;

    const letters: HTMLSpanElement[] = [];
    const spans = navElement.querySelectorAll<HTMLSpanElement>(".nav-letter");
    spans.forEach((span) => letters.push(span));
    setNavLetters(letters);

    // Glitch in animation with delay
    setTimeout(() => {
      navElement.classList.add("glitch-in");
    }, 800);
  }, []);

  useEffect(() => {
    if (navLetters.length === 0) return;

    const handleMouseMove = (e: MouseEvent) => {
      navLetters.forEach((letter) => {
        const rect = letter.getBoundingClientRect();
        const letterX = rect.left + rect.width / 2;
        const letterY = rect.top + rect.height / 2;

        const distX = e.clientX - letterX;
        const distY = e.clientY - letterY;
        const distance = Math.sqrt(distX ** 2 + distY ** 2);

        if (distance < 60) {
          const angle = Math.atan2(distY, distX);
          const offset = (60 - distance) / 4;
          letter.style.transform = `translate(${-Math.cos(angle) * offset}px, ${-Math.sin(angle) * offset}px)`;
        } else {
          letter.style.transform = "translate(0, 0)";
        }
      });
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [navLetters]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isRoute: boolean) => {
    if (!isRoute) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const renderNavItem = (label: string) => {
    return label.split("").map((char, i) => (
      <span
        key={i}
        className="nav-letter inline-block transition-transform duration-200 ease-out"
        style={{ transitionProperty: "transform" }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <nav
      ref={navRef}
      className="fixed bottom-8 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 opacity-0 px-2"
      style={{ transform: "translateX(-50%)" }}
    >
      <div className="flex items-center gap-0.5 sm:gap-2 md:gap-4 whitespace-nowrap justify-center">
        {navItems.map((item, index) => (
          <div key={item.href} className="flex items-center shrink-0">
            {item.isRoute ? (
              <Link
                to={item.href}
                className={`nav-link group relative px-0.5 sm:px-2 md:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold tracking-[0.05em] sm:tracking-[0.15em] md:tracking-[0.2em] transition-colors duration-300 ${
                  location.pathname === item.href
                    ? "text-[#4fc3f7]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <span className="relative z-10">{renderNavItem(item.label)}</span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[#4fc3f7] group-hover:w-3/4 transition-all duration-300 shadow-[0_0_8px_#4fc3f7]" />
              </Link>
            ) : (
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.isRoute)}
                className="nav-link group relative px-0.5 sm:px-2 md:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold tracking-[0.05em] sm:tracking-[0.15em] md:tracking-[0.2em] text-white/70 hover:text-white transition-colors duration-300"
              >
                <span className="relative z-10">{renderNavItem(item.label)}</span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[#4fc3f7] group-hover:w-3/4 transition-all duration-300 shadow-[0_0_8px_#4fc3f7]" />
              </a>
            )}
            {index < navItems.length - 1 && (
              <span className="text-[#4fc3f7]/40 text-[7px] sm:text-xs mx-0.5 sm:mx-1 md:mx-2">◆</span>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
