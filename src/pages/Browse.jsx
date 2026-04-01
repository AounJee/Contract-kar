import React from 'react';
import { Link } from 'react-router-dom';
import { Construction, Droplets, Zap, Paintbrush, Hammer, Eraser, MapPin, Search, Star, Verified, Heart } from 'lucide-react';

const Browse = () => {
  const categories = [
    { icon: Construction, label: 'Construction', urdu: 'Mistri / مستری' },
    { icon: Droplets, label: 'Plumbing', urdu: 'Plumber / پلمبر' },
    { icon: Zap, label: 'Electrical', urdu: 'Bijli / بجلی' },
    { icon: Paintbrush, label: 'Painting', urdu: 'Rang / رنگ ساز' },
    { icon: Hammer, label: 'Carpentry', urdu: 'Tarkhan / ترکھان' },
    { icon: Eraser, label: 'Cleaning', urdu: 'Safai / صفائی' },
  ];

  const workers = [
    {
      id: 1,
      name: 'Ahmed Riaz',
      title: 'Master Electrician',
      rating: 4.9,
      price: '1,200',
      verified: true,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAheXXVGcR7JroSug5hemLfxNEfZlGF4XQpw1FQN4e_3-ZahwbYPgdBn973I9TwMADA5hpHbevsqOX3_LmbaQ7F62c55bchpCxk3CZlJ_73pQce1tcF5fpG_DbcdVkLETz-ShxYv9qDkHsnGIYlJ7V5epXJ-NozN5J5pfBqQfo6vpwytYV8BFJKthBH6iqoddmr0W1JabJRRfW_-3GVcdDBt4zbISWbyJ08BHAQpRGO2ji5eifOgg9eBIcwV1GfVl_2PNMIzt_B7kA',
      skills: ['Switch Fix', 'Rewiring', 'UPS Setup']
    },
    {
      id: 2,
      name: 'Usman Ghani',
      title: 'Cabinet Specialist',
      rating: 4.8,
      price: '1,500',
      verified: true,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApPoheauU-k1loXVE897x0abi1PE_YAwJqPFFy6rotqpRhdIlvrZWQ_rTLm15nOy0j0ZC-xSnx_CxihcCBtLHBoCH0-UKk2Z_xZQyppQGl3HlNgQoSlBDHzJjmXrQoM54iz8xU__o-j8K5nxPLNM_mV3Bi7GPIIoTD1K0x1jvBUSK9mLBSx3gk6Z7AClwKEM5M0Ciqtunr2b99k3rylEfvt7fLLAYclkpq1BCKLUznGBbdC0EHkedLClyrWrxPD1rASBsP9G-HOvI',
      skills: ['Polishing', 'Repair', 'Custom Work']
    },
    {
      id: 3,
      name: 'Zahid Khan',
      title: 'Professional Painter',
      rating: 4.7,
      price: '800',
      verified: false,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7dH2zVjqAJOaqq-lHx2IUCily0jGr5qeueoC-fYCuPlO-FtbjwyEBNyjkFCyOfMPyKrwn_nLL63xcEpujOaqzMMdFA0ONvd4pgCzeiktB_utOW8eb68pQPAkNW51EPaHJ6XeS5lnVCV9xvV98vH0A4InmFzWWfxVE-cVcIpqVqBKzm-4fOYzcTfR26m-b5Cibo3zLb28cbca9TEOEGecCaZTgrSJSRPXRePvcHsZrlIkt3kaUqOewDuLEH_8GAO8N0opgKgHSHpI',
      skills: ['Interior', 'Wall Putty', 'Texture']
    }
  ];

  return (
    <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
      {/* Hero Search & Urdu Accent */}
      <section className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-left">
          <h1 className="font-headline italic text-4xl md:text-6xl text-primary tracking-tight mb-2 text-left">Find the Perfect Artisan</h1>
          <p className="text-stone-500 font-medium">Quality service providers for every household need.</p>
        </div>
        <div className="urdu-text text-[#D4881E] text-3xl leading-relaxed text-right">
          کام ڈھونڈو۔ کام دو۔
        </div>
      </section>

      {/* Category Bento Grid */}
      <section className="mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <button key={i} className="group flex flex-col items-center justify-center p-6 bg-surface-container-lowest rounded-xl hover:shadow-xl hover:shadow-secondary/5 transition-all duration-500 border border-transparent hover:border-secondary/20">
                <div className="w-16 h-16 bg-surface-container-low rounded-full flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                  <Icon size={32} />
                </div>
                <span className="font-bold text-sm text-on-surface">{cat.label}</span>
                <span className="urdu-text text-sm text-secondary-container mt-1">{cat.urdu}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="mb-12">
        <div className="bg-surface-container-low rounded-lg p-6 flex flex-col lg:flex-row items-center gap-6">
          <div className="relative w-full lg:w-1/3">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            <input 
              className="w-full bg-surface-container-lowest border-none rounded-full py-4 pl-12 pr-6 focus:ring-2 focus:ring-primary/20 font-headline italic" 
              placeholder="Select City (e.g. Lahore)" 
              type="text"
            />
          </div>
          <div className="relative w-full lg:w-1/3">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            <input 
              className="w-full bg-surface-container-lowest border-none rounded-full py-4 pl-12 pr-6 focus:ring-2 focus:ring-primary/20 font-headline italic" 
              placeholder="Find a plumber, mason..." 
              type="text"
            />
          </div>
          <div className="w-full lg:w-1/3 px-4">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-stone-500">Price Range</span>
              <span className="text-xs font-bold text-primary">Rs. 500 - 5000+</span>
            </div>
            <input className="w-full h-2 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-primary" type="range"/>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-left">Available Professionals <span className="text-secondary ml-2">(124)</span></h2>
          <div className="flex items-center gap-2 text-sm font-bold text-stone-500 uppercase tracking-widest">
            Sort by: <span className="text-primary flex items-center cursor-pointer">Top Rated <span className="material-symbols-outlined text-sm ml-1">expand_more</span></span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workers.map((worker) => (
            <div key={worker.id} className="bg-surface-container-lowest rounded-xl overflow-hidden group hover:shadow-2xl hover:shadow-stone-900/5 transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={worker.image} alt={worker.name} />
                {worker.verified && (
                  <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                    <Verified size={12} /> Verified
                  </div>
                )}
                <div className="absolute bottom-4 right-4 bg-secondary text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Rs. {worker.price}/hr
                </div>
              </div>
              <div className="p-6 text-left">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-on-surface">{worker.name}</h3>
                    <p className="text-sm text-stone-500 flex items-center gap-1">
                      <Construction className="w-4 h-4 text-primary" /> {worker.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-surface-container-low px-2 py-1 rounded-lg">
                    <Star className="text-secondary w-4 h-4 fill-secondary" />
                    <span className="text-sm font-bold">{worker.rating}</span>
                  </div>
                </div>
                <div className="flex gap-2 mb-6 flex-wrap">
                  {worker.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-surface-container-low rounded-full text-[10px] font-medium text-stone-600">{skill}</span>
                  ))}
                </div>
                <Link 
                  to={`/worker/${worker.id}`} 
                  className="block w-full py-4 bg-primary text-white rounded-full font-bold text-sm text-center hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95 duration-150"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Browse;
