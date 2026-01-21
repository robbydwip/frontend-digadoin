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
  Send,
  HelpCircle,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

export default function SupportPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [message, setMessage] = useState("");

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white font-sans overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-64 border-r border-gray-800 p-6 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-10 group cursor-pointer">
            <div className="bg-blue-600 w-9 h-9 rounded-full flex items-center justify-center font-bold text-lg">
              D
            </div>
            <span className="text-xl font-bold tracking-tight">digado.in</span>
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
          <span className="font-medium">Log Out</span>
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto p-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Support Center
          </h1>
          <p className="text-gray-400 text-sm">
            Need help? Chat with us or browse the FAQs.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-200px)]">
          {/* LEFT SIDE: PREMIUM SUPPORT & FAQ */}
          <div className="lg:col-span-4 space-y-6 overflow-y-auto pr-2">
            {/* PREMIUM SUPPORT CARD */}
            <div className="bg-gradient-to-br from-blue-900/40 to-black border border-blue-500/30 p-8 rounded-[2rem] relative overflow-hidden">
              <div className="relative z-10">
                <ShieldCheck className="text-blue-400 mb-4" size={32} />
                <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4">
                  Premium Support
                </h2>
                <p className="text-sm text-blue-200/70 leading-relaxed mb-4">
                  As a valued client, you have priority access to our
                  engineering team. We typically respond within 2 hours during
                  business days.
                </p>
              </div>
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
            </div>

            {/* COMMON QUESTIONS */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-2">
                Common Questions
              </h3>
              <FAQItem text="How do I request a change order?" />
              <FAQItem text="Where can I find API documentation?" />
              <FAQItem text="How does the billing cycle work?" />
              <FAQItem text="Can I add more team members?" />
            </div>
          </div>

          {/* RIGHT SIDE: CHAT INTERFACE */}
          <div className="lg:col-span-8 flex flex-col bg-[#111111] border border-gray-800 rounded-[2.5rem] overflow-hidden">
            {/* CHAT HEADER */}
            <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center font-bold">
                    S
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#111111] rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-bold">Support Team</h4>
                  <p className="text-[10px] text-green-500 font-medium">
                    Online
                  </p>
                </div>
              </div>
              <button className="text-gray-500 hover:text-white transition-colors">
                <HelpCircle size={20} />
              </button>
            </div>

            {/* MESSAGES AREA */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {/* Agent Message */}
              <div className="flex gap-4 max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-gray-800 shrink-0" />
                <div>
                  <div className="bg-gray-800/50 p-4 rounded-2xl rounded-tl-none text-sm leading-relaxed">
                    Hi there! I noticed your project milestone is coming up. Do
                    you need any assistance with the UAT preparation?
                  </div>
                  <span className="text-[10px] text-gray-600 mt-2 block ml-1">
                    10:30 AM
                  </span>
                </div>
              </div>

              {/* User Message */}
              <div className="flex gap-4 max-w-[80%] ml-auto flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">
                  ME
                </div>
                <div>
                  <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-none text-sm leading-relaxed">
                    Yes, actually. I was wondering if we could schedule a quick
                    call tomorrow to go over the testing credentials?
                  </div>
                  <span className="text-[10px] text-gray-600 mt-2 block text-right mr-1">
                    10:35 AM
                  </span>
                </div>
              </div>
            </div>

            {/* INPUT AREA */}
            <div className="p-6 bg-white/[0.01] border-t border-gray-800">
              <div className="relative flex items-center gap-4">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 bg-black border border-gray-800 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button className="absolute right-3 p-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition-all group">
                  <Send
                    size={18}
                    className="group-hover:rotate-12 transition-transform"
                  />
                </button>
              </div>
              <p className="text-center text-[10px] text-gray-600 mt-4 uppercase tracking-tighter">
                Avg. response time:{" "}
                <span className="text-green-500 font-bold">5 mins</span>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* HELPER COMPONENTS */

function FAQItem({ text }: { text: string }) {
  return (
    <div className="flex items-center justify-between p-4 bg-[#111111] border border-gray-800 rounded-2xl hover:border-blue-500/50 hover:bg-blue-500/[0.02] cursor-pointer transition-all group">
      <span className="text-sm font-medium text-gray-300 group-hover:text-white">
        {text}
      </span>
      <div className="w-7 h-7 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
        <HelpCircle size={14} />
      </div>
    </div>
  );
}

function NavItem({ icon, label, href, active }: any) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 p-3.5 rounded-xl transition-all duration-200 ${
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
