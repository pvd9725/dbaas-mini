"use client";

import Link from "next/link";

export default function AdminDashboard() {
  const mockUsers = [
    {
      id: "USR-01",
      name: "Trần Minh Khoa",
      email: "khoa.tm@uth.edu.vn",
      plan: "Developer Pro",
      dbs: 3,
      status: "Active",
    },
    {
      id: "USR-02",
      name: "Lê Hoàng Nam",
      email: "nam.lh@uth.edu.vn",
      plan: "Free Tier",
      dbs: 2,
      status: "Active",
    },
    {
      id: "USR-03",
      name: "Phạm Thu Hà",
      email: "ha.pt@uth.edu.vn",
      plan: "Free Tier",
      dbs: 1,
      status: "Suspended",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Admin Navbar */}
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
          <h1 className="text-2xl font-bold">Tổng quan hạ tầng AWS EC2 Node</h1>
          <p className="text-slate-400 text-sm">
            Giám sát tài nguyên vật lý, Docker Daemon và người dùng hệ thống (Dữ
            liệu giao diện mẫu)
          </p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <div className="text-slate-400 text-xs uppercase font-semibold">
              Tổng người dùng
            </div>
            <div className="text-3xl font-bold mt-2">24</div>
            <div className="text-emerald-400 text-xs mt-1">+4 tuần này</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <div className="text-slate-400 text-xs uppercase font-semibold">
              Active Containers
            </div>
            <div className="text-3xl font-bold mt-2">
              12{" "}
              <span className="text-sm font-normal text-slate-500">
                / 20 max
              </span>
            </div>
            <div className="text-slate-400 text-xs mt-1">
              8 MySQL • 4 PostgreSQL
            </div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <div className="text-slate-400 text-xs uppercase font-semibold">
              RAM Server (EC2)
            </div>
            <div className="text-3xl font-bold mt-2">
              2.4{" "}
              <span className="text-sm font-normal text-slate-500">
                / 4.0 GB
              </span>
            </div>
            <div className="text-amber-400 text-xs mt-1">60% đã cấp phát</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <div className="text-slate-400 text-xs uppercase font-semibold">
              Dải Port khả dụng
            </div>
            <div className="text-3xl font-bold mt-2">
              88{" "}
              <span className="text-sm font-normal text-slate-500">ports</span>
            </div>
            <div className="text-slate-400 text-xs mt-1">10000 - 10100 TCP</div>
          </div>
        </div>

        {/* User Management Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center">
            <h2 className="font-bold">
              Quản lý tài khoản người dùng (Tenants)
            </h2>
            <button className="bg-emerald-500 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg">
              + Thêm User
            </button>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Người dùng</th>
                <th className="p-4">Gói dịch vụ</th>
                <th className="p-4">Số DB đang chạy</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {mockUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40">
                  <td className="p-4 font-mono text-xs text-slate-400">
                    {u.id}
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{u.name}</div>
                    <div className="text-xs text-slate-500">{u.email}</div>
                  </td>
                  <td className="p-4">{u.plan}</td>
                  <td className="p-4 font-mono">{u.dbs} instances</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        u.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-3 text-xs">
                    <button className="text-amber-400 hover:underline">
                      Khóa
                    </button>
                    <button className="text-red-400 hover:underline">
                      Xóa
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
