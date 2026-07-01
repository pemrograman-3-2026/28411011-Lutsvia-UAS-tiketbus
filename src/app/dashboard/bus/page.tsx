"use client";

import { showToast } from "@/components/toast/toast";
import { api } from "@/lib/axios";
import { useEffect, useState } from "react";

interface Bus {
  id: number;
  namaBus: string;
}

export default function BusPage() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [namaBus, setNamaBus] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const res = await api.get("/bus/get-all");

      setBuses(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteData = async (id: number) => {
    const isAgree = confirm("Yakin ingin menghapus data bus?");

    if (!isAgree) return;

    try {
      const res = await api.delete(`/bus/delete/${id}`);

      showToast(res.data.message, "success");

      getData(); // refresh data
    } catch (error: any) {
      showToast(error.response?.data?.message || "Terjadi kesalahan", "danger");
    }
  };

  const editData = (bus: Bus) => {
    setEditId(bus.id);
    setNamaBus(bus.namaBus);
  };

  const saveData = async () => {
    if (namaBus.trim() === "") {
      showToast("Nama bus tidak boleh kosong", "danger");
      return;
    }

    try {
      if (editId) {
        // UPDATE
        const res = await api.put(`/bus/update/${editId}`, {
          namaBus,
        });

        showToast(res.data.message, "success");
      } else {
        // CREATE
        const res = await api.post("/bus/create", {
          namaBus,
        });

        showToast(res.data.message, "success");
      }

      setNamaBus("");
      setEditId(null);

      getData();
    } catch (error: any) {
      showToast(error.response?.data?.message || "Terjadi kesalahan", "danger");
    }
  };

  return (
    <div className="container mt-4">
      <h4 className="fw-bold mb-4">🚌 Daftar Bus</h4>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Masukkan Nama Bus"
                value={namaBus}
                onChange={(e) => setNamaBus(e.target.value)}
              />
            </div>

            <div className="col-md-4 d-flex gap-2">
              <button
                className={`btn ${editId ? "btn-warning" : "btn-primary"}`}
                onClick={saveData}
              >
                {editId ? "Update" : "Tambah"}
              </button>

              {editId && (
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditId(null);
                    setNamaBus("");
                  }}
                >
                  Batal
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Bus</th>
                <th >Aksi</th>
              </tr>
            </thead>

            <tbody>
              {buses.map((bus, index) => (
                <tr key={bus.id}>
                  <td>{index + 1}</td>
                  <td>{bus.namaBus}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editData(bus)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteData(bus.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
