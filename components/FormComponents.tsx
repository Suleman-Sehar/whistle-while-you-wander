'use client'
import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

const inputBase =
  'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition placeholder-gray-400'

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={inputBase} {...props} />
}

export function Select({
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) {
  return (
    <select className={`${inputBase} cursor-pointer`} {...props}>
      {children}
    </select>
  )
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${inputBase} resize-none`} {...props} />
}

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
      {children}
    </label>
  )
}

export function FormGroup({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-1">{children}</div>
}

export function SubmitButton({ label = 'Send Request' }: { label?: string }) {
  return (
    <button
      type="submit"
      style={{ backgroundColor: '#1a4731' }}
      className="w-full py-3.5 rounded-lg text-white font-semibold text-sm tracking-wide hover:opacity-90 active:scale-95 transition-all mt-2"
    >
      {label} →
    </button>
  )
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#1a4731' }}
      className="text-3xl md:text-4xl font-bold mb-2"
    >
      {children}
    </h2>
  )
}

export function PageHero({
  title,
  subtitle,
  image,
}: {
  title: string
  subtitle?: string
  image: string
}) {
  return (
    <section
      className="relative h-64 md:h-80 flex items-end"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)' }} />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
        <h1
          style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#f5e6c8' }}
          className="text-4xl md:text-5xl font-bold drop-shadow-lg"
        >
          {title}
        </h1>
        {subtitle && <p className="text-white opacity-80 mt-2 text-lg">{subtitle}</p>}
      </div>
    </section>
  )
}
