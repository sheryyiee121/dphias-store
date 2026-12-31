import { Monitor, Download, Key, PlayCircle } from 'lucide-react'

export default function Setup() {
    const steps = [
        {
            title: "1. Check your device",
            desc: "Confirm your Fire TV Stick model, internet connection and the app requirements before you begin.",
            icon: Monitor
        },
        {
            title: "2. Choose a compatible player",
            desc: "Install a compatible IPTV player from the official app store where available. If an app requires another installation method, follow its publisher's current instructions and only use a source you trust.",
            icon: Download
        },
        {
            title: "3. Add your service details",
            desc: "Use the login details supplied for your chosen package. Check the player’s instructions for the correct playlist or account format.",
            icon: Key
        },
        {
            title: "4. Sign in and test",
            desc: "Open the player, enter the supplied details and test playback. Available channels and picture quality depend on your package, device, app and connection.",
            icon: PlayCircle
        }
    ]

    return (
        <section id="setup" className="relative py-28 bg-[#0a0a0a] overflow-hidden min-h-[70vh]">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[120px]" />

            <div className="relative w-full max-w-4xl mx-auto px-6 sm:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                        <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">Installation</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-black text-white mb-5">
                        Quick <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-lime-400">Setup Guide</span>
                    </h1>
                    <p className="text-gray-500 text-lg">Use these four steps to prepare a compatible Fire TV Stick and add your package details.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    {steps.map((step, i) => (
                        <div key={i} className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all duration-300 relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-emerald-500 to-lime-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6">
                                <step.icon size={24} className="text-emerald-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
