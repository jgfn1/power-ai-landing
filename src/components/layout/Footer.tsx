"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                EnergyAI
              </span>
              <span className="ml-1 text-xl font-semibold text-white">
                Brasil
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Transformando o setor elétrico brasileiro com soluções avançadas
              de inteligência artificial.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-600 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-500 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#inicio"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="#solucoes"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Nossas Soluções
                </Link>
              </li>
              <li>
                <Link
                  href="#tecnologia"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Nossa Tecnologia
                </Link>
              </li>
              <li>
                <Link
                  href="#casos"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Casos de Sucesso
                </Link>
              </li>
              <li>
                <Link
                  href="#sobre"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Sobre Nós
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Recursos</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#blog"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#whitepaper"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Whitepapers
                </Link>
              </li>
              <li>
                <Link
                  href="#materiais"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Materiais Técnicos
                </Link>
              </li>
              <li>
                <Link
                  href="#webinars"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Webinars
                </Link>
              </li>
              <li>
                <Link
                  href="#faq"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Perguntas Frequentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="text-blue-500 mr-2 mt-0.5" size={18} />
                <span className="text-gray-400">
                  Av. Paulista, 1000, Bela Vista
                  <br />
                  São Paulo - SP, 01310-100
                  <br />
                  Brasil
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="text-blue-500 mr-2" size={18} />
                <a
                  href="tel:+551131234567"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  +55 (11) 3123-4567
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="text-blue-500 mr-2" size={18} />
                <a
                  href="mailto:contato@energyai.com.br"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  contato@energyai.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} EnergyAI Brasil. Todos os
              direitos reservados.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/privacidade"
                className="text-gray-500 hover:text-blue-400 text-sm transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link
                href="/termos"
                className="text-gray-500 hover:text-blue-400 text-sm transition-colors"
              >
                Termos de Uso
              </Link>
              <Link
                href="/cookies"
                className="text-gray-500 hover:text-blue-400 text-sm transition-colors"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
