"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import EmployeeHeader from "@/components/EmployeeHeader";
import { CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";


export default function EmployeeDashboardPage() {
  const { data: session } = useSession();
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [marking, setMarking] = useState(false);
  useEffect(() => {
  checkTodayAttendance();
}, [session]);

const checkTodayAttendance = async () => {
  try {
    if (!session?.user?.id) return;

    const response = await fetch("/api/attendance");

    const data = await response.json();

    const today = new Date().toLocaleDateString();

    const alreadyMarked = data.find(
      (item: any) =>
        item.employeeId === session.user.id &&
        new Date(item.date).toLocaleDateString() === today
    );

    if (alreadyMarked) {
      setAttendanceMarked(true);
    }

  } catch (error) {
    console.log(error);
  }
};

  const handleMarkAttendance = async () => {
  if (attendanceMarked) return;

  setMarking(true);

  await new Promise((resolve) => setTimeout(resolve, 600));

  setAttendanceMarked(true);


  // SAVE HISTORY
await fetch("/api/attendance", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    employeeId: session?.user?.id,
    date: new Date(),
    checkInTime: new Date(),
    status: "Present",
  }),
});

  toast.success("Attendance marked successfully");

  setMarking(false);
};

  return (
    <>
      <EmployeeHeader />

      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-[90px] lg:pl-[260px] px-4 md:px-6 pb-6">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="mt-1 text-gray-500">Welcome back, {session?.user?.name} 👋</p>
        </div>

        {/* Main attendance card – centered and elevated */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl">
            {/* Decorative gradient top bar */}
            <div className="h-2 bg-gradient-to-r from-[#c0392b] via-[#d4a017] to-[#1a5276]" />

            <div className="p-8 md:p-12 text-center">
              {/* Icon with animated pulse if not marked */}
              <div className="flex justify-center mb-6">
                <div
                  className={`flex h-24 w-24 items-center justify-center rounded-full ${
                    attendanceMarked
                      ? "bg-green-100"
                      : "bg-[#1a5276]/10 animate-pulse"
                  } transition-all duration-300`}
                >
                  <CheckCircle2
                    size={48}
                    className={
                      attendanceMarked ? "text-green-600" : "text-[#1a5276]"
                    }
                  />
                </div>
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                Mark Your Attendance
              </h2>

              <p className="mt-3 text-gray-500 max-w-md mx-auto">
                {attendanceMarked
                  ? "You have successfully marked your presence for today."
                  : "Tap the button below to mark yourself present for today's shift."}
              </p>

              {/* Action button */}
              <div className="mt-8">
                <button
                  onClick={handleMarkAttendance}
                  disabled={attendanceMarked || marking}
                  className={`relative px-8 py-3 rounded-xl font-semibold text-white transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md ${
                    attendanceMarked
                      ? "bg-green-500 cursor-default hover:scale-100"
                      : marking
                      ? "bg-gray-400 cursor-wait"
                      : "bg-[#1a5276] hover:bg-[#154360]"
                  }`}
                >
                  {marking && (
                    <svg
                      className="animate-spin -ml-1 mr-2 h-5 w-5 text-white inline"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  )}
                  {attendanceMarked
                    ? "✓ Attendance Recorded"
                    : marking
                    ? "Processing..."
                    : "Present"}
                </button>
              </div>

              {/* Optional extra info after marking */}
              {attendanceMarked && (
                <p className="mt-5 text-sm text-green-600 bg-green-50 inline-block px-4 py-2 rounded-full">
                  Check‑in time: {new Date().toLocaleTimeString()}
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}