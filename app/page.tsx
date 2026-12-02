import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-slate-950">
      {/* Header Navigation */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className="flex items-center space-x-2 font-bold text-xl tracking-tight"
            >
              <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span>
              <span>
                CloudDB <span className="text-emerald-400">Atlas</span>
              </span>
            </Link>
            <nav className="hidden md:flex space-x-6 text-sm text-slate-400">
              <a href="#features" className="hover:text-white transition">
                Tính năng
              </a>
              <a href="#engines" className="hover:text-white transition">
                Hệ quản trị
              </a>
              <a href="#pricing" className="hover:text-white transition">
                Bảng giá
              </a>
              <Link href="/admin" className="hover:text-emerald-400 transition">
                Admin Demo
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4 text-sm font-medium">
            <Link
              href="/login"
              className="text-slate-300 hover:text-white transition"
            >
              Đăng nhập
            </Link>
            <Link
              href="/register"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2 rounded-lg transition"
            >
              Dùng thử miễn phí
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium">
            <span>☁️ Đồ án Điện toán đám mây • Database-as-a-Service</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Khởi tạo Database trên Cloud chỉ trong{" "}
            <span className="text-emerald-400">2 giây.</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
            Nền tảng cấp phát tự động MySQL và PostgreSQL độc lập trên hạ tầng
            Docker & AWS EC2. Cô lập tài nguyên, định tuyến cổng động và sẵn
            sàng kết nối tức thì.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/console"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/20"
            >
              Mở Cloud Console →
            </Link>
            <Link
              href="/register"
              className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl transition"
            >
              Tạo tài khoản mới
            </Link>
          </div>
        </div>

        {/* Terminal / Code Preview Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
            </div>
            <span className="text-xs font-mono text-slate-500">
              cluster-connection.sh
            </span>
          </div>
          <pre className="text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed">
            <code>
              {`# 1. Hệ thống tự động cấp phát Container độc lập
$ docker run -d --name dbaas_mysql_01 \\
    --memory="512m" -p 10000:3306 mysql:8.0

# 2. Kết nối trực tiếp từ MySQL Workbench / App
Host:     13.211.119.79
Port:     10000
Database: ecommerce_db
Status:   ● RUNNING (Isolated Multi-tenant)`}
            </code>
          </pre>
        </div>
      </section>

      {/* Supported Engines */}
      <section
        id="engines"
        className="border-t border-slate-800/80 bg-slate-900/40 py-20"
      >
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold">
              Hỗ trợ các Database Engine phổ biến
            </h2>
            <p className="text-slate-400 text-sm">
              Tự động kéo image chính thức, cấu hình biến môi trường và mở cổng
              kết nối an toàn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/50 transition space-y-3">
              <div className="text-emerald-400 font-mono text-sm font-bold">
                RELATIONAL • V8.0
              </div>
              <h3 className="text-2xl font-bold">MySQL 8.0 Server</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Hệ quản trị cơ sở dữ liệu quan hệ phổ biến nhất cho ứng dụng
                web. Tương thích hoàn toàn với MySQL Workbench, DBeaver và
                Spring Boot / Node.js.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/50 transition space-y-3">
              <div className="text-sky-400 font-mono text-sm font-bold">
                OBJECT-RELATIONAL • V16
              </div>
              <h3 className="text-2xl font-bold">PostgreSQL 16 Alpine</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Tối ưu hóa hiệu năng cao với bản Alpine siêu nhẹ, hỗ trợ JSONB,
                truy vấn phức tạp và kết nối trực tiếp qua pgAdmin 4.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section
        id="features"
        className="max-w-7xl mx-auto px-6 py-20 space-y-12"
      >
        <h2 className="text-3xl font-bold text-center">
          Kiến trúc Cloud cốt lõi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Cô lập tài nguyên (Isolation)",
              desc: "Mỗi database chạy trên một container riêng biệt với giới hạn RAM 512MB, chống hiệu ứng Noisy Neighbor.",
            },
            {
              title: "Định tuyến cổng động",
              desc: "Tự động quét và cấp phát Host Port trống (10000 - 10100) ánh xạ trực tiếp vào cổng 3306 / 5432 nội bộ.",
            },
            {
              title: "Quản lý vòng đời tức thì",
              desc: "Cho phép người dùng tự Start, Stop để tiết kiệm tài nguyên hoặc Terminate xóa sạch container chỉ với 1 cú nhấp.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800 p-6 rounded-xl space-y-2"
            >
              <h3 className="font-bold text-lg text-emerald-400">
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="border-t border-slate-800/80 py-20 bg-slate-900/30"
      >
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold">Gói tài nguyên triển khai</h2>
            <p className="text-slate-400 text-sm">
              Linh hoạt theo nhu cầu học tập và phát triển dự án
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="text-sm font-semibold text-slate-400">
                FREE TIER
              </div>
              <div className="text-3xl font-bold">
                $0{" "}
                <span className="text-sm font-normal text-slate-500">
                  / tháng
                </span>
              </div>
              <ul className="text-sm text-slate-400 space-y-2 pt-2">
                <li>✓ Tối đa 2 Database Instances</li>
                <li>✓ Giới hạn 512MB RAM / Container</li>
                <li>✓ Shared CPU trên AWS EC2</li>
              </ul>
              <Link
                href="/console"
                className="block text-center bg-slate-800 hover:bg-slate-700 py-2.5 rounded-lg text-sm font-medium transition"
              >
                Bắt đầu miễn phí
              </Link>
            </div>

            <div className="bg-slate-900 border-2 border-emerald-500 p-6 rounded-2xl space-y-4 relative">
              <span className="absolute -top-3 right-4 bg-emerald-500 text-slate-950 text-xs font-bold px-2.5 py-0.5 rounded-full">
                PHỔ BIẾN
              </span>
              <div className="text-sm font-semibold text-emerald-400">
                DEVELOPER PRO
              </div>
              <div className="text-3xl font-bold">
                $15{" "}
                <span className="text-sm font-normal text-slate-500">
                  / tháng
                </span>
              </div>
              <ul className="text-sm text-slate-300 space-y-2 pt-2">
                <li>✓ Tối đa 10 Database Instances</li>
                <li>✓ 2GB RAM / Container</li>
                <li>✓ Tự động sao lưu Volume</li>
              </ul>
              <Link
                href="/console"
                className="block text-center bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2.5 rounded-lg text-sm font-bold transition"
              >
                Triển khai ngay
              </Link>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="text-sm font-semibold text-slate-400">
                ENTERPRISE
              </div>
              <div className="text-3xl font-bold">
                $49{" "}
                <span className="text-sm font-normal text-slate-500">
                  / tháng
                </span>
              </div>
              <ul className="text-sm text-slate-400 space-y-2 pt-2">
                <li>✓ Không giới hạn Instances</li>
                <li>✓ Dedicated EC2 Node</li>
                <li>✓ Giám sát Prometheus & Grafana</li>
              </ul>
              <Link
                href="/console"
                className="block text-center bg-slate-800 hover:bg-slate-700 py-2.5 rounded-lg text-sm font-medium transition"
              >
                Liên hệ tư vấn
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
