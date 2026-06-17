'use client'

import { useState } from 'react'
import { Camera, Award, Calendar, Mail, Instagram, Star, MapPin, Clock, ShieldCheck, HeartHandshake, CheckCircle2, X } from 'lucide-react'

interface Work {
  id: number
  category: string
  title: string
  image: string
  location: string
}

interface Package {
  name: string
  price: number
  features: string[]
  popular: boolean
}

export default function ProPortfolioPage() {
  const [selectedPackage, setSelectedPackage] = useState<string>('Premium')
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [bookingStep, setBookingStep] = useState<'form' | 'success'>('form')
  const [favorites, setFavorites] = useState<number[]>([1, 3])
  
  // Booking Form State
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [bookingDate, setBookingDate] = useState('')

  const works: Work[] = [
    { id: 1, category: 'Wedding', title: 'Johnson & Smith Ceremony', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80', location: 'Napa Valley, CA' },
    { id: 2, category: 'Portrait', title: 'Executive & Artist Profiles', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80', location: 'San Francisco, CA' },
    { id: 3, category: 'Commercial', title: 'Brand Campaign 2026', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&auto=format&fit=crop&q=80', location: 'Los Angeles, CA' },
    { id: 4, category: 'Event', title: 'Tech Innovation Summit', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80', location: 'San Jose, CA' },
    { id: 5, category: 'Wedding', title: 'Park & Lee Wedding', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&auto=format&fit=crop&q=80', location: 'Carmel, CA' },
    { id: 6, category: 'Fashion', title: 'Autumn/Winter Collection', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=80', location: 'New York, NY' },
  ]

  const packages: Package[] = [
    { name: 'Essential', price: 1500, features: ['4 hours coverage', '200+ edited photos', 'Online gallery', 'Print release'], popular: false },
    { name: 'Premium', price: 2800, features: ['8 hours coverage', '400+ edited photos', 'Engagement session', 'Album included', 'Online gallery'], popular: true },
    { name: 'Luxury', price: 4500, features: ['Full day coverage', '600+ edited photos', 'Two photographers', 'Fine art album', 'Drone coverage', 'Same-day preview'], popular: false },
  ]

  const handleToggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
  }

  const handleBookClick = () => {
    setShowBookingModal(true)
    setBookingStep('form')
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setBookingStep('success')
  }

  const handleCloseBooking = () => {
    setShowBookingModal(false)
    setClientName('')
    setClientEmail('')
    setBookingDate('')
  }

  return (
    <div className="min-h-screen bg-[#070709] text-gray-100 transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#070709]/85 backdrop-blur-md border-b border-gray-900/60 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#D4AF37] to-[#AA7C11] flex items-center justify-center shadow-lg shadow-yellow-600/10">
              <Camera className="text-black" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-white leading-none">James Mitchell</h1>
              <p className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest mt-1">Fine Art Photography</p>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-semibold text-gray-400">
            {['Portfolio', 'Services', 'Contact'].map((link) => (
              <button key={link} className="hover:text-white transition-colors">{link}</button>
            ))}
          </div>
          <button 
            onClick={handleBookClick}
            className="bg-[#D4AF37] text-black px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#AA7C11] active:scale-95 transition-all shadow-md shadow-yellow-600/10"
          >
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center py-12 space-y-4">
          <div className="inline-block bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/35 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            <Award size={14} className="inline mr-1" /> Award-Winning Photographer
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-white tracking-tight">
            Capturing Life's <br />
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] bg-clip-text text-transparent">Most Beautiful</span> <br />
            Moments
          </h2>
          <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
            Based in San Francisco ? Available for global assignments & destinations.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={16} className="text-[#D4AF37] fill-[#D4AF37]" />
              ))}
            </div>
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">4.9 ? 127 reviews</span>
          </div>
        </div>
      </section>

      {/* Works Portfolio */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto space-y-4">
          <h3 className="text-xl font-bold text-white">Recent Work Gallery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {works.map((work) => (
              <div 
                key={work.id} 
                className="group relative overflow-hidden rounded-3xl bg-[#121216] border border-gray-800/80 cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-64 w-full overflow-hidden bg-gray-900">
                  <img 
                    src={work.image} 
                    alt={work.title} 
                    className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
                      <div>
                        <span className="text-[10px] text-[#D4AF37] font-black uppercase tracking-wider block mb-1">
                          {work.category}
                        </span>
                        <h4 className="font-extrabold text-white text-base leading-tight">
                          {work.title}
                        </h4>
                        <div className="flex items-center gap-1 text-gray-400 text-xs mt-1.5 font-semibold">
                          <MapPin size={12} className="text-[#D4AF37]" />
                          <span>{work.location}</span>
                        </div>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation()
                          handleToggleFavorite(work.id)
                        }}
                        className="p-2.5 bg-white/95 rounded-full hover:scale-115 active:scale-90 transition-all shadow-md"
                      >
                        <Star 
                          size={16} 
                          className={`transition-colors ${
                            favorites.includes(work.id) ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-600'
                          }`} 
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="px-4 pb-16 bg-[#0B0B0E] border-t border-gray-900">
        <div className="max-w-6xl mx-auto py-12 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-white">Investment & Packages</h2>
            <p className="text-sm text-gray-400">Select a package below to view features and proceed to booking.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div 
                key={pkg.name} 
                onClick={() => setSelectedPackage(pkg.name)}
                className={`rounded-3xl p-6 cursor-pointer border transition-all duration-300 flex flex-col justify-between h-[450px] relative ${
                  selectedPackage === pkg.name 
                    ? 'bg-gradient-to-b from-[#1C1C24] to-[#121218] border-[#D4AF37] shadow-xl shadow-yellow-900/10' 
                    : 'bg-[#121216] border-gray-900 hover:scale-[1.02]'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                    {pkg.popular && (
                      <span className="bg-[#D4AF37] text-black text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-3xl font-black text-[#D4AF37]">${pkg.price.toLocaleString()}</p>
                  
                  <ul className="space-y-3 mt-6">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-400 font-semibold">
                        <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={(e) => {
                    e.stopPropagation()
                    handleBookClick()
                  }}
                  className={`w-full py-3.5 rounded-2xl font-bold transition-all shadow-md active:scale-95 mt-6 ${
                    selectedPackage === pkg.name 
                      ? 'bg-[#D4AF37] hover:bg-[#AA7C11] text-black shadow-yellow-600/10' 
                      : 'bg-[#1C1C24] hover:bg-gray-800 text-gray-300'
                  }`}
                >
                  Book {pkg.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050507] border-t border-gray-900 p-8 text-center text-xs text-gray-500">
        <p>? 2026 James Mitchell Photography. All Rights Reserved. Designed with Premium Gold & Dark Aesthetic.</p>
      </footer>

      {/* Interactive Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="bg-[#121216] border border-gray-850 rounded-3xl p-6 w-full max-w-md shadow-2xl relative space-y-4">
            <button 
              onClick={handleCloseBooking}
              className="absolute top-4 right-4 p-2 bg-gray-900 rounded-full text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>
            
            {bookingStep === 'form' ? (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-[#D4AF37] border-b border-gray-800 pb-3">
                  <Camera size={22} />
                  <h3 className="text-lg font-bold text-white">Book {selectedPackage} Package</h3>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      value={clientName}
                      onChange={e => setClientName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full p-3.5 rounded-xl bg-gray-900 border border-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email" 
                      value={clientEmail}
                      onChange={e => setClientEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full p-3.5 rounded-xl bg-gray-900 border border-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Preferred Date</label>
                    <input 
                      type="date" 
                      value={bookingDate}
                      onChange={e => setBookingDate(e.target.value)}
                      className="w-full p-3.5 rounded-xl bg-gray-900 border border-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] text-gray-300"
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#D4AF37] hover:bg-[#AA7C11] text-black font-bold py-4 rounded-xl transition-all shadow-md active:scale-95 mt-4"
                >
                  Send Booking Request
                </button>
              </form>
            ) : (
              <div className="text-center space-y-4 py-4">
                <div className="w-16 h-16 rounded-full bg-green-950/20 text-[#D4AF37] border border-yellow-900/30 flex items-center justify-center mx-auto">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="text-xl font-bold text-white">Booking Request Sent</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Thank you, <span className="font-bold text-white">{clientName}</span>. We have sent a confirmation email to <span className="font-bold text-white">{clientEmail}</span>. James will review the date <span className="font-bold text-white">{bookingDate}</span> and contact you shortly.
                </p>
                <button 
                  onClick={handleCloseBooking}
                  className="w-full bg-[#D4AF37] hover:bg-[#AA7C11] text-black font-bold py-3.5 rounded-2xl transition-all shadow-md active:scale-95"
                >
                  Return to Portfolio
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
