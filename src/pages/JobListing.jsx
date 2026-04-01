import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, CheckCircle, Star, Share2, MapPin } from 'lucide-react';

const JobListing = () => {
  const { id } = useParams();

  const job = {
    title: 'Complete Smart Home Water System Installation',
    budget: 'PKR 20,000 – 35,000',
    category: 'Plumbing & Maintenance',
    location: 'Lahore, PK',
    posted: '2 hours ago',
    timeline: '1 Week',
    description: 'We are looking for an experienced master plumber with specific expertise in smart home water management systems. The project involves retrofitting an existing villa with IoT-enabled sensors and a centralized filtration unit. This is a high-precision job that requires attention to detail and modern tooling.',
    requirements: [
      'Installation of smart leak detection sensors across three floors.',
      'Integration of the main supply line with an automated shut-off valve.',
      'Replacement of outdated copper piping with high-grade PPR components where necessary.',
      'Testing and calibration of the flow monitoring dashboard.'
    ],
    client: {
      name: 'Zain Ul Abedin',
      rating: 4.9,
      postedJobs: 12,
      memberSince: 'March 2022',
      applicants: 8,
      hireRate: '92%',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcZem5N8O9LZ86VldkYEp1u8wzAB2Bwi--Qu8XFuVXTHtrKYJ0QgcBJTYEW-shh4e8bGVTYtHz61XeyoZr3vF8X0-JUKG4pp1D4mNARCBCvbZ-tJr_YTy4Rc1V67XOEbyy8Q_tfSEk9tWE9oQOMJBLN20sLy6tZbCDWDb4Ot0hDMNBqsTKnFiFQJDEm0gGpjsUUMQW7O1j_eZpAkBGX-69SXVYzuZDReXaCQFO1ZXufH9d90WpXPYAYQ9vdyuSjA1N71MEQP0pdI0'
    }
  };

  return (
    <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Job Details */}
        <div className="lg:col-span-8 space-y-8 text-left">
          {/* Header Section */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <span className="bg-secondary text-on-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Premium Listing</span>
              <span className="bg-surface-container-high text-on-surface-variant px-4 py-1 rounded-full text-xs font-semibold tracking-wide">{job.category}</span>
              <span className="bg-surface-container-high text-on-surface-variant px-4 py-1 rounded-full text-xs font-semibold tracking-wide">{job.location}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-headline text-on-surface leading-tight tracking-tight">
              {job.title}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-on-surface-variant italic font-body">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" /> Posted {job.posted}
              </span>
              <span className="w-1.5 h-1.5 bg-outline-variant rounded-full"></span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" /> Timeline: {job.timeline}
              </span>
            </div>
          </div>

          {/* Budget Card */}
          <div className="bg-surface-container-lowest p-8 rounded-lg shadow-[0px_24px_48px_rgba(28,28,25,0.06)] flex flex-col md:flex-row md:items-center justify-between gap-6 border border-outline-variant/10">
            <div>
              <p className="text-on-surface-variant text-sm font-medium uppercase tracking-widest mb-1">Project Budget</p>
              <p className="text-3xl font-headline text-primary">{job.budget}</p>
            </div>
            <button className="bg-secondary text-on-primary px-10 py-4 rounded-full font-bold shadow-xl shadow-secondary/20 hover:scale-105 active:scale-95 transition-all duration-200">
              Apply for This Job
            </button>
          </div>

          {/* Content Body */}
          <div className="bg-surface-container-low p-8 md:p-12 rounded-lg space-y-8">
            <section className="space-y-4">
              <h2 className="text-2xl font-headline text-on-surface">Job Description</h2>
              <p className="text-on-surface-variant leading-relaxed font-body">
                {job.description}
              </p>
            </section>
            <section className="space-y-6">
              <h3 className="text-xl font-headline text-on-surface">Project Requirements</h3>
              <ul className="space-y-4">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="bg-primary/10 text-primary p-1 rounded-full shrink-0">
                      <CheckCircle className="w-4 h-4 fill-primary text-white" />
                    </span>
                    <span className="text-on-surface-variant font-body">{req}</span>
                  </li>
                ))}
              </ul>
            </section>
            <div className="pt-8 border-t border-outline-variant/20">
              <p className="font-urdu text-3xl text-primary text-center leading-loose">
                Kaam Dhundo. Kaam Do.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-4 space-y-6 text-left">
          {/* Client Profile Card */}
          <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border border-outline-variant/10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-container-high border border-outline-variant/20">
                <img alt={job.client.name} className="w-full h-full object-cover" src={job.client.image} />
              </div>
              <div>
                <h4 className="font-headline text-lg">{job.client.name}</h4>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest">Verified Client</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-surface-container-low p-4 rounded-DEFAULT text-center">
                <p className="text-2xl font-headline text-primary">{job.client.rating}</p>
                <div className="flex justify-center text-secondary text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < 4.5 ? 'fill-secondary' : 'text-secondary opacity-50'}`} />
                  ))}
                </div>
                <p className="text-[10px] uppercase font-bold text-on-surface-variant mt-2">Rating</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-DEFAULT text-center">
                <p className="text-2xl font-headline text-primary">{job.client.postedJobs}</p>
                <p className="text-[10px] uppercase font-bold text-on-surface-variant mt-3">Jobs Posted</p>
              </div>
            </div>
            <div className="space-y-4 font-body">
              <div className="flex justify-between items-center text-sm">
                <span className="text-on-surface-variant">Member Since</span>
                <span className="font-medium">{job.client.memberSince}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-on-surface-variant">Applicants</span>
                <span className="font-medium text-secondary">{job.client.applicants} Applied</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-on-surface-variant">Hire Rate</span>
                <span className="font-medium">{job.client.hireRate}</span>
              </div>
            </div>
          </div>

          {/* Location Map */}
          <div className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/10">
            <div className="h-48 bg-surface-container-high relative flex items-center justify-center overflow-hidden">
              <img alt="Map view" className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMA-9vZ8LhbMlY73_qdpm2g4p3KuPBHLCMd3BPmdz5S1oTAhKqI-bUTyft0R1qXeNjgDyAfAh7zTuI-wCYIvnTaR1Hee6BW2BaeZ8f3rI5Qld4Qx6N1O1bBv06oC-fc5BUogqg3ugh5s7nEkKUBqXd26eHh5Ayhs5vu0FjPGY3nn9yhS6A9-WBysoBASjTheNlhDdb12yyotEV6YUtxrLHYWDX_-0PT925cdmtwx2Dje9PSqrp6X_TgQszV1f8m5rCoEHYSuf6de4" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <MapPin className="text-primary w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Gulberg III, Lahore</span>
              </div>
            </div>
          </div>

          {/* Share Action */}
          <div className="flex gap-3">
            <button className="flex-1 border border-outline-variant/30 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-surface-container-low transition-all">
              Save Job
            </button>
            <button className="p-3 border border-outline-variant/30 rounded-full hover:bg-surface-container-low transition-all">
              <Share2 className="text-on-surface-variant w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default JobListing;
