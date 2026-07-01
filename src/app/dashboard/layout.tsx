'use client'

import Navbar from "@/components/layouts/Navbar";
import Sidebar from "@/components/layouts/Sidebar";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function DashboardLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const user = localStorage.getItem("user");
        if (!user) {
            router.replace("/");
        } else {
            setReady(true);
        }
    }, [router]);

    if (!ready) return null;

    return (
        <div className="d-flex">
            <div
                className={`sidebar-backdrop ${sidebarOpen ? "show" : ""}`}
                onClick={() => setSidebarOpen(false)}
            />

            <Sidebar
                isOpen={sidebarOpen}
                listMenu={[]}
                collapsed={collapsed}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-grow-1 d-flex flex-column main-content">
                <Navbar
                    onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
                    onToggleCollapse={() => setCollapsed((prev) => !prev)}
                />

                <main className="p-4 flex-grow-1 bg-light">
                    {children}
                </main>
            </div>
        </div>
    )
}
