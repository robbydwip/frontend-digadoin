"use client";

import { Mail, Lock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-black text-white overflow-hidden">
      {/* SISI KIRI: Preview Dashboard (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative p-12 flex-col justify-between overflow-hidden border-r border-white/10">
        {/* Background Image dengan Overlay yang lebih gelap */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 grayscale scale-110"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/80 to-black"></div>

        <Link href="/" className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold shadow-lg shadow-blue-600/20">
            D
          </div>
          <span className="font-bold text-2xl tracking-tight text-white">
            digado.in
          </span>
        </Link>

        <div className="relative z-10 max-w-lg">
          <blockquote className="text-3xl font-medium leading-tight italic text-gray-200">
            &quot;Collaborate seamlessly. Track progress in real-time. Build the
            future together.&quot;
          </blockquote>
          <div className="mt-6 flex items-center gap-3">
            <div className="w-8 h-[1px] bg-blue-500"></div>
            <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">
              Client Portal v2.0
            </p>
          </div>
        </div>
      </div>

      {/* SISI KANAN: Form Login */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 relative">
        {/* Logo Tambahan Khusus Mobile (Muncul hanya di layar < 1024px) */}
        <div className="lg:hidden absolute top-10 left-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold">
              D
            </div>
            <span className="font-bold text-lg">digado.in</span>
          </Link>
        </div>

        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Access Portal
            </h1>
            <p className="text-gray-400 text-sm sm:text-base">
              Enter your credentials to manage your digital assets.
            </p>
          </div>

          <form className="space-y-5">
            {/* Input Email */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ml-1">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-zinc-700 text-sm"
                />
              </div>
            </div>

            {/* Input Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                  Password
                </label>
                <Link
                  href="#"
                  className="text-[10px] font-bold text-blue-500 hover:text-blue-400 uppercase tracking-wider"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-zinc-700 text-sm"
                />
              </div>
            </div>

            <div className="pt-2">
              {/* Gunakan wrapper div jika ingin tombol penuh tanpa tag Link merusak layout flex */}
              <Link href="/dasboard_client" className="block w-full">
                <button className="group w-full bg-white text-black hover:bg-blue-600 hover:text-white py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 shadow-xl shadow-white/5">
                  Sign In
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </Link>
            </div>
          </form>

          <p className="text-center text-xs text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors underline underline-offset-4"
            >
              Contact support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
