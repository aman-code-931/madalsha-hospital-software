"use client";

import HeaderAndSidebar from "@/components/Header";
import { useEffect, useState } from "react";
import { Search, CalendarDays, Download, FileText } from "lucide-react";

const statusStyles: Record<string, string> = {
  Present: "bg-green-100 text-green-700",
  Absent: "bg-red-100 text-[#c0392b]",
  Late: "bg-yellow-100 text-yellow-700",
};

const avatarColors = [
  { bg: "bg-blue-100", text: "text-blue-700" },
  { bg: "bg-purple-100", text: "text-purple-700" },
  { bg: "bg-green-100", text: "text-green-700" },
  { bg: "bg-yellow-100", text: "text-yellow-700" },
  { bg: "bg-red-100", text: "text-red-700" },
];

export default function AttendancePage() {
  const [attendanceData, setAttendanceData] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await fetch("/api/attendance");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();

      // Transform nested API data to flat structure for table
      const formatted = data.map((record: any, index: number) => {
        const color = avatarColors[index % avatarColors.length];
        const initials = record.employee.name
          .split(" ")
          .map((n: string) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2);

        return {
          id: record.id,
          name: record.employee.name,
          empId: record.employee.empId,
          department: record.employee.department,
          shift: record.employee.shift,
          date: new Date(record.date).toLocaleDateString(),
          checkIn: new Date(record.checkInTime).toLocaleTimeString(),
          checkOut: record.checkOutTime
            ? new Date(record.checkOutTime).toLocaleTimeString()
            : "—",
          status: record.status,
          initials,
          avatarBg: color.bg,
          avatarText: color.text,
        };
      });

      setAttendanceData(formatted);
    } catch (error) {
      setError("Failed to load attendance records. Please refresh.");
    }
  };

  // All filters wired up
  const filtered = attendanceData.filter((emp) => {
    const matchName = emp.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchDate = filterDate
      ? emp.date === new Date(filterDate).toLocaleDateString()
      : true;
    const matchStatus = filterStatus ? emp.status === filterStatus : true;
    return matchName && matchDate && matchStatus;
  });

  return (
    <>
      <HeaderAndSidebar />

      <main className="min-h-screen bg-gray-50 lg:pl-[280px] px-4 md:px-6 pt-[95px] pb-6">

        {/* ERROR BANNER */}
        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* PAGE HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Attendance</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage daily hospital attendance records
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 rounded-xl bg-[#1a5276] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#154360]">
              <FileText size={18} />
              Generate Report
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-[#c0392b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a93226]">
              <Download size={18} />
              Export
            </button>
          </div>
        </div>

        {/* FILTER SECTION */}
        <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="grid gap-4 md:grid-cols-4">

            {/* SEARCH - wired up */}
            <div className="relative md:col-span-2">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search employee..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a5276]"
              />
            </div>

            {/* DATE FILTER - wired up */}
            <div className="relative">
              <CalendarDays
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a5276]"
              />
            </div>

            {/* STATUS FILTER - wired up */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition focus:border-[#1a5276]"
            >
              <option value="">All Status</option>
              <option>Present</option>
              <option>Absent</option>
              <option>Late</option>
            </select>
          </div>
        </div>

        {/* ATTENDANCE TABLE */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-semibold text-gray-800">Daily Attendance</h2>
              <p className="mt-0.5 text-xs text-gray-500">
                Today&apos;s attendance records
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-sm">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Employee</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Employee ID</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Department</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Date</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Check In</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Check Out</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Shift</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-t border-gray-50 transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${employee.avatarBg} ${employee.avatarText}`}>
                          {employee.initials}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{employee.name}</p>
                          <p className="text-xs text-gray-400">Hospital Staff</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-600">{employee.empId}</td>
                    <td className="px-5 py-4 text-gray-600">{employee.department}</td>
                    <td className="px-5 py-4 font-medium text-gray-700">{employee.date}</td>
                    <td className="px-5 py-4 font-medium text-gray-700">{employee.checkIn}</td>
                    <td className="px-5 py-4 font-medium text-gray-700">{employee.checkOut}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1a5276]">
                        {employee.shift}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[employee.status]}`}>
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-5 py-8 text-center text-gray-500">
                      No attendance records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}