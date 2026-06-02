"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";

export default function HomePage() {

  const { data: session, status } = useSession();

  useEffect(() => {

    if (status === "loading") return;

    if (!session) {
      window.location.href = "/login";
      return;
    }

    const role = (session.user as any).role;

    if (role === "admin") {
      window.location.href = "/admin/dashboard";
    } else {
      window.location.href = "/employee/dashboard";
    }

  }, [session, status]);

  return null;
}