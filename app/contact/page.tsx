'use client'

const inputCls = 'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent transition placeholder-gray-400'
const labelCls = 'block text-sm font-semibold text-gray-700 mb-1.5'

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-end"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=1400&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,71,49,0.9) 0%, rgba(0,0,0,0.3) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#f5e6c8' }} className="text-4xl md:text-6xl font-bold drop-shadow-lg">
            Contact Us
          </h1>
          <p className="text-white opacity-80 mt-2 text-lg">We&apos;d love to hear from you — let&apos;s start planning!</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Contact info sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-2xl font-bold mb-4">Get In Touch</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Have questions, want to start planning, or just want to say hello? Reach out through any of the channels below — we typically respond within 24 hours.
              </p>
            </div>

            {[
              {
                icon: '📞',
                label: 'Phone',
                value: '111.111.1111',
                href: 'tel:1111111111',
              },
              {
                icon: '✉️',
                label: 'Email',
                value: 'WhistleWhileYouWander@gmail.com',
                href: 'mailto:WhistleWhileYouWander@gmail.com',
              },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div style={{ backgroundColor: '#f5e6c8' }} className="w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-0.5">{item.label}</p>
                  <a href={item.href} style={{ color: '#1a4731' }} className="text-sm font-medium hover:underline break-all">
                    {item.value}
                  </a>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Follow Us</p>
              <div className="flex gap-3">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                  style={{ backgroundColor: '#1a4731' }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-80 transition">
                  <span className="font-bold">f</span> Facebook
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                  style={{ backgroundColor: '#c9922a' }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-80 transition">
                  📷 Instagram
                </a>
              </div>
            </div>

            {/* Business hours hint */}
            <div style={{ backgroundColor: '#f5e6c8' }} className="rounded-2xl p-5">
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#1a4731' }}>Response Time</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                We typically respond within <strong>24 hours</strong>. For urgent matters, please call us directly.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
              <h2 style={{ fontFamily: 'Georgia, serif', color: '#1a4731' }} className="text-2xl font-bold mb-2">Send Us a Message</h2>
              <p className="text-gray-500 text-sm mb-6">Fill out the form and we&apos;ll get back to you as soon as possible.</p>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  alert('Message sent! We\'ll be in touch within 24 hours.')
                }}
                className="grid grid-cols-1 gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>First Name *</label>
                    <input type="text" required className={inputCls} placeholder="Jane" />
                  </div>
                  <div>
                    <label className={labelCls}>Last Name *</label>
                    <input type="text" required className={inputCls} placeholder="Smith" />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Email Address *</label>
                  <input type="email" required className={inputCls} placeholder="jane@example.com" />
                </div>

                <div>
                  <label className={labelCls}>Phone Number</label>
                  <input type="tel" className={inputCls} placeholder="555.555.5555" />
                </div>

                <div>
                  <label className={labelCls}>What can we help you with?</label>
                  <select className={inputCls} defaultValue="">
                    <option value="" disabled>Select a topic (optional)</option>
                    <option>Disney Vacation — World / Land</option>
                    <option>Disney Cruise</option>
                    <option>Family Trip</option>
                    <option>Texas Road Trip</option>
                    <option>Other Destination</option>
                    <option>General Question</option>
                  </select>
                </div>

                <div>
                  <label className={labelCls}>Message *</label>
                  <textarea
                    required
                    className={inputCls}
                    rows={5}
                    placeholder="Tell us anything you'd like us to know — destination ideas, travel dates, group size, budget range, or just say hi!"
                  />
                </div>

                <button type="submit" style={{ backgroundColor: '#1a4731' }}
                  className="w-full py-4 rounded-xl text-white font-bold text-sm uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
