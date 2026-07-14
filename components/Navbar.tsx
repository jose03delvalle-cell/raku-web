"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Container from "./Container";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <Container className="flex h-32 items-center justify-between px-16! lg:px-24! xl:px-32!">
        <Link href="/">
          <Image
            src="/images/logo-raku.png"
            alt="RAKU"
            width={180}
            height={180}
            priority
            className={`w-auto transition-all duration-700 ${
              scrolled ? "h-[64px]" : "h-[80px]"
            }`}
          />
        </Link>

        <nav
          className={`hidden lg:flex transition-colors duration-700 ${
            scrolled ? "text-[#1B1A18]" : "text-white"
          }`}
        >
          <ul className="flex items-center gap-10 text-[12px] font-light uppercase tracking-[0.3em]">
            <li>
              <a href="#" className="group relative pb-1 opacity-75 transition-opacity duration-500 hover:opacity-100">
                Historia
                <span className="absolute inset-x-0 -bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-700 ease-out group-hover:scale-x-100" />
              </a>
            </li>

            <li>
              <a href="#" className="group relative pb-1 opacity-75 transition-opacity duration-500 hover:opacity-100">
                Comunidades
                <span className="absolute inset-x-0 -bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-700 ease-out group-hover:scale-x-100" />
              </a>
            </li>

            <li>
              <a href="#" className="group relative pb-1 opacity-75 transition-opacity duration-500 hover:opacity-100">
                Productos
                <span className="absolute inset-x-0 -bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-700 ease-out group-hover:scale-x-100" />
              </a>
            </li>

            <li>
              <a href="#" className="group relative pb-1 opacity-75 transition-opacity duration-500 hover:opacity-100">
                Calidad
                <span className="absolute inset-x-0 -bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-700 ease-out group-hover:scale-x-100" />
              </a>
            </li>

            <li>
              <a href="#" className="group relative pb-1 opacity-75 transition-opacity duration-500 hover:opacity-100">
                Contacto
                <span className="absolute inset-x-0 -bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-700 ease-out group-hover:scale-x-100" />
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}