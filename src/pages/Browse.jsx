import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Construction, Droplets, Zap, Paintbrush, Hammer, Eraser, MapPin, Search, Star, Verified, Heart, SlidersHorizontal, ChevronDown, Snowflake, Briefcase, Clock, Calendar } from 'lucide-react';
import ToggleSlider from '../components/ToggleSlider';
import Reveal from '../components/Reveal';
import { CardGridSkeleton } from '../components/Skeletons';

const Browse = () => {
  const locationUrl = useLocation();
  const searchParams = new URLSearchParams(locationUrl.search);
  const initSearch = searchParams.get('search') || '';

  const [viewMode, setViewMode] = useState('services'); // 'services' | 'jobs'
  const [searchQuery, setSearchQuery] = useState(initSearch);
  const [locationQuery, setLocationQuery] = useState('');
  const [priceRange, setPriceRange] = useState(100000);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOpen, setSortOpen] = useState(false);

  const categories = [
    { icon: Construction, label: 'Construction', urdu: 'Mistri / مستری' },
    { icon: Droplets, label: 'Plumbing', urdu: 'Plumber / پلمبر' },
    { icon: Zap, label: 'Electrical', urdu: 'Bijli / بجلی' },
    { icon: Paintbrush, label: 'Painting', urdu: 'Rang / رنگ ساز' },
    { icon: Hammer, label: 'Carpentry', urdu: 'Tarkhan / ترکھان' },
    { icon: Eraser, label: 'Cleaning', urdu: 'Safai / صفائی' },
    { icon: Snowflake, label: 'AC Repair', urdu: 'AC / ائے سی' },
  ];

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Build query string
        const queryParams = new URLSearchParams();
        if (selectedCategory !== null) {
          queryParams.append('category', categories[selectedCategory].label);
        }
        if (priceRange < 100000) {
           queryParams.append(viewMode === 'services' ? 'priceMax' : 'budgetMax', priceRange);
        }
        if (searchQuery) queryParams.append('search', searchQuery);
        if (locationQuery) queryParams.append(viewMode === 'services' ? 'city' : 'location', locationQuery);
        
        const endpoint = viewMode === 'services' ? '/api/services' : '/api/jobs';
        const res = await fetch(`${endpoint}?${queryParams.toString()}`);
        if (!res.ok) throw new Error('Failed to fetch data');
        const data = await res.json();
        setItems(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    // Debounce the fetch
    const timeoutId = setTimeout(() => {
      fetchData();
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [priceRange, selectedCategory, searchQuery, locationQuery, viewMode]);

  return (
    <main className="pt-28 pb-32 px-6 max-w-7xl mx-auto">
      {/* Hero Search & Urdu Accent */}
      <section className="mb-10 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
        <div className="text-left w-full">
          <h1 className="font-headline italic text-4xl md:text-6xl text-primary tracking-tight mb-2">
            {viewMode === 'services' ? 'Find the Perfect Artisan' : 'Browse Available Jobs'}
          </h1>
          <p className="text-on-surface-variant font-medium">
            {viewMode === 'services' ? 'Quality service providers for every household need.' : 'Apply to projects that match your skills.'}
          </p>
        </div>
        <div className="urdu-text text-secondary text-3xl leading-relaxed md:text-right shrink-0 w-full md:w-auto">
           {viewMode === 'services' ? 'کام ڈھونڈو' : 'کام دو'}
        </div>
      </section>

      {/* Mode Switcher */}
      <div className="flex justify-center mb-10">
        <ToggleSlider 
          options={[
            { label: 'Browse Professionals', value: 'services' },
            { label: 'Browse Jobs', value: 'jobs' }
          ]}
          activeOption={viewMode}
          onChange={(val) => {
             setViewMode(val);
             setItems([]);
          }}
          className="max-w-md w-full shadow-md shadow-primary/5"
        />
      </div>

      {/* Category Bento Grid */}
      <section className="mb-10">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === i;
            return (
              <button 
                key={i} 
                onClick={() => setSelectedCategory(isSelected ? null : i)}
                className={`group flex items-center gap-3 px-5 py-3.5 bg-surface-container-lowest rounded-xl transition-all duration-300 border shrink-0 ${
                  isSelected 
                    ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' 
                    : 'border-outline-variant/15 hover:border-primary/20 hover:shadow-md'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  isSelected 
                    ? 'bg-primary text-white' 
                    : 'bg-surface-container-low text-primary group-hover:bg-primary group-hover:text-white'
                }`}>
                  <Icon size={20} />
                </div>
                <div className="text-left">
                  <span className={`font-bold text-sm block ${isSelected ? 'text-primary' : 'text-on-surface'}`}>{cat.label}</span>
                  <span className="urdu-text text-xs text-on-surface-variant leading-none">{cat.urdu}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="mb-10">
        <div className="bg-surface-container-lowest rounded-2xl p-5 flex flex-col lg:flex-row items-center gap-4 shadow-md shadow-stone-900/5 border border-outline-variant/10">
          <div className="relative w-full lg:w-1/4">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            <input 
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              className="w-full bg-surface-container-low border-none rounded-xl py-3.5 pl-12 pr-6 focus:ring-2 focus:ring-primary/20 font-headline italic text-sm" 
              placeholder="City (e.g. Lahore)" 
              type="text"
            />
          </div>
          <div className="relative w-full lg:w-1/3">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-low border-none rounded-xl py-3.5 pl-12 pr-6 focus:ring-2 focus:ring-primary/20 font-headline italic text-sm" 
              placeholder={viewMode === 'services' ? "Find a plumber, mason..." : "Find pipeline repair, wall painting..."} 
              type="text"
            />
          </div>
          <div className="w-full lg:w-1/3 px-2">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Max Price</span>
              <span className="text-xs font-bold text-primary">Rs. {priceRange >= 100000 ? 'Any' : `${priceRange.toLocaleString()}`}</span>
            </div>
            <input 
              className="w-full h-2 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-primary" 
              type="range"
              min="500"
              max="100000"
              step="500"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
            />
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-left">
            {viewMode === 'services' ? 'Available Professionals' : 'Posted Projects'} <span className="text-secondary ml-1 text-lg">({items.length})</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <CardGridSkeleton count={6} variant={viewMode} />
          ) : error ? (
             <div className="col-span-full py-12 text-center text-error font-medium">
               Failed to bring real data: {error}
             </div>
          ) : items.length === 0 ? (
            <div className="col-span-full py-12 text-center text-on-surface-variant font-medium">
              No results found matching your criteria.
            </div>
          ) : viewMode === 'services' ? (
            items.map((service, idx) => (
              <Reveal key={service._id} delay={Math.min(idx, 8) * 60} className="h-full">
              <div className="bg-surface-container-lowest rounded-2xl overflow-hidden group hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1 transition-all duration-500 border border-outline-variant/10 hover:border-primary/15 flex flex-col h-full">
                <div className="relative h-60 overflow-hidden bg-surface-container-high flex items-center justify-center shrink-0">
                  {service.user?.profilePhoto || service.profilePhoto ? (
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={service.user?.profilePhoto || service.profilePhoto} alt={service.fullName} />
                  ) : (
                    <Construction className="w-16 h-16 text-primary/30" />
                  )}
                  {service.isVerified && (
                    <div className="absolute top-3 left-3 bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 shadow-md">
                      <Verified size={12} /> Verified
                    </div>
                  )}
                  <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-md">
                    <Heart className="w-4 h-4 text-stone-400 hover:text-error transition-colors" />
                  </button>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent h-24 z-10" />
                  <div className="absolute bottom-3 right-3 bg-secondary text-white px-3.5 py-1 rounded-full text-sm font-bold shadow-lg z-20">
                    Rs. {service.basePrice.toLocaleString()}{service.priceType === 'hourly' ? '/hr' : ''}
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-medium z-20">
                    <MapPin className="w-3.5 h-3.5" />
                    {service.city || 'Pakistan'}
                  </div>
                </div>
                <div className="p-5 text-left flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-on-surface line-clamp-1">{service.fullName || 'Pro Artisan'}</h3>
                      <p className="text-sm text-on-surface-variant flex items-center gap-1 line-clamp-1">
                        <Construction className="w-3.5 h-3.5 text-primary shrink-0" /> {service.serviceTitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-secondary/10 px-2.5 py-1 rounded-lg shrink-0">
                      <Star className="text-secondary w-3.5 h-3.5 fill-secondary" />
                      <span className="text-sm font-bold text-secondary">{service.averageRating || 5.0}</span>
                    </div>
                  </div>
                  <div className="flex gap-1.5 mb-auto flex-wrap overflow-hidden max-h-[50px]">
                    <span className="px-2.5 py-1 bg-surface-container-low rounded-lg text-[10px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">{service.category}</span>
                    {service.experience && (
                       <span className="px-2.5 py-1 bg-surface-container-low rounded-lg text-[10px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Exp: {service.experience.replace('_', ' ')}</span>
                    )}
                  </div>
                  <Link 
                    to={`/worker/${service._id}`} 
                    className="block w-full py-3.5 bg-primary text-white rounded-xl font-bold text-sm text-center hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98] duration-150 mt-4"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
              </Reveal>
            ))
          ) : (
             items.map((job, idx) => (
              <Reveal key={job._id} delay={Math.min(idx, 8) * 60} className="h-full">
              <div className="bg-surface-container-lowest rounded-2xl overflow-hidden group hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1 transition-all duration-500 border border-outline-variant/10 hover:border-primary/15 flex flex-col p-6 text-left h-full">
                 <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest">{job.category}</span>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${job.urgency === 'urgent' ? 'border-error text-error bg-error/5' : 'border-outline-variant/30 text-on-surface-variant'}`}>{job.urgency}</span>
                 </div>
                 <h3 className="text-xl font-headline font-bold text-on-surface mb-2 line-clamp-2">{job.title}</h3>
                 <p className="text-sm text-on-surface-variant line-clamp-3 mb-6 flex-1">
                    {job.description}
                 </p>
                 <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-on-surface">
                       <MapPin className="w-4 h-4 text-primary" /> {job.location || 'Negotiable'}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium text-on-surface">
                       <Calendar className="w-4 h-4 text-primary" /> Needed: {job.dateNeeded ? new Date(job.dateNeeded).toLocaleDateString() : 'Flexible'}
                    </div>
                 </div>
                 <div className="flex items-center justify-between pt-4 border-t border-outline-variant/15 mt-auto">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-0.5">Budget ({job.budgetType})</p>
                        <p className="text-lg font-headline font-bold text-primary">Rs. {job.budgetAmount?.toLocaleString()}</p>
                    </div>
                    <Link 
                      to={`/job/${job._id}`} 
                      className="px-5 py-2.5 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-xl font-bold text-sm text-center transition-colors shadow-none"
                    >
                      View Details
                    </Link>
                 </div>
              </div>
              </Reveal>
            ))
          )}
        </div>
      </section>
    </main>
  );
};

export default Browse;
