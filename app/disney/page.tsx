'use client'
import { useState } from 'react'

const inputCls = 'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent transition placeholder-gray-400'
const labelCls = 'block text-sm font-semibold text-gray-700 mb-1.5'

function SubmitBtn({ label }: { label: string }) {
  return (
    <button type="submit" style={{ backgroundColor: '#1a4731' }}
      className="w-full py-3.5 rounded-xl text-white font-bold text-sm uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all mt-2">
      {label} →
    </button>
  )
}

export default function DisneyPage() {
  const [tab, setTab] = useState<'world' | 'cruise'>('world')

  return (
    <div>
      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=1400&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.9) 0%, rgba(0,0,0,0.2) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <span style={{ color: '#c9922a', fontFamily: 'Georgia, serif' }} className="italic text-base">Land & Sea</span>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-4xl md:text-6xl font-bold drop-shadow-lg mt-1">
            🏰 Disney Vacations
          </h1>
          <p className="text-white opacity-80 mt-2 text-lg">The most magical trips — tailored just for your family.</p>
        </div>
      </section>

      {/* Gallery strip */}
      <div className="grid grid-cols-3 gap-1 md:gap-2 max-w-7xl mx-auto px-4 py-6">
        {[
          'https://images.unsplash.com/photo-1541832676-9b763b0dc5c7?w=600&q=80',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
          'https://images.unsplash.com/photo-1473091534298-04dcbce3278c?w=600&q=80',
        ].map((src, i) => (
          <div key={i} className="relative rounded-xl overflow-hidden" style={{ height: '140px' }}>
            <img src={src} alt="Disney" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        ))}
      </div>

      {/* Forms */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        <div className="text-center mb-8">
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-3xl font-bold mb-2">Plan Your Disney Trip</h2>
          <p className="text-gray-500 text-sm">Fill out the form below and we&apos;ll build your perfect itinerary.</p>
        </div>

        {/* Tab switcher */}
        <div className="flex rounded-xl overflow-hidden border border-gray-200 mb-8 shadow-sm">
          {(['world', 'cruise'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="flex-1 py-3.5 text-sm font-semibold transition-all"
              style={{
                backgroundColor: tab === t ? '#1a4731' : 'white',
                color: tab === t ? '#f5e6c8' : '#374151',
              }}>
              {t === 'world' ? '🏰 Disney World / Disneyland' : '🚢 Disney Cruise'}
            </button>
          ))}
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
          {tab === 'world' ? (
            <form onSubmit={(e) => { e.preventDefault(); alert('Request submitted! We\'ll be in touch soon.') }} className="grid grid-cols-1 gap-5">
              <h3 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-xl font-bold">Disney World / Disneyland</h3>

              <div>
                <label className={labelCls}>How Many People? (1–20)</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select number of guests</option>
                  {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Start Date</label>
                  <input type="date" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>End Date</label>
                  <input type="date" className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>How Many Days at the Parks? (1–10)</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select park days</option>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'day' : 'days'}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Preferred Resort #1</label>
                  <select className={inputCls} defaultValue="">
                    <option value="" disabled>Select resort</option>
                    <option>Animal Kingdom Lodge</option>
                    <option>Bay Lake Tower</option>
                    <option>Grand Floridian</option>
                    <option>No Preference</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Preferred Resort #2</label>
                  <select className={inputCls} defaultValue="">
                    <option value="" disabled>Select resort</option>
                    <option>Animal Kingdom Lodge</option>
                    <option>Bay Lake Tower</option>
                    <option>Grand Floridian</option>
                    <option>No Preference</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelCls}>Trip Style</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select your style</option>
                  <option>Budget</option>
                  <option>Moderate</option>
                  <option>Luxury</option>
                </select>
              </div>

              <div>
                <label className={labelCls}>Additional Notes</label>
                <textarea className={inputCls} rows={4} placeholder="Any special requests, accessibility needs, or things we should know..." />
              </div>

              <SubmitBtn label="Submit Disney World Request" />
            </form>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); alert('Cruise request submitted! We\'ll be in touch soon.') }} className="grid grid-cols-1 gap-5">
              <h3 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-xl font-bold">Disney Cruise</h3>

              <div>
                <label className={labelCls}>How Many People? (1–20)</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select number of guests</option>
                  {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelCls}>Preferred Travel Months</label>
                <select className={inputCls} multiple defaultValue={[]}>
                  {['January','February','March','April','May','June','July','August','September','October','November','December'].map(m => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400 mt-1">Hold Ctrl/Cmd to select multiple months</p>
              </div>

              <div>
                <label className={labelCls}>How Many Cruise Nights?</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select duration</option>
                  {['2–3 nights', '4–5 nights', '6–7 nights', '8–10 nights', '11+ nights'].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label className={labelCls}>Preferred Cruise Ship</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select ship (optional)</option>
                  <option>Disney Magic</option>
                  <option>Disney Wonder</option>
                  <option>Disney Dream</option>
                  <option>Disney Fantasy</option>
                  <option>Disney Wish</option>
                  <option>No Preference</option>
                </select>
              </div>

              <div>
                <label className={labelCls}>Trip Style</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select your style</option>
                  <option>Budget</option>
                  <option>Moderate</option>
                  <option>Luxury</option>
                </select>
              </div>

              <div>
                <label className={labelCls}>Additional Notes</label>
                <textarea className={inputCls} rows={4} placeholder="Any special requests, dietary needs, or things we should know..." />
              </div>

              <SubmitBtn label="Submit Cruise Request" />
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
