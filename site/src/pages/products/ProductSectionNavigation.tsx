import { useEffect, useRef, useState } from "react";
import Container from "../../components/Container";

type SectionLink = { id: string; title: string };

function revealActiveItem(rail: HTMLDivElement | null) {
  const active = rail?.querySelector('[aria-current="location"]');
  if (!rail || !active) return;
  const railBounds = rail.getBoundingClientRect();
  const itemBounds = active.getBoundingClientRect();
  if (itemBounds.left < railBounds.left) {
    rail.scrollBy({ left: itemBounds.left - railBounds.left });
  } else if (itemBounds.right > railBounds.right) {
    rail.scrollBy({ left: itemBounds.right - railBounds.right });
  }
}

export default function ProductSectionNavigation({ items }: { items: SectionLink[] }) {
  const navigationRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const navigation = navigationRef.current;
    const detail = navigation?.parentElement;
    const header = document.getElementById("site-header");
    if (!navigation || !detail || !header) return;

    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let frame = 0;
    let sectionOffset = 0;

    function updateActiveSection() {
      frame = 0;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= sectionOffset + 1) current = section;
      }
      const last = sections[sections.length - 1];
      const atPageEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      if (atPageEnd && last && last.getBoundingClientRect().top < window.innerHeight) current = last;
      setActiveId(current?.id);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    }

    const measure = () => {
      const headerHeight = header.offsetHeight;
      sectionOffset = headerHeight + navigation.offsetHeight + 16;
      detail.style.setProperty("--product-header-height", `${headerHeight}px`);
      detail.style.setProperty("--product-section-offset", `${sectionOffset}px`);
      revealActiveItem(railRef.current);
      scheduleUpdate();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(navigation);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [items]);

  useEffect(() => revealActiveItem(railRef.current), [activeId]);

  return (
    <nav
      ref={navigationRef}
      aria-label="이 페이지의 내용"
      className="product-section-navigation sticky z-30 border-b border-white/15 bg-navy text-white"
    >
      <Container>
        <div ref={railRef} className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map(({ id, title }) => (
            <button
              key={id}
              type="button"
              aria-controls={id}
              aria-current={activeId === id ? "location" : undefined}
              className="h-12 shrink-0 border-b-[3px] border-transparent px-4 text-sm font-medium whitespace-nowrap text-white/75 hover:bg-white/10 hover:text-white focus-visible:outline-white focus-visible:-outline-offset-4 aria-[current=location]:border-brand-tint aria-[current=location]:font-bold aria-[current=location]:text-white lg:h-14 lg:px-6 lg:text-base"
              onClick={() => {
                const target = document.getElementById(id);
                target?.focus({ preventScroll: true });
                target?.scrollIntoView({ block: "start" });
              }}
            >
              {title}
            </button>
          ))}
        </div>
      </Container>
    </nav>
  );
}
