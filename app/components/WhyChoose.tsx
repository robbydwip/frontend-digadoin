export default function WhyChoose() {
  return (
    <section className="bg-black text-white py-16 md:py-24 px-4 sm:px-6 border-t border-white/5 relative overflow-hidden">
      {/* Efek Glow Latar Belakang - Memberikan kedalaman visual */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] bg-purple-600/5 blur-[100px] md:blur-[150px] rounded-full -z-10"></div>

      <div className="max-w-4xl mx-auto text-center">
        {/* Judul: Menggunakan ukuran teks adaptif dan leading yang rapat */}
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 md:mb-8 tracking-tight leading-[1.15]">
          Why Choose{" "}
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            digado.in
          </span>
          ?
        </h2>

        {/* Deskripsi: Ukuran base di HP, XL di Desktop agar mudah dibaca */}
        <p className="text-gray-400 text-base md:text-xl leading-relaxed max-w-3xl mx-auto px-2">
          We&apos;re not just another development agency. We&apos;re your
          strategic partner in digital transformation, combining technical
          excellence with business acumen to deliver solutions that drive
          measurable growth.
        </p>

        {/* Dekorasi Garis Pendek (Opsional) - Untuk estetika agency premium */}
        <div className="mt-10 flex justify-center">
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-50"></div>
        </div>
      </div>
    </section>
  );
}
