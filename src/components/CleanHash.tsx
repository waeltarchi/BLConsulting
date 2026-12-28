"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Garde des adresses propres : les liens vers une section (#a-propos, #universites…)
 * font défiler la page sans ajouter « #section » dans la barre d'adresse.
 */
export default function CleanHash() {
  const pathname = usePathname();

  // Lien vers une section de la page affichée : on défile, sans changer l'URL
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Arrivée depuis une autre page (ex. /fr/services → /fr#a-propos) : on défile puis on retire le #
  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
      history.replaceState(history.state, "", location.pathname + location.search);
    });
  }, [pathname]);

  return null;
}
