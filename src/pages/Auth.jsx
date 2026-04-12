import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Mail, Lock, CheckCircle, Headphones, UserCheck } from 'lucide-react';
import ToggleSlider from '../components/ToggleSlider';
import { useAuth } from '../context/AuthContext';

const Auth = () => {
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('worker');

  // Form State
  const [fullName, setFullName] = useState('');
  const [identity, setIdentity] = useState(''); // email/phone
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    
    // Convert identity to basic validation schema mapping
    const isEmail = identity.includes('@');
    
    let res;
    if (mode === 'login') {
      res = await login(identity, password); // We support exact email currently by the backend schema login
    } else {
      const userData = {
        fullName,
        email: isEmail ? identity : undefined,
        phone: !isEmail ? identity : '0300-0000000', // Mocking basic phone rule if they provided email instead
        password,
        role
      };
      res = await register(userData);
    }
    
    setIsSubmitting(false);

    if (res?.success) {
      navigate('/');
    } else {
      setErrorMsg(res?.message || 'Authentication failed. Make sure your credentials are correct.');
    }
  };

  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Left Side: Editorial & Branding */}
      <section className="hidden md:flex md:w-1/2 lg:w-3/5 bg-primary relative items-center justify-center p-12 overflow-hidden text-left">
        {/* Decorative Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuB1g68oXynabop2edLlKEsG6dF57ET0AVHdvUh_Cqz5AovmXiW1YHuba_FiLPCbNBOYMgWtpEETMnLPq9WdkEQ0346SfN2zj8Zecmvh7rRfygCcl79XN9N6xUEC9h7J6QFGvApEr7aCWUnDIy4Wk2L_N0jPhwloiS6lg08s8KOC7OMrMxkexLOIwg9hwmWuAA_2Q077MkDQ8tTgHfFEkxZelAkYQp6a6OHLEvUkTRykfGEBItiXEAdCJxd46j3uISRGzblJgU6_H1k')] bg-repeat"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container rounded-full blur-[120px] -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-container opacity-20 rounded-full blur-[120px] -ml-48 -mb-48"></div>
        <div className="relative z-10 max-w-xl">
          <div className="mb-12 inline-block">
            <Link to="/" className="text-4xl font-headline italic font-bold text-on-primary tracking-tight hover:opacity-80 transition-opacity">Contract-kar</Link>
          </div>
          <h1 className="text-5xl lg:text-7xl font-headline font-bold text-on-primary leading-tight mb-8">
            Empowering the <span className="italic text-secondary-fixed">Modern Artisan</span> of Pakistan.
          </h1>
          <div className="space-y-4">
            <p className="text-2xl font-urdu text-secondary-fixed leading-loose">
              Kaam Dhundo. Kaam Do.
            </p>
            <p className="text-on-primary/80 text-lg font-light tracking-wide max-w-md">
              Connecting skilled professionals with the projects that matter. Join the community built on heritage and trust.
            </p>
          </div>
          <div className="mt-16 pt-16 border-t border-on-primary/10 grid grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-headline font-bold text-on-primary">50k+</p>
              <p className="text-xs font-label uppercase tracking-widest text-on-primary/60">Verified Workers</p>
            </div>
            <div>
              <p className="text-3xl font-headline font-bold text-on-primary">120+</p>
              <p className="text-xs font-label uppercase tracking-widest text-on-primary/60">Skill Categories</p>
            </div>
            <div>
              <p className="text-3xl font-headline font-bold text-on-primary">24/7</p>
              <p className="text-xs font-label uppercase tracking-widest text-on-primary/60">Local Support</p>
            </div>
          </div>
        </div>
        {/* Background Image Integration */}
        <div className="absolute bottom-0 right-0 w-full h-1/2 opacity-20">
          <img 
            alt="Traditional Wood Carving" 
            className="w-full h-full object-cover grayscale" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxA7TKn6l1o45PLEHoan_XjwOnCYdMMvKx8iDLBfZ2NaJgG6WTKPaHc6mmK1UpYypv-IHub4yEFSVvrRDtf-GhPTtOplPy2RZ3-nKs42-6eEHem8jIcr6uiSC1_ACuoXUGW76rxrrjC5J1zpllzV1ubOyI6wnombPYwCH083jE9jWiLaEsvGDe9vbBlhTkoCrJ22navtHirXRp3k7vC0WeOHeRsCOhwHzyBA9tOkJ4D0r_-3-1TBo4XHckW7IEvWv8Ip3wjo62KsI" 
          />
        </div>
      </section>

      {/* Right Side: Interaction Canvas */}
      <section className="flex-1 bg-surface flex flex-col items-center justify-center p-6 md:p-12 lg:p-24 relative overflow-y-auto">
        <div className="w-full max-w-md space-y-10 text-left">
          
          {/* Back to Home — Mobile & Desktop */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          {/* Header Switcher */}
          <div className="flex flex-col gap-6">
            <ToggleSlider 
              options={[
                { label: 'Login', value: 'login' },
                { label: 'Sign Up', value: 'signup' }
              ]}
              activeOption={mode}
              onChange={(value) => {
                setMode(value);
                setErrorMsg('');
              }}
              className="w-full"
            />
            <div className="space-y-1">
              <h2 className="text-3xl font-headline font-bold text-on-surface">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-on-surface-variant text-sm">
                {mode === 'login' ? 'Please enter your details to continue.' : 'Join the modern artisan marketplace.'}
              </p>
            </div>
            {errorMsg && (
              <div className="p-3 mb-2 text-sm text-error bg-error/10 border border-error/20 rounded-lg">
                {errorMsg}
              </div>
            )}
          </div>

          {/* Role Selection Only for Signup */}
          {mode === 'signup' && (
            <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-1">
              <button 
                type="button"
                onClick={() => setRole('worker')}
                className={`relative flex flex-col p-4 rounded-xl border-2 transition-all text-left ${role === 'worker' ? 'bg-primary/5 border-primary shadow-sm' : 'bg-surface-container-low border-transparent hover:border-outline-variant'}`}
              >
                <Briefcase className={`mb-2 w-6 h-6 ${role === 'worker' ? 'text-primary' : 'text-on-surface-variant'}`} />
                <span className="font-bold text-sm">Worker / Artisan</span>
                <span className="text-[10px] text-on-surface-variant">I want to provide my skills</span>
                {role === 'worker' && <CheckCircle className="absolute top-2 right-2 w-4 h-4 text-primary" />}
              </button>
              <button 
                type="button"
                onClick={() => setRole('client')}
                className={`relative flex flex-col p-4 rounded-xl border-2 transition-all text-left ${role === 'client' ? 'bg-secondary/5 border-secondary shadow-sm' : 'bg-surface-container-low border-transparent hover:border-outline-variant'}`}
              >
                <UserCheck className={`mb-2 w-6 h-6 ${role === 'client' ? 'text-secondary' : 'text-on-surface-variant'}`} />
                <span className="font-bold text-sm">Hire a Pro / Client</span>
                <span className="text-[10px] text-on-surface-variant">I want to hire someone</span>
                {role === 'client' && <CheckCircle className="absolute top-2 right-2 w-4 h-4 text-secondary" />}
              </button>
            </div>
          )}

          {/* Form Section */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              {mode === 'signup' && (
                 <div className="group animate-in fade-in">
                 <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2 ml-1">
                   Full Name
                 </label>
                 <input 
                   required
                   value={fullName}
                   onChange={e => setFullName(e.target.value)}
                   className="w-full bg-surface-container-lowest border-none ring-1 ring-surface-container-highest rounded-full px-6 py-4 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40" 
                   placeholder="e.g., Ahmed Ali" 
                   type="text"
                 />
               </div>
              )}
              <div className="group">
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2 ml-1" htmlFor="identity">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant/40 w-5 h-5" />
                  <input 
                    required
                    value={identity}
                    onChange={e => setIdentity(e.target.value)}
                    className="w-full bg-surface-container-lowest border-none ring-1 ring-surface-container-highest rounded-full px-14 py-4 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40 placeholder:italic" 
                    id="identity" 
                    placeholder="email@example.com" 
                    type="email"
                  />
                </div>
              </div>
              <div className="group">
                <div className="flex justify-between items-center mb-2 ml-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="password">
                    Password
                  </label>
                  {mode === 'login' && <button className="text-[10px] font-bold text-primary uppercase tracking-tighter hover:underline" type="button">Forgot?</button>}
                </div>
                <div className="relative">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant/40 w-5 h-5" />
                  <input 
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-surface-container-lowest border-none ring-1 ring-surface-container-highest rounded-full px-14 py-4 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/40" 
                    id="password" 
                    placeholder="••••••••" 
                    type="password"
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <button disabled={isSubmitting} className="w-full py-4 px-8 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50" type="submit">
                <span>{isSubmitting ? 'Processing...' : (mode === 'login' ? 'Sign In' : 'Create Account')}</span>
                {!isSubmitting && <ArrowRight className="group-hover:translate-x-1 transition-transform" />}
              </button>
              
              <div className="relative flex items-center py-4">
                <div className="flex-grow border-t border-surface-container-high"></div>
                <span className="flex-shrink mx-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant/50">or continue with</span>
                <div className="flex-grow border-t border-surface-container-high"></div>
              </div>
              
              <button className="w-full py-4 px-8 bg-surface-container-lowest border border-surface-container-high text-on-surface rounded-full font-semibold hover:bg-surface-container-low transition-all flex items-center justify-center gap-3" type="button">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                <span>Google</span>
              </button>
            </div>
          </form>

          {/* Footer Branding Link */}
          <div className="pt-12 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/40">
              © 2024 Contract-kar • Built in Pakistan
            </p>
          </div>
        </div>
        {/* Floating Support Bubble */}
        <button className="fixed bottom-8 right-8 w-14 h-14 bg-secondary-container text-on-secondary-container rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
          <Headphones size={24} />
        </button>
      </section>
    </main>
  );
};

// Mock icons if not imported
const Briefcase = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>;

export default Auth;
