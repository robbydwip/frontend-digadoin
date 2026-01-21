import Link from "next/link"; // Tambahkan import Link
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-black text-white py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Efek Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[200px] md:h-[300px] bg-blue-600/10 blur-[80px] md:blur-[120px] rounded-full -z-10"></div>

      <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
          Ready to Build <br className="hidden sm:block" />
          Something Amazing?
        </h2>

        <p className="text-gray-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed px-2">
          Join hundreds of successful businesses that have transformed their
          digital presence with digado.in.
        </p>

        <div className="pt-4 md:pt-6">
          <Link href="/start_project" className="inline-block">
            <button className="group bg-blue-500 hover:bg-blue-600 text-white px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg transition-all flex items-center gap-3 mx-auto shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] active:scale-95 focus:outline-none">
              Start Your Project
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
