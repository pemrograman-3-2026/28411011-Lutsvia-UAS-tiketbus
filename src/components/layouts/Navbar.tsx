"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface NavbarProps {
  onToggleSidebar: () => void;
  onToggleCollapse: () => void;
}

export default function Navbar({
  onToggleSidebar,
  onToggleCollapse,
}: NavbarProps) {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string }>({
    name: "Penumpang",
  });

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser({
        name:
          `${parsed.firstname || ""} ${parsed.lastname || ""}`.trim() ||
          parsed.username,
      });
    }
  }, []);

  const onLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <nav
      className="navbar bg-white border-bottom px-4"
      style={{ height: "70px" }}
    >
      <div className="d-flex align-items-center gap-3">
        <button
          type="button"
          className="btn btn-outline-primary btn-sm d-md-none"
          onClick={onToggleSidebar}
        >
          ☰
        </button>
        <h5 className="fw-bold m-0 text-primary">🚌 Tiket Bus</h5>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="text-end">
          <div className="fw-semibold">{user.name}</div>
        </div>

        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`}
          alt="avatar"
          width={40}
          height={40}
          className="rounded-circle"
        />

        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
