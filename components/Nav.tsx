"use client";

import { navItems, profile } from "@/data";
import ThemeToggle from "./ui/ThemeToggle";

const Nav = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="wrap flex h-16 items-center justify-between gap-6"
      >
        <a href="#top" className="text-[16px] font-semibold tracking-[-0.01em]">
          {profile.shortName}
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {navItems
            .filter((item) => item.link !== "#contact")
            .map((item) => (
              <li key={item.link}>
                <a
                  href={item.link}
                  className="text-[14px] text-muted transition-colors hover:text-ink"
                >
                  {item.name}
                </a>
              </li>
            ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="btn-solid px-4! py-2! text-[14px]!">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
