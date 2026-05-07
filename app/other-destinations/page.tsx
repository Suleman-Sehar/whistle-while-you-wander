'use client'

const inputCls = 'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent transition placeholder-gray-400'
const labelCls = 'block text-sm font-semibold text-gray-700 mb-1.5'

const photos = [
  { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80', label: '🏖️ Beach' },
  { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80', label: '⛰️ Mountain' },
  { src: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80', label: '🏙️ City' },
  { src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80', label: '🗺️ Mix' },
]

export default function OtherDestinationsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1400&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.9) 0%, rgba(0,0,0,0.2) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <span style={{ color: '#c9922a', fontFamily: 'Georgia, serif' }} className="italic text-base">The world is wide</span>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-4xl md:text-6xl font-bold drop-shadow-lg mt-1">
            🌍 Other Destinations
          </h1>
          <p className="text-white opacity-80 mt-2 text-lg">Beach, mountain, city or a mix — we plan it all.</p>
        </div>
      </section>

      {/* Photo grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-3xl font-bold mb-2">Trip Styles We Love</h2>
          <p className="text-gray-500 text-sm">Whatever calls to you — we&apos;ll make it happen.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {photos.map((photo) => (
            <div key={photo.label} className="group relative rounded-2xl overflow-hidden shadow-md" style={{ height: '240px' }}>
              <img src={photo.src} alt={photo.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.7) 0%, transparent 50%)' }} />
              <div className="absolute bottom-0 left-0 p-4 z-10">
                <p style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="font-bold text-lg">{photo.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
            <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-2xl font-bold mb-2">Request a Custom Destination</h2>
            <p className="text-gray-500 text-sm mb-6">Tell us where your heart wants to go and we&apos;ll build the perfect itinerary.</p>

            <form onSubmit={(e) => { e.preventDefault(); alert('Destination request submitted! We\'ll be in touch soon.') }} className="grid grid-cols-1 gap-5">

              <div>
                <label className={labelCls}>What Type of Trip?</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select trip type</option>
                  <option>Beach</option>
                  <option>Mountain</option>
                  <option>City</option>
                  <option>Mix of everything</option>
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
                <label className={labelCls}>How Many People in Your Party?</label>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled>Select number</option>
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
                <label className={labelCls}>Tell Us More</label>
                <textarea className={inputCls} rows={5} placeholder="Dream destinations, bucket list items, past trips you loved, what you're looking for this time..." />
              </div>

              <button type="submit" style={{ backgroundColor: '#1a4731' }}
                className="w-full py-3.5 rounded-xl text-white font-bold text-sm uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all mt-2">
                Submit Destination Request →
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
