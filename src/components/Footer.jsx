import { ShoppingBag, Phone, Mail, ArrowUp, Play } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5">
      {/* CTA Band */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-800 via-emerald-600 to-lime-700" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=40&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="relative py-14">
          <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-3xl sm:text-4xl font-black">Ready to Start Streaming?</h3>
              <p className="text-white/70 mt-2 text-lg">Compare package options for Fire TV Stick, Sky Glass and compatible Smart TVs.</p>
            </div>
            <a
              href="/pricing"
              className="bg-lime-400 text-[#07110d] font-black px-10 py-4 rounded-xl hover:bg-lime-300 hover:shadow-[0_8px_30px_rgba(163,230,53,0.25)] transition-all whitespace-nowrap flex items-center gap-2.5 shadow-xl"
            >
              <Play size={16} className="fill-emerald-700" />
              Get Started Now
            </a>
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <ShoppingBag size={22} className="text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-white font-black text-base tracking-[0.08em]">SofiaPro</span>
                <span className="block text-emerald-500 text-[9px] font-bold tracking-[0.28em] uppercase">Streaming packages</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Explore prepaid IPTV packages for Amazon Fire TV Stick, Sky Glass and compatible Smart TVs. Compare the listed features, device limits and terms before enquiring.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-[0.2em]">Quick Links</h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact' },
              ].map(item => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-500 hover:text-emerald-400 transition-colors text-sm font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-[0.2em]">Legal</h4>
            <ul className="space-y-3.5">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Terms & Conditions', href: '/terms' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Refund Policy', href: '/refund-policy' },
              ].map(item => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-500 hover:text-emerald-400 transition-colors text-sm font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-[0.2em]">Contact</h4>
            <ul className="space-y-3.5">
              <li>
                <a href="tel:+447307389955" className="flex items-center gap-2.5 text-gray-500 hover:text-emerald-400 transition-colors text-sm font-medium">
                  <Phone size={14} /> +44 7307 389955
                </a>
              </li>
              <li>
                <a href="mailto:luxetrade4@gmail.com" className="flex items-center gap-2.5 text-gray-500 hover:text-emerald-400 transition-colors text-sm font-medium">
                  <Mail size={14} /> luxetrade4@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            Copyright &copy; 2026 SofiaPro — Firestick • Sky Glass • Fire TV streaming packages. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center hover:border-emerald-500/20 hover:bg-emerald-500/5 transition-all"
            aria-label="Scroll to top of page"
          >
            <ArrowUp size={16} className="text-gray-400" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
