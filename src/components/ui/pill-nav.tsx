import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface PillNavItem {
  name: string;
  href: string;
  isLink?: boolean;
}

interface PillNavProps {
  items: PillNavItem[];
  className?: string;
}

export const PillNav = ({ items, className = "" }: PillNavProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const pillRef = useRef<HTMLDivElement>(null);
  const navItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (pillRef.current && navItemsRef.current[activeIndex]) {
      const activeItem = navItemsRef.current[activeIndex];
      if (activeItem) {
        gsap.to(pillRef.current, {
          width: activeItem.offsetWidth,
          x: activeItem.offsetLeft,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    }
  }, [activeIndex]);

  useEffect(() => {
    // Set active based on current scroll position
    const handleScroll = () => {
      const sections = items.map(item => {
        if (!item.isLink && item.href.startsWith('#')) {
          return document.querySelector(item.href);
        }
        return null;
      }).filter(Boolean);

      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i] as HTMLElement;
        if (section && section.offsetTop <= scrollPosition) {
          setActiveIndex(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const handleClick = (index: number, href: string, isLink?: boolean) => {
    setActiveIndex(index);
    
    if (!isLink && href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`relative ${className}`}>
      <div className="relative flex items-center gap-1 bg-card/50 backdrop-blur-md rounded-full p-1.5 border border-border/50 shadow-lg">
        {/* Animated pill background */}
        <div
          ref={pillRef}
          className="absolute h-[calc(100%-0.5rem)] bg-primary/10 border border-primary/20 rounded-full transition-all"
          style={{ top: '0.25rem' }}
        />
        
        {/* Nav items */}
        {items.map((item, index) => (
          <a
            key={item.name}
            ref={(el) => (navItemsRef.current[index] = el)}
            href={item.href}
            onClick={(e) => {
              if (!item.isLink) {
                e.preventDefault();
              }
              handleClick(index, item.href, item.isLink);
            }}
            className={`relative z-10 px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
              activeIndex === index
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {item.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

