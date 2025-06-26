"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useDemoModal } from "@/lib/context/DemoContext";

const navLinks = [
  { name: "Início", href: "#inicio" },
  { name: "Soluções", href: "#solucoes" },
  { name: "Tecnologia", href: "#tecnologia" },
  { name: "Casos", href: "#casos" },
  { name: "Sobre Nós", href: "#sobre" },
  { name: "Contato", href: "#contato" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openDemoModal } = useDemoModal();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-black/95 shadow-md backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                EnergyAI
              </span>
              <span className="ml-1 text-xl font-semibold">Brasil</span>
            </Link>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={openDemoModal}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Agendar Demo
            </button>
            <Link
              href="/login"
              className="px-4 py-2 rounded-full border border-blue-500 text-blue-600 dark:text-blue-400 text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            >
              Entrar no Sistema
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white dark:bg-gray-900 shadow-lg"
        >
          <div className="px-4 py-2 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button
              className="block w-full px-3 py-2 mt-4 text-center rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-white text-base font-medium hover:opacity-90 transition-opacity"
              onClick={() => {
                setIsOpen(false);
                openDemoModal();
              }}
            >
              Agendar Demo
            </button>
            <Link
              href="/login"
              className="block px-3 py-2 mt-2 text-center rounded-full border border-blue-500 text-blue-600 dark:text-blue-400 text-base font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Entrar no Sistema
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
