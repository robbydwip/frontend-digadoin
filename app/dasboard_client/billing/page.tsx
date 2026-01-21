"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Layers,
  CreditCard,
  LifeBuoy,
  Bell,
  LogOut,
  Download,
  CheckCircle2,
  Clock,
  Wallet,
  Menu,
  X,
} from "lucide-react";

export default function BillingPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white font-sans overflow-hidden">
      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR (Responsive) */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-64 border-r border-gray-800 bg-[#0a0a0a] p-6 flex flex-col justify-between transition-transform duration-300 lg:relative lg:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div>
          <div className="flex items-center justify-between mb-10 lg:justify-start lg:gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 w-9 h-9 rounded-full flex items-center justify-center font-bold text-lg">
                D
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                digado.in
              </span>
            </div>
            <button
              className="lg:hidden p-2 text-gray-400"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X size={24} />
            </button>
          </div>
          <nav className="space-y-2">
            <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-4 ml-2 font-bold">
              Client Portal
            </p>
            <NavItem
              href="/dasboard_client"
              icon={<LayoutDashboard size={20} />}
              label="Dashboard"
              active={pathname === "/dasboard_client"}
            />
            <NavItem
              href="/dasboard_client/project"
              icon={<Layers size={20} />}
              label="My Project"
              active={pathname === "/dasboard_client/project"}
            />
            <NavItem
              href="/dasboard_client/billing"
              icon={<CreditCard size={20} />}
              label="Billing"
              active={pathname === "/dasboard_client/billing"}
            />
            <NavItem
              href="/dasboard_client/support"
              icon={<LifeBuoy size={20} />}
              label="Support"
              active={pathname === "/dasboard_client/support"}
            />
          </nav>
        </div>
        <button
          onClick={() => router.push("/login")}
          className="flex items-center gap-3 p-3 text-gray-400 hover:text-red-400 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">Log Out</span>
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto">
        {/* HEADER */}
        <header className="sticky top-0 z-30 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-900 px-6 py-4 lg:px-10 lg:py-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 text-gray-400"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-xl md:text-3xl font-bold tracking-tight">
                Billing
              </h1>
              <p className="hidden md:block text-gray-400 text-sm">
                Manage payments and invoices.
              </p>
            </div>
          </div>
          <div className="w-9 h-9 md:w-10 md:h-10 bg-indigo-500 rounded-full flex items-center justify-center font-bold shadow-lg shadow-indigo-500/20">
            C
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* LEFT SIDE: VIRTUAL CARD & ACTIONS */}
            <div className="lg:col-span-4 space-y-8">
              {/* VIRTUAL CARD (Fluid Width) */}
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 p-6 md:p-8 rounded-[2rem] shadow-2xl shadow-indigo-500/20 group">
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-10 md:mb-12">
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-70">
                      Secure Billing
                    </span>
                    <Wallet
                      size={24}
                      className="opacity-80 group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <p className="text-[10px] opacity-60 uppercase tracking-wider mb-1">
                    Balance Due
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-10">
                    $1,500.00
                  </h2>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[9px] opacity-50 uppercase tracking-tighter mb-1">
                        Entity
                      </p>
                      <p className="text-xs md:text-sm font-semibold tracking-wide truncate max-w-[140px]">
                        PT. EDUTECH INDO
                      </p>
                    </div>
                    <p className="text-sm md:text-lg font-mono opacity-80">
                      •••• 4242
                    </p>
                  </div>
                </div>
                {/* Decorative BG */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all"></div>
              </div>

              {/* QUICK ACTIONS (Stacked on mobile) */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold mb-4 ml-1">Quick Actions</h3>
                <button className="w-full py-4 bg-white text-black rounded-2xl font-bold text-xs md:text-sm hover:bg-blue-50 active:scale-[0.98] transition-all">
                  Pay Outstanding Balance
                </button>
                <button className="w-full py-4 bg-zinc-900 border border-zinc-800 text-white rounded-2xl font-bold text-xs md:text-sm hover:bg-zinc-800 active:scale-[0.98] transition-all">
                  Update Payment Method
                </button>
              </div>
            </div>

            {/* RIGHT SIDE: INVOICE HISTORY */}
            <div className="lg:col-span-8 bg-zinc-900/40 border border-zinc-800/60 rounded-[2rem] p-6 md:p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg md:text-xl font-bold">
                  Invoice History
                </h3>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest bg-zinc-800 px-3 py-1 rounded-full">
                  Recent
                </span>
              </div>

              <div className="space-y-3">
                <InvoiceItem
                  title="Frontend Milestone"
                  id="INV-001"
                  date="Oct 01"
                  amount="$1,500"
                  status="pending"
                />
                <InvoiceItem
                  title="Design Milestone"
                  id="INV-002"
                  date="Sep 01"
                  amount="$2,500"
                  status="completed"
                />
                <InvoiceItem
                  title="Down Payment"
                  id="INV-003"
                  date="Aug 01"
                  amount="$1,000"
                  status="completed"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* HELPER COMPONENTS */

function InvoiceItem({ title, id, date, amount, status }: any) {
  const isPending = status === "pending";
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 md:p-5 rounded-2xl hover:bg-white/5 border border-transparent hover:border-zinc-800 transition-all group gap-4">
      <div className="flex items-center gap-4">
        <div
          className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0 ${
            isPending
              ? "bg-yellow-500/10 text-yellow-500"
              : "bg-green-500/10 text-green-500"
          }`}
        >
          {isPending ? <Clock size={20} /> : <CheckCircle2 size={20} />}
        </div>
        <div className="min-w-0">
          <h4 className="font-bold text-sm truncate group-hover:text-blue-400 transition-colors">
            {title}
          </h4>
          <p className="text-[10px] text-gray-500 uppercase tracking-tight">
            {id} • {date}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between sm:justify-end gap-6 border-t border-zinc-800 sm:border-none pt-3 sm:pt-0">
        <span className="font-bold text-sm md:text-base">{amount}</span>
        <button
          className="p-2.5 bg-zinc-800/50 sm:bg-transparent rounded-lg text-gray-400 hover:text-white hover:bg-blue-600 transition-all"
          aria-label="Download Invoice"
        >
          <Download size={18} />
        </button>
      </div>
    </div>
  );
}

function NavItem({ icon, label, href, active }: any) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 p-3.5 rounded-xl transition-all ${
        active
          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
          : "text-gray-400 hover:text-white hover:bg-white/5"
      }`}
    >
      {icon}
      <span className="font-medium text-sm">{label}</span>
    </Link>
  );
}
