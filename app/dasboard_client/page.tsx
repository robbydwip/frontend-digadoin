"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Layers,
  LifeBuoy,
  Bell,
  Activity,
  Clock,
  CreditCard,
  FileStack,
  CheckCircle2,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function ClientDashboard() {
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

      {/* SIDEBAR */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-64 border-r border-gray-800 bg-[#0a0a0a] p-6 flex flex-col justify-between transition-transform duration-300 lg:relative lg:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div>
          <div className="flex items-center justify-between mb-10">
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
      <main className="flex-1 overflow-y-auto w-full">
        {/* HEADER */}
        <header className="sticky top-0 z-30 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-900 px-6 py-4 lg:px-10 lg:py-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 text-gray-400"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl md:text-3xl font-bold tracking-tight truncate max-w-[200px] md:max-w-none">
              Project Overview
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0a0a0a]"></span>
            </button>
            <div className="w-9 h-9 md:w-10 md:h-10 bg-indigo-500 rounded-full flex items-center justify-center font-bold shadow-lg shadow-indigo-500/20">
              C
            </div>
          </div>
        </header>

        <div className="p-4 md:p-6 lg:p-10 max-w-7xl mx-auto space-y-6 md:space-y-8">
          {/* STATS GRID - 2 columns on mobile, 4 on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            <StatCard
              title="Status"
              value="65%"
              sub="↗ On Track"
              subColor="text-green-500"
              icon={<Activity size={18} />}
            />
            <StatCard
              title="Milestone"
              value="UAT"
              sub="Oct 24"
              subColor="text-yellow-500"
              icon={<Clock size={18} />}
            />
            <StatCard
              title="Bill"
              value="$1.5k"
              sub="3 days left"
              subColor="text-red-400"
              icon={<CreditCard size={18} />}
            />
            <StatCard
              title="Files"
              value="12"
              sub="+3 New"
              subColor="text-blue-400"
              icon={<FileStack size={18} />}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* PROGRESS CHART */}
            <div className="lg:col-span-2 bg-[#111111] border border-gray-800 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] flex flex-col justify-between">
              <div className="flex justify-between items-center mb-8">
                <h4 className="font-semibold text-lg">Development</h4>
                <span className="text-[10px] bg-zinc-800 px-3 py-1 rounded-full text-zinc-400 font-bold uppercase tracking-wider">
                  Sprint 5
                </span>
              </div>
              <div className="h-40 md:h-48 w-full relative">
                <svg
                  viewBox="0 0 400 100"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,80 C50,75 100,60 150,55 C200,50 250,40 300,35 C350,30 400,20 400,20"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3"
                  />
                  <path
                    d="M0,80 C50,75 100,60 150,55 C200,50 250,40 300,35 C350,30 400,20 400,20 V100 H0 Z"
                    fill="url(#grad)"
                    fillOpacity="0.1"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="flex justify-between text-[10px] text-zinc-600 mt-4 font-mono">
                  <span>W1</span>
                  <span>W2</span>
                  <span>W3</span>
                  <span>W4</span>
                  <span>W5</span>
                  <span>W6</span>
                </div>
              </div>
            </div>

            {/* NOTIFICATIONS */}
            <div className="bg-[#111111] border border-gray-800 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem]">
              <h4 className="font-semibold text-lg mb-6">Recent Activity</h4>
              <div className="space-y-6">
                <NotificationItem
                  icon={<CheckCircle2 className="text-green-500" size={16} />}
                  title="Milestone Met"
                  desc="UI Design System"
                  time="1d"
                  bgColor="bg-green-500/10"
                />
                <NotificationItem
                  icon={<CreditCard className="text-purple-500" size={16} />}
                  title="Invoice"
                  desc="#INV-2024"
                  time="2d"
                  bgColor="bg-purple-500/10"
                />
                <NotificationItem
                  icon={<Users className="text-blue-500" size={16} />}
                  title="Sync"
                  desc="Weekly Meeting"
                  time="Mon"
                  bgColor="bg-blue-500/10"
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

function StatCard({ title, value, sub, subColor, icon }: any) {
  return (
    <div className="bg-[#111111] border border-gray-800 p-4 md:p-6 rounded-2xl hover:border-zinc-700 transition-all active:scale-95">
      <div className="flex justify-between items-start mb-3">
        <span className="text-[9px] md:text-[10px] text-zinc-500 font-bold uppercase tracking-wider truncate mr-1">
          {title}
        </span>
        <div className="p-1.5 bg-zinc-800/50 rounded-lg shrink-0">{icon}</div>
      </div>
      <h3 className="text-lg md:text-2xl font-bold truncate">{value}</h3>
      <p className={`text-[10px] font-medium truncate mt-1 ${subColor}`}>
        {sub}
      </p>
    </div>
  );
}

function NotificationItem({ icon, title, desc, time, bgColor }: any) {
  return (
    <div className="flex gap-4 items-start group cursor-pointer">
      <div
        className={`w-9 h-9 ${bgColor} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline mb-0.5">
          <p className="text-xs md:text-sm font-bold truncate text-zinc-200 uppercase tracking-tight">
            {title}
          </p>
          <span className="text-[9px] text-zinc-600 font-bold ml-2 shrink-0">
            {time}
          </span>
        </div>
        <p className="text-[11px] text-zinc-500 truncate leading-snug">
          {desc}
        </p>
      </div>
    </div>
  );
}
