"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { solutionPages } from "@/data/site";
import { Container } from "./container";
import { Logo } from "./logo";

const navItems = [
  ["Company", "/company"],
  ["Solutions", "/solutions"],
  ["Infrastructure", "/infrastructure"],
  ["Industries", "/industries"],
  ["Projects", "/projects"],
  ["Insights", "/insights"],
  ["Career", "/career"],
  ["Contact", "/contact"],
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (href: string) => {
    const active = isActive(href);
    if (scrolled) {
      return active
        ? "bg-blue-50 text-tech shadow-sm"
        : "text-slate-600 hover:bg-slate-50 hover:text-tech";
    }
    return active
      ? "bg-white/12 text-white ring-1 ring-white/20"
      : "text-white/85 hover:bg-white/10 hover:text-white";
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-slate-200 bg-white/95 py-3 shadow-sm backdrop-blur" : "bg-transparent py-5"}`}>
      <Container className="flex items-center justify-between">
        <Link href="/" aria-label="NexaCore home">
          <Logo variant={scrolled ? "default" : "light"} />
        </Link>
        <nav className="hidden items-center gap-1.5 lg:flex">
          {navItems.map(([label, href]) => (
            <div key={href} className="relative" onMouseEnter={() => label === "Solutions" && setMega(true)} onMouseLeave={() => setMega(false)}>
              <Link className={`rounded-full px-3 py-2 text-xs font-bold transition ${navLinkClass(href)}`} href={href}>
                {label}
              </Link>
              {label === "Solutions" && mega && (
                <div className="absolute left-1/2 top-6 w-[620px] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                  <div className="grid grid-cols-2 gap-3">
                    {solutionPages.map((item) => (
                      <Link href={item.href} key={item.href} className={`rounded-xl p-3 transition ${isActive(item.href) ? "bg-blue-50 ring-1 ring-blue-100" : "hover:bg-slate-50"}`}>
                        <p className="text-sm font-bold text-navy">{item.title}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{item.description}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="hidden items-center gap-2 sm:flex">
          <button onClick={() => setSearch(!search)} className={`rounded-lg p-2 ${scrolled ? "text-navy hover:bg-slate-100" : "text-white hover:bg-white/10"}`} aria-label="Search">
            <Search size={17} />
          </button>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-tech px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-500/20">
            Request Consultation <ArrowUpRight size={14} />
          </Link>
        </div>
        <button className={`lg:hidden ${scrolled ? "text-navy" : "text-white"}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      {search && (
        <Container className="mt-3">
          <div className="ml-auto max-w-md rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
            <input className="w-full rounded-lg px-3 py-2 text-sm outline-none" placeholder="Search cloud, security, network..." />
          </div>
        </Container>
      )}
      {open && (
        <div className="border-t border-slate-200 bg-white px-5 py-5 lg:hidden">
          <Link onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive("/") ? "bg-blue-50 text-tech" : "text-slate-700"}`} href="/">Home</Link>
          {navItems.map(([label, href]) => (
            <Link onClick={() => setOpen(false)} className={`mt-1 block rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive(href) ? "bg-blue-50 text-tech" : "text-slate-700"}`} href={href} key={href}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
