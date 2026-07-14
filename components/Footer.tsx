import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { Reveal } from "@/lib/animations";

const LINKS = ["Historia", "Comunidades", "Productos", "Calidad", "Contacto"];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1B1A18] text-[#F8F6F2]">
      <Container className="flex flex-col items-center gap-10 py-24 text-center">
        <Reveal animation="fade-up">
          <Image
            src="/images/logo-raku.png"
            alt="RAKU"
            width={140}
            height={140}
            className="mx-auto h-[56px] w-auto opacity-90"
          />
        </Reveal>

        <Reveal animation="fade-in" delay={0.1}>
          <p className="max-w-[360px] text-sm leading-7 text-[#F8F6F2]/70">
            Handwoven in Puno, Peru. Every piece made by hand, for the artisan
            who made it as much as for the person who wears it.
          </p>
        </Reveal>

        <Reveal animation="fade-up" delay={0.2}>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[11px] uppercase tracking-[0.3em] text-[#F8F6F2]/70">
            {LINKS.map((link) => (
              <li key={link}>
                <a href="#" className="transition-colors duration-500 hover:text-[#F8F6F2]">
                  {link}
                </a>
              </li>
            ))}
            <li>
              <Link href="/#catalog" className="transition-colors duration-500 hover:text-[#F8F6F2]">
                Catalog
              </Link>
            </li>
          </ul>
        </Reveal>

        <Reveal animation="fade-in" delay={0.3}>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#F8F6F2]/40">
            © {year} RAKU — Handwoven in Peru
          </p>
        </Reveal>
      </Container>
    </footer>
  );
}
