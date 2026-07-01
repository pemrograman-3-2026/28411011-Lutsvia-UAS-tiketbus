"use client";

import { api } from "@/lib/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { showToast } from "../components/toast/toast";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/users/login", {
        username,
        password,
      });

      const user = res.data.data;

      localStorage.setItem("user", JSON.stringify(user));

      showToast(res.data.message, "success");
      router.push("/dashboard");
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
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
      }}
    >
      <div
        className="card border-0 shadow-lg"
        style={{
          width: "100%",
          maxWidth: "430px",
          borderRadius: "20px",
        }}
      >
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div
              className="mx-auto mb-3 d-flex justify-content-center align-items-center"
              style={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                background: "#1e3c72",
                color: "white",
                fontSize: "28px",
              }}
            >
              🚌
            </div>

            <h3 className="fw-bold mb-1">Selamat Datang</h3>
            <p className="text-muted">Silakan login ke sistem pemesanan tiket bus</p>
          </div>

          <form onSubmit={onLogin}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Username</label>

              <input
                type="text"
                className="form-control py-2"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>

              <input
                type="password"
                className="form-control py-2"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-100 py-2 fw-semibold"
              style={{
                borderRadius: "10px",
              }}
            >
              {loading ? "Loading..." : "Masuk"}
            </button>
          </form>

          <div className="text-center mt-4">
            <small className="text-muted">Belum punya akun?</small>

            <Link
              href="/register"
              className="btn btn-outline-primary w-100 mt-2 py-2"
              style={{
                borderRadius: "10px",
              }}
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
