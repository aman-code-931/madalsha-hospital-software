
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
  Users,
  CalendarDays,
  Clock,
  Building2,
  FileText,
  Bell,
  UserCheck,
  UserX,
  CalendarOff,
  PlusCircle,
  Download,
} from "lucide-react";

// Types (only needed for the header itself, but we can keep them here)
interface MenuItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

const menuItems: MenuItem[] = [
  { name: "Dashboard",   href: "/admin/dashboard",   icon: LayoutDashboard },
  { name: "Employees",   href: "/admin/employees",   icon: Users },
  { name: "Attendance",  href: "/admin/attendance",  icon: CalendarDays },
  
];

const HEADER_HEIGHT = 71;

export default function Header() {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [sidebarOpen]);

  return (
    <>
      {/* HEADER */}
      <header
        className="fixed top-0 left-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200/60"
        style={{ height: HEADER_HEIGHT }}
      >
        <div className="h-[1px] w-full bg-gradient-to-r from-[#c0392b] via-[#d4a017] to-[#1a5276]" />
        <div className="flex h-[70px] items-center justify-between px-4 md:px-8">
          {/* LEFT */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition hover:bg-gray-200 hover:text-[#c0392b]"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-3 select-none">
              <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-gradient-to-br from-[#c0392b] to-[#1a5276] p-0.5 shadow-sm">
                <div className="flex h-full w-full items-center justify-center rounded-[9px] bg-white">
                  <Image
                    src="/logo.svg"
                    alt="Madalsha Hospital logo"
                    width={28}
                    height={28}
                    priority
                    style={{ width: "auto", height: "auto" }}
                  />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base font-bold leading-tight text-gray-800">
                  Madalsha Hospital
                </h1>
                <p className="text-[11px] font-medium text-[#1a5276]">
                  Attendance System
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2">
            {/* Notification bell */}
            <div className="relative" ref={notifRef}>
              <button
                aria-label="Notifications"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 transition"
              >
                <Bell size={20} />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#c0392b] ring-2 ring-white" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-gray-200/60 bg-white shadow-xl overflow-hidden z-50">
                  <div className="h-[3px] bg-gradient-to-r from-[#c0392b] via-[#d4a017] to-[#1a5276]" />
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-800">Notifications</p>
                    <span className="text-xs text-[#c0392b] font-semibold cursor-pointer hover:underline">
                      Mark all read
                    </span>
                  </div>
                  {[
                    { dot: "bg-[#c0392b]", text: "Rahul Sharma checked in 18 min late", time: "9:18 AM · Emergency" },
                    { dot: "bg-yellow-500", text: "Leave request from Priya Singh (ICU)", time: "8:45 AM · 2 days" },
                    { dot: "bg-[#1a5276]",  text: "Night shift attendance marked complete", time: "Yesterday · 11:59 PM" },
                  ].map((n, i) => (
                    <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0">
                      <span className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${n.dot}`} />
                      <div>
                        <p className="text-xs text-gray-700 leading-snug">{n.text}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2 rounded-2xl bg-gray-50 px-2.5 py-1.5 border border-gray-200/80 hover:bg-gray-100 transition"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#c0392b] to-[#1a5276] shadow-sm">
                  <span className="text-sm font-bold text-white">AR</span>
                </div>
                <div className="hidden md:block text-left pr-1">
                  <p className="text-sm font-semibold text-gray-800 leading-tight">Aman Rohilla</p>
                  <p className="text-[11px] text-[#c0392b] font-medium">Administrator</p>
                </div>
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-gray-200/60 bg-white shadow-xl z-50">
                  <div className="h-[3px] bg-gradient-to-r from-[#c0392b] via-[#d4a017] to-[#1a5276]" />
                  <div className="flex items-center gap-3 border-b border-gray-100 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#c0392b] to-[#1a5276]">
                      <span className="text-base font-bold text-white">AR</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">Aman Rohilla</p>
                      <p className="text-xs text-[#1a5276]">admin@madalsha.com</p>
                    </div>
                  </div>
                  <div className="p-2">
                    <button className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 transition">
                      <User size={16} className="text-[#c0392b]" />
                      Profile Settings
                    </button>
                  </div>
                  <div className="border-t border-gray-100 p-2">
                    <button
                      onClick={() => signOut()}
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/25 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-[280px] bg-white border-r border-gray-200/60 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-xl bg-gradient-to-br from-[#c0392b] to-[#1a5276] p-0.5">
              <div className="flex h-full w-full items-center justify-center rounded-[9px] bg-white">
                <Image
                  src="/logo.svg"
                  alt="Madalsha Hospital logo"
                  width={24}
                  height={24}
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">Madalsha</p>
              <p className="text-[11px] text-[#1a5276] font-medium">Attendance</p>
            </div>
          </div>
          <button
            aria-label="Close menu"
            onClick={() => setSidebarOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-[#c0392b] transition"
          >
            <X size={16} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-gradient-to-r from-red-50 to-blue-50 text-[#1a5276] border-l-4 border-[#c0392b] pl-3"
                    : "text-gray-600 hover:bg-gray-100 hover:text-[#c0392b]"
                }`}
              >
                <Icon
                  size={17}
                  className={isActive ? "text-[#c0392b]" : "text-gray-400"}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-gray-100 py-4 text-center text-[11px] text-gray-400 flex-shrink-0">
          v1.0 · Attendance System
        </div>
      </aside>
    </>
  );
}