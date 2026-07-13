import Link from "next/link";
import { company } from "@/config/company";
import { solutionPages } from "@/data/site";
import { Container } from "./container";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bg-[#030c18] py-12 text-slate-400">
      <Container className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-sm text-sm leading-6">{company.description}</p>
          <p className="mt-5 text-xs font-semibold text-cyan">{company.email}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-4">
          <div>
            <h3 className="text-sm font-bold text-white">Company</h3>
            <div className="mt-4 grid gap-3 text-xs font-semibold">
              <Link href="/company">About</Link>
              <Link href="/career">Career</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Solutions</h3>
            <div className="mt-4 grid gap-3 text-xs font-semibold">
              {solutionPages.slice(0, 4).map((item) => <Link href={item.href} key={item.href}>{item.title}</Link>)}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Resources</h3>
            <div className="mt-4 grid gap-3 text-xs font-semibold">
              <Link href="/projects">Projects</Link>
              <Link href="/insights">Insights</Link>
              <Link href="/infrastructure">Infrastructure</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Social</h3>
            <div className="mt-4 grid gap-3 text-xs font-semibold">
              <a href="#">LinkedIn</a>
              <a href="#">YouTube</a>
              <a href="#">Instagram</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
