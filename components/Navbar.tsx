'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/disney', label: 'Disney Vacations' },
  { href: '/family-trips', label: 'Family Trips' },
  { href: '/road-trips', label: 'Road Trips' },
  { href: '/other-destinations', label: 'Other Destinations' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav style={{ backgroundColor: '#1a4731' }} className="sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              style={{ backgroundColor: '#c9922a' }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xl font-bold group-hover:scale-105 transition-transform"
            >
              ✦
            </div>
            <div className="leading-tight">
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#f5e6c8' }} className="text-sm font-bold tracking-wide">
                Whistle While
              </p>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#c9922a' }} className="text-xs italic">
                You Wander
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: pathname === link.href ? '#c9922a' : '#f5e6c8',
                  borderBottom: pathname === link.href ? '2px solid #c9922a' : '2px solid transparent',
                }}
                className="px-3 py-2 text-sm font-medium hover:text-amber-300 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white p-2 rounded focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ backgroundColor: '#163d29' }} className="lg:hidden border-t border-green-800">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ color: pathname === link.href ? '#c9922a' : '#f5e6c8' }}
              className="block px-6 py-3 text-sm font-medium border-b border-green-800 hover:bg-green-900"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
