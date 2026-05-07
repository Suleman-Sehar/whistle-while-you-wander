export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=1400&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.9) 0%, rgba(0,0,0,0.2) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <span style={{ color: '#c9922a', fontFamily: 'Georgia, serif' }} className="italic text-base">The people behind the magic</span>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-4xl md:text-6xl font-bold drop-shadow-lg mt-1">
            About Us
          </h1>
        </div>
      </section>

      {/* Story section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p style={{ color: '#c9922a', fontFamily: 'Georgia, serif' }} className="italic text-lg mb-3">Our Story</p>
            <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              We&apos;re a family that lives <em>to travel.</em>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Whistle While You Wander was born out of our family&apos;s deep love for exploration. Over the years, we&apos;ve planned countless trips — Disney adventures, Texas road trips, beach getaways, and international escapes — and we learned that the planning is just as important as the journey.
              </p>
              <p>
                We started this business because we wanted to share that joy with other families. Every trip we plan is treated like our own — we put our hearts into the details, the logistics, and the little surprises that make a vacation truly magical.
              </p>
              <p>
                Whether you&apos;re looking for a budget-friendly weekend escape or a luxury once-in-a-lifetime experience, we&apos;re here to make it happen. No cookie-cutter packages — just personalized travel crafted for your family.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80',
              'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&q=80',
              'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=400&q=80',
              'https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=400&q=80',
            ].map((src, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow" style={{ height: '160px' }}>
                <img src={src} alt="Family travel" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ backgroundColor: '#f5e6c8' }} className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-3xl font-bold">What We Believe In</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '💛', title: 'Family First', desc: 'Every decision we make has families — and the joy they deserve — at the center.' },
              { icon: '🌿', title: 'Real Experiences', desc: 'We plan trips we\'d take ourselves. Genuine, immersive, memorable.' },
              { icon: '💼', title: 'All Budgets', desc: 'Incredible travel shouldn\'t be limited to big budgets. We make magic on any spend.' },
              { icon: '🤝', title: 'Trustworthy Partners', desc: 'We only work with partners we trust — like East Texas Van Rentals — for every trip.' },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 shadow-sm text-center hover:shadow-md transition-shadow">
                <span className="text-3xl mb-3 block">{v.icon}</span>
                <h3 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#1a4731' }} className="py-14 text-center px-4">
        <p style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-3xl font-bold mb-4">Ready to travel with us?</p>
        <p className="text-white opacity-70 mb-8">We&apos;d love to plan your next adventure.</p>
        <a href="/contact" style={{ backgroundColor: '#c9922a' }}
          className="inline-block px-10 py-4 rounded-full text-white font-bold text-sm uppercase tracking-widest hover:opacity-90 transition">
          Get In Touch →
        </a>
      </section>
    </div>
  )
}
