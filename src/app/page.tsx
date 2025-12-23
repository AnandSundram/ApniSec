import Link from "next/link";

export const metadata = {
  title: "ApniSec | Advanced Cybersecurity Solutions",
  description: "Leading provider of VAPT, Cloud Security, and Reteam Assessments.",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 border-b border-slate-800">
        <div className="text-2xl font-bold tracking-tighter text-blue-500">APNISEC</div>
        <div className="space-x-8 hidden md:flex text-sm uppercase tracking-widest">
          <a href="#services" className="hover:text-blue-400 transition">
            Services
          </a>
          <Link
            href="/login"
            className="bg-blue-600 px-5 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-24 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Securing the <span className="text-blue-500">Digital Frontier</span>
        </h1>
        <p className="text-xl text-slate-400 mb-10">
          Comprehensive Vulnerability Assessments and Cloud Security for modern enterprises.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/register"
            className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-slate-200 transition"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Services Section */}
      <section
        id="services"
        className="grid md:grid-cols-3 gap-8 px-6 py-20 max-w-6xl mx-auto"
      >
        {["Cloud Security", "Reteam Assessment", "VAPT"].map((service) => (
          <div
            key={service}
            className="p-8 border border-slate-800 rounded-xl bg-slate-900/50"
          >
            <h3 className="text-xl font-bold mb-3">{service}</h3>
            <p className="text-slate-400 text-sm">
              Enterprise-grade protection tailored for your infrastructure.
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
