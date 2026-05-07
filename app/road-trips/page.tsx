'use client'
import { useState } from 'react'

const inputCls = 'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent transition placeholder-gray-400'
const labelCls = 'block text-sm font-semibold text-gray-700 mb-1.5'

const tripsData = [
  { id: 'A', name: 'East Texas Piney Woods', distance: '120 mi', duration: '2–3 days', highlights: 'Caddo Lake, Nacogdoches', difficulty: 'Easy', season: 'Spring / Fall' },
  { id: 'B', name: 'Hill Country Loop', distance: '280 mi', duration: '3–4 days', highlights: 'Fredericksburg, Enchanted Rock', difficulty: 'Easy', season: 'All Year' },
  { id: 'C', name: 'Big Bend Adventure', distance: '500 mi', duration: '5–6 days', highlights: 'Big Bend National Park, Marfa', difficulty: 'Moderate', season: 'Oct – Apr' },
  { id: 'D', name: 'Gulf Coast Getaway', distance: '350 mi', duration: '4–5 days', highlights: 'Galveston, Port Aransas', difficulty: 'Easy', season: 'Summer' },
  { id: 'E', name: 'Palo Duro Canyon', distance: '400 mi', duration: '3–4 days', highlights: 'Canyon, Amarillo', difficulty: 'Moderate', season: 'Spring / Fall' },
]

type SortKey = keyof (typeof tripsData)[0]

export default function RoadTripsPage() {
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const sorted = [...tripsData].sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey]
    return sortDir === 'asc'
      ? String(av).localeCompare(String(bv))
      : String(bv).localeCompare(String(av))
  })

  const SortBtn = ({ col }: { col: SortKey }) => (
    <button onClick={() => handleSort(col)} className="flex items-center gap-1 hover:opacity-80">
      {String(col).replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
      <span className="opacity-50 text-xs">{sortKey === col ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}</span>
    </button>
  )

  return (
    <div>
      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.9) 0%, rgba(0,0,0,0.2) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <span style={{ color: '#c9922a', fontFamily: 'Georgia, serif' }} className="italic text-base">In Partnership with East Texas Van Rentals</span>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-4xl md:text-6xl font-bold drop-shadow-lg mt-1">
            🚐 Texas Road Trips
          </h1>
          <p className="text-white opacity-80 mt-2 text-lg">Epic Texas adventures — van included.</p>
        </div>
      </section>

      {/* Partner callout */}
      <div style={{ backgroundColor: '#f5e6c8' }} className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center gap-4">
          <div style={{ backgroundColor: '#1a4731' }} className="p-3 rounded-xl">
            <span className="text-3xl">🚌</span>
          </div>
          <div>
            <p style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="font-bold text-lg">East Texas Van Rentals — Tyler, TX</p>
            <p className="text-sm text-gray-600">Our trusted partner for comfortable, spacious vans perfect for family road trips. Ask us about adding a van rental to your package!</p>
          </div>
        </div>
      </div>

      {/* Sortable table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8">
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-3xl font-bold mb-2">Available Road Trips</h2>
          <p className="text-gray-500 text-sm">Click column headers to sort. Pick your favorite, then fill out the form below.</p>
        </div>

        <div className="overflow-x-auto rounded-2xl shadow border border-gray-100">
          <table className="w-full text-sm bg-white">
            <thead style={{ backgroundColor: '#1a4731', color: '#f5e6c8' }}>
              <tr>
                {(['name', 'distance', 'duration', 'highlights', 'difficulty', 'season'] as SortKey[]).map(col => (
                  <th key={col} className="text-left px-5 py-4 font-semibold whitespace-nowrap">
                    <SortBtn col={col} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((trip, i) => (
                <tr key={trip.id} className={`border-t border-gray-100 hover:bg-green-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                  <td className="px-5 py-4 font-semibold" style={{ color: '#1a4731' }}>Trip {trip.id} — {trip.name}</td>
                  <td className="px-5 py-4 text-gray-600">{trip.distance}</td>
                  <td className="px-5 py-4 text-gray-600">{trip.duration}</td>
                  <td className="px-5 py-4 text-gray-600">{trip.highlights}</td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${trip.difficulty === 'Easy' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                      {trip.difficulty}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-600">{trip.season}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Form */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-2xl font-bold mb-2">Book a Road Trip</h2>
          <p className="text-gray-500 text-sm mb-6">Choose your trip and we&apos;ll handle the rest — including the van!</p>

          <form onSubmit={(e) => { e.preventDefault(); alert('Road trip request submitted! We\'ll be in touch soon.') }} className="grid grid-cols-1 gap-5">

            <div>
              <label className={labelCls}>Which Trip Are You Interested In?</label>
              <select className={inputCls} defaultValue="">
                <option value="" disabled>Select a trip</option>
                {tripsData.map(t => <option key={t.id}>Trip {t.id} — {t.name}</option>)}
              </select>
            </div>

            <div>
              <label className={labelCls}>How Many People in Your Party?</label>
              <select className={inputCls} defaultValue="">
                <option value="" disabled>Select number</option>
                {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelCls}>Do You Need a Van Rental?</label>
              <select className={inputCls} defaultValue="">
                <option value="" disabled>Select an option</option>
                <option>Yes — East Texas Van Rentals (Tyler, TX)</option>
                <option>No — I have my own vehicle</option>
                <option>Not sure yet</option>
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
              <label className={labelCls}>Additional Notes</label>
              <textarea className={inputCls} rows={4} placeholder="Any special accommodations, accessibility needs, or trip preferences..." />
            </div>

            <button type="submit" style={{ backgroundColor: '#1a4731' }}
              className="w-full py-3.5 rounded-xl text-white font-bold text-sm uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all mt-2">
              Book Road Trip →
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
