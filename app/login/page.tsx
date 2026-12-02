"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Tạm thời điều hướng thẳng vào Console (sau này thay bằng API xác thực)
    if (email.includes("admin")) {
      router.push("/admin");
    } else {
      router.push("/console");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 shadow-xl">
        <div className="space-y-2 text-center">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 font-bold text-xl"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span>
              CloudDB <span className="text-emerald-400">Atlas</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold pt-2">Đăng nhập hệ thống</h1>
          <p className="text-slate-400 text-sm">
            Nhập email có chữ &quot;admin&quot; để xem thử trang Quản trị
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="student@uth.edu.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Mật khẩu
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-lg transition"
          >
            Đăng nhập
          </button>
        </form>

        <div className="text-center text-sm text-slate-400">
          Chưa có tài khoản?{" "}
          <Link
            href="/register"
            className="text-emerald-400 hover:underline font-medium"
          >
            Đăng ký miễn phí
          </Link>
        </div>
      </div>
    </div>
  );
}
