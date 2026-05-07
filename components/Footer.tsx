import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1a4731', color: '#f5e6c8' }} className="mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#c9922a' }} className="text-2xl font-bold mb-2">
              Whistle While You Wander
            </p>
            <p className="text-sm opacity-70 leading-relaxed">
              Family travel planning with heart — from Disney magic to open-road adventures.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-bold text-sm uppercase tracking-widest mb-4" style={{ color: '#c9922a' }}>Quick Links</p>
            <ul className="space-y-2 text-sm opacity-80">
              {[
                { href: '/disney', label: 'Disney Vacations' },
                { href: '/family-trips', label: 'Family Trips' },
                { href: '/road-trips', label: 'Texas Road Trips' },
                { href: '/other-destinations', label: 'Other Destinations' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact Us' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-amber-300 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-bold text-sm uppercase tracking-widest mb-4" style={{ color: '#c9922a' }}>Get In Touch</p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 opacity-80">
                <span>📞</span>
                <a href="tel:1111111111" className="hover:text-amber-300">111.111.1111</a>
              </li>
              <li className="flex items-center gap-2 opacity-80">
                <span>✉️</span>
                <a href="mailto:WhistleWhileYouWander@gmail.com" className="hover:text-amber-300 break-all">
                  WhistleWhileYouWander@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 mt-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: '#c9922a' }}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity font-bold text-sm"
                >
                  f
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: '#c9922a' }}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity text-sm"
                >
                  IG
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-green-700 text-center text-xs opacity-50">
          © {new Date().getFullYear()} Whistle While You Wander. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
