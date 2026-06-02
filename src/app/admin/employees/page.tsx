


"use client";

import { useEffect, useState } from "react";
import { Search, Eye, Pencil, Trash2, Plus } from "lucide-react";
import Header from "@/components/Header";

// Types
interface Employee {

  id: string;

  empId: string;

  name: string;

  department: string;

  shift: string;

  status: string;

  initials: string;

  avatarBg: string;

  avatarText: string;
}
const statusStyles: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-red-100 text-[#c0392b]",
};

const HEADER_HEIGHT = 71;

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [formData, setFormData] = useState({
    name: "",
    empId: "",
    department: "",
    shift: "",
    status: "Active",
  });

  // Load employees from localStorage on mount
  useEffect(() => {
  fetchEmployees();
}, []);



  // Add or update employee
  const handleSaveEmployee = async () => {

  if (
    !formData.name ||
    !formData.empId ||
    !formData.department ||
    !formData.shift
  ) {
    return;
  }

  try {

    const response = await fetch(
      "/api/employees",
      {
        method: editingEmployee
            ? "PUT"
            : "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({

  id: editingEmployee?.id,

  name: formData.name,

  empId: formData.empId,

  department:
    formData.department,

  shift: formData.shift,

  status: formData.status,
}),
      }
    );

    if (!response.ok) {

      throw new Error(
        "Failed to save employee"
      );
    }

    // REFRESH TABLE
    fetchEmployees();

    // CLOSE MODAL
    resetModal();

  } catch (error) {

    console.log(error);
  }
};
 const handleDeleteEmployee = async (
  id: string
) => {

  try {

    const response = await fetch(
      "/api/employees",
      {
        method: "DELETE",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          id,
        }),
      }
    );

    if (!response.ok) {

      throw new Error(
        "Failed to delete employee"
      );
    }

    // REFRESH TABLE
    fetchEmployees();

  } catch (error) {

    console.log(error);
  }
};

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.name,
      empId: employee.empId,
      department: employee.department,
      shift: employee.shift,
      status: employee.status,
    });
    setShowModal(true);
  };
  const fetchEmployees = async () => {

  try {

    const response = await fetch(
      "/api/employees"
    );

    const data = await response.json();

    setEmployees(data);

  } catch (error) {

    console.log(
      "Failed to fetch employees"
    );
  }
};

  const resetModal = () => {
    setShowModal(false);
    setEditingEmployee(null);
    setFormData({
      name: "",
      empId: "",
      department: "",
      shift: "",
      status: "Active",
    });
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header />
      <main
        className="min-h-screen bg-gray-50"
        style={{ paddingTop: HEADER_HEIGHT }}
      >
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Employees</h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage hospital staff and employees
              </p>
            </div>
            <button
              onClick={() => {
                setEditingEmployee(null);
                setFormData({
                  name: "",
                  empId: "",
                  department: "",
                  shift: "",
                  status: "Active",
                });
                setShowModal(true);
              }}
              className="flex items-center gap-2 rounded-xl bg-[#c0392b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a93226]"
            >
              <Plus size={18} />
              Add Employee
            </button>
          </div>

          {/* Filters */}
          <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <div className="grid gap-4 md:grid-cols-4">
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
              <select className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition focus:border-[#1a5276]">
                <option>All Departments</option>
                <option>Emergency</option>
                <option>ICU</option>
                <option>Lab</option>
                <option>Reception</option>
              </select>
              <select className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition focus:border-[#1a5276]">
                <option>All Shifts</option>
                <option>Morning</option>
                <option>Night</option>
                <option>General</option>
              </select>
            </div>
          </div>

          {/* Employee Table */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h2 className="font-semibold text-gray-800">Employee List</h2>
                <p className="mt-0.5 text-xs text-gray-500">
                  All hospital employees
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Employee
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Employee ID
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Department
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Shift
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Status
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((emp) => (
                    <tr
                      key={emp.empId}
                      className="border-t border-gray-50 transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${emp.avatarBg} ${emp.avatarText}`}
                          >
                            {emp.name
                                .split(" ")
                                .map((word) => word[0])
                                .join("")
                                .toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{emp.name}</p>
                            <p className="text-xs text-gray-400">Staff Member</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-600">
                        {emp.empId}
                      </td>
                      <td className="px-5 py-4 text-gray-600">{emp.department}</td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1a5276]">
                          {emp.shift}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            statusStyles[emp.status]
                          }`}
                        >
                          {emp.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedEmployee(emp)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#1a5276] transition hover:bg-blue-100"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => handleEditEmployee(emp)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-50 text-yellow-700 transition hover:bg-yellow-100"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteEmployee(emp.id)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-[#c0392b] transition hover:bg-red-100"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-8 text-center text-gray-500">
                        No employees found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Add/Edit Employee Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingEmployee ? "Edit Employee" : "Add Employee"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {editingEmployee
                    ? "Update employee information"
                    : "Add a new hospital employee"}
                </p>
              </div>
              <button
                onClick={resetModal}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                ✕
              </button>
            </div>
            <div className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Employee Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-[#1a5276]"
              />
              <input
                type="text"
                placeholder="Employee ID"
                value={formData.empId}
                onChange={(e) =>
                  setFormData({ ...formData, empId: e.target.value })
                }
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-[#1a5276]"
              />
              <select
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-[#1a5276]"
              >
                <option value="">Select Department</option>
                <option>Nursing Staff</option>
                <option>Doctor</option>
                <option>Housekeeping</option>
                <option>Office Staff</option>
                <option>Lab</option>
              </select>
              <select
                value={formData.shift}
                onChange={(e) =>
                  setFormData({ ...formData, shift: e.target.value })
                }
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-[#1a5276]"
              >
                <option value="">Select Shift</option>
                <option>Morning</option>
                <option>Night</option>
                <option>General</option>
              </select>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-[#1a5276]"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={resetModal}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEmployee}
                  className="rounded-xl bg-[#1a5276] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#154360]"
                >
                  {editingEmployee ? "Update" : "Add"} Employee
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Employee Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                Employee Details
              </h2>
              <button
                onClick={() => setSelectedEmployee(null)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                ✕
              </button>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500">Employee Name</p>
                <h3 className="font-semibold text-gray-800">
                  {selectedEmployee.name}
                </h3>
              </div>
              <div>
                <p className="text-sm text-gray-500">Employee ID</p>
                <h3 className="font-semibold text-gray-800">
                  {selectedEmployee.empId}
                </h3>
              </div>
              <div>
                <p className="text-sm text-gray-500">Department</p>
                <h3 className="font-semibold text-gray-800">
                  {selectedEmployee.department}
                </h3>
              </div>
              <div>
                <p className="text-sm text-gray-500">Shift</p>
                <h3 className="font-semibold text-gray-800">
                  {selectedEmployee.shift}
                </h3>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <h3 className={`font-semibold ${
                            selectedEmployee.status === "Active"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}>
                  {selectedEmployee.status}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}










