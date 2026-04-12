import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, CheckCircle, Star, Share2, MapPin } from 'lucide-react';

const JobListing = () => {
  const { id } = useParams();
  const [jobData, setJobData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`/api/jobs/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to fetch job');
        setJobData(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) return <div className="pt-32 text-center text-xl font-medium animate-pulse">Loading job detail...</div>;
  if (error) return <div className="pt-32 text-center text-xl text-error">{error}</div>;
  if (!jobData) return <div className="pt-32 text-center text-xl">Job not found.</div>;

  const job = {
    title: jobData.title,
    budget: `PKR ${jobData.budgetAmount?.toLocaleString()}`,
    category: jobData.category,
    location: jobData.location,
    posted: new Date(jobData.createdAt).toLocaleDateString(),
    timeline: jobData.urgency,
    description: jobData.description,
    requirements: jobData.specialInstructions ? [jobData.specialInstructions] : ['No special instructions provided'],
    client: {
      name: jobData.postedBy?.fullName || 'Client',
      rating: 5.0,
      postedJobs: 1,
      memberSince: '2026',
      applicants: jobData.proposals?.length || 0,
      image: jobData.postedBy?.profilePhoto || null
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
              <span className="bg-secondary text-on-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Job Listing</span>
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
            <div className="pt-8 border-t border-outline-variant/20">
              <p className="font-urdu text-3xl text-primary text-center leading-loose">
                Kaam Dhundo. Kaam Do.
              </p>
            </div>
              </ul>
            </section>
          </div>
        </div>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-4 space-y-6 text-left">
          {/* Client Profile Card */}
          <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm border border-outline-variant/10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-container-high border border-outline-variant/20 flex items-center justify-center">
                {job.client.image ? (
                  <img alt={job.client.name} className="w-full h-full object-cover" src={job.client.image} />
                ) : (
                  <span className="material-symbols-outlined text-stone-400" style={{fontSize:'32px'}}>person</span>
                )}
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
                <p className="text-2xl font-headline text-primary">{job.client.applicants}</p>
                <p className="text-[10px] uppercase font-bold text-on-surface-variant mt-3">Applicants</p>
              </div>
            </div>
          </div>

          {/* Location Map */}
          <div className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/10">
            <div className="h-48 bg-surface-container-high relative flex items-center justify-center overflow-hidden">
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <MapPin className="text-primary w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">{job.location}</span>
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
