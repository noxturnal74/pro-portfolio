import { Camera, Award, Calendar, Mail, Instagram, Star, MapPin, Clock } from 'lucide-react'

export default function ProPortfolioPage() {
  const works = [
    { id: 1, category: 'Wedding', title: 'Johnson & Smith Wedding', emoji: '💍', location: 'Napa Valley, CA' },
    { id: 2, category: 'Portrait', title: 'Executive Portraits', emoji: '🎭', location: 'San Francisco, CA' },
    { id: 3, category: 'Commercial', title: 'Brand Campaign 2024', emoji: '✨', location: 'Los Angeles, CA' },
    { id: 4, category: 'Event', title: 'Tech Summit 2024', emoji: '🎪', location: 'San Jose, CA' },
    { id: 5, category: 'Wedding', title: 'Park & Lee Ceremony', emoji: '🌸', location: 'Carmel, CA' },
    { id: 6, category: 'Fashion', title: 'Spring Collection', emoji: '👗', location: 'New York, NY' },
  ]

  const packages = [
    { name: 'Essential', price: 1500, features: ['4 hours coverage', '200+ edited photos', 'Online gallery', 'Print release'], popular: false },
    { name: 'Premium', price: 2800, features: ['8 hours coverage', '400+ edited photos', 'Engagement session', 'Album included', 'Online gallery'], popular: true },
    { name: 'Luxury', price: 4500, features: ['Full day coverage', '600+ edited photos', 'Two photographers', 'Fine art album', 'Drone coverage', 'Same-day preview'], popular: false },
  ]

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-sm border-b border-gray-800 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Camera className="text-[#D4AF37]" size={28} />
            <div>
              <h1 className="text-lg font-bold">James Mitchell</h1>
              <p className="text-xs text-gray-400">Fine Art Photographer</p>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm text-gray-400">
            {['Portfolio', 'About', 'Services', 'Contact'].map((link) => (
              <button key={link} className="hover:text-white transition-colors">{link}</button>
            ))}
          </div>
          <button className="bg-[#D4AF37] text-black px-4 py-2 rounded-xl text-sm font-bold hover:bg-[#C4A027] transition-colors">Book Now</button>
        </div>
      </nav>

      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center py-16">
          <div className="inline-block bg-[#D4AF37]/20 text-[#D4AF37] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Award size={14} className="inline mr-1" /> Award-Winning Photographer
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Capturing Life's<br /><span className="text-[#D4AF37]">Most Beautiful</span><br />Moments
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">Based in San Francisco · Available Worldwide</p>
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-[#D4AF37] fill-[#D4AF37]" />)}
            </div>
            <span className="text-gray-400 text-sm">4.9 · 127 reviews</span>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {works.map((work) => (
              <div key={work.id} className="group relative overflow-hidden rounded-2xl bg-[#1A1A1A] cursor-pointer">
                <div className="h-52 flex items-center justify-center text-7xl bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] group-hover:scale-105 transition-transform duration-500">
                  {work.emoji}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4">
                    <p className="text-xs text-[#D4AF37] font-medium">{work.category}</p>
                    <h4 className="font-bold text-white">{work.title}</h4>
                    <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
                      <MapPin size={10} />{work.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 bg-[#111111]">
        <div className="max-w-6xl mx-auto py-12">
          <h2 className="text-3xl font-bold text-center mb-12">Photography Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`rounded-2xl p-6 ${pkg.popular ? 'bg-[#D4AF37] text-black' : 'bg-[#1A1A1A] text-white border border-gray-800'}`}>
                {pkg.popular && <div className="text-center text-xs font-bold mb-4 opacity-80">MOST POPULAR</div>}
                <h3 className={`text-xl font-bold mb-2 ${pkg.popular ? 'text-black' : 'text-white'}`}>{pkg.name}</h3>
                <p className={`text-3xl font-bold mb-6 ${pkg.popular ? 'text-black' : 'text-[#D4AF37]'}`}>${pkg.price.toLocaleString()}</p>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${pkg.popular ? 'text-black/80' : 'text-gray-400'}`}>
                      <span className="text-xs">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-xl font-bold transition-colors ${pkg.popular ? 'bg-black text-[#D4AF37] hover:bg-gray-900' : 'bg-[#D4AF37] text-black hover:bg-[#C4A027]'}`}>
                  Book This Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 p-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>© 2024 James Mitchell Photography</p>
          <div className="flex gap-4">
            <button className="flex items-center gap-1 hover:text-white transition-colors"><Mail size={16} /> Email</button>
            <button className="flex items-center gap-1 hover:text-white transition-colors"><Instagram size={16} /> Instagram</button>
            <button className="flex items-center gap-1 hover:text-white transition-colors"><Calendar size={16} /> Book</button>
          </div>
        </div>
      </footer>
    </div>
  )
}