"use client";

import { api } from "@/lib/axios";
import React, { useState } from "react";
import { showToast } from "@/components/toast/toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [address, setAddress] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/users/register", {
        firstname,
        lastname,
        username,
        password,
        birthdate,
        address,
        noTelp,
      });

      showToast(res.data.message, "success");
      router.push("/");
    } catch (error: any) {
      showToast(
        error?.response?.data?.message || "Terjadi kesalahan",
        "danger",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card border-0 shadow"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Daftar Akun Tiket Bus</h5>
            <p className="text-muted small mb-3">Buat akun untuk pemesanan tiket bus</p>
          </div>

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Firstname</label>
              <input
                type="text"
                name="firstname"
                className="form-control form-control-sm py-2"
                placeholder="Input your firstname"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Lastname</label>
              <input
                type="text"
                name="lastname"
                className="form-control form-control-sm py-2"
                placeholder="Input your lastname"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <input
                type="text"
                name="username"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Tanggal Lahir</label>
              <input
                type="date"
                name="birthdate"
                className="form-control form-control-sm py-2"
                value={birthdate}
                onChange={(e) => setBirthdate(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Alamat</label>
              <textarea
                name="address"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan alamat"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">No Telp.</label>
              <input
                type="tel"
                name="no_telp"
                className="form-control form-control-sm py-2"
                placeholder="Masukan No Telepon"
                value={noTelp}
                onChange={(e) => setNoTelp(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn w-100 py-2 text-white fw-semibold"
              style={{ background: "#1e2a3a", borderRadius: "8px" }}
            >
              {loading ? "Loading..." : "Daftar"}
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-0">
            Sudah punya akun?
          </p>
          <Link href={"/"}>
            <button
              type="button"
              className="btn w-100 py-2 text-white fw-semibold"
              style={{ background: "#1e2a3a", borderRadius: "8px" }}
            >
              Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
