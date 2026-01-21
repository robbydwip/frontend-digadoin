"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Menutup menu mobile otomatis jika layar di-resize ke desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    { name: "Services", href: "#" },
    { name: "Projects", href: "#" },
    { name: "Process", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "About", href: "/", active: true },
  ];

  return (
    <nav className="fixed top-0 w-full z-[100] bg-black/60 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover:rotate-6 transition-transform">
            D
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            digado.in
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all ${
                link.active
                  ? "text-white bg-white/10"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Action (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/login"
            // Perbaikan: box-border dipindahkan ke dalam className
            className="text-gray-400 text-sm font-medium hover:text-white transition-colors box-border"
          >
            Log in
          </Link>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] active:scale-95">
            <Link href="/start_project">Start Project</Link>
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-20 bg-black z-40 md:hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div
          className={`flex flex-col p-6 gap-2 transform transition-transform duration-300 ${
            isOpen ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-4 ml-2">
            Navigation
          </p>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between p-4 rounded-2xl text-lg font-medium ${
                link.active
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 bg-white/5"
              }`}
            >
              {link.name}
              <ArrowRight
                size={18}
                className={link.active ? "opacity-100" : "opacity-0"}
              />
            </Link>
          ))}

          <div className="mt-8 space-y-4">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block text-center w-full py-4 text-gray-400 font-medium"
            >
              Already have an account?{" "}
              <span className="text-white">Log in</span>
            </Link>
            <Link href="/start_project" onClick={() => setIsOpen(false)}>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-600/20 active:scale-[0.98] transition-transform">
                Start Project
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
