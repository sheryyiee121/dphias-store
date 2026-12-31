import { Zap, Globe, Trophy, Tv2, Headphones, Star, EyeOff, Download } from 'lucide-react'

const features = [
  { icon: Zap, title: 'Activation by Enquiry', desc: 'Contact the team to confirm order steps and activation timing for your selected package.' },
  { icon: Globe, title: '4K & 8K Package Options', desc: 'Check the listed streaming formats and confirm support for your device and selected plan.' },
  { icon: Trophy, title: 'Prepaid Plan Choices', desc: 'Compare the listed package prices and durations before deciding which option fits.' },
  { icon: Tv2, title: 'Channel Package', desc: 'The package listing describes live sports, films, television and international content.' },
  { icon: Headphones, title: 'Customer Support', desc: 'Contact the team by WhatsApp, phone or email for package and setup questions.' },
  { icon: Star, title: 'Sky Glass Compatibility', desc: 'Sky Glass and Fire TV Stick compatibility is listed for selected plans; check your package details.' },
  { icon: EyeOff, title: 'Ad-Free Viewing', desc: 'Ad-free viewing is listed as a service feature; confirm availability for your chosen plan.' },
  { icon: Download, title: 'Mobile Downloads', desc: 'Download support is listed for selected plans. Check app and device requirements before ordering.' },
]

export default function Features() {
  return (
    <section className="relative py-28 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-950/5 rounded-full blur-[180px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-950/3 rounded-full blur-[150px]" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
            <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">Firestick • Sky Glass • 4K • 8K</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5">
            Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-lime-400">Features</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Everything you need for the ultimate streaming experience
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative bg-gradient-to-b from-white/[0.03] to-transparent rounded-2xl p-7 border border-white/[0.04] hover:border-emerald-500/20 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-emerald-950/5 flex items-center justify-center mb-5 group-hover:from-emerald-500/20 group-hover:to-emerald-800/10 transition-colors border border-emerald-500/5 group-hover:border-emerald-500/15">
                  <f.icon size={24} className="text-emerald-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
