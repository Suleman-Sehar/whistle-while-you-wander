import Link from 'next/link'

const tiles = [
  {
    href: '/disney',
    label: 'Disney Vacations',
    subtitle: 'Land & Sea',
    emoji: '🏰',
    bg: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80',
  },
  {
    href: '/family-trips',
    label: 'Family Trips',
    subtitle: 'Make memories together',
    emoji: '👨‍👩‍👧‍👦',
    bg: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
  },
  {
    href: '/road-trips',
    label: 'Texas Road Trips',
    subtitle: 'Partnership with East Texas Van Rentals',
    emoji: '🚐',
    bg: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80',
  },
  {
    href: '/other-destinations',
    label: 'Other Destinations',
    subtitle: 'Beach · Mountain · City · Mix',
    emoji: '🌍',
    bg: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative flex items-center justify-center min-h-[90vh] overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(26,71,49,0.85) 0%, rgba(26,71,49,0.5) 60%, rgba(0,0,0,0.3) 100%)' }} />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p style={{ color: '#c9922a', fontFamily: 'Georgia, serif' }} className="italic text-lg mb-3 opacity-90">
            Your family travel experts
          </p>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-5xl md:text-7xl font-bold leading-tight mb-6 drop-shadow-2xl">
            Whistle While<br />
            <em style={{ color: '#c9922a' }}>You Wander</em>
          </h1>
          <p className="text-white opacity-80 text-lg md:text-xl max-w-lg mx-auto mb-10 leading-relaxed">
            We plan unforgettable family adventures — from Disney magic to open-road Texas escapes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" style={{ backgroundColor: '#c9922a' }} className="px-8 py-4 rounded-full text-white font-bold text-sm uppercase tracking-widest hover:opacity-90 transition shadow-xl">
              Start Planning
            </Link>
            <Link href="/about" className="px-8 py-4 rounded-full text-white font-bold text-sm uppercase tracking-widest border border-white/50 hover:bg-white/10 transition">
              About Us
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Tagline strip */}
      <div style={{ backgroundColor: '#1a4731' }} className="py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 text-sm" style={{ color: '#f5e6c8' }}>
          <span>📞 111.111.1111</span>
          <span>✉️ WhistleWhileYouWander@gmail.com</span>
          <span className="opacity-60">Serving families with love 🌿</span>
        </div>
      </div>

      {/* Destination tiles */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p style={{ color: '#c9922a', fontFamily: 'Georgia, serif' }} className="italic text-lg mb-2">Where would you like to go?</p>
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-4xl md:text-5xl font-bold">Explore Destinations</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiles.map((tile) => (
            <Link key={tile.href} href={tile.href}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              style={{ height: '360px' }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${tile.bg})` }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.85) 0%, transparent 55%)' }} />
              <div className="absolute bottom-0 left-0 p-6 z-10">
                <span className="text-3xl mb-2 block">{tile.emoji}</span>
                <h3 style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-2xl font-bold leading-tight">{tile.label}</h3>
                <p className="text-sm mt-1 opacity-80" style={{ color: '#f5e6c8' }}>{tile.subtitle}</p>
                <span style={{ color: '#c9922a' }} className="text-sm font-semibold mt-3 inline-block group-hover:translate-x-1 transition-transform">
                  Plan this trip →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section style={{ backgroundColor: '#f5e6c8' }} className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-3xl font-bold mb-10">Why travel with us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🗺️', title: 'Personal Touch', desc: 'Every trip planned with the care of a family adventure of our own.' },
              { icon: '💰', title: 'All Budgets', desc: 'Budget to luxury — we find the perfect trip for every family.' },
              { icon: '🤝', title: 'Trusted Partners', desc: 'Partnered with East Texas Van Rentals and vetted Disney resorts.' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#1a4731' }} className="py-16 text-center px-4">
        <p style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-3xl md:text-4xl font-bold mb-4">Ready to start your adventure?</p>
        <p className="text-white opacity-70 mb-8 max-w-md mx-auto">Let&apos;s plan the trip your family will talk about for years.</p>
        <Link href="/contact" style={{ backgroundColor: '#c9922a' }}
          className="inline-block px-10 py-4 rounded-full text-white font-bold text-sm uppercase tracking-widest hover:opacity-90 transition shadow-2xl">
          Contact Us
        </Link>
      </section>
    </div>
  )
}
