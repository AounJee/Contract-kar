import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Verified, MapPin, History, Construction, Paintbrush, Grid, Phone, MessageSquare, CheckCircle } from 'lucide-react';

const WorkerProfile = () => {
  const { id } = useParams();

  // Mock data for the worker
  const worker = {
    name: 'Irfan Ahmed',
    urduTitle: 'پیشہ ورانہ مستری اور گھر کی تعمیر',
    category: 'Mistri (Mason)',
    rating: 4.9,
    reviews: 124,
    location: 'Gulberg, Lahore',
    experience: '12 Years Exp.',
    verified: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDqO12oN-cDyIA166E-i8KiRTNKdfEG7Eceo7u2TsT3kgKdX7InQ2pEETnsqmmzR7yh9a1YrnlPbbcjFA_WCSRKvU3cIyMZMQIuedJt1EZOpxVe2HOkmAK7HHZNZWiuDHQl6IuFLvuD7Hr0Sf0K3GcAdST5yIsVmxyY5KMZlxzIZfwJmgwBse76XjmxYDvsFx0ihRa3usZ6wHOwtYh6NCXVgjUS0v0t573KjU1uipiDxXs6g_b99e7L1NGzmIPYvDcvWEkfe9DHJM',
    skills: [
      { name: 'Masonry', icon: Construction },
      { name: 'Plastering', icon: Paintbrush },
      { name: 'Tiling', icon: Grid },
    ],
    portfolio: [
      { id: 1, title: 'Boundary Wall, DHA Phase 6', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiZjfQ2-2dO2JZ5gNNpI4cFANJAFmNeehBGf45KJooojBON-hQ9t8S82lADet010hKKD_ukwB4hcutrK3OOLhdqesmj8AMlJOpxe4DwJpdUckRPVWY7alE3EWqobVMCyUAbBgaX6HG6vxMDtVmIrc179eZuxDzrFKnZIm-4AqMaVI1kNIOB2kjMCWLbeFRO4EK_7BcAvB3UA7v9HfBKYgUes0K5GtqSEDddY529XqQJjj43KmYAh5gmR2zLegHn8b8jkGfwR7WZfM', span: 'col-span-2 row-span-2' },
      { id: 2, title: 'Modern Bathroom Tiling', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZirGXMw1Amd9CrK8V4QoXktTwqWGLq2swq64J_iaevM9jEdliG8QAwWryM3W8288kBqbt_zfX6ONDp-xJP_SREDpvh85Uc0wP3ZB4CFe9LPmQDYzTOkkXWQ2aj559Z8ysfgKRusqV8ONzvtdGZLfWkiLq8jPNSq3BYG1hx20wsaIeW0qsNmWWYRhpmo4Ha87PUWSBLYbk2vy4B9KZ5xzDOfl57VStsD9x82rby84pcZG2PgbEM463W7-dfKSI95qM43ppyEUd7TY', span: 'col-span-2 row-span-1' },
      { id: 3, title: 'Patio Tiles', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwqZ7JBDmKB742OqzI4T8SNYrap8klgysBV1ZtNyV9Dc0xDqI60gEVaCqlQqURT0wR8GNV6CWOAAIHHEmsK2V-ZwHChcfypQ5ryI7EaiguJgs3xP_naa8o5KBSdkW1tkG56NTOXQFGZnTxNCp_Oj-OcanybA151zXP8MqsVXnBLy0GZ_c3RP6s9F6FQy9KORlLRfAB4mLRbHDDScSn_7LRfUMhcmjxM8q4OF6y_QbdeAwge07SCe21EQYoq8R9Qr8Cz8Tu3e8fy3Y', span: 'col-span-1 row-span-1' },
      { id: 4, title: 'Interior Plaster', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEzPlDZLxagDLHBSyt7--2K4a3tbBC4ipEoRTT7LVgYEpXNoaUTfuLZAo70aPBenDs55DtTOD9In_D43UAizLb-4MwUyg2evcoB-6l22NgImkXJNuc6lTWP6uhRvq8KqkCIOMRdUHIR_-mr68fp_ONsO3N-iWO2oHI9GubrSakPWlKHygXD8MhKDLWERFbPgFxPN-JVvFJcoYZUyrhs4jnAxQAOemyqcXDbcKAiUAbE59PUJgwYYkFGpbZD_8QaguQ7nIMmD5GF_Q', span: 'col-span-1 row-span-1' },
    ],
    rates: [
      { name: 'Basic Repair', price: '1,500', unit: '/ day', details: ['Plaster patches', 'Tile replacement'] },
      { name: 'Major Project', price: '2,800', unit: '/ day', details: ['New wall construction', 'Full room renovation'] },
      { name: 'Contractor Lead', price: '4,500', unit: '/ day', details: ['Team supervision', 'Architecture planning'] },
    ]
  };

  return (
    <main className="pt-24 pb-32 px-4 max-w-5xl mx-auto">
      {/* Hero Profile Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
        <div className="md:col-span-5 relative group">
          <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container">
            <img alt={worker.name} className="w-full h-full object-cover" src={worker.image} />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-surface-container-lowest p-4 rounded-DEFAULT shadow-xl border-[0.5px] border-outline-variant/15">
            <div className="flex items-center gap-2">
              <Star className="text-secondary fill-secondary w-6 h-6" />
              <span className="font-bold text-lg">{worker.rating}</span>
              <span className="text-on-surface-variant text-sm">({worker.reviews} Raaye)</span>
            </div>
          </div>
        </div>
        <div className="md:col-span-7 pt-4 text-left">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {worker.verified && (
              <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-1">
                <Verified size={14} /> Verified Professional
              </span>
            )}
            <span className="bg-secondary-container/20 text-secondary px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">{worker.category}</span>
          </div>
          <h1 className="font-headline text-5xl font-extrabold tracking-tight mb-2 text-primary">{worker.name}</h1>
          <p className="font-urdu text-2xl text-primary mb-6">{worker.urduTitle}</p>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full">
              <MapPin className="text-primary w-5 h-5" />
              <span className="text-sm font-medium">{worker.location}</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full">
              <History className="text-primary w-5 h-5" />
              <span className="text-sm font-medium">{worker.experience}</span>
            </div>
          </div>
          {/* Skill Tags */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {worker.skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={index} className="bg-surface-container-lowest p-4 rounded-DEFAULT flex flex-col items-center gap-2 text-center transition-transform hover:scale-105 cursor-default border-[0.5px] border-outline-variant/10">
                  <Icon className="w-8 h-8 text-primary" />
                  <span className="text-sm font-bold uppercase tracking-wider">{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Actions */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
        <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform">
          <Phone size={24} />
          Hire Irfan Now
        </button>
        <button className="bg-surface-container-lowest text-primary border-2 border-primary/10 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:bg-surface-container-low active:scale-95 transition-transform">
          <MessageSquare size={24} />
          Message
        </button>
      </section>

      {/* Trust Section */}
      <div className="mb-16 p-8 bg-surface-container-low rounded-lg text-left">
        <h2 className="font-headline text-3xl font-bold mb-6 text-on-surface">Trusted Professional</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-full text-primary">
              <CheckCircle size={24} />
            </div>
            <div>
              <h4 className="font-bold">Identity Verified</h4>
              <p className="text-sm text-on-surface-variant">CNIC and Physical Address confirmed by Contract-kar.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-full text-primary">
              <Star size={24} className="fill-primary" />
            </div>
            <div>
              <h4 className="font-bold">Quality Guarantee</h4>
              <p className="text-sm text-on-surface-variant">Irfan has completed 45+ projects with 100% satisfaction.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-full text-primary">
              <History size={24} />
            </div>
            <div>
              <h4 className="font-bold">Punctuality</h4>
              <p className="text-sm text-on-surface-variant">Always on time and committed to deadlines.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Gallery */}
      <section className="mb-16 text-left">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="font-headline text-4xl font-extrabold text-on-surface">Past Work</h2>
            <p className="text-on-surface-variant mt-2 italic font-headline">Recent completions in Lahore</p>
          </div>
          <button className="text-primary font-bold border-b-2 border-secondary pb-1 flex items-center gap-1">
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {worker.portfolio.map((item) => (
            <div key={item.id} className={`${item.span} rounded-lg overflow-hidden relative group`}>
              <img alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={item.image} />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white font-bold">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Table */}
      <section className="mb-20 text-left">
        <h2 className="font-headline text-3xl font-bold mb-8 text-center text-on-surface">Service Rates</h2>
        <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden border-[0.5px] border-outline-variant/15">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/10">
            {worker.rates.map((rate, i) => (
              <div key={i} className={`p-8 text-center ${i === 1 ? 'bg-surface-container-low/50' : ''}`}>
                <h3 className="font-bold text-xl mb-2">{rate.name}</h3>
                <p className="text-primary font-black text-3xl mb-4">Rs. {rate.price} <span className="text-sm font-normal text-on-surface-variant">{rate.unit}</span></p>
                <ul className="text-sm text-on-surface-variant space-y-2 text-left px-4">
                  {rate.details.map((detail, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <CheckCircle size={14} className="text-primary" /> {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default WorkerProfile;
