import Link from "next/link";
import { Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-16 md:pt-24 pb-12 px-6 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-12 gap-x-8 mb-16">
        {/* Kolom 1: Brand & Deskripsi - Menghabiskan seluruh lebar di HP, 2 kolom di Desktop */}
        <div className="col-span-2 lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]">
              D
            </div>
            <span className="font-bold text-xl tracking-tight">digado.in</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
            Premium web development agency specializing in scalable digital
            products. Building the future of the web, one pixel at a time.
          </p>
        </div>

        {/* Kolom 2: Products - 1 Kolom di HP (Grid-span 1) */}
        <div className="col-span-1">
          <h4 className="font-bold text-base md:text-lg mb-6 text-white">
            Products
          </h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                LMS Platforms
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                Marketplace Kits
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                SaaS Starters
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                Custom Solution
              </Link>
            </li>
          </ul>
        </div>

        {/* Kolom 3: Company - 1 Kolom di HP (Grid-span 1) */}
        <div className="col-span-1">
          <h4 className="font-bold text-base md:text-lg mb-6 text-white">
            Company
          </h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Baris Bawah: Copyright & Socials */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-zinc-900 pt-8">
        <p className="text-gray-600 text-[10px] md:text-xs text-center sm:text-left order-2 sm:order-1">
          © {currentYear} digado.in. All rights reserved.
        </p>

        <div className="flex items-center gap-6 order-1 sm:order-2">
          <SocialLink href="#" icon={<Twitter className="w-5 h-5" />} />
          <SocialLink href="#" icon={<Github className="w-5 h-5" />} />
          <SocialLink href="#" icon={<Linkedin className="w-5 h-5" />} />
        </div>
      </div>
    </footer>
  );
}

// Komponen Kecil untuk Social Link agar kode lebih bersih
function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-gray-600 hover:text-white transition-all hover:scale-110 active:scale-95"
    >
      {icon}
    </Link>
  );
}
