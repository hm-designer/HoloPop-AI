import React, { useState } from 'react';
import { Menu, X, ArrowRight, CheckCircle, Store, Layers, Clock, Zap, MessageSquare } from 'lucide-react';
import { Button } from './components/Button';
import { Demo } from './components/Demo';

function App() {
  const [view, setView] = useState<'landing' | 'demo'>('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateToDemo = () => {
    setView('demo');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setView('landing');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-brand-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={navigateToHome}>
              <Store className="h-8 w-8 text-brand-700 mr-2" />
              <span className="font-serif text-xl font-bold tracking-tight text-gray-900">Collective-Brand Gen</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" onClick={navigateToHome} className="text-sm font-medium text-gray-600 hover:text-brand-600">How it works</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-brand-600">Features</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-brand-600">Showcase</a>
              <Button onClick={navigateToDemo} size="sm">Try the Generator</Button>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-500 hover:text-gray-900">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#" onClick={navigateToHome} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Home</a>
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Features</a>
              <button onClick={() => { navigateToDemo(); setMobileMenuOpen(false); }} className="w-full mt-4 bg-brand-700 text-white px-3 py-3 rounded-md font-medium">Try Generator</button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Switcher */}
      {view === 'demo' ? (
        <Demo />
      ) : (
        <>
          {/* Hero Section */}
          <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center max-w-4xl mx-auto">
                <div className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-800 mb-6">
                  <Zap className="mr-2 h-4 w-4 text-accent-600" />
                  <span>Now powering 500+ Collective Brand Campaigns</span>
                </div>
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
                  Collective-Brand <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-700 to-accent-600">
                    Holiday Pop-Up Generator
                  </span>
                </h1>
                <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                  An AI-Driven Concept Tool for Collective Brand Spaces. Analyze shared identities and generate immersive seasonal concepts.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" onClick={navigateToDemo} className="shadow-xl shadow-brand-500/20">
                    Generate Concept
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline">
                    Book Consultation
                  </Button>
                </div>
              </div>

              {/* Hero Image Mockup */}
              <div className="mt-16 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 h-20 bottom-0"></div>
                <img 
                  src="https://picsum.photos/1200/600?grayscale" 
                  alt="Modern Retail Interior" 
                  className="rounded-2xl shadow-2xl border border-gray-200 w-full object-cover h-[400px] md:h-[600px] brightness-105"
                />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center space-x-4 z-20 w-[90%] md:w-auto">
                   <div className="h-10 w-10 bg-brand-100 rounded-full flex items-center justify-center">
                     <Layers className="h-5 w-5 text-brand-600" />
                   </div>
                   <div>
                     <p className="text-xs font-semibold text-gray-500 uppercase">Analysis Complete</p>
                     <p className="font-serif font-medium text-gray-900">Concept: Nordic Collective Market</p>
                   </div>
                   <div className="hidden md:block h-8 w-px bg-gray-200 mx-4"></div>
                   <div className="hidden md:flex -space-x-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-gray-300"></div>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">From Collective Identity to Built Experience</h2>
                <p className="mt-4 text-gray-600">Streamline your design workflow for multi-brand spaces.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  { title: "Upload Assets", desc: "Share collective logo, guidelines, and space photos.", icon: "1" },
                  { title: "AI Analysis", desc: "System extracts key shared visual & tonal characteristics.", icon: "2" },
                  { title: "Concept Gen", desc: "Get tailored holiday themes & material palettes.", icon: "3" },
                  { title: "Execution", desc: "Export specs for your design & build team.", icon: "4" },
                ].map((step, idx) => (
                  <div key={idx} className="relative p-6 bg-white rounded-xl shadow-sm border border-gray-100 group hover:-translate-y-1 transition-transform duration-300">
                    <div className="h-12 w-12 bg-brand-50 text-brand-700 rounded-lg flex items-center justify-center font-bold text-xl mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      {step.icon}
                    </div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Value Proposition Split */}
          <section className="py-24">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                 {/* For Brands */}
                 <div className="space-y-6">
                    <div className="inline-block px-3 py-1 bg-accent-50 text-accent-700 rounded-full text-xs font-bold uppercase tracking-wide">For Collectives</div>
                    <h3 className="font-serif text-3xl font-bold text-gray-900">Unify Your Narrative</h3>
                    <p className="text-gray-600 text-lg">Never get a proposal that feels disjointed. Ensure every pop-up aligns with your collective's shared identity while embracing the season.</p>
                    <ul className="space-y-4 pt-4">
                      {[
                        "Faster campaign launches for groups",
                        "Consistent voice across member brands",
                        "Visual briefs that designers understand"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center text-gray-700">
                          <CheckCircle className="h-5 w-5 text-brand-500 mr-3" />
                          {item}
                        </li>
                      ))}
                    </ul>
                 </div>

                 {/* For Designers */}
                 <div className="space-y-6">
                    <div className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wide">For Agency Designers</div>
                    <h3 className="font-serif text-3xl font-bold text-gray-900">Accelerate Concepting</h3>
                    <p className="text-gray-600 text-lg">Skip the blank page. Get a solid, brand-aligned conceptual foundation to refine and apply your creative magic to.</p>
                    <ul className="space-y-4 pt-4">
                      {[
                        "Instant moodboard generation",
                        "Material & zoning suggestions",
                        "Focus on detailing, not basic strategy"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center text-gray-700">
                          <CheckCircle className="h-5 w-5 text-gray-400 mr-3" />
                          {item}
                        </li>
                      ))}
                    </ul>
                 </div>
               </div>
             </div>
          </section>

          {/* Before/After Case Studies */}
          <section className="py-24 bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                 <h2 className="font-serif text-3xl md:text-4xl font-bold">Transformation Stories</h2>
                 <p className="mt-4 text-gray-400">See how generic spaces become immersive collective worlds.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {/* Case Study 1 */}
                 <div className="group relative overflow-hidden rounded-2xl">
                    <div className="grid grid-cols-2 h-[400px]">
                      <div className="relative">
                         <img src="https://picsum.photos/400/800?random=1" className="h-full w-full object-cover filter grayscale opacity-60" alt="Before" />
                         <span className="absolute top-4 left-4 bg-black/50 px-2 py-1 text-xs rounded backdrop-blur-sm">Original Space</span>
                      </div>
                      <div className="relative">
                         <img src="https://picsum.photos/401/800?random=2" className="h-full w-full object-cover" alt="After" />
                         <span className="absolute top-4 right-4 bg-accent-600 px-2 py-1 text-xs rounded font-bold shadow-lg">Valentine's Pop-up</span>
                      </div>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black to-transparent p-8 pt-20">
                       <h3 className="text-xl font-bold font-serif">Maker's Guild Collective</h3>
                       <p className="text-sm text-gray-300 mt-1">Concept: "Crafted Love"</p>
                    </div>
                 </div>

                 {/* Case Study 2 */}
                 <div className="group relative overflow-hidden rounded-2xl">
                    <div className="grid grid-cols-2 h-[400px]">
                      <div className="relative">
                         <img src="https://picsum.photos/400/800?random=3" className="h-full w-full object-cover filter grayscale opacity-60" alt="Before" />
                         <span className="absolute top-4 left-4 bg-black/50 px-2 py-1 text-xs rounded backdrop-blur-sm">Original Space</span>
                      </div>
                      <div className="relative">
                         <img src="https://picsum.photos/401/800?random=4" className="h-full w-full object-cover" alt="After" />
                         <span className="absolute top-4 right-4 bg-brand-600 px-2 py-1 text-xs rounded font-bold shadow-lg">Lunar New Year</span>
                      </div>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black to-transparent p-8 pt-20">
                       <h3 className="text-xl font-bold font-serif">Urban Market Collective</h3>
                       <p className="text-sm text-gray-300 mt-1">Concept: "Golden Lantern Grove"</p>
                    </div>
                 </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-24 bg-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-serif text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
              <div className="space-y-8">
                {[
                  { q: "How accurate is the brand analysis?", a: "Our AI is trained on thousands of design archetypes. It extracts tone and visual keywords with 95% relevance to human perception." },
                  { q: "Can I export concepts for my own designer?", a: "Yes. You get a downloadable PDF package with moodboards, material lists, and zoning plans ready to hand off." },
                  { q: "Is this a full construction service?", a: "No. We provide the conceptual design and strategy. You will still need an interior designer or contractor for technical drawings and build." }
                ].map((faq, i) => (
                  <div key={i} className="border-b border-gray-100 pb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA / Footer */}
          <section className="py-24 bg-brand-50">
             <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">Ready to transform your retail space?</h2>
                <p className="text-xl text-gray-600 mb-10">Join 500+ collectives creating unforgettable holiday experiences.</p>
                <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg mx-auto text-left">
                   <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Work Email</label>
                        <input type="email" placeholder="name@company.com" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:border-brand-500 sm:text-sm px-4 py-2 border" />
                      </div>
                      <Button className="w-full justify-center">Get Early Access</Button>
                      <p className="text-xs text-center text-gray-500 mt-4">Free 14-day trial. No credit card required.</p>
                   </div>
                </div>
             </div>
          </section>

          <footer className="bg-white py-12 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center mb-4 md:mb-0">
                <Store className="h-6 w-6 text-brand-700 mr-2" />
                <span className="font-serif font-bold text-gray-900">Collective-Brand Gen</span>
              </div>
              <p className="text-gray-400 text-sm">© 2024 Collective-Brand Gen. All rights reserved.</p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;