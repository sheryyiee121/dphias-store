import { Play, ChevronRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#070a08] lg:min-h-screen">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200&q=72&auto=format&fit=crop"
          srcSet="
            https://images.unsplash.com/photo-1593784991095-a205069470b6?w=640&q=60&auto=format&fit=crop 640w,
            https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200&q=72&auto=format&fit=crop 1200w,
            https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1800&q=72&auto=format&fit=crop 1800w
          "
          sizes="100vw"
          width={1200}
          height={800}
          fetchPriority="high"
          decoding="async"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,transparent_0%,rgba(3,8,5,0.22)_42%,#070a08_92%)]" />
        <div className="absolute inset-0 bg-emerald-950/20 mix-blend-color" />
      </div>

      {/* Heavy readability wash — left for copy, right stays visual */}
      <div className="absolute inset-0 bg-gradient-to-r from-black from-[18%] via-black/80 via-[42%] to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/40" />
      <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-lime-950/15 rounded-full blur-[150px]" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 rounded-none border-l-2 border-lime-400 bg-white/[0.04] px-4 py-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
            <span className="text-white/70 text-xs font-black uppercase tracking-[0.18em]">Live, films and sport. One subscription.</span>
          </div>

          <h1 className="text-[3.25rem] sm:text-7xl lg:text-[5.75rem] font-black text-white leading-[0.92] mb-7 tracking-[-0.055em]">
            Everything you watch.<br />
            <span className="text-lime-400">
              One powerful plan.
            </span>
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl max-w-xl mb-10 leading-relaxed">
            Premium IPTV for <strong className="text-gray-300 font-semibold">Amazon Firestick</strong>,{' '}
            <strong className="text-gray-300 font-semibold">Sky Glass</strong>,{' '}
            <strong className="text-gray-300 font-semibold">Fire TV Stick 4K</strong> & all Smart TVs — 28,000+ live channels, sports, movies in stunning <strong className="text-emerald-400 font-semibold">4K & 8K</strong> across the UK.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-lime-400 text-white font-bold px-8 py-4 rounded-xl text-base ring-1 ring-emerald-400/30 hover:from-emerald-400 hover:via-emerald-300 hover:to-lime-300 hover:shadow-[0_8px_40px_rgba(16,185,129,0.45)] transition-all duration-300"
            >
              View Packages
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 bg-white/5 border border-white/10 text-white font-bold px-8 py-4 rounded-xl text-base hover:bg-emerald-500/10 hover:border-emerald-400/40 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-lime-400 flex items-center justify-center">
                <Play size={14} className="text-white ml-0.5 fill-white" />
              </div>
              Contact Us
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center gap-8 sm:gap-10 pt-8 border-t border-white/5">
            {[
              { value: '4K/8K', label: 'Ultra HD', highlight: true },
              { value: '28,000+', label: 'Live Channels', highlight: false },
              { value: '24/7', label: 'UK Support', highlight: false },
              { value: '99.9%', label: 'Uptime', highlight: false },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className={`text-3xl sm:text-4xl font-black ${s.highlight ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-lime-400' : 'text-white'}`}>{s.value}</div>
                <div className="text-xs text-gray-500 mt-1 font-medium uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
