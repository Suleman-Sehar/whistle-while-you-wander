'use client'

const inputCls = 'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent transition placeholder-gray-400'
const labelCls = 'block text-sm font-semibold text-gray-700 mb-1.5'

const tripPhotos = [
  { src: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&q=80', caption: 'Trip A — Mountain Escape' },
  { src: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=600&q=80', caption: 'Trip B — Beach Paradise' },
  { src: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=600&q=80', caption: 'Family Moments' },
  { src: 'https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=600&q=80', caption: 'Adventures Together' },
]

export default function FamilyTripsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1511895426328-dc8714191011?w=1400&q=80)', backgroundSize: 'cover', backgroundPosition: 'center top' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.9) 0%, rgba(0,0,0,0.2) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <span style={{ color: '#c9922a', fontFamily: 'Georgia, serif' }} className="italic text-base">Our Family Adventures</span>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-4xl md:text-6xl font-bold drop-shadow-lg mt-1">
            👨‍👩‍👧‍👦 Family Trips
          </h1>
          <p className="text-white opacity-80 mt-2 text-lg">Real trips, real memories — now available for your family.</p>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-3xl font-bold mb-2">Trips We&apos;ve Taken</h2>
          <p className="text-gray-500 text-sm">Browse through our family adventures — then let us plan yours.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tripPhotos.map((photo, i) => (
            <div key={i} className="group relative rounded-2xl overflow-hidden shadow" style={{ height: '220px' }}>
              <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white text-sm font-semibold p-4">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-2xl font-bold mb-2">Request a Family Trip</h2>
          <p className="text-gray-500 text-sm mb-6">Tell us about your family and we&apos;ll match you with the perfect adventure.</p>

          <form onSubmit={(e) => { e.preventDefault(); alert('Family trip request submitted! We\'ll be in touch soon.') }} className="grid grid-cols-1 gap-5">

            <div>
              <label className={labelCls}>Which Trip Are You Interested In?</label>
              <select className={inputCls} defaultValue="">
                <option value="" disabled>Select a trip</option>
                <option>Trip A — Mountain Escape</option>
                <option>Trip B — Beach Paradise</option>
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
              <textarea className={inputCls} rows={4} placeholder="Tell us about your family, kids' ages, any special interests or requirements..." />
            </div>

            <button type="submit" style={{ backgroundColor: '#1a4731' }}
              className="w-full py-3.5 rounded-xl text-white font-bold text-sm uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all mt-2">
              Submit Trip Request →
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
