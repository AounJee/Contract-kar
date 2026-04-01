import React, { useState } from 'react';
import { MapPin, Camera, ArrowRight, CheckCircle, Briefcase, DollarSign, Clock, Star } from 'lucide-react';
import ToggleSlider from '../components/ToggleSlider';

const PostJob = () => {
  const [mode, setMode] = useState('post_job');
  const [step, setStep] = useState(1);

  return (
    <main className="pt-28 pb-20 px-6 max-w-3xl mx-auto">
      {/* Editorial Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          {mode === 'post_job' ? 'Grow your world.' : 'Share your craft.'}
        </h1>
        <p className="text-lg text-on-surface-variant font-medium">
          {mode === 'post_job' 
            ? 'Find the right professional for your next project.' 
            : 'Register as a professional and start earning today.'}
        </p>
        <p className="font-urdu text-primary text-2xl mt-4">Kaam Dhundo. Kaam Do.</p>
      </div>

      {/* Mode Toggle Fixed */}
      <div className="flex justify-center mb-12">
        <ToggleSlider 
          options={[
            { label: 'Post a Job', value: 'post_job' },
            { label: 'List Your Service', value: 'list_service' }
          ]}
          activeOption={mode}
          onChange={(val) => {
            setMode(val);
            setStep(1);
          }}
          className="max-w-md w-full"
        />
      </div>

      {/* Progress Indicator (Only for Post Job) */}
      {mode === 'post_job' && (
        <div className="flex items-center justify-between mb-16 px-4 relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-surface-variant -z-10"></div>
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ring-4 ring-background shadow-lg transition-all ${step >= s ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                {s}
              </div>
              <span className={`text-xs font-bold uppercase tracking-widest ${step >= s ? 'text-primary' : 'text-on-surface-variant'}`}>
                {s === 1 ? 'Basic Info' : s === 2 ? 'Details' : 'Post'}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Form Canvas */}
      <div className="bg-surface-container-lowest p-8 md:p-12 rounded-lg shadow-[0px_24px_48px_rgba(28,28,25,0.06)] border border-outline-variant/15 text-left">
        {mode === 'post_job' ? (
          <form className="space-y-10">
            {/* Field Group: Title */}
            <div className="space-y-3">
              <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">What needs to be done?</label>
              <input 
                className="w-full bg-surface-container-low border-none rounded-xl p-5 text-lg font-headline italic focus:ring-2 focus:ring-primary/20 placeholder:text-stone-400" 
                placeholder="e.g., Fix leaking pipe in kitchen" 
                type="text"
              />
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">Category</label>
                <select className="w-full bg-surface-container-low border-none rounded-xl p-5 appearance-none focus:ring-2 focus:ring-primary/20">
                  <option>Home Maintenance</option>
                  <option>Digital Services</option>
                  <option>Tutoring</option>
                  <option>Delivery</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">Location</label>
                <div className="relative">
                  <input 
                    className="w-full bg-surface-container-low border-none rounded-xl p-5 pl-12 focus:ring-2 focus:ring-primary/20" 
                    placeholder="Lahore, Gulberg III" 
                    type="text"
                  />
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Field Group: Description */}
            <div className="space-y-3">
              <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">Describe the job in detail</label>
              <textarea 
                className="w-full bg-surface-container-low border-none rounded-xl p-5 focus:ring-2 focus:ring-primary/20" 
                placeholder="Describe the problem, the tools required, and any specific preferences..." 
                rows="6"
              ></textarea>
            </div>

            {/* Budget Section */}
            <div className="bg-surface-container-low rounded-xl p-8 space-y-6">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Estimated Budget</label>
                <div className="flex bg-surface-container-highest p-1 rounded-full">
                  <button className="px-4 py-1.5 bg-surface-container-lowest rounded-full text-xs font-bold shadow-sm" type="button">FIXED</button>
                  <button className="px-4 py-1.5 rounded-full text-xs font-bold text-on-surface-variant" type="button">HOURLY</button>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-headline text-primary">PKR</span>
                <input 
                  className="flex-1 bg-transparent border-b-2 border-outline-variant text-4xl font-headline focus:border-primary focus:ring-0 outline-none p-0 pb-2" 
                  placeholder="5,000" 
                  type="number"
                />
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-3">
              <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">Add reference photos</label>
              <div className="border-2 border-dashed border-outline-variant rounded-xl p-12 text-center hover:bg-surface-container-low transition-colors cursor-pointer group">
                <Camera className="w-12 h-12 text-outline-variant group-hover:text-primary mb-3 mx-auto" />
                <p className="text-on-surface-variant font-medium">Click to upload or drag and drop images here</p>
                <p className="text-xs text-stone-400 mt-2">Up to 5 images, max 10MB each</p>
              </div>
            </div>

            {/* CTA Button */}
            <button 
              className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-5 rounded-full text-xl font-bold shadow-xl flex items-center justify-center gap-3 transition-transform active:scale-95 group" 
              type="button"
              onClick={() => setStep(step === 3 ? 1 : step + 1)}
            >
              <span>{step === 3 ? 'Confirm & Post' : 'Continue to Next Step'}</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        ) : (
          <form className="space-y-10 animate-in fade-in slide-in-from-bottom-4 transition-all duration-500">
            {/* Service Registration Panel (NEW) */}
            <div className="space-y-3">
              <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">Service Title</label>
              <input 
                className="w-full bg-surface-container-low border-none rounded-xl p-5 text-lg font-headline italic focus:ring-2 focus:ring-primary/20 placeholder:text-stone-400" 
                placeholder="e.g., Professional House Painting & Decor" 
                type="text"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">Main Skill Category</label>
                <select className="w-full bg-surface-container-low border-none rounded-xl p-5 appearance-none focus:ring-2 focus:ring-primary/20">
                  <option>Construction</option>
                  <option>Maintenance</option>
                  <option>Digital & Tech</option>
                  <option>Art & Design</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">Base Price (PKR)</label>
                <div className="relative">
                  <input 
                    className="w-full bg-surface-container-low border-none rounded-xl p-5 pl-12 focus:ring-2 focus:ring-primary/20" 
                    placeholder="2,500" 
                    type="number"
                  />
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant ml-1">Work Experience & Capabilities</label>
              <textarea 
                className="w-full bg-surface-container-low border-none rounded-xl p-5 focus:ring-2 focus:ring-primary/20" 
                placeholder="Describe your expertise, past projects, and why clients should hire you..." 
                rows="6"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-surface-container-high/30 p-4 rounded-xl border border-outline-variant/10 flex flex-col items-center gap-2">
                <Briefcase className="text-primary w-6 h-6" />
                <span className="text-xs font-bold uppercase">Experience</span>
                <span className="text-sm font-medium">5+ Years</span>
              </div>
              <div className="bg-surface-container-high/30 p-4 rounded-xl border border-outline-variant/10 flex flex-col items-center gap-2">
                <Clock className="text-primary w-6 h-6" />
                <span className="text-xs font-bold uppercase">Turnaround</span>
                <span className="text-sm font-medium">2-3 Days</span>
              </div>
              <div className="bg-surface-container-high/30 p-4 rounded-xl border border-outline-variant/10 flex flex-col items-center gap-2">
                <Star className="text-primary w-6 h-6" />
                <span className="text-xs font-bold uppercase">Skill Level</span>
                <span className="text-sm font-medium">Expert</span>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-5 rounded-full text-xl font-bold shadow-xl flex items-center justify-center gap-3 transition-transform active:scale-95 group" type="button">
              <span>List My Service</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}
      </div>

      {/* Asymmetric Hint Section */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-left">
        <div className="relative rounded-lg overflow-hidden h-80 shadow-2xl">
          <img 
            alt="Artisan at work" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXhMVN18fohGqr9u5f6TyhKCjKsxW_wNsFe1BJs4Doddcj7ZzWPkI6GPF-v1rs1tF4NdR9bO3wadSaJKGZshwaHqmKzGWA174TXUlqE-aHbBejLZMpc6FNdlwFO673OR3rIV6Y9Fkh6d3oTK54tMBogbkQuTrgK0nHR01FfFjfD3zfNX5xslq4IpZhVjmlo5DGe9iTxb6ePHpd-aZ2u33rrWDleeMxlYGQZ4JwBlZM8YYJZy7jsVeHPUT4P5bIva-wzQs1G2FY0Rs" 
          />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
        </div>
        <div className="space-y-6">
          <h2 className="text-4xl font-headline italic text-primary">Trust through Transparency</h2>
          <p className="text-on-surface-variant leading-relaxed">Every job on Contract-kar is protected by our artisan guarantee. Verified workers and secure payments ensure your peace of mind while supporting local talent across Pakistan.</p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 font-medium">
              <CheckCircle className="text-primary w-5 h-5 fill-primary text-white" /> Verified Professionals
            </li>
            <li className="flex items-center gap-3 font-medium">
              <CheckCircle className="text-primary w-5 h-5 fill-primary text-white" /> Secure Milestone Payments
            </li>
            <li className="flex items-center gap-3 font-medium">
              <CheckCircle className="text-primary w-5 h-5 fill-primary text-white" /> 24/7 Support
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
};

export default PostJob;
