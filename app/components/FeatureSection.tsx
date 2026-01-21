import { ShieldCheck, Globe, Zap, Medal } from "lucide-react";

const features = [
  {
    title: "Expert Team",
    desc: "Senior developers, UX designers, and digital strategists with proven track records.",
    icon: ShieldCheck,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Global Scale",
    desc: "Enterprise-grade infrastructure that scales from 100 to 10 million users seamlessly.",
    icon: Globe,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    title: "Rapid Delivery",
    desc: "Agile methodology ensures your MVP launches in weeks, not months.",
    icon: Zap,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    title: "Quality First",
    desc: "Every line of code is tested, optimized, and built to industry standards.",
    icon: Medal,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

export default function FeatureSection() {
  return (
    <section className="bg-black text-white py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Sisi Kiri: Visi & Misi */}
        {/* Menggunakan space-y-10 di mobile agar tidak terlalu jauh jaraknya */}
        <div className="space-y-10 md:space-y-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-4">
              <span className="w-1 h-1 rounded-full bg-blue-400 animate-pulse"></span>{" "}
              Our Mission
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 leading-tight">
              Empowering Growth Through Innovation
            </h2>
            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              We democratize access to enterprise-grade digital tools. Whether
              you&apos;re a startup or an established corporation, we provide
              the technical foundation you need to scale rapidly and compete
              globally.
            </p>
          </div>

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium mb-4">
              Our Vision
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 leading-tight">
              The Future of Digital Commerce
            </h2>
            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              We envision a world where every business has the power to reach a
              global audience through seamless, high-performance digital
              platforms that drive real results.
            </p>
          </div>
        </div>

        {/* Sisi Kanan: Kartu Fitur */}
        {/* Di mobile, kartu akan berjejer satu-satu, di tablet (sm) bisa dibuat 2 kolom jika mau */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-5 md:p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex flex-col sm:flex-row lg:flex-row gap-4 md:gap-6 items-start group"
            >
              <div
                className={`${item.bg} p-3 rounded-xl transition-transform group-hover:scale-110 shrink-0`}
              >
                <item.icon className={`w-5 h-5 md:w-6 md:h-6 ${item.color}`} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-1.5 md:mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
