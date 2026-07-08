import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Camera, ArrowRight, ArrowLeft, CheckCircle, Briefcase, DollarSign, Clock, Star, User, Phone, Mail, Calendar, Shield, Image, FileText, Tag, Layers, AlertCircle, Sparkles, Globe, Award, Wrench, Heart, Send } from 'lucide-react';
import ToggleSlider from '../components/ToggleSlider';
import { useAuth } from '../context/AuthContext'; // Need auth constraint

const PostJob = () => {
  const [mode, setMode] = useState('post_job');
  const [step, setStep] = useState(1);
  const [budgetType, setBudgetType] = useState('fixed');
  
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState('');

  // Post a Job form state
  const [jobForm, setJobForm] = useState({
    title: '',
    category: '',
    location: '',
    description: '',
    budgetType: 'fixed',
    budgetAmount: '',
    budgetMax: '',
    urgency: 'normal',
    dateNeeded: '',
    timePreference: '',
    contactName: '',
    contactPhone: '',
    contactWhatsApp: '',
    specialInstructions: '',
    materialsProvided: 'no',
    experienceLevel: 'any',
  });

  // List Your Service form state
  const [serviceForm, setServiceForm] = useState({
    fullName: '',
    cnic: '',
    phone: '',
    whatsapp: '',
    email: '',
    serviceTitle: '',
    category: '',
    subcategory: '',
    description: '',
    experience: '',
    basePrice: '',
    priceType: 'fixed',
    city: '',
    areas: '',
    availability: 'full_time',
    workingDays: [],
    portfolio: '',
    certifications: '',
    languages: [],
    travelWilling: false,
    tools: '',
  });

  const updateJobForm = (field, value) => {
    setJobForm(prev => ({ ...prev, [field]: value }));
  };

  const updateServiceForm = (field, value) => {
    setServiceForm(prev => ({ ...prev, [field]: value }));
  };

  const submitJob = async () => {
    if (!user) {
      setErrorText('You must be logged in to post a job.');
      return;
    }
    setIsSubmitting(true);
    setErrorText('');
    try {
      const payload = { ...jobForm, budgetAmount: Number(jobForm.budgetAmount) || 0 };
      if (jobForm.budgetMax) payload.budgetMax = Number(jobForm.budgetMax);
      
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to post job');
      navigate(`/job/${data.data._id}`);
    } catch (err) {
      setErrorText(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitService = async (e) => {
    e.preventDefault();
    if (!user) {
      setErrorText('You must be logged in to list a service.');
      return;
    }
    const termsEl = document.getElementById('service-terms');
    if (!termsEl || !termsEl.checked) {
       setErrorText('You must accept the terms first.');
       return;
    }
    setIsSubmitting(true);
    setErrorText('');
    try {
      const payload = { ...serviceForm, basePrice: Number(serviceForm.basePrice) || 0 };
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to list service');
      navigate(`/worker/${data.data._id}`);
    } catch (err) {
      setErrorText(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = [
    'Home Maintenance', 'Construction & Trades', 'Plumbing', 'Electrical Work',
    'Painting & Decor', 'Carpentry', 'AC & Refrigeration', 'Digital Services',
    'Tutoring & Education', 'Delivery & Transport', 'Cleaning & Domestic',
    'Food & Catering', 'Personal Care', 'Tailoring & Fashion', 'Auto Repair',
    'Gardening & Landscaping', 'Security Services', 'Event Management', 'Other'
  ];

  const subcategories = {
    'Home Maintenance': ['Plumbing', 'Electrical', 'Painting', 'General Repairs'],
    'Construction & Trades': ['Masonry', 'Welding', 'Steel Work', 'Concrete', 'Tiling'],
    'Digital Services': ['Web Development', 'Graphic Design', 'Data Entry', 'Social Media'],
    'Tutoring & Education': ['Academic', 'Quran', 'Languages', 'Skills Training'],
    'Delivery & Transport': ['Bike Delivery', 'Van/Truck', 'Rickshaw', 'Driver'],
    'Cleaning & Domestic': ['House Cleaning', 'Laundry', 'Cooking', 'Babysitting'],
  };

  const inputClass = "w-full bg-surface-container-low border-none rounded-xl p-4 text-base focus:ring-2 focus:ring-primary/20 placeholder:text-stone-400 transition-all duration-200";
  const labelClass = "block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1 mb-2";
  const sectionClass = "space-y-3";

  // ========== POST A JOB — STEP 1: BASIC INFO ==========
  const renderJobStep1 = () => (
    <div className="space-y-8 animate-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-headline text-xl font-bold text-on-surface">Basic Information</h3>
          <p className="text-sm text-on-surface-variant">Tell us what you need done</p>
        </div>
      </div>

      {/* Job Title */}
      <div className={sectionClass}>
        <label className={labelClass}>What needs to be done? *</label>
        <input 
          className={`${inputClass} text-lg font-headline italic`}
          placeholder="e.g., Fix leaking pipe in kitchen" 
          type="text"
          value={jobForm.title}
          onChange={(e) => updateJobForm('title', e.target.value)}
        />
      </div>

      {/* Category & Location */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={sectionClass}>
          <label className={labelClass}>Job Category *</label>
          <select 
            className={inputClass}
            value={jobForm.category}
            onChange={(e) => updateJobForm('category', e.target.value)}
          >
            <option value="">Select a category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className={sectionClass}>
          <label className={labelClass}>Location *</label>
          <div className="relative">
            <input 
              className={`${inputClass} pl-12`}
              placeholder="e.g., Lahore, Gulberg III" 
              type="text"
              value={jobForm.location}
              onChange={(e) => updateJobForm('location', e.target.value)}
            />
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Description */}
      <div className={sectionClass}>
        <label className={labelClass}>Job Description *</label>
        <textarea 
          className={inputClass}
          placeholder="Describe the problem in detail: what needs to be fixed, any specific tools or materials required, and your preferences..." 
          rows="5"
          value={jobForm.description}
          onChange={(e) => updateJobForm('description', e.target.value)}
        ></textarea>
        <p className="text-xs text-on-surface-variant ml-1">Be specific to get better quotes from professionals</p>
      </div>

      {/* Urgency & Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={sectionClass}>
          <label className={labelClass}>Urgency Level *</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: 'urgent', label: 'Urgent', emoji: '🔴' },
              { val: 'normal', label: 'Normal', emoji: '🟡' },
              { val: 'flexible', label: 'Flexible', emoji: '🟢' },
            ].map(opt => (
              <button
                key={opt.val}
                type="button"
                onClick={() => updateJobForm('urgency', opt.val)}
                className={`p-3 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                  jobForm.urgency === opt.val
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-outline-variant/20 bg-surface-container-low text-on-surface-variant hover:border-primary/30'
                }`}
              >
                <span className="text-lg block mb-1">{opt.emoji}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className={sectionClass}>
          <label className={labelClass}>When do you need this done?</label>
          <input 
            className={inputClass}
            type="date"
            value={jobForm.dateNeeded}
            onChange={(e) => updateJobForm('dateNeeded', e.target.value)}
          />
          <select 
            className={`${inputClass} mt-2`}
            value={jobForm.timePreference}
            onChange={(e) => updateJobForm('timePreference', e.target.value)}
          >
            <option value="">Preferred Time</option>
            <option value="morning">Morning (8AM - 12PM)</option>
            <option value="afternoon">Afternoon (12PM - 5PM)</option>
            <option value="evening">Evening (5PM - 9PM)</option>
            <option value="anytime">Anytime</option>
          </select>
        </div>
      </div>
    </div>
  );

  // ========== POST A JOB — STEP 2: DETAILS ==========
  const renderJobStep2 = () => (
    <div className="space-y-8 animate-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Layers className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-headline text-xl font-bold text-on-surface">Job Details & Budget</h3>
          <p className="text-sm text-on-surface-variant">Set your budget and preferences</p>
        </div>
      </div>

      {/* Budget Section */}
      <div className="bg-surface-container-low rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <label className={labelClass + ' mb-0'}>Estimated Budget *</label>
          <div className="flex bg-surface-container-highest p-1 rounded-full">
            <button 
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${budgetType === 'fixed' ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-on-surface-variant'}`} 
              type="button"
              onClick={() => { setBudgetType('fixed'); updateJobForm('budgetType', 'fixed'); }}
            >FIXED</button>
            <button 
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${budgetType === 'hourly' ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-on-surface-variant'}`} 
              type="button"
              onClick={() => { setBudgetType('hourly'); updateJobForm('budgetType', 'hourly'); }}
            >HOURLY</button>
            <button 
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${budgetType === 'range' ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-on-surface-variant'}`} 
              type="button"
              onClick={() => { setBudgetType('range'); updateJobForm('budgetType', 'range'); }}
            >RANGE</button>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-2xl font-headline text-primary shrink-0">PKR</span>
          <input 
            className="flex-1 bg-transparent border-b-2 border-outline-variant text-3xl font-headline focus:border-primary focus:ring-0 outline-none p-0 pb-2 transition-colors" 
            placeholder={budgetType === 'hourly' ? '500/hr' : '5,000'}
            type="number"
            value={jobForm.budgetAmount}
            onChange={(e) => updateJobForm('budgetAmount', e.target.value)}
          />
          {budgetType === 'range' && (
            <>
              <span className="text-on-surface-variant font-bold">to</span>
              <input 
                className="flex-1 bg-transparent border-b-2 border-outline-variant text-3xl font-headline focus:border-primary focus:ring-0 outline-none p-0 pb-2 transition-colors" 
                placeholder="10,000"
                type="number"
                value={jobForm.budgetMax}
                onChange={(e) => updateJobForm('budgetMax', e.target.value)}
              />
            </>
          )}
        </div>
        <p className="text-xs text-on-surface-variant">Workers will see this as your estimated budget</p>
      </div>

      {/* Experience Level & Materials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={sectionClass}>
          <label className={labelClass}>Required Experience Level</label>
          <select 
            className={inputClass}
            value={jobForm.experienceLevel}
            onChange={(e) => updateJobForm('experienceLevel', e.target.value)}
          >
            <option value="any">Any Experience</option>
            <option value="beginner">Beginner (0-1 year)</option>
            <option value="intermediate">Intermediate (2-5 years)</option>
            <option value="expert">Expert (5+ years)</option>
          </select>
        </div>
        <div className={sectionClass}>
          <label className={labelClass}>Will materials be provided?</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { val: 'yes', label: 'Yes, I will provide' },
              { val: 'no', label: 'Worker should bring' },
            ].map(opt => (
              <button
                key={opt.val}
                type="button"
                onClick={() => updateJobForm('materialsProvided', opt.val)}
                className={`p-3 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                  jobForm.materialsProvided === opt.val
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-outline-variant/20 bg-surface-container-low text-on-surface-variant hover:border-primary/30'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Special Instructions */}
      <div className={sectionClass}>
        <label className={labelClass}>Special Instructions / Notes</label>
        <textarea 
          className={inputClass}
          placeholder="Any specific requirements? e.g., 'Female household only', 'Must park outside', 'Bring own tools', etc." 
          rows="3"
          value={jobForm.specialInstructions}
          onChange={(e) => updateJobForm('specialInstructions', e.target.value)}
        ></textarea>
      </div>

      {/* Image Upload */}
      <div className={sectionClass}>
        <label className={labelClass}>Reference Photos</label>
        <div className="border-2 border-dashed border-outline-variant rounded-xl p-10 text-center hover:bg-surface-container-low transition-colors cursor-pointer group">
          <Camera className="w-10 h-10 text-outline-variant group-hover:text-primary mb-3 mx-auto transition-colors" />
          <p className="text-on-surface-variant font-medium">Click to upload or drag and drop</p>
          <p className="text-xs text-stone-400 mt-2">Up to 5 images · JPG, PNG · Max 10MB each</p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-surface-container-low rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Your Contact Details (kept private until job is accepted)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <input 
              className={`${inputClass} pl-12`}
              placeholder="Your name" 
              type="text"
              value={jobForm.contactName}
              onChange={(e) => updateJobForm('contactName', e.target.value)}
            />
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
          </div>
          <div className="relative">
            <input 
              className={`${inputClass} pl-12`}
              placeholder="Phone number" 
              type="tel"
              value={jobForm.contactPhone}
              onChange={(e) => updateJobForm('contactPhone', e.target.value)}
            />
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
          </div>
        </div>
        <div className="relative">
          <input 
            className={`${inputClass} pl-12`}
            placeholder="WhatsApp number (optional)" 
            type="tel"
            value={jobForm.contactWhatsApp}
            onChange={(e) => updateJobForm('contactWhatsApp', e.target.value)}
          />
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 w-5 h-5" />
        </div>
      </div>
    </div>
  );

  // ========== POST A JOB — STEP 3: REVIEW & POST ==========
  const renderJobStep3 = () => (
    <div className="space-y-8 animate-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-headline text-xl font-bold text-on-surface">Review & Post</h3>
          <p className="text-sm text-on-surface-variant">Confirm your job details before posting</p>
        </div>
      </div>

      {/* Review Card */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6 border border-outline-variant/15">
        <h4 className="font-headline text-2xl font-bold text-on-surface mb-1">
          {jobForm.title || 'Your Job Title'}
        </h4>
        <div className="flex flex-wrap gap-2 mt-3 mb-6">
          {jobForm.category && (
            <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">
              <Tag className="w-3 h-3" /> {jobForm.category}
            </span>
          )}
          {jobForm.location && (
            <span className="inline-flex items-center gap-1 bg-secondary/10 text-secondary text-xs font-bold px-3 py-1 rounded-full">
              <MapPin className="w-3 h-3" /> {jobForm.location}
            </span>
          )}
          {jobForm.urgency && (
            <span className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full ${
              jobForm.urgency === 'urgent' ? 'bg-error/10 text-error' : jobForm.urgency === 'normal' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
            }`}>
              <Clock className="w-3 h-3" /> {jobForm.urgency.charAt(0).toUpperCase() + jobForm.urgency.slice(1)}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Description</span>
              <p className="text-sm text-on-surface mt-1 leading-relaxed">{jobForm.description || 'No description provided'}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Date Needed</span>
              <p className="text-sm text-on-surface mt-1">{jobForm.dateNeeded || 'Not specified'}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Time Preference</span>
              <p className="text-sm text-on-surface mt-1 capitalize">{jobForm.timePreference || 'Not specified'}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Special Instructions</span>
              <p className="text-sm text-on-surface mt-1">{jobForm.specialInstructions || 'None'}</p>
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-4">
            <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Budget</span>
              <p className="text-3xl font-headline text-primary mt-1">
                PKR {jobForm.budgetAmount || '—'}
                {budgetType === 'range' && jobForm.budgetMax && ` – ${jobForm.budgetMax}`}
                {budgetType === 'hourly' && '/hr'}
              </p>
              <span className="text-xs text-on-surface-variant uppercase">{budgetType} Rate</span>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Experience Level</span>
              <p className="text-sm text-on-surface mt-1 capitalize">{jobForm.experienceLevel === 'any' ? 'Any Experience' : jobForm.experienceLevel}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Materials</span>
              <p className="text-sm text-on-surface mt-1">{jobForm.materialsProvided === 'yes' ? 'Provided by client' : 'Worker should bring'}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Contact</span>
              <p className="text-sm text-on-surface mt-1">{jobForm.contactName || 'Not provided'}</p>
              <p className="text-xs text-on-surface-variant">{jobForm.contactPhone || ''}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Terms */}
      <div className="bg-surface-container-low rounded-xl p-5 flex items-start gap-3">
        <input type="checkbox" id="terms" className="mt-1 w-4 h-4 accent-primary rounded" />
        <label htmlFor="terms" className="text-sm text-on-surface-variant leading-relaxed">
          I confirm that the above details are accurate. I agree to Contract-kar's <span className="text-primary font-bold cursor-pointer hover:underline">Terms of Service</span> and <span className="text-primary font-bold cursor-pointer hover:underline">Community Guidelines</span>. My contact details will only be shared with the accepted worker.
        </label>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 bg-primary/5 rounded-xl p-4 border border-primary/10">
        <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-on-surface">What happens next?</p>
          <p className="text-xs text-on-surface-variant mt-1">Your job will be visible to verified professionals in your area. You'll receive proposals and can pick the best match. Payment is secured through milestone escrow.</p>
        </div>
      </div>
    </div>
  );

  // ========== LIST YOUR SERVICE — FULL FORM ==========
  const renderServiceForm = () => (
    <form className="space-y-10" onSubmit={submitService}>
      {/* SECTION 1: Personal Information */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-headline text-xl font-bold text-on-surface">Personal Information</h3>
            <p className="text-sm text-on-surface-variant">Tell clients who you are</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className={sectionClass}>
            <label className={labelClass}>Full Name *</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                placeholder="Muhammad Ali Khan" 
                type="text"
                value={serviceForm.fullName}
                onChange={(e) => updateServiceForm('fullName', e.target.value)}
              />
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
          <div className={sectionClass}>
            <label className={labelClass}>CNIC Number *</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                placeholder="35201-1234567-1" 
                type="text"
                value={serviceForm.cnic}
                onChange={(e) => updateServiceForm('cnic', e.target.value)}
              />
              <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className={sectionClass}>
            <label className={labelClass}>Phone Number *</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                placeholder="0300-1234567" 
                type="tel"
                value={serviceForm.phone}
                onChange={(e) => updateServiceForm('phone', e.target.value)}
              />
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
          <div className={sectionClass}>
            <label className={labelClass}>WhatsApp Number</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                placeholder="0300-1234567" 
                type="tel"
                value={serviceForm.whatsapp}
                onChange={(e) => updateServiceForm('whatsapp', e.target.value)}
              />
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 w-5 h-5" />
            </div>
          </div>
          <div className={sectionClass}>
            <label className={labelClass}>Email Address</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                placeholder="ali@email.com" 
                type="email"
                value={serviceForm.email}
                onChange={(e) => updateServiceForm('email', e.target.value)}
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Profile Photo Upload */}
        <div className={sectionClass}>
          <label className={labelClass}>Profile Photo *</label>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-surface-container-high flex items-center justify-center border-2 border-dashed border-outline-variant hover:border-primary transition-colors cursor-pointer group shrink-0">
              <Camera className="w-8 h-8 text-outline-variant group-hover:text-primary transition-colors" />
            </div>
            <div>
              <p className="text-sm font-medium text-on-surface">Upload a clear photo of yourself</p>
              <p className="text-xs text-on-surface-variant mt-1">Profiles with photos get 3x more responses. JPG or PNG, max 5MB.</p>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-outline-variant/20" />

      {/* SECTION 2: Service Details */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Wrench className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-headline text-xl font-bold text-on-surface">Service Details</h3>
            <p className="text-sm text-on-surface-variant">Describe what you offer</p>
          </div>
        </div>

        <div className={sectionClass}>
          <label className={labelClass}>Service Title *</label>
          <input 
            className={`${inputClass} text-lg font-headline italic`}
            placeholder="e.g., Professional House Painting & Decor" 
            type="text"
            value={serviceForm.serviceTitle}
            onChange={(e) => updateServiceForm('serviceTitle', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className={sectionClass}>
            <label className={labelClass}>Main Skill Category *</label>
            <select 
              className={inputClass}
              value={serviceForm.category}
              onChange={(e) => updateServiceForm('category', e.target.value)}
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className={sectionClass}>
            <label className={labelClass}>Subcategory</label>
            <select 
              className={inputClass}
              value={serviceForm.subcategory}
              onChange={(e) => updateServiceForm('subcategory', e.target.value)}
            >
              <option value="">Select subcategory</option>
              {(subcategories[serviceForm.category] || []).map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={sectionClass}>
          <label className={labelClass}>Work Experience & Capabilities *</label>
          <textarea 
            className={inputClass}
            placeholder="Describe your expertise, years of experience, notable projects, specializations, and why clients should choose you..." 
            rows="5"
            value={serviceForm.description}
            onChange={(e) => updateServiceForm('description', e.target.value)}
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className={sectionClass}>
            <label className={labelClass}>Years of Experience *</label>
            <select 
              className={inputClass}
              value={serviceForm.experience}
              onChange={(e) => updateServiceForm('experience', e.target.value)}
            >
              <option value="">Select experience</option>
              <option value="less_1">Less than 1 year</option>
              <option value="1_2">1-2 years</option>
              <option value="3_5">3-5 years</option>
              <option value="5_10">5-10 years</option>
              <option value="10_plus">10+ years</option>
            </select>
          </div>
          <div className={sectionClass}>
            <label className={labelClass}>Tools & Equipment</label>
            <input 
              className={inputClass}
              placeholder="e.g., Own drill, painting tools, etc." 
              type="text"
              value={serviceForm.tools}
              onChange={(e) => updateServiceForm('tools', e.target.value)}
            />
          </div>
        </div>

        <div className={sectionClass}>
          <label className={labelClass}>Certifications / Training</label>
          <input 
            className={inputClass}
            placeholder="e.g., TEVTA Certified, Diploma in AC Repair, etc." 
            type="text"
            value={serviceForm.certifications}
            onChange={(e) => updateServiceForm('certifications', e.target.value)}
          />
        </div>
      </div>

      <hr className="border-outline-variant/20" />

      {/* SECTION 3: Pricing & Availability */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-headline text-xl font-bold text-on-surface">Pricing & Availability</h3>
            <p className="text-sm text-on-surface-variant">Set your rates and schedule</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-surface-container-low rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <label className={labelClass + ' mb-0'}>Base Price (PKR) *</label>
              <div className="flex bg-surface-container-highest p-1 rounded-full">
                <button 
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${serviceForm.priceType === 'fixed' ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-on-surface-variant'}`}
                  type="button"
                  onClick={() => updateServiceForm('priceType', 'fixed')}
                >Fixed</button>
                <button 
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${serviceForm.priceType === 'hourly' ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-on-surface-variant'}`}
                  type="button"
                  onClick={() => updateServiceForm('priceType', 'hourly')}
                >Hourly</button>
                <button 
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${serviceForm.priceType === 'negotiable' ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-on-surface-variant'}`}
                  type="button"
                  onClick={() => updateServiceForm('priceType', 'negotiable')}
                >Negotiable</button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl font-headline text-primary">PKR</span>
              <input 
                className="flex-1 bg-transparent border-b-2 border-outline-variant text-3xl font-headline focus:border-primary focus:ring-0 outline-none p-0 pb-2 transition-colors" 
                placeholder="2,500" 
                type="number"
                value={serviceForm.basePrice}
                onChange={(e) => updateServiceForm('basePrice', e.target.value)}
              />
            </div>
            <p className="text-xs text-on-surface-variant">Starting price for your services</p>
          </div>
          
          <div className="space-y-4">
            <div className={sectionClass}>
              <label className={labelClass}>Availability *</label>
              <select 
                className={inputClass}
                value={serviceForm.availability}
                onChange={(e) => updateServiceForm('availability', e.target.value)}
              >
                <option value="full_time">Full Time (6 days/week)</option>
                <option value="part_time">Part Time</option>
                <option value="weekends">Weekends Only</option>
                <option value="on_call">On Call / As Needed</option>
              </select>
            </div>
            <div className={sectionClass}>
              <label className={labelClass}>Working Days</label>
              <div className="flex flex-wrap gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => {
                      const days = serviceForm.workingDays.includes(day)
                        ? serviceForm.workingDays.filter(d => d !== day)
                        : [...serviceForm.workingDays, day];
                      updateServiceForm('workingDays', days);
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-bold border-2 transition-all duration-200 ${
                      serviceForm.workingDays.includes(day)
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-outline-variant/20 bg-surface-container-low text-on-surface-variant hover:border-primary/30'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-outline-variant/20" />

      {/* SECTION 4: Location & Coverage */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-headline text-xl font-bold text-on-surface">Location & Coverage</h3>
            <p className="text-sm text-on-surface-variant">Where do you provide services?</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className={sectionClass}>
            <label className={labelClass}>City *</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                placeholder="e.g., Lahore" 
                type="text"
                value={serviceForm.city}
                onChange={(e) => updateServiceForm('city', e.target.value)}
              />
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
          <div className={sectionClass}>
            <label className={labelClass}>Service Areas *</label>
            <input 
              className={inputClass}
              placeholder="e.g., Gulberg, DHA, Model Town" 
              type="text"
              value={serviceForm.areas}
              onChange={(e) => updateServiceForm('areas', e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className={sectionClass}>
            <label className={labelClass}>Languages Spoken</label>
            <div className="flex flex-wrap gap-2">
              {['Urdu', 'Punjabi', 'Pashto', 'Sindhi', 'Balochi', 'English'].map(lang => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    const langs = serviceForm.languages.includes(lang)
                      ? serviceForm.languages.filter(l => l !== lang)
                      : [...serviceForm.languages, lang];
                    updateServiceForm('languages', langs);
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border-2 transition-all duration-200 ${
                    serviceForm.languages.includes(lang)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-outline-variant/20 bg-surface-container-low text-on-surface-variant hover:border-primary/30'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
          <div className={sectionClass}>
            <label className={labelClass}>Willing to Travel?</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => updateServiceForm('travelWilling', true)}
                className={`p-3 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                  serviceForm.travelWilling
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-outline-variant/20 bg-surface-container-low text-on-surface-variant hover:border-primary/30'
                }`}
              >Yes, I can travel</button>
              <button
                type="button"
                onClick={() => updateServiceForm('travelWilling', false)}
                className={`p-3 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                  !serviceForm.travelWilling
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-outline-variant/20 bg-surface-container-low text-on-surface-variant hover:border-primary/30'
                }`}
              >My area only</button>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-outline-variant/20" />

      {/* SECTION 5: Portfolio */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Image className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-headline text-xl font-bold text-on-surface">Portfolio & Work Samples</h3>
            <p className="text-sm text-on-surface-variant">Show off your best work</p>
          </div>
        </div>

        <div className="border-2 border-dashed border-outline-variant rounded-xl p-10 text-center hover:bg-surface-container-low transition-colors cursor-pointer group">
          <Camera className="w-10 h-10 text-outline-variant group-hover:text-primary mb-3 mx-auto transition-colors" />
          <p className="text-on-surface-variant font-medium">Upload photos of your past work</p>
          <p className="text-xs text-stone-400 mt-2">Up to 10 photos · JPG, PNG · Max 10MB each</p>
        </div>

        {/* Quick Stats (editable) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-high/30 p-4 rounded-xl border border-outline-variant/10 flex flex-col items-center gap-2">
            <Briefcase className="text-primary w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-widest">Jobs Completed</span>
            <input 
              className="w-20 bg-transparent border-b border-outline-variant text-center text-lg font-bold text-on-surface focus:border-primary focus:ring-0 outline-none"
              placeholder="0"
              type="number"
            />
          </div>
          <div className="bg-surface-container-high/30 p-4 rounded-xl border border-outline-variant/10 flex flex-col items-center gap-2">
            <Clock className="text-primary w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-widest">Avg. Turnaround</span>
            <select className="w-28 bg-transparent border-b border-outline-variant text-center text-sm font-bold text-on-surface focus:border-primary focus:ring-0 outline-none appearance-none">
              <option>Same Day</option>
              <option>1-2 Days</option>
              <option>3-5 Days</option>
              <option>1 Week+</option>
            </select>
          </div>
          <div className="bg-surface-container-high/30 p-4 rounded-xl border border-outline-variant/10 flex flex-col items-center gap-2">
            <Award className="text-primary w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-widest">Skill Level</span>
            <select className="w-28 bg-transparent border-b border-outline-variant text-center text-sm font-bold text-on-surface focus:border-primary focus:ring-0 outline-none appearance-none">
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Expert</option>
              <option>Master</option>
            </select>
          </div>
        </div>
      </div>

      {/* Terms */}
      <div className="bg-surface-container-low rounded-xl p-5 flex items-start gap-3">
        <input type="checkbox" id="service-terms" className="mt-1 w-4 h-4 accent-primary rounded" />
        <label htmlFor="service-terms" className="text-sm text-on-surface-variant leading-relaxed">
          I confirm that all information provided is true and accurate. I agree to Contract-kar's <span className="text-primary font-bold cursor-pointer hover:underline">Terms of Service</span>, <span className="text-primary font-bold cursor-pointer hover:underline">Professional Guidelines</span>, and consent to CNIC verification. I understand my profile will be publicly visible.
        </label>
      </div>

      {/* CTA Button */}
      {errorText && <div className="text-error text-sm font-bold p-3 bg-error/10 border border-error/20 rounded-md">{errorText}</div>}
      <button 
        disabled={isSubmitting}
        onClick={submitService}
        className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-5 rounded-full text-xl font-bold shadow-xl flex items-center justify-center gap-3 transition-transform active:scale-95 hover:shadow-2xl group disabled:opacity-50" 
        type="button"
      >
        <span>{isSubmitting ? 'Submitting...' : 'List My Service'}</span>
        {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
      </button>
    </form>
  );

  return (
    <main className="pt-28 pb-20 px-6 max-w-3xl mx-auto">
      {/* Editorial Header — matching Kaam Dhundo page style */}
      <div className="mb-12 text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-left">
          <h1 className="font-headline italic text-4xl md:text-6xl text-primary tracking-tight mb-2">
            {mode === 'post_job' ? 'Post a Job, Grow Your World' : 'Share Your Craft'}
          </h1>
          <p className="text-on-surface-variant font-medium">
            {mode === 'post_job'
              ? 'Find the right professional for your next project.'
              : 'Register as a professional and start earning today.'}
          </p>
        </div>
        <div className="urdu-text text-secondary text-3xl leading-relaxed text-right">
          کام ڈھونڈو۔ کام دو۔
        </div>
      </div>

      {/* Mode Toggle */}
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
          <div className="absolute top-5 left-[15%] right-[15%] h-px bg-surface-variant -z-10">
            <div 
              className="h-full bg-primary transition-all duration-500" 
              style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
            />
          </div>
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ring-4 ring-background shadow-lg transition-all duration-300 cursor-pointer ${
                  step >= s 
                    ? 'bg-primary text-on-primary scale-110' 
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                }`}
                onClick={() => setStep(s)}
              >
                {step > s ? <CheckCircle className="w-5 h-5" /> : s}
              </div>
              <span className={`text-xs font-bold uppercase tracking-widest transition-colors ${step >= s ? 'text-primary' : 'text-on-surface-variant'}`}>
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
            {step === 1 && renderJobStep1()}
            {step === 2 && renderJobStep2()}
            {step === 3 && renderJobStep3()}

            {/* Navigation Buttons */}
            {errorText && mode === 'post_job' && step === 3 && <div className="text-error text-sm font-bold p-3 bg-error/10 border border-error/20 rounded-md">{errorText}</div>}
            <div className="flex gap-4">
              {step > 1 && (
                <button 
                  className="flex-1 bg-surface-container-high text-on-surface py-5 rounded-full text-lg font-bold shadow-md flex items-center justify-center gap-3 transition-all active:scale-95 hover:bg-surface-container-highest group disabled:opacity-50" 
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setStep(step - 1)}
                >
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span>Back</span>
                </button>
              )}
              <button 
                disabled={isSubmitting}
                className={`flex-1 bg-gradient-to-r from-primary to-primary-container text-on-primary py-5 rounded-full text-xl font-bold shadow-xl flex items-center justify-center gap-3 transition-all active:scale-95 hover:shadow-2xl group ${step === 1 ? 'w-full' : ''} disabled:opacity-50`}
                type="button"
                onClick={() => {
                  if (step < 3) {
                     setStep(step + 1);
                     setErrorText('');
                  } else {
                     submitJob();
                  }
                }}
              >
                <span>{isSubmitting ? 'Processing...' : (step === 3 ? 'Confirm & Post Job' : 'Continue')}</span>
                {!isSubmitting && (step === 3 ? (
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                ) : (
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                ))}
              </button>
            </div>
          </form>
        ) : (
          renderServiceForm()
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
