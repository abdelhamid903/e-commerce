"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("theme") === "dark";
    // This restores a browser preference after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(stored);
    document.documentElement.classList.toggle("dark", stored);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <Button type="button" variant="ghost" size="icon" aria-label="Toggle color theme" onClick={toggleTheme}>
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
