"use client";

import { useState, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";

type Role = "" | "Nursing Staff" | "Doctor" | "Housekeeping" | "Office Staff" | "Lab";

interface FormData {
  name: string;
  email: string;
  phone: string;
  role: Role;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  password?: string;
  confirmPassword?: string;
}

const ROLES: Role[] = ["Nursing Staff", "Doctor", "Housekeeping", "Office Staff", "Lab"];

const EyeIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );

const CrossCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-red-500">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 13a1 1 0 102 0V11a1 1 0 10-2 0v4zm1-6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
  </svg>
);

export default function RegisterPage() {
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", role: "", password: "", confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 50); }, []);

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = "Full name must be at least 2 characters.";
    if (!form.role) e.role = "Please select a role.";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters.";
    if (form.confirmPassword !== form.password) e.confirmPassword = "Passwords do not match.";
    return e;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      toast.error("Please fix the errors before submitting.", {
        style: { background: "#fff", color: "#c0392b", border: "1px solid #f5c6c2" },
        iconTheme: { primary: "#c0392b", secondary: "#fff" },
      });
      return;
    }
    setLoading(true);
    const response = await fetch("/api/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(form),
});

const data = await response.json();

if (!response.ok) {
  toast.error(data.error || "Registration failed");

  setLoading(false);

  return;
}

setLoading(false);

toast.success("Account created successfully");

setForm({
  name: "",
  email: "",
  phone: "",
  role: "",
  password: "",
  confirmPassword: "",
});

