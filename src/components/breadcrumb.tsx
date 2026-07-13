import Link from "next/link";

export function Breadcrumb({ current, light = false }: { current: string; light?: boolean }) {
  return (
    <nav className={`text-xs font-bold ${light ? "text-slate-300" : "text-slate-500"}`} aria-label="Breadcrumb">
      <Link href="/" className={light ? "hover:text-white" : "hover:text-tech"}>Home</Link>
      <span className="mx-2">/</span>
      <span className={light ? "text-cyan" : "text-navy"}>{current}</span>
    </nav>
  );
}
