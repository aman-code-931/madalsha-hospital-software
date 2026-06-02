"use client";
import { useEffect, useState } from "react";
import EmployeeHeader from "@/components/EmployeeHeader";
import { useSession } from "next-auth/react";

import {
  CalendarDays,
  Search,
} from "lucide-react";

// ─────────────────────────────────────────────
// Attendance History Data
// ─────────────────────────────────────────────


// ─────────────────────────────────────────────
// Status Styles
// ─────────────────────────────────────────────
const statusStyles: Record<string, string> = {
  Present: "bg-green-100 text-green-700",
  Late: "bg-yellow-100 text-yellow-700",
  Absent: "bg-red-100 text-[#c0392b]",
};

export default function EmployeeHistoryPage() {
  const { data: session } = useSession();
    const [attendanceHistory, setAttendanceHistory] = useState<any[]>([]);

useEffect(() => {
  fetchAttendanceHistory();
}, [session]);

const fetchAttendanceHistory = async () => {
  try {
    if (!session?.user?.id) return;

    const response = await fetch("/api/attendance");

    const data = await response.json();

    const filteredAttendance = data.filter(
      (item: any) => item.employeeId === session.user.id
    );

    setAttendanceHistory(filteredAttendance);

  } catch (error) {
    console.log(error);
  }
};
  return (
    <>
      <EmployeeHeader />

      <main className="min-h-screen bg-gray-50 pt-[90px] lg:pl-[260px] px-4 md:px-6 pb-6">

        {/* PAGE HEADER */}
        <div>

          <h1 className="text-2xl font-bold text-gray-800">
            Attendance History
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View your attendance records and daily history
          </p>
        </div>

        {/* FILTERS */}
        <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">

          <div className="grid gap-4 md:grid-cols-3">

            {/* SEARCH */}
            <div className="relative md:col-span-2">

              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search attendance..."
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a5276]"
              />
            </div>

            {/* DATE */}
            <div className="relative">

              <CalendarDays
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="date"
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a5276]"
              />
            </div>
          </div>
        </div>

        {/* HISTORY TABLE */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          {/* HEADER */}
          <div className="border-b border-gray-100 px-5 py-4">

            <h2 className="font-semibold text-gray-800">
              Attendance Records
            </h2>

            <p className="mt-0.5 text-xs text-gray-500">
              Your recent attendance history
            </p>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-sm">

              <thead className="border-b border-gray-100 bg-gray-50">

                <tr>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Date
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Check In
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Check Out
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Shift
                  </th>

                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>

                </tr>
              </thead>

              <tbody>

                {attendanceHistory.map((record, index) => (
                  <tr
                    key={index}
                    className="border-t border-gray-50 transition hover:bg-gray-50"
                  >

                    {/* DATE */}
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {new Date(record.date).toLocaleDateString()}
                    </td>

                    {/* CHECK IN */}
                    <td className="px-5 py-4 text-gray-600">
                      {new Date(record.checkInTime).toLocaleTimeString()}
                    </td>

                    {/* CHECK OUT */}
                    <td className="px-5 py-4 text-gray-600">
                      {record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString() : "-"}
                    </td>

                    {/* SHIFT */}
                    <td className="px-5 py-4">

                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1a5276]">
                        {record.employee?.shift}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-4">

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[record.status]}`}
                      >
                        {record.status}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </>
  );
}