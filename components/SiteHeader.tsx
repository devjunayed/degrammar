"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LangToggle from "./LangToggle";
import ThemeToggle from "./ThemeToggle";
import { useI18n } from "@/lib/i18n";
import { dueItems, load } from "@/lib/store";

export default function SiteHeader() {
  const pathname = usePathname();
  const { t } = useI18n();
  const [due, setDue] = useState(0);

  useEffect(() => {
    setDue(dueItems(load()).length);
  }, [pathname]);

  const links = [
    { href: "/", label: t("nav.topics") },
    { href: "/drill", label: t("nav.drill") },
    { href: "/test", label: t("nav.test") },
  ];

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            ä
          </span>
          <span className="brand-text">Grammatik-Training</span>
        </Link>
        <div className="header-tools">
          <LangToggle />
          <ThemeToggle />
        </div>
        <nav aria-label={t("nav.main")}>
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" || pathname.startsWith("/topic") : pathname.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
                {l.label}
                {l.href === "/drill" && due > 0 && <span className="badge">{due}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
