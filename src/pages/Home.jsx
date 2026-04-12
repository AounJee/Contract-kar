import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Construction, Scissors, Utensils, Truck, Home as HomeIcon, Settings, Verified, CreditCard, Star, Briefcase, MapPin, ArrowRight, Search, Shield, ChevronRight, Sparkles, Users, Zap } from 'lucide-react';
import ToggleSlider from '../components/ToggleSlider';

const Home = () => {
  const [intent, setIntent] = useState('need_work');

  return (
    <div className="pt-24 pb-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-20 flex flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full animate-fade-up">
          <span className="text-primary font-urdu text-xl">کام ڈھونڈو۔ کام دو۔</span>
        </div>
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tight leading-none mb-4">
          Pakistan Ka Apna <br/>
          <span className="italic text-secondary">Kaam Platform</span>
        </h1>
        <p className="text-on-surface-variant text-lg max-w-xl mb-8">
          Connecting skilled artisans with people who value quality craftsmanship across Pakistan.
        </p>
        
        {/* Intent Toggle */}
        <ToggleSlider 
          options={[
            { label: 'I Need Work Done', value: 'need_work' },
            { label: 'I Want to Work', value: 'want_to_work' }
          ]}
          activeOption={intent}
          onChange={setIntent}
          className="mb-10"
        />

        {/* Dynamic CTA based on intent */}
        <div className="w-full max-w-2xl">
          {intent === 'need_work' ? (
            <div className="animate-fade-up" key="need_work">
              <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-xl shadow-stone-900/5 border border-outline-variant/10 flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                  <input 
                    className="w-full bg-surface-container-low border-none rounded-xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 font-headline italic text-sm" 
                    placeholder="What do you need done? e.g., Plumber, Painter..." 
                    type="text"
                  />
                </div>
                <div className="relative flex-1 w-full sm:border-l sm:border-outline-variant/20 sm:pl-3">
                  <MapPin className="absolute left-4 sm:left-7 top-1/2 -translate-y-1/2 text-secondary w-5 h-5" />
                  <input 
                    className="w-full bg-surface-container-low border-none rounded-xl py-3.5 pl-12 sm:pl-14 pr-4 focus:ring-2 focus:ring-primary/20 font-headline italic text-sm" 
                    placeholder="Your city (e.g., Lahore)" 
                    type="text"
                  />
                </div>
                <Link 
                  to="/browse" 
                  className="w-full sm:w-auto bg-primary text-on-primary px-8 py-3.5 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2 group shrink-0"
                >
                  Search
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="flex flex-wrap justify-center gap-2 mt-5">
                {['Plumber', 'Electrician', 'Painter', 'AC Repair', 'Carpenter'].map(tag => (
                  <Link key={tag} to="/browse" className="px-4 py-1.5 bg-surface-container-low rounded-full text-xs font-bold text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-all border border-transparent hover:border-primary/10">
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-fade-up" key="want_to_work">
              <p className="text-on-surface-variant text-lg mb-6">Register your skills and start earning. Thousands of clients are looking for professionals like you.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                <Link 
                  to="/post-job" 
                  className="group bg-surface-container-lowest rounded-2xl p-6 shadow-lg shadow-stone-900/5 border border-outline-variant/10 hover:border-primary/30 hover:shadow-xl transition-all text-left"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-on-primary transition-all">
                    <Briefcase className="w-6 h-6 text-primary group-hover:text-on-primary transition-colors" />
                  </div>
                  <h3 className="font-bold text-on-surface mb-1">List Your Service</h3>
                  <p className="text-xs text-on-surface-variant">Create a professional profile and showcase your skills to thousands of clients.</p>
                  <span className="inline-flex items-center gap-1 text-primary font-bold text-sm mt-3 group-hover:gap-2 transition-all">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link 
                  to="/browse" 
                  className="group bg-surface-container-lowest rounded-2xl p-6 shadow-lg shadow-stone-900/5 border border-outline-variant/10 hover:border-secondary/30 hover:shadow-xl transition-all text-left"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-on-secondary transition-all">
                    <Search className="w-6 h-6 text-secondary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-on-surface mb-1">Browse Jobs</h3>
                  <p className="text-xs text-on-surface-variant">Find posted jobs in your area that match your skills and apply directly.</p>
                  <span className="inline-flex items-center gap-1 text-secondary font-bold text-sm mt-3 group-hover:gap-2 transition-all">
                    Find Work <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="bg-surface-container-lowest rounded-2xl shadow-lg shadow-stone-900/5 border border-outline-variant/10 p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { num: '10,000+', label: 'Verified Workers', icon: Users },
            { num: '25,000+', label: 'Jobs Completed', icon: Briefcase },
            { num: '50+', label: 'Cities Covered', icon: MapPin },
            { num: '4.8★', label: 'Average Rating', icon: Star },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <stat.icon className="text-primary w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-headline text-2xl font-bold text-on-surface leading-none">{stat.num}</p>
                <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Category Grid (Bento Style) */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="flex items-end justify-between mb-8 text-left">
          <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary tracking-tight">Browse by Category</h2>
            <p className="text-on-surface-variant mt-1">Find the right professional for your needs</p>
          </div>
          <Link to="/browse" className="hidden md:inline-flex items-center gap-1 text-secondary font-bold text-sm hover:gap-2 transition-all">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 md:row-span-3 gap-4">
          {/* Construction & Trades */}
          <Link to="/browse" className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl bg-surface-container-lowest shadow-md hover:shadow-xl transition-all border border-transparent hover:border-secondary/30 block">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent z-10"></div>
            <img 
              className="w-full h-full min-h-[400px] object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0WBnL6b_jcjsS4qYheEVBSOuWxZrciYsvLtLAbjq_17mtzyxB5Q2dDezkEjAm6IwNpvJ2qzyL_eCJnFi2jWRckTvn-IbQ1Qg_OL-IMGtdLt3LP1MWgZmGmJViXieGzTvYHTXetKb35ZFmOU8HIRHk6taludua9dnvxVmBa_txsh5ObTS_mkfnKrX_hnGat2fFzpi-a_gcq7q3Devtl8QGBLd_ZQUreOeTw4CFx3UwOPW9_yiZkFvrPiXbp37O_9Wj-Rw3ncPFcAQ" 
              alt="Construction Worker"
            />
            <div className="absolute bottom-0 left-0 p-8 z-20 w-full flex justify-between items-end">
              <div className="text-white text-left">
                <span className="font-urdu text-4xl block mb-2 leading-relaxed">تعمیرات</span>
                <h3 className="font-headline text-2xl font-bold">Construction & Trades</h3>
                <p className="text-white/70 text-sm italic">Mistri, Plumber, Electrician</p>
              </div>
              <Construction className="text-white/40 w-12 h-12" />
            </div>
          </Link>

          {/* Personal Care */}
          <Link to="/browse" className="relative group overflow-hidden rounded-2xl bg-surface-container-lowest shadow-md hover:shadow-xl transition-all block">
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 to-transparent z-10 opacity-70"></div>
            <img 
              className="w-full h-full min-h-[180px] object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAZMeGaZsC8My726fJus6_WkRA6VHesaW0wrZGchZ0ztos5YkGoO8j_ztjkllU45rtpDv--hLhSeB90RH6Ne2EhrkcDGN_vHTdsr-7vqCSIGsZhjSrFkDI0y7iGxQb37mpgDol83DvA297lnpePq7lrH82Ik_GU0lXTexrZyM-Y5ZjQL4-vmJcXIot3UCLWgvjSiWmXdFNqAUEQjSq3wvVYBQLssygZzRD4GVu3726u8UR2zvUbjTZpKWrsw0Yf9eSpyvL-JS3Myc" 
              alt="Barber Shop"
            />
            <div className="absolute bottom-0 left-0 p-6 z-20 text-left">
              <span className="font-urdu text-2xl block text-white">حجام اور بناؤ سنگھار</span>
              <h3 className="font-headline text-lg font-bold text-white">Personal Care</h3>
            </div>
          </Link>

          {/* Food & Catering */}
          <Link to="/browse" className="relative group overflow-hidden rounded-2xl bg-surface-container-lowest shadow-md hover:shadow-xl transition-all block">
            <div className="absolute inset-0 bg-gradient-to-t from-tertiary/90 to-transparent z-10 opacity-70"></div>
            <img 
              className="w-full h-full min-h-[180px] object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA27anwpO2u1bp7flVvK92kQoxpurBbJCbO9rYSeH6dH45wHnlhDerfUIIJH21h4R_9PRPCG9WQKc8bSioQyDAt1Bbcb9_akjwFa6zZCxA-loCXT4829NK05CP31QYoALBG8PRrfkX1Yqpv4N2XD7fSZuYL19ylXSKf4gIa_GXHVIMCfl9EOJhbFH72RBmx7DnZx_fFwtDB5uhfZK7jksSD9-FvLOOR_B31n6gbOwRpKRw0hAOaxDQHXqVYgAb1Si-TeqWJ7g_uXw" 
              alt="Chef"
            />
            <div className="absolute bottom-0 left-0 p-6 z-20 text-left">
              <span className="font-urdu text-2xl block text-white">کھانا پکانا (خانسامہ)</span>
              <h3 className="font-headline text-lg font-bold text-white">Food & Catering</h3>
            </div>
          </Link>

          {/* Transport & Logistics */}
          <Link to="/browse" className="md:col-span-2 relative group overflow-hidden rounded-2xl bg-surface-container-lowest shadow-md hover:shadow-xl transition-all block">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent z-10"></div>
            <img 
              className="w-full h-full min-h-[180px] object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJlYEcuy-hibDy14wWb7nkE-obojQIxnQsraYDIs9SRh3QLwVSv1v6ldhEGa2jN9yqjGvkKxnoy7v8Xnq_TEONU8KueatkjoXnXeIU2bCuITD69hP0X-iHKs9Eo5eWxpNPpxFCCCCNj21-viqQSTr2vWepeX5_upWGiqmWo3FmvJ8Lso9ankTDJ-yEiiKN0f95mA3_wGeNtAJdfltsQuc6gDxunElauXzwnxnAg_zpKH-uxhrMVOoUqbqMVR3GZ9RQZrsrVVfLNak" 
              alt="Logistics"
            />
            <div className="absolute inset-y-0 left-0 p-8 z-20 flex flex-col justify-center text-left">
              <span className="font-urdu text-4xl block text-white leading-relaxed">ٹرانسپورٹ</span>
              <h3 className="font-headline text-2xl font-bold text-white">Transport & Logistics</h3>
              <p className="text-white/70 text-sm italic">Rickshaw, Driver, Delivery</p>
            </div>
          </Link>

          {/* Home & Domestic */}
          <Link to="/browse" className="relative group overflow-hidden rounded-2xl bg-surface-container-lowest shadow-md hover:shadow-xl transition-all block">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent z-10 opacity-70"></div>
            <img 
              className="w-full h-full min-h-[180px] object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgbNy0fOl986W3T3NAAKDG9PL6ZabBNMomQ8CsOtyWrDTX7STW3Y5J2LfqEvfsifAC8ZfoJhTTpyb9XLoZBl0pxAdIOdSE45KdBojBd2LPQKkVqxEgTP6SDrFrKMql_42-O-ucuPNsDN571hZD8TNTvFPkeb66cdC-Cqm-Y4LGtiDb0k7ubCc_zu00rZU58kM-4xSJrtyCJtJy6VZ90-axEmBcEDVXolhXVuYknbl6Ze4CExJtKGBR3R63u0R0qN1uja86-ZdN1wk" 
              alt="Domestic Help"
            />
            <div className="absolute bottom-0 left-0 p-6 z-20 text-left">
              <span className="font-urdu text-2xl block text-white">گھریلو کام (دھوبی)</span>
              <h3 className="font-headline text-lg font-bold text-white">Home & Domestic</h3>
            </div>
          </Link>

          {/* Repair Services */}
          <Link to="/browse" className="relative group overflow-hidden rounded-2xl bg-surface-container-lowest shadow-md hover:shadow-xl transition-all block">
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 to-transparent z-10 opacity-70"></div>
            <img 
              className="w-full h-full min-h-[180px] object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeKFo4eGmIr6bBnsahP92dyn1vGR6wPpBg56LG4DJpIKNAUzCPfJz_pw0_aTSLgS6vMabJ9D3AqMJ4OJZL0jsgcpn92E2Y_dl1JbYWUCzPCcmuPV64rbwebPAdRQjXsEJ_6qLhWm-1ReTw8991pCP75kAB1v2sM2U3PzOcZRRye_rT_yJcMYAM2vQ2OBkoXBnhllqjPDb1YSFYsaCX5voZc0SiMihRadkc4Hq9J4z4Tru1b7Ku0MgEiTySczuZBWUNTwYiPIeBYPI" 
              alt="Repairman"
            />
            <div className="absolute bottom-0 left-0 p-6 z-20 text-left">
              <span className="font-urdu text-2xl block text-white">مرمت و مرمت</span>
              <h3 className="font-headline text-lg font-bold text-white">Repair Services</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* How It Works  */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary tracking-tight mb-2">How It Works</h2>
          <p className="text-on-surface-variant">Get started in three simple steps</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: '01', icon: Search, title: 'Search & Browse', desc: 'Find the right professional by category, location, or service type. Compare ratings and reviews.', color: 'primary' },
            { step: '02', icon: Shield, title: 'Book with Confidence', desc: 'Connect directly with verified workers. Discuss your needs and agree on transparent pricing.', color: 'secondary' },
            { step: '03', icon: Sparkles, title: 'Get It Done', desc: 'Job gets completed to your satisfaction. Rate and review to help the community grow.', color: 'primary' },
          ].map((item, i) => (
            <div key={i} className="bg-surface-container-lowest rounded-2xl p-8 shadow-md shadow-stone-900/5 border border-outline-variant/10 text-left hover:shadow-lg hover:border-primary/15 transition-all group">
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-12 h-12 rounded-xl bg-${item.color}/10 flex items-center justify-center group-hover:bg-${item.color} transition-colors`}>
                  <item.icon className={`text-${item.color} w-5 h-5 group-hover:text-white transition-colors`} />
                </div>
                <span className="font-headline text-4xl font-bold text-outline-variant/30">{item.step}</span>
              </div>
              <h3 className="font-bold text-lg text-on-surface mb-2">{item.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Value Prop */}
      <section className="bg-surface-container-low py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
            <img 
              className="rounded-2xl shadow-2xl relative z-10 w-full grayscale-[30%] hover:grayscale-0 transition-all duration-500" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyoy6tMRs4oHFYinrWf9BRSXPZNeuCPgcmUbbFoic2ll52oRYrQ56TRDeyW16WisBQZ1T2-p7Ust7AQMvHwnCbv6jNoQGROIpGbmib_zL0ApYld__nUkGe1zMnXycDTNQ-YWVXfFvOk_-6FZXkxa-30KWZ3GzjobtsH6F_9emiP0yVumpjXp3YzpI2_yNEEJp1uXEkafEXfI7t37YAqx_XRCzNyW3H31yP0TFxreUzgSk-y-LGsyXVTCYtMXCB4zJCrCuX5XlwmfI" 
              alt="Workers Shaking Hands"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-xl z-20 flex items-center space-x-4 border border-outline-variant/10">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-md shadow-primary/20">
                <Verified className="text-white w-7 h-7" />
              </div>
              <div className="text-left">
                <p className="font-bold text-on-surface">100% Verified</p>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest">Trust Guaranteed</p>
              </div>
            </div>
          </div>
          <div className="text-left">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">Your Work, <br/>Our Pride.</h2>
            <p className="text-on-surface-variant text-lg mb-8 leading-relaxed">We connect the heartbeat of Pakistan's workforce with people who value quality craftsmanship. From our local barbers to master masons, every contract is a step towards a stronger community.</p>
            <div className="space-y-5">
              <div className="flex items-start space-x-4 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10 hover:border-primary/15 transition-colors">
                <div className="bg-primary/10 p-2.5 rounded-xl shrink-0">
                  <CreditCard className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold">Transparent Earnings</h4>
                  <p className="text-sm text-on-surface-variant">Direct payments, no hidden cuts for the artisan.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10 hover:border-secondary/15 transition-colors">
                <div className="bg-secondary/10 p-2.5 rounded-xl shrink-0">
                  <Star className="text-secondary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold">Reliable Ratings</h4>
                  <p className="text-sm text-on-surface-variant">Hire based on real community feedback and past work.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10 hover:border-primary/15 transition-colors">
                <div className="bg-primary/10 p-2.5 rounded-xl shrink-0">
                  <Zap className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold">Quick & Easy</h4>
                  <p className="text-sm text-on-surface-variant">Post a job and get responses within hours, not days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="bg-primary rounded-2xl p-12 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-secondary/20 blur-3xl"></div>
          <h2 className="font-urdu text-4xl md:text-5xl text-white/90 mb-4 relative z-10">آج ہی کام شروع کریں</h2>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-3 relative z-10">Start Working with Contract-kar Today</h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto relative z-10">Join thousands of professionals and clients building Pakistan's largest work marketplace.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Link to="/post-job" className="bg-secondary text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition-all hover:shadow-secondary/30">
              Post a Job
            </Link>
            <Link to="/browse" className="bg-white text-primary px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition-all">
              Find Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
