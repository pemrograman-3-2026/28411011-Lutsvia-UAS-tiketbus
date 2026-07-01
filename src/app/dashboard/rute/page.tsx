"use client";

import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useEffect, useState } from "react";

interface Bus {
  id: number;
  namaBus: string;
  harga: number;
}

interface Rute {
  id: number;
  busId: number;
  namaRute: string;
  titikAwal: string;
  titikTujuan: string;
  durasiMenit: number;
  harga: number;
  bus?: Bus;
}

const emptyForm = {
  busId: "",
  namaRute: "",
  titikAwal: "",
  titikTujuan: "",
  durasiMenit: "",
  harga: "",
};

export default function RutePage() {
  const [rutes, setRutes] = useState<Rute[]>([]);
  const [buses, setBuses] = useState<Bus[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    const [ruteRes, busRes] = await Promise.all([
      api.get("/rute"),
      api.get("/bus"),
    ]);
    setRutes(ruteRes.data.data);
    setBuses(busRes.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        busId: Number(form.busId),
        namaRute: form.namaRute,
        titikAwal: form.titikAwal,
        titikTujuan: form.titikTujuan,
        durasiMenit: Number(form.durasiMenit),
        harga: Number(form.harga),
      };

      if (editId) {
        const res = await api.put(`/rute/${editId}`, payload);
        showToast(res.data.message, "success");
      } else {
        const res = await api.post("/rute", payload);
        showToast(res.data.message, "success");
      }

      setForm(emptyForm);
      setEditId(null);
      fetchData();
    } catch (error: any) {
      showToast(error?.response?.data?.message || "Terjadi kesalahan", "danger");
    } finally {
      setLoading(false);
    }
  };

  const onEdit = (rute: Rute) => {
    setEditId(rute.id);
    setForm({
      busId: String(rute.busId),
      namaRute: rute.namaRute,
      titikAwal: rute.titikAwal || "",
      titikTujuan: rute.titikTujuan || "",
      durasiMenit: String(rute.durasiMenit),
      harga: String(rute.harga),
    });
  };

  const onDelete = async (id: number) => {
    if (!confirm("Hapus rute ini?")) return;
    try {
      const res = await api.delete(`/rute/${id}`);
      showToast(res.data.message, "success");
      fetchData();
    } catch (error: any) {
      showToast(error?.response?.data?.message || "Terjadi kesalahan", "danger");
    }
  };

  const formatDurasi = (menit: number) => {
    const jam = Math.floor(menit / 60);
    const sisa = menit % 60;
    if (jam === 0) return `${sisa} menit`;
    if (sisa === 0) return `${jam} jam`;
    return `${jam} jam ${sisa} menit`;
  };

  return (
    <div>
      <h4 className="fw-bold mb-4">🗺️ Data Rute</h4>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">{editId ? "Edit Rute" : "Tambah Rute Baru"}</h6>
          <form onSubmit={onSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Pilih Bus</label>
                <select
                  className="form-select form-select-sm"
                  value={form.busId}
                  onChange={(e) => setForm({ ...form, busId: e.target.value })}
                  required
                >
                  <option value="">Pilih bus</option>
                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.namaBus}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Nama Rute</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Contoh: Jakarta - Bandung"
                  value={form.namaRute}
                  onChange={(e) => setForm({ ...form, namaRute: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Titik Awal</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Jakarta"
                  value={form.titikAwal}
                  onChange={(e) => setForm({ ...form, titikAwal: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Titik Tujuan</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Bandung"
                  value={form.titikTujuan}
                  onChange={(e) => setForm({ ...form, titikTujuan: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Durasi (menit)</label>
                <input
                  type="number"
                  className="form-control form-control-sm"
                  placeholder="180"
                  value={form.durasiMenit}
                  onChange={(e) => setForm({ ...form, durasiMenit: e.target.value })}
                  required
                  min={1}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Harga Tiket (Rp)</label>
                <input
                  type="number"
                  className="form-control form-control-sm"
                  placeholder="85000"
                  value={form.harga}
                  onChange={(e) => setForm({ ...form, harga: e.target.value })}
                  required
                  min={0}
                />
              </div>
              <div className="col-12 d-flex gap-2">
                <button type="submit" disabled={loading} className="btn btn-primary btn-sm">
                  {loading ? "Loading..." : editId ? "Update" : "Tambah"}
                </button>
                {editId && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setEditId(null);
                      setForm(emptyForm);
                    }}
                  >
                    Batal
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">Daftar Rute</h6>
          <div className="table-responsive">
            <table className="table table-sm table-hover">
              <thead>
                <tr>
                  <th>Rute</th>
                  <th>Bus</th>
                  <th>Perjalanan</th>
                  <th>Durasi</th>
                  <th>Harga</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rutes.map((r) => (
                  <tr key={r.id}>
                    <td>{r.namaRute}</td>
                    <td>{r.bus?.namaBus || "-"}</td>
                    <td>
                      {r.titikAwal} → {r.titikTujuan}
                    </td>
                    <td>{formatDurasi(r.durasiMenit)}</td>
                    <td>Rp {r.harga.toLocaleString("id-ID")}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-1"
                        onClick={() => onEdit(r)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(r.id)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
                {rutes.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center text-muted">
                      Belum ada data rute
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
