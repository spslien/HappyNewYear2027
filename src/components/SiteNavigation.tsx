import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { closing } from "../content/messages";

interface SiteNavigationProps {
  replayLabel: typeof closing.replayLabel;
  onReplay: () => void;
}

const links = [
  { href: "#new-year", id: "new-year", label: "2027" },
  { href: "#bouquet", id: "bouquet", label: "Bouquet" },
  { href: "#flowers", id: "flowers", label: "Flowers" },
  { href: "#letter", id: "letter", label: "Letter" },
  { href: "#wishes", id: "wishes", label: "Wishes" },
];

export function SiteNavigation({ replayLabel, onReplay }: SiteNavigationProps) {
  const [activeId, setActiveId] = useState("new-year");

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Page sections" className="site-nav">
      <ul className="site-nav__links">
        {links.map((link) => (
          <li key={link.href}>
            <a
              aria-current={activeId === link.id ? "location" : undefined}
              className={activeId === link.id ? "is-active" : undefined}
              href={link.href}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <button aria-label={replayLabel} className="site-nav__replay" onClick={onReplay} type="button">
        <RotateCcw aria-hidden="true" size={16} />
        <span>Replay</span>
      </button>
    </nav>
  );
}
