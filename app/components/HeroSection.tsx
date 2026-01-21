import { Rocket, Users, Award, Code2 } from "lucide-react";

const stats = [
  { label: "Projects Delivered", value: "150+", icon: Rocket },
  { label: "Happy Clients", value: "100+", icon: Users },
  { label: "Team Experts", value: "25+", icon: Award },
  { label: "Years Experience", value: "8+", icon: Code2 },
];

export default function HeroSection() {
  return (
    <section className="bg-black text-white py-12 md:py-24 px-4 sm:px-6 min-h-screen flex flex-col justify-center items-center relative overflow-hidden">
      {/* Background Glow Ornament agar tidak flat */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] bg-blue-600/10 blur-[120px] -z-10 rounded-full"></div>

      {/* Bagian Hero Teks */}
      <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
        <div className="inline-block animate-fade-in">
          <button className="bg-blue-900/30 text-blue-400 text-[10px] md:text-xs uppercase tracking-widest px-4 py-1.5 rounded-full border border-blue-500/30 mb-8 hover:bg-blue-900/50 transition-colors">
            About digado.in
          </button>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-[1.1]">
          Building Digital <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Excellence
          </span>
        </h1>

        <p className="text-gray-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed px-2">
          A team of visionary developers and designers dedicated to transforming
          businesses through cutting-edge digital solutions.
        </p>
      </div>

      {/* Bagian Stats Card */}
      {/* Menggunakan grid 2 kolom di mobile agar hemat tempat dan seimbang */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 md:gap-8 max-w-5xl w-full">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center group"
          >
            <div className="bg-zinc-900/50 border border-zinc-800 p-3 md:p-4 rounded-2xl mb-4 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-300 shadow-xl">
              <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-blue-400 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 tracking-tight">
              {stat.value}
            </h3>
            <p className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-wider font-semibold">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