setErrors({});
  };

  const inputBase =
    "w-full bg-white border rounded-xl px-4 py-3 text-[#1c2b3a] placeholder-[#aab8c5] text-sm outline-none transition-all duration-200 focus:ring-2 pr-10";
  const getInputClass = (field: keyof FormData) =>
    `${inputBase} ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
        : focused === field
        ? "border-[#c0392b] focus:border-[#c0392b] focus:ring-[#c0392b]/15"
        : "border-[#dce8f0] hover:border-[#aac4d8]"
    }`;

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-10 font-sans relative overflow-hidden"
      style={{ background: "linear-gradient(145deg, #f0f6fc 0%, #fdf4f4 50%, #f5f0fb 100%)" }}
    >
      <Toaster position="top-right" />

      {/* Soft background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-[120px]"
          style={{ background: "rgba(192,57,43,0.07)" }} />
        <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full blur-[100px]"
          style={{ background: "rgba(26,82,118,0.08)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] rounded-full blur-[130px]"
          style={{ background: "rgba(212,160,23,0.05)" }} />
        {/* Subtle dot grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.35]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#c0392b" fillOpacity="0.12" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* Card */}
      <div
        className="relative w-full max-w-lg"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "#ffffff",
            border: "1px solid rgba(192,57,43,0.15)",
            boxShadow: "0 8px 40px rgba(192,57,43,0.10), 0 2px 12px rgba(26,82,118,0.08)",
          }}
        >
          {/* Top accent bar: red → gold → blue */}
          <div className="h-1.5 w-full"
            style={{ background: "linear-gradient(90deg, #c0392b 0%, #d4a017 48%, #1a5276 100%)" }} />

          <div className="px-8 pt-8 pb-4">
            {/* Header */}
            <div className="flex items-center gap-4 mb-1">
              <div
                className="shrink-0 w-16 h-16 rounded-2xl overflow-hidden flex items-center justify-center"
                style={{
                  background: "#fff",
                  border: "1.5px solid rgba(192,57,43,0.15)",
                  boxShadow: "0 2px 10px rgba(192,57,43,0.10)",
                  padding: "6px",
                }}
              >
                <img src="/logo.svg" alt="Madalasa Hospital" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight leading-tight" style={{ color: "#c0392b" }}>
                  Madalasa Hospital
                </h1>
                <p className="text-xs mt-0.5 tracking-widest uppercase font-semibold" style={{ color: "#1a5276" }}>
                  Staff Management System
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-5 mb-5 h-px w-full" style={{ background: "linear-gradient(90deg, rgba(192,57,43,0.15), rgba(212,160,23,0.2), rgba(26,82,118,0.15))" }} />

            <div className="mb-5">
              <h2 className="text-2xl font-semibold" style={{ color: "#1c2b3a" }}>Create Account</h2>
              <p className="text-sm mt-1" style={{ color: "#7a96aa" }}>Register your credentials to access the portal</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold mb-1.5 uppercase tracking-widest" style={{ background: "linear-gradient(90deg, #1a5276, #1abc9c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Dr. Ananya Sharma"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    className={getInputClass("name")}
                    autoComplete="name"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "#aab8c5" }}>
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </span>
                </div>
                {errors.name && (
                  <p className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
                    <CrossCircleIcon /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold mb-1.5 uppercase tracking-widest" style={{ background: "linear-gradient(90deg, #1a5276, #1abc9c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="ananya@madalasa.in"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className={getInputClass("email")}
                    autoComplete="email"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "#aab8c5" }}>
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Phone + Role */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1.5 uppercase tracking-widest" style={{ background: "linear-gradient(90deg, #1a5276, #1abc9c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Phone</label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      onFocus={() => setFocused("phone")}
                      onBlur={() => setFocused(null)}
                      className={getInputClass("phone")}
                      autoComplete="tel"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "#aab8c5" }}>
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5 uppercase tracking-widest" style={{ background: "linear-gradient(90deg, #1a5276, #1abc9c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Role</label>
                  <div className="relative">
                    <select
                      value={form.role}
                      onChange={(e) => handleChange("role", e.target.value)}
                      onFocus={() => setFocused("role")}
                      onBlur={() => setFocused(null)}
                      className={`${getInputClass("role")} appearance-none cursor-pointer ${!form.role ? "text-[#aab8c5]" : "text-[#1c2b3a]"}`}
                    >
                      <option value="" disabled>Select…</option>
                      {ROLES.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#aab8c5" }}>
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </div>
                  {errors.role && (
                    <p className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
                      <CrossCircleIcon /> {errors.role}
                    </p>
                  )}
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold mb-1.5 uppercase tracking-widest" style={{ background: "linear-gradient(90deg, #1a5276, #1abc9c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    value={form.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    onFocus={() => setFocused("password")}
                    onBlur={() => setFocused(null)}
                    className={getInputClass("password")}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-[#c0392b]"
                    style={{ color: "#aab8c5" }}
                    tabIndex={-1}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
                {errors.password && (
                  <p className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
                    <CrossCircleIcon /> {errors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-semibold mb-1.5 uppercase tracking-widest" style={{ background: "linear-gradient(90deg, #1a5276, #1abc9c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    onFocus={() => setFocused("confirmPassword")}
                    onBlur={() => setFocused(null)}
                    className={getInputClass("confirmPassword")}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-[#c0392b]"
                    style={{ color: "#aab8c5" }}
                    tabIndex={-1}
                    aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                  >
                    <EyeIcon open={showConfirm} />
                  </button>
                </div>
                {form.confirmPassword && form.password && (
                  <p className="flex items-center gap-1 mt-1.5 text-xs"
                    style={{ color: form.confirmPassword === form.password ? "#1a7a4a" : "#c0392b" }}>
                    {form.confirmPassword === form.password ? (
                      <>
                        <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Passwords match
                      </>
                    ) : (
                      <><CrossCircleIcon /> Passwords do not match</>
                    )}
                  </p>
                )}
                {errors.confirmPassword && !form.confirmPassword && (
                  <p className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
                    <CrossCircleIcon /> {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="relative w-full py-3.5 rounded-xl font-semibold text-sm text-white overflow-hidden group transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background: "linear-gradient(135deg, #c0392b 0%, #a93226 45%, #1a5276 100%)",
                    boxShadow: "0 4px 20px rgba(192,57,43,0.35), 0 1px 4px rgba(26,82,118,0.2)",
                  }}
                >
                  <span className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Creating Account…
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                      </svg>
                      Create Account
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Footer */}
          <div
            className="px-8 py-4 mt-2 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(192,57,43,0.10)", background: "rgba(240,246,252,0.6)" }}
          >
            <p className="text-xs" style={{ color: "#aab8c5" }}>Already registered?</p>
            <a
              href="/login"
              className="text-xs font-semibold flex items-center gap-1 transition-colors"
              style={{ color: "#1a5276" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#c0392b")}
              onMouseLeave={e => (e.currentTarget.style.color = "#1a5276")}
            >
              Sign in to your account
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3">
                <path fillRule="evenodd" d="M4 8a.5.5 0 01.5-.5h5.793L8.146 5.354a.5.5 0 11.708-.708l3 3a.5.5 0 010 .708l-3 3a.5.5 0 01-.708-.708L10.293 8.5H4.5A.5.5 0 014 8z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>

        <p className="text-center text-xs mt-4" style={{ color: "#c5cdd5" }}>
          © {new Date().getFullYear()} Madalasa Hospital · Secure Staff Portal
        </p>
      </div>
    </div>
  );
}