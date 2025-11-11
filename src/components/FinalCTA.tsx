export default function FinalCTA() {
  return (
    <div className="py-32 bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF0000]/10 to-transparent"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
          Ready to start your
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF0000] to-[#E50914]">
            movie journey?
          </span>
        </h2>

        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Join thousands of movie enthusiasts discovering their next favorite film
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-10 py-5 bg-[#FF0000] hover:bg-[#E50914] text-white text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,0,0,0.5)] min-w-[200px]">
            Get Started Free
          </button>

          <button className="px-10 py-5 border-2 border-[#FF0000] text-white text-lg font-semibold rounded-full hover:bg-[#FF0000] transition-all duration-300 hover:scale-105 min-w-[200px]">
            Try Demo
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF0000] to-transparent"></div>
    </div>
  );
}
