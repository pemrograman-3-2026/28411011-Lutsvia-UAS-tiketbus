import { ArrowDownUp, Bus, Map, Ticket, User } from "lucide-react";

export const userMenu = [
  { to: "/dashboard", icon: ArrowDownUp, label: "Dashboard" },
  { to: "/dashboard/bus", icon: Bus, label: "Data Bus" },
  { to: "/dashboard/rute", icon: Map, label: "Data Rute" },
  { to: "/dashboard/transaksi", icon: Ticket, label: "Pemesanan Tiket" },
  { to: "/dashboard/profile", icon: User, label: "Profil" },
];
