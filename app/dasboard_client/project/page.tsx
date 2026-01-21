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
  FileText,
  MessageSquare,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";

export default function MyProjectPage() {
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
              <div className="bg-blue-600 w-9 h-9 rounded-full flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-600/20">
                D
              </div>
              <span className="text-xl font-bold tracking-tight">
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
        {/* HEADER SECTION */}
        <header className="sticky top-0 z-30 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-900 px-6 py-4 lg:px-10 lg:py-8 flex justify-between items-center">
          <div className="flex items-center gap-4 min-w-0">
            <button
              className="lg:hidden p-2 text-gray-400 shrink-0"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-blue-500 text-[10px] font-bold uppercase tracking-[0.15em] mb-1">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shrink-0"></span>
                Active
              </div>
              <h1 className="text-xl md:text-3xl font-bold tracking-tight truncate">
                LMS Platform
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hidden sm:block">
              <Bell size={20} />
            </button>
            <div className="w-9 h-9 bg-indigo-500 rounded-full flex items-center justify-center text-xs font-bold shadow-lg shadow-indigo-500/20 shrink-0">
              C
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT COLUMN: PHASES & ROADMAP */}
            <div className="lg:col-span-2 space-y-6">
              {/* CURRENT PHASE CARDS (Stack on small screens) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#111111] border border-gray-800 p-6 rounded-2xl">
                  <p className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-2">
                    Current Phase
                  </p>
                  <h3 className="text-lg font-bold mb-4">Development</h3>
                  <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(37,99,235,0.4)]"></div>
                  </div>
                </div>
                <div className="bg-[#111111] border border-gray-800 p-6 rounded-2xl flex justify-between items-center">
                  <div className="min-w-0">
                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-2">
                      Next Milestone
                    </p>
                    <h3 className="text-lg font-bold text-blue-400 truncate">
                      UAT Testing
                    </h3>
                    <p className="text-gray-500 text-xs mt-1">Due: Oct 31</p>
                  </div>
                  <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500 shrink-0 ml-4">
                    <CheckCircle2 size={24} />
                  </div>
                </div>
              </div>

              {/* PROJECT ROADMAP */}
              <div className="bg-[#111111] border border-gray-800 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem]">
                <h4 className="text-lg font-bold mb-8">Project Roadmap</h4>
                <div className="space-y-0 ml-2 border-l border-gray-800">
                  <RoadmapItem
                    status="completed"
                    title="Project Kickoff"
                    date="Aug 11"
                    desc="Scope defined & team assigned"
                  />
                  <RoadmapItem
                    status="completed"
                    title="UI/UX Design"
                    date="Aug 25"
                    desc="High-fidelity prototypes approved"
                  />
                  <RoadmapItem
                    status="active"
                    title="Frontend Dev"
                    date="Sep 10"
                    desc="Building core components"
                  />
                  <RoadmapItem
                    status="pending"
                    title="Backend Integration"
                    date="Oct 05"
                    desc="API & Database connection"
                  />
                  <RoadmapItem
                    status="pending"
                    title="Final Delivery"
                    date="Oct 21"
                    desc="Handover & Deployment"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: DELIVERABLES & TEAM */}
            <div className="space-y-6">
              {/* DELIVERABLES */}
              <div className="bg-[#111111] border border-gray-800 p-6 rounded-[1.5rem] md:rounded-[2rem]">
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-gray-400">
                  Deliverables
                </h4>
                <div className="space-y-3">
                  <FileItem name="Design_v2.fig" size="18.4 MB" />
                  <FileItem name="SRS_Doc.pdf" size="2.4 MB" />
                  <FileItem name="Alpha_Build.zip" size="4.1 MB" isNew />
                </div>
                <button className="w-full mt-6 py-3 border border-zinc-800 text-gray-400 rounded-xl text-xs font-bold hover:bg-white hover:text-black transition-all">
                  View All Files
                </button>
              </div>

              {/* TEAM CARD */}
              <div className="bg-[#111111] border border-gray-800 p-6 rounded-[1.5rem] md:rounded-[2rem]">
                <h4 className="font-bold mb-4">Dedicated Team</h4>
                <div className="flex -space-x-2 mb-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full border-2 border-[#111111] bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center text-[8px] font-bold"
                    >
                      T{i}
                    </div>
                  ))}
                  <div className="w-9 h-9 rounded-full border-2 border-[#111111] bg-blue-600 flex items-center justify-center text-[8px] font-bold">
                    +2
                  </div>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed mb-6">
                  Need help? Your project manager is available for a quick sync.
                </p>
                <button className="w-full py-4 bg-blue-600 text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-500 active:scale-95 transition-all shadow-lg shadow-blue-600/10">
                  <MessageSquare size={16} /> Chat with Manager
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* HELPER COMPONENTS */

function RoadmapItem({ title, date, desc, status }: any) {
  const isActive = status === "active";
  const isCompleted = status === "completed";

  return (
    <div className="relative pl-7 md:pl-8 pb-8 last:pb-0 group">
      <div
        className={`absolute -left-[6px] top-1.5 w-3 h-3 rounded-full border-2 border-[#0a0a0a] z-10 ${
          isCompleted
            ? "bg-green-500"
            : isActive
            ? "bg-blue-600 animate-pulse"
            : "bg-zinc-800"
        }`}
      />
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
        <div>
          <h5
            className={`text-sm font-bold ${
              isActive
                ? "text-white"
                : isCompleted
                ? "text-zinc-400"
                : "text-zinc-600"
            }`}
          >
            {title}
          </h5>
          <p className="text-[11px] text-zinc-500 leading-tight">{desc}</p>
        </div>
        <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-tighter sm:tracking-widest">
          {date}
        </span>
      </div>
    </div>
  );
}

function FileItem({ name, size, isNew }: any) {
  return (
    <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer group">
      <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500 shrink-0">
        <FileText size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold truncate group-hover:text-blue-400 transition-colors">
          {name}
        </p>
        <p className="text-[10px] text-zinc-600">{size}</p>
      </div>
      {isNew ? (
        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce shrink-0"></span>
      ) : (
        <Download
          size={14}
          className="text-zinc-700 group-hover:text-white transition-colors shrink-0"
        />
      )}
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
