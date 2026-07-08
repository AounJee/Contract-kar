import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Verified, MapPin, History, Construction, Paintbrush, Grid, Phone, MessageSquare, CheckCircle } from 'lucide-react';
import { WorkerProfileSkeleton } from '../components/Skeletons';
import { WhatsAppIcon } from '../components/BrandIcons';

const WorkerProfile = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch(`/api/services/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to fetch service');
        setService(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [id]);

  if (loading) return <WorkerProfileSkeleton />;
  if (error) return <div className="pt-32 text-center text-xl text-error">{error}</div>;
  if (!service) return <div className="pt-32 text-center text-xl">Service not found.</div>;

  const worker = {
    name: service.fullName || service.user?.fullName || 'Worker',
    title: service.serviceTitle,
    category: service.category,
    rating: service.averageRating || 5.0,
    reviews: service.totalReviews || 0,
    location: service.city + (service.areas ? `, ${service.areas}` : ''),
    experience: service.experience ? `${service.experience.replace('_', ' ')} Exp.` : 'Experienced',
    verified: service.isVerified,
    image: service.profilePhoto || service.user?.profilePhoto || null,
    skills: [
      { name: service.category, icon: Construction },
      { name: service.subcategory || 'Specialist', icon: Paintbrush },
    ],
    basePrice: service.basePrice,
    priceType: service.priceType
  };

  return (
    <main className="pt-24 pb-32 px-4 max-w-5xl mx-auto">
      {/* Hero Profile Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
        <div className="md:col-span-5 relative group">
          <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container flex items-center justify-center">
            {worker.image ? (
              <img alt={worker.name} className="w-full h-full object-cover" src={worker.image} />
            ) : (
              <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                 <span className="material-symbols-outlined text-outline-variant" style={{fontSize: '120px'}}>person</span>
              </div>
            )}
          </div>
          <div className="absolute -bottom-6 -right-6 bg-surface-container-lowest p-4 rounded-DEFAULT shadow-xl border-[0.5px] border-outline-variant/15">
            <div className="flex items-center gap-2">
              <Star className="text-secondary fill-secondary w-6 h-6" />
              <span className="font-bold text-lg">{worker.rating}</span>
              <span className="text-on-surface-variant text-sm">({worker.reviews} Reviews)</span>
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
          <p className="font-urdu text-2xl text-primary mb-6">{worker.title}</p>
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
        <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform hover:shadow-xl hover:-translate-y-0.5 duration-200">
          <Phone size={24} />
          Call {worker.name}
        </button>
        <button className="bg-[#25D366] text-white py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-[#25D366]/25 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200">
          <WhatsAppIcon className="w-6 h-6" />
          WhatsApp
        </button>
      </section>

      <div className="grid md:grid-cols-2 gap-12 text-left mb-16">
          <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-outline-variant/20">
             <h2 className="text-2xl font-headline font-bold mb-4">About Me</h2>
             <p className="text-on-surface-variant leading-relaxed">
               {service.description}
             </p>
          </div>
          <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center text-center">
             <h2 className="text-lg font-bold text-on-surface-variant uppercase tracking-widest mb-4">Base Pricing</h2>
             <p className="text-5xl font-headline font-black text-primary mb-2">Rs. {worker.basePrice?.toLocaleString()}</p>
             <p className="text-on-surface font-medium uppercase tracking-widest bg-secondary/10 text-secondary px-4 py-1 rounded-full">{worker.priceType}</p>
          </div>
      </div>

    </main>
  );
};

export default WorkerProfile;
