"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  status: "ACTIVE" | "SUSPENDED";
  _count: {
    databases: number;
  };
};

export default function AdminDashboard() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  async function loadUsers() {
    const res = await fetch("/api/admin/users");
    if (res.status === 401) {
      window.location.href = "/login";
      return;
    }
    if (res.status === 403) {
      window.location.href = "/console";
      return;
    }
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Không tải được danh sách.");
      return;
    }
    setUsers(data.users);
  }

  useEffect(() => {
    let isMounted = true;

    async function initFetch() {
      const res = await fetch("/api/admin/users");
      if (!isMounted) return;

      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      if (res.status === 403) {
        window.location.href = "/console";
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không tải được danh sách.");
        return;
      }
      setUsers(data.users);
    }

    initFetch();
    return () => {
      isMounted = false;
    };
  }, []);

  async function updateUser(
    userId: string,
    payload: { status?: "ACTIVE" | "SUSPENDED"; role?: "USER" | "ADMIN" },
  ) {
    setBusy(userId);
    setError("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...payload }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Cập nhật thất bại.");
      } else {
        await loadUsers();
      }
    } finally {
      setBusy(null);
    }
  }

  const totalDbs = users.reduce((sum, user) => sum + user._count.databases, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="border-b border-slate-800 px-8 py-4 flex justify-between items-center bg-slate-900/50">
        <div className="flex items-center space-x-4">
          <Link href="/" className="font-bold text-lg text-emerald-400">
            ● CloudDB Admin
          </Link>
          <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs px-2.5 py-0.5 rounded-full">
            Infrastructure Control Plane
          </span>
        </div>
        <div className="space-x-4 text-sm">
          <Link href="/console" className="text-slate-300 hover:text-white">
            User Console
          </Link>
          <Link href="/" className="text-slate-400 hover:text-white">
            Trang chủ
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold">Quản lý người dùng & Hệ thống</h1>
          <p className="text-slate-400 text-sm">
            Giám sát tài khoản người dùng và tổng số Database đang hoạt động
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Metric label="Tổng người dùng" value={users.length} />
          <Metric label="Tổng Database Instances" value={totalDbs} />
          <Metric
            label="Tài khoản đang hoạt động"
            value={users.filter((u) => u.status === "ACTIVE").length}
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-4">Người dùng</th>
                <th className="p-4">Vai trò</th>
                <th className="p-4">Số DB</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40">
                  <td className="p-4">
                    <div className="font-medium">{u.name}</div>
                    <div className="text-xs text-slate-500">{u.email}</div>
                  </td>
                  <td className="p-4 font-mono text-xs">{u.role}</td>
                  <td className="p-4 font-mono">{u._count.databases}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        u.status === "ACTIVE"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-3 text-xs">
                    <button
                      disabled={busy === u.id}
                      onClick={() =>
                        updateUser(u.id, {
                          status:
                            u.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE",
                        })
                      }
                      className="text-amber-400 hover:underline disabled:opacity-50"
                    >
                      {u.status === "ACTIVE" ? "Khóa" : "Mở khóa"}
                    </button>
                    <button
                      disabled={busy === u.id}
                      onClick={() =>
                        updateUser(u.id, {
                          role: u.role === "ADMIN" ? "USER" : "ADMIN",
                        })
                      }
                      className="text-sky-400 hover:underline disabled:opacity-50"
                    >
                      Đổi quyền
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Chưa có dữ liệu người dùng.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
      <div className="text-slate-400 text-xs uppercase font-semibold">
        {label}
      </div>
      <div className="text-3xl font-bold mt-2">{value}</div>
    </div>
  );
}
