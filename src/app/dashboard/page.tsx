"use client";

import { api } from "@/lib/axios";
import { useEffect, useState } from "react";

interface Stats {
  totalBus: number;
  totalRute: number;
  totalTransaksi: number;
  totalUsers: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [totalBus, setTotalBus] = useState(0);

  const getTotalBus = async () => {
    try {
      const res = await api.get("/bus/count");
      setTotalBus(res.data.total);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTotalBus();
  }, []);

  const cards = [
    { label: "Total Bus", value: totalBus, icon: "🚌" },
    { label: "Total Rute", value: stats?.totalRute ?? "-", icon: "🗺️" },
    {
      label: "Total Transaksi",
      value: stats?.totalTransaksi ?? "-",
      icon: "🎫",
    },
  ];

  return (
    <div>
      <h4 className="fw-bold mb-4">📊 Dashboard</h4>

      <div className="row g-4">
        {cards.map((card) => (
          <div key={card.label} className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="text-muted small mb-1">{card.label}</p>
                    <h3 className="fw-bold mb-0">{card.value}</h3>
                  </div>
                  <span style={{ fontSize: "2rem" }}>{card.icon}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body">
          <h5 className="fw-semibold">
            Selamat datang di Sistem Pemesanan Tiket Bus
          </h5>
          <p className="text-muted mb-0">
            Kelola data bus, rute perjalanan, pemesanan tiket, dan profil dari
            sidebar.
          </p>
        </div>
      </div>
    </div>
  );
}
