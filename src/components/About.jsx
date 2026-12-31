export default function About() {
  return (
    <main className="relative bg-[#0a0a0a] pt-32 pb-24">
      <article className="max-w-3xl mx-auto px-6 sm:px-8">
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-3 leading-tight">About SofiaPro</h1>
        <p className="text-gray-500 text-sm mb-10">Streaming packages for Fire TV Stick, Sky Glass and compatible Smart TVs</p>

        <div className="space-y-6 text-gray-300 text-base leading-relaxed">
          <p>
            SofiaPro lists prepaid IPTV packages for viewers in the United Kingdom. The packages are intended for compatible devices customers may already own, including Amazon Fire TV Stick, Fire TV Stick 4K, Sky Glass and selected Smart TVs.
          </p>
          <p>
            Plan terms, prices and listed device limits are on the{' '}
            <a href="/pricing" className="text-emerald-400 hover:underline">pricing page</a>
            . The{' '}
            <a href="/setup" className="text-emerald-400 hover:underline">setup guide</a>
            {' '}covers general setup steps. Orders and questions are handled through WhatsApp and email rather than an automated checkout.
          </p>
          <p>
            For help, use the{' '}
            <a href="/contact" className="text-emerald-400 hover:underline">contact form</a>
            , WhatsApp or phone on{' '}
            <a href="tel:+447307389955" className="text-emerald-400 hover:underline">+44 7307 389955</a>
            , or email{' '}
            <a href="mailto:luxetrade4@gmail.com" className="text-emerald-400 hover:underline">luxetrade4@gmail.com</a>
            .
          </p>
          <p>
            Refund requests and the applicable process are described in our{' '}
            <a href="/refund-policy" className="text-emerald-400 hover:underline">terms and refund policy</a>
            . How we handle personal data is in our{' '}
            <a href="/privacy" className="text-emerald-400 hover:underline">privacy policy</a>
            .
          </p>
        </div>
      </article>
    </main>
  )
}
