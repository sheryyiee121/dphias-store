"use client";

import { ArrowUpRight, Play } from 'lucide-react';

const movieSlides = [
  { src: "https://image.tmdb.org/t/p/w300/qhb1qOilapbapxWQn9jtRCMwXJF.jpg", label: "Wonka" },
  { src: "https://image.tmdb.org/t/p/w300/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg", label: "Barbie" },
  { src: "https://image.tmdb.org/t/p/w300/f496cm9enuEsZkSPzCwnTESEK5s.jpg", label: "Friends" },
  { src: "https://image.tmdb.org/t/p/w300/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", label: "Oppenheimer" },
  { src: "https://image.tmdb.org/t/p/w300/gPbM0MK8CP8A174rmUwGsADNYKD.jpg", label: "Shrek" },
  { src: "https://image.tmdb.org/t/p/w300/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg", label: "The Batman" },
  { src: "https://image.tmdb.org/t/p/w300/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg", label: "Spider-Man" },
  { src: "https://image.tmdb.org/t/p/w300/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg", label: "The Marvels" },
];

const stats = [
  { value: "4", sub: "Package options" },
  { value: "1–12", sub: "Month terms" },
  { value: "2–5+", sub: "Listed devices" },
  { value: "HD–8K", sub: "Listed formats" },
];

function PosterTrack({ reverse = false }) {
  const posterSet = (offset) => (
    <div className="poster-set flex shrink-0 gap-4">
      {movieSlides.map((movie, index) => (
        <a
          key={`${movie.label}-${offset}-${index}`}
          href="/pricing"
          className="group relative block h-[250px] w-[170px] shrink-0 overflow-hidden rounded-[22px] border border-white/10 bg-[#101312] sm:h-[280px] sm:w-[190px]"
          aria-label={`View SofiaPro package options for ${movie.label}`}
        >
          <img
            src={movie.src}
            alt={`${movie.label} poster`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07110d] via-transparent to-transparent" />
          <div className="absolute right-3 top-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-lime-400 text-[#0a100d] opacity-0 shadow-[0_8px_24px_rgba(163,230,53,0.25)] transition-all group-hover:translate-y-0 group-hover:opacity-100">
            {index % 2 === 0 ? <Play size={15} fill="currentColor" /> : <ArrowUpRight size={17} />}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <span className="text-[10px] font-black uppercase tracking-[0.18em] text-lime-400">Now available</span>
            <h3 className="mt-1 text-base font-black text-white">{movie.label}</h3>
          </div>
        </a>
      ))}
    </div>
  );

  return (
    <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
      <div className={`flex w-max gap-4 will-change-transform ${reverse ? 'poster-track-reverse mt-5' : 'poster-track'}`}>
        {posterSet('a')}
        {posterSet('b')}
      </div>
    </div>
  );
}

export default function Sliders() {
  return (
    <section className="relative overflow-hidden bg-[#080b09] py-24" aria-label="Premium Firestick Packages and IPTV Subscriptions">
      <style>{`
        @keyframes posterMove { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(calc(-50% - 8px), 0, 0); } }
        @keyframes posterMoveReverse { from { transform: translate3d(calc(-50% - 8px), 0, 0); } to { transform: translate3d(0, 0, 0); } }
        .poster-track, .poster-track-reverse { will-change: transform; }
        .poster-track { animation: posterMove 28s linear infinite; }
        .poster-track-reverse { animation: posterMoveReverse 32s linear infinite; }
        .poster-track:hover, .poster-track-reverse:hover { animation-play-state: paused; }
      `}</style>

      <div className="absolute right-[-12rem] top-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-[140px]" />

      <div className="mx-auto mb-12 max-w-[1440px] px-6 text-center sm:px-8 lg:px-12">
        <span className="mb-5 inline-block rounded-full border border-lime-400/20 bg-lime-400/5 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-lime-300">
          Film and series package options
        </span>
        <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
          Pick the plan.<br /><span className="text-lime-400">Play it everywhere.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/55">
          Compare SofiaPro plans for Fire TV Stick, Sky Glass and compatible Smart TVs, then check each package’s listed features and device allowance.
        </p>
      </div>

      <PosterTrack />
      <PosterTrack reverse />

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 px-6 md:grid-cols-4 sm:px-0">
        {stats.map((stat) => (
          <div key={stat.sub} className="bg-[#080b09] px-4 py-7 text-center">
            <div className="text-2xl font-black text-white sm:text-3xl">{stat.value}</div>
            <div className="mt-2 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-400">{stat.sub}</div>
          </div>
        ))}
      </div>

      <h2 className="sr-only">Best Firestick Packages & IPTV Subscription UK</h2>
      <p className="sr-only">
        Explore IPTV packages in the UK for Fire TV Stick, Sky Glass and compatible Smart TVs. Package availability and features are shown on the pricing page.
      </p>
    </section>
  );
}
