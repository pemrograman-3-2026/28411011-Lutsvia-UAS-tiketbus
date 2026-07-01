"use client";

import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useEffect, useMemo, useState } from "react";

interface Rute {
  id: number;
  namaRute: string;
  titikAwal: string;
  titikTujuan: string;
  harga: number;
}

interface Transaksi {
  id: number;
  nomor_kursi: number;
  nama_penumpang: string;
  jumlah_beli: number;
  total_harga: number;
  uang_bayar: number;
  uang_kembali: number;
  createdAt: string;
  rute?: Rute;
  users?: { firstname: string; lastname: string; username: string };
}

const emptyForm = {
  ruteId: "",
  nomorKursi: "",
  namaPenumpang: "",
  jumlahBeli: "1",
  uangBayar: "",
};

export default function TransaksiPage() {
  const [transaksi, setTransaksi] = useState<Transaksi[]>([]);
  const [rutes, setRutes] = useState<Rute[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    const [trxRes, ruteRes] = await Promise.all([
      api.get("/transaksi"),
      api.get("/rute"),
    ]);
    setTransaksi(trxRes.data.data);
    setRutes(ruteRes.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const selectedRute = rutes.find((r) => r.id === Number(form.ruteId));
  const totalHarga = useMemo(() => {
    if (!selectedRute) return 0;
    return selectedRute.harga * (Number(form.jumlahBeli) || 0);
  }, [selectedRute, form.jumlahBeli]);

  const uangKembali = useMemo(() => {
    const bayar = Number(form.uangBayar) || 0;
    if (bayar === 0 || totalHarga === 0) return 0;
    return bayar - totalHarga;
  }, [form.uangBayar, totalHarga]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (uangKembali < 0) {
      showToast("Uang bayar tidak cukup", "danger");
      return;
    }

    try {
      setLoading(true);
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const res = await api.post("/transaksi/create", {
        user_id: user.id,
        rute_id: Number(form.ruteId),
        nomor_kursi: Number(form.nomorKursi),
        nama_penumpang: form.namaPenumpang,
        jumlah_beli: Number(form.jumlahBeli),
        total_harga: totalHarga,
        uang_bayar: Number(form.uangBayar),
      });

      showToast(res.data.message, "success");
      setForm(emptyForm);
      fetchData();
    } catch (error: any) {
      showToast(error?.response?.data?.message || "Terjadi kesalahan", "danger");
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id: number) => {
    if (!confirm("Hapus transaksi ini?")) return;
    try {
      const res = await api.delete(`/transaksi/${id}`);
      showToast(res.data.message, "success");
      fetchData();
    } catch (error: any) {
      showToast(error?.response?.data?.message || "Terjadi kesalahan", "danger");
    }
  };

  return (
    <div>
      <h4 className="fw-bold mb-4">🎫 Pemesanan Tiket Bus</h4>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">Form Pemesanan Tiket</h6>
          <form onSubmit={onSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Pilih Rute</label>
                <select
                  className="form-select form-select-sm"
                  value={form.ruteId}
                  onChange={(e) => setForm({ ...form, ruteId: e.target.value })}
                  required
                >
                  <option value="">Pilih rute perjalanan</option>
                  {rutes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.namaRute} ({r.titikAwal} → {r.titikTujuan}) — Rp{" "}
                      {r.harga.toLocaleString("id-ID")}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Nomor Kursi</label>
                <input
                  type="number"
                  className="form-control form-control-sm"
                  placeholder="Contoh: 12"
                  value={form.nomorKursi}
                  onChange={(e) => setForm({ ...form, nomorKursi: e.target.value })}
                  required
                  min={1}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Nama Penumpang</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Nama lengkap penumpang"
                  value={form.namaPenumpang}
                  onChange={(e) => setForm({ ...form, namaPenumpang: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Jumlah Tiket</label>
                <input
                  type="number"
                  className="form-control form-control-sm"
                  placeholder="1"
                  value={form.jumlahBeli}
                  onChange={(e) => setForm({ ...form, jumlahBeli: e.target.value })}
                  required
                  min={1}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Total Harga</label>
                <input
                  type="text"
                  className="form-control form-control-sm bg-light"
                  value={
                    totalHarga > 0
                      ? `Rp ${totalHarga.toLocaleString("id-ID")}`
                      : "Rp 0"
                  }
                  readOnly
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Uang Bayar (Rp)</label>
                <input
                  type="number"
                  className="form-control form-control-sm"
                  placeholder="Masukkan uang bayar"
                  value={form.uangBayar}
                  onChange={(e) => setForm({ ...form, uangBayar: e.target.value })}
                  required
                  min={totalHarga || 0}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Uang Kembali</label>
                <input
                  type="text"
                  className={`form-control form-control-sm bg-light ${
                    uangKembali < 0 ? "text-danger" : "text-success"
                  }`}
                  value={
                    form.uangBayar
                      ? uangKembali < 0
                        ? `Kurang Rp ${Math.abs(uangKembali).toLocaleString("id-ID")}`
                        : `Rp ${uangKembali.toLocaleString("id-ID")}`
                      : "Rp 0"
                  }
                  readOnly
                />
              </div>
              <div className="col-12">
                <button
                  type="submit"
                  disabled={loading || uangKembali < 0}
                  className="btn btn-primary btn-sm"
                >
                  {loading ? "Loading..." : "Pesan Tiket"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">Riwayat Transaksi</h6>
          <div className="table-responsive">
            <table className="table table-sm table-hover">
              <thead>
                <tr>
                  <th>Rute</th>
                  <th>Penumpang</th>
                  <th>Kursi</th>
                  <th>Jumlah</th>
                  <th>Total</th>
                  <th>Bayar</th>
                  <th>Kembali</th>
                  <th>Tanggal</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {transaksi.map((t) => (
                  <tr key={t.id}>
                    <td>{t.rute?.namaRute || "-"}</td>
                    <td>{t.nama_penumpang}</td>
                    <td>{t.nomor_kursi}</td>
                    <td>{t.jumlah_beli}</td>
                    <td>Rp {t.total_harga.toLocaleString("id-ID")}</td>
                    <td>Rp {t.uang_bayar.toLocaleString("id-ID")}</td>
                    <td>Rp {t.uang_kembali.toLocaleString("id-ID")}</td>
                    <td>
                      {new Date(t.createdAt).toLocaleDateString("id-ID", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(t.id)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
                {transaksi.length === 0 && (
                  <tr>
                    <td colSpan={9} className="text-center text-muted">
                      Belum ada transaksi
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
