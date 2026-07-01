"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  isOpen: boolean;
  listMenu: any[];
  collapsed: boolean;
  onClose: () => void;
}

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/dashboard/bus", label: "Daftar Bus", icon: "🚌" },
  { href: "/dashboard/rute", label: "Daftar Rute", icon: "🗺️" },
  { href: "/dashboard/transaksi", label: "Pemesanan Tiket", icon: "🎫" },
];

export default function Sidebar({ isOpen, collapsed, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`bg-primary text-white p-3 ${isOpen ? "show-mobile" : ""}`}
      style={{
        width: collapsed ? "70px" : "250px",
        minHeight: "100vh",
        transition: "width 0.2s ease",
      }}
    >
      {!collapsed && <h4 className="fw-bold mb-4">Tiket Bus</h4>}

      <div className="d-flex flex-column gap-2">
        {menuItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`text-white text-decoration-none p-2 rounded ${
                active ? "bg-white bg-opacity-25" : ""
              }`}
              title={item.label}
            >
              {collapsed ? item.icon : `${item.icon} ${item.label}`}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
