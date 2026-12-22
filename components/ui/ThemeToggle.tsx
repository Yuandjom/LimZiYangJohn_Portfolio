"use client";

import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark theme"
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:text-ink"
    >
      {/* Both icons render; CSS shows the one for the active theme, so there is no flash on load. */}
      <FiSun aria-hidden="true" className="hidden dark:block" />
      <FiMoon aria-hidden="true" className="dark:hidden" />
    </button>
  );
};

export default ThemeToggle;
