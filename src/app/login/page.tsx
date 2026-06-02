"use client";

import { useState, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

interface LoginForm {
  email: string;
  password: string;
}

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

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<LoginForm>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);

  const validate = (): Partial<LoginForm> => {
    const err: Partial<LoginForm> = {};
    const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    if (!form.email.trim()) err.email = "Email address is required";
    else if (!emailRegex.test(form.email)) err.email = "Enter a valid email address";
    if (!form.password) err.password = "Password is required";
    else if (form.password.length < 6) err.password = "Password must be at least 6 characters";
    return err;
  };

  const handleChange = (field: keyof LoginForm, value: string) => {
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
    const result = await signIn("credentials", {
  email: form.email,
  password: form.password,
  redirect: false,
});

setLoading(false);

if (result?.error) {
  toast.error(result.error);
  return;
}

toast.success("Login successful");

const sessionRes = await fetch("/api/auth/session");

const session = await sessionRes.json();

if (session?.user?.role === "admin") {
  window.location.href = "/admin/dashboard";
} else {
  window.location.href = "/employee/dashboard";
}
    setLoading(false);
    
  };

  const inputBase =
    "w-full bg-white border rounded-xl px-4 py-3 text-[#1c2b3a] placeholder-[#aab8c5] text-sm outline-none transition-all duration-200 focus:ring-2 pr-10";
  const getInputClass = (field: keyof LoginForm) =>
    `${inputBase} ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
        : focused === field
        ? "border-[#c0392b] focus:border-[#c0392b] focus:ring-[#c0392b]/15"
        : "border-[#dce8f0] hover:border-[#aac4d8]"
    }`;

  const gradientLabelStyle = {
    background: "linear-gradient(90deg, #1a5276, #1abc9c)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-10 font-sans relative overflow-hidden"
      style={{ background: "linear-gradient(145deg, #f0f6fc 0%, #fdf4f4 50%, #f5f0fb 100%)" }}
    >
      <Toaster position="top-right" />

      {/* Soft background shapes (same as register) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-[120px]"
          style={{ background: "rgba(192,57,43,0.07)" }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full blur-[100px]"
          style={{ background: "rgba(26,82,118,0.08)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] rounded-full blur-[130px]"
          style={{ background: "rgba(212,160,23,0.05)" }}
        />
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
          {/* Top accent bar */}
          <div
            className="h-1.5 w-full"
            style={{ background: "linear-gradient(90deg, #c0392b 0%, #d4a017 48%, #1a5276 100%)" }}
          />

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
            <div
              className="mt-5 mb-5 h-px w-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(192,57,43,0.15), rgba(212,160,23,0.2), rgba(26,82,118,0.15))",
              }}
            />

            <div className="mb-5">
              <h2 className="text-2xl font-semibold" style={{ color: "#1c2b3a" }}>
                Sign In
              </h2>
              <p className="text-sm mt-1" style={{ color: "#7a96aa" }}>
                Access your staff portal
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Email */}
              <div>
                <label
                  className="block text-xs font-semibold mb-1.5 uppercase tracking-widest"
                  style={gradientLabelStyle}
                >
                  Email Address
                </label>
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
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label
                  className="block text-xs font-semibold mb-1.5 uppercase tracking-widest"
                  style={gradientLabelStyle}
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Your password"
                    value={form.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    onFocus={() => setFocused("password")}
                    onBlur={() => setFocused(null)}
                    className={getInputClass("password")}
                    autoComplete="current-password"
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
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              {/* Submit Button */}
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
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path
                          fillRule="evenodd"
                          d="M10 12a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                        <path
                          fillRule="evenodd"
                          d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm11 1H6v8h8V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Sign In
                    </span>
                  )}
                </button>
              </div>

              {/* Forgot password link */}
              <div className="text-right">
                <a
                  href="/forgot-password"
                  className="text-xs font-medium transition-colors hover:text-[#c0392b]"
                  style={{ color: "#1a5276" }}
                >
                  Forgot password?
                </a>
              </div>
            </form>
          </div>

          {/* Footer with link to register */}
          <div
            className="px-8 py-4 mt-2 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(192,57,43,0.10)", background: "rgba(240,246,252,0.6)" }}
          >
            <p className="text-xs" style={{ color: "#aab8c5" }}>
              Don't have an account?
            </p>
            <a
              href="/register"
              className="text-xs font-semibold flex items-center gap-1 transition-colors"
              style={{ color: "#1a5276" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c0392b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#1a5276")}
            >
              Create new account
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3">
                <path
                  fillRule="evenodd"
                  d="M4 8a.5.5 0 01.5-.5h5.793L8.146 5.354a.5.5 0 11.708-.708l3 3a.5.5 0 010 .708l-3 3a.5.5 0 01-.708-.708L10.293 8.5H4.5A.5.5 0 014 8z"
                  clipRule="evenodd"
                />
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