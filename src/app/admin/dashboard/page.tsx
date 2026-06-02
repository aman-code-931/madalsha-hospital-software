"use client";
import { useEffect, useState } from "react";

import {
  Users,
  UserCheck,
  UserX,
  Clock,
  CalendarOff,
  PlusCircle,
  FileText,
  Download,
} from "lucide-react";
import Header from "@/components/Header";

// Types
interface OverviewCard {
  title: string;
  value: number;
  subtext: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  valuColor: string;
}

interface AttendanceRow {
  initials: string;
  avatarBg: string;
  avatarColor: string;
  name: string;
  empId: string;
  department: string;
  checkIn: string;
  shift: string;
  shiftStyle: string;
  status: string;
}

// Constants
const HEADER_HEIGHT = 71;

const overviewCards: OverviewCard[] = [
  {
    title: "Total Employees",
    value: 48,
    subtext: "+2 this week",
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-[#1a5276]",
    valuColor: "text-gray-800",
  },
  {
    title: "Present Today",
    value: 43,
    subtext: "89.6% of 48",
    icon: UserCheck,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    valuColor: "text-green-600",
  },
  {
    title: "Absent Today",
    value: 3,
    subtext: "2 unexcused",
    icon: UserX,
    iconBg: "bg-red-50",
    iconColor: "text-[#c0392b]",
    valuColor: "text-[#c0392b]",
  },
  {
    title: "Late Staff",
    value: 5,
    subtext: "Avg 12 min delay",
    icon: Clock,
    iconBg: "bg-yellow-50",
    iconColor: "text-yellow-600",
    valuColor: "text-yellow-600",
  },
  {
    title: "On Leave",
    value: 2,
    subtext: "3 requests pending",
    icon: CalendarOff,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    valuColor: "text-purple-600",
  },
];

const statusStyles: Record<string, string> = {
  Present: "bg-green-100 text-green-700",
  Absent:  "bg-red-100 text-[#c0392b]",
  Late:    "bg-yellow-100 text-yellow-700",
  "On Leave": "bg-purple-100 text-purple-700",
};

export default function AdminDashboard() {
  const [recentAttendance, setRecentAttendance] = useState<any[]>([]);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [presentToday, setPresentToday] = useState(0);
  const absentToday = totalEmployees - presentToday;

  useEffect(() => {
  fetchDashboardData();
}, []);

const fetchDashboardData = async () => {
  try {
    // FETCH EMPLOYEES
    const employeeRes = await fetch("/api/employees");
    const employees = await employeeRes.json();

    // FETCH ATTENDANCE
    const attendanceRes = await fetch("/api/attendance");
    const attendance = await attendanceRes.json();

    // TOTAL EMPLOYEES
    const normalEmployees = employees.filter(
  (emp: any) => emp.role !== "admin"
);

setTotalEmployees(normalEmployees.length);

    // RECENT ATTENDANCE
    setRecentAttendance(attendance);

    // TODAY PRESENT COUNT
    const today = new Date().toLocaleDateString();

    const todayAttendance = attendance.filter(
      (item: any) =>
        new Date(item.date).toLocaleDateString() === today
    );

    setPresentToday(todayAttendance.length);

  } catch (error) {
    console.log(error);
  }
};
  return (
    <>
      <Header />
      <main
        className="min-h-screen bg-gray-50"
        style={{ paddingTop: HEADER_HEIGHT }}
      >
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Dashboard Overview
              </h2>
              <p className="mt-0.5 text-sm text-gray-500">
                Today, May 21, 2026 · Live Attendance Active
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Live
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {overviewCards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg}`}
                  >
                    <card.icon size={18} className={card.iconColor} />
                  </div>
                  <span className="text-right text-[11px] leading-snug text-gray-400 max-w-[90px]">
                    {card.subtext}
                  </span>
                </div>
                <div className="mt-3">
                  <p className={`text-3xl font-bold ${card.valuColor}`}>
                    {card.title === "Total Employees"
                          ? totalEmployees
                          : card.title === "Present Today"
                          ? presentToday
                          : card.title === "Absent Today"
                          ? absentToday
                          : card.value}
                  </p>
                  <p className="mt-0.5 text-sm text-gray-500">{card.title}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 px-5 py-4">
              <div>
                <h3 className="font-semibold text-gray-800">Recent Attendance</h3>
                <p className="mt-0.5 text-xs text-gray-500">Today&apos;s check-in log</p>
              </div>
              <button className="text-sm font-medium text-[#c0392b] hover:underline">
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm">
                <thead className="border-b border-gray-100 bg-gray-50">
                  <tr>
                    {["Employee", "Department", "Check In", "Shift", "Status"].map(
                      (h) => (
                        <th
                          key={h}
                          className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {recentAttendance.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-t border-gray-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${row.avatarBg} ${row.avatarColor}`}
                          >
                            {row.initials}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{row.employee.name}</p>
                            <p className="text-[11px] text-gray-400">{row.employee.empId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-gray-600">{row.employee.department}</td>
                      <td className="px-5 py-3 font-mono text-gray-700">{new Date(row.checkInTime).toLocaleTimeString()}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${row.shiftStyle}`}
                        >
                          {row.shift}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[row.status]}`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}