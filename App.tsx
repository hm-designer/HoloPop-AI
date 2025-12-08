import React, { useState } from 'react';
import { Menu, X, ArrowRight, CheckCircle, Store, Layers, Clock, Zap, MessageSquare, Sparkles, Layout, Palette, Users, FileText, Share2, Eye } from 'lucide-react';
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
              <a href="#features" className="text-sm font-medium text-gray-600 hover:text-brand-600">Features</a>
              <a href="#case-studies" className="text-sm font-medium text-gray-600 hover:text-brand-600">Case Studies</a>
              <Button onClick={navigateToDemo} size="sm">Try the demo</Button>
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
              <a href="#features" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Features</a>
              <button onClick={() => { navigateToDemo(); setMobileMenuOpen(false); }} className="w-full mt-4 bg-brand-700 text-white px-3 py-3 rounded-md font-medium">Try the demo</button>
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
                  <Sparkles className="mr-2 h-4 w-4 text-accent-600" />
                  <span>AI-powered brand analysis + holiday pop-up design</span>
                </div>
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
                  Transform Collective Spaces into <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-700 to-accent-600">
                    Immersive Holiday Pop-Ups
                  </span>
                </h1>
                <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                  Analyze your brand assets and instantly generate seasonal interior renovation concepts that tell your shared story.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" onClick={navigateToDemo} className="shadow-xl shadow-brand-500/20">
                    Try the demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline">
                    Book a consultation
                  </Button>
                </div>
              </div>

              {/* Hero Image Mockup */}
              <div className="mt-16 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 h-32 bottom-0"></div>
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
                  alt="Modern Retail Interior Transformation" 
                  className="rounded-2xl shadow-2xl border border-gray-200 w-full object-cover h-[400px] md:h-[600px] brightness-105"
                />
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">How it works</h2>
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto">From upload to full concept in minutes.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>

                {[
                  { title: "Upload Assets", desc: "Upload logo, brand guidelines, and existing space photos.", icon: <UploadIcon /> },
                  { title: "AI Analysis", desc: "System extracts key characteristics like tone and visual identity.", icon: <Eye className="w-6 h-6" /> },
                  { title: "Generate Concept", desc: "Get holiday-themed interior proposals adapted to your space.", icon: <Sparkles className="w-6 h-6" /> },
                  { title: "Download & Share", desc: "Export proposal packages to share with your team or designers.", icon: <Share2 className="w-6 h-6" /> },
                ].map((step, idx) => (
                  <div key={idx} className="relative p-6 bg-white rounded-xl shadow-sm border border-gray-100 group hover:-translate-y-1 transition-transform duration-300">
                    <div className="w-14 h-14 bg-brand-50 text-brand-700 rounded-full border-4 border-white shadow-sm flex items-center justify-center font-bold text-xl mb-4 mx-auto md:mx-0 z-10 relative">
                      {step.icon}
                    </div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Key Features Section */}
          <section id="features" className="py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">Key Features</h2>
                <p className="mt-4 text-gray-600">Everything you need to conceptualize your seasonal space.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { icon: <Eye className="w-6 h-6 text-brand-600" />, title: "Brand Identity Analysis", desc: "Deep learning algorithms decode your visual language, tone, and audience to ensure on-brand designs." },
                  { icon: <Clock className="w-6 h-6 text-brand-600" />, title: "Seasonal Concept Generator", desc: "Instantly apply themes like Christmas, Lunar New Year, or Valentine's to your specific space." },
                  { icon: <Layout className="w-6 h-6 text-brand-600" />, title: "Smart Zoning & Layouts", desc: "Get intelligent suggestions for product zones, flow, and focal points within your existing footprint." },
                  { icon: <Palette className="w-6 h-6 text-brand-600" />, title: "Visual Moodboards", desc: "Curated material palettes and mood images that tell your specific brand story." },
                  { icon: <Users className="w-6 h-6 text-brand-600" />, title: "Collaboration Tools", desc: "Comment, version, and refine concepts with your internal team or external agency." },
                  { icon: <FileText className="w-6 h-6 text-brand-600" />, title: "Export Ready", desc: "Download high-res visualizations and PDF summaries for immediate stakeholder buy-in." }
                ].map((feature, i) => (
                  <div key={i} className="p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center mb-6">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Case Studies / Before-After */}
          <section id="case-studies" className="py-24 bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                 <h2 className="font-serif text-3xl md:text-4xl font-bold">Transformation Stories</h2>
                 <p className="mt-4 text-gray-400">See how we bridge brand strategy and spatial design.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                 {/* Case Study 1 */}
                 <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 h-[350px]">
                      <div className="relative rounded-xl overflow-hidden">
                         <img src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=800" className="h-full w-full object-cover filter grayscale opacity-70" alt="Before" />
                         <span className="absolute top-4 left-4 bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded backdrop-blur-sm">Before</span>
                      </div>
                      <div className="relative rounded-xl overflow-hidden shadow-2xl">
                         <img src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=800" className="h-full w-full object-cover" alt="After" />
                         <span className="absolute top-4 right-4 bg-accent-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded shadow-md">After</span>
                      </div>
                    </div>
                    <div>
                       <h3 className="text-2xl font-bold font-serif">The Makers Collective</h3>
                       <p className="text-gray-400 mt-2 text-sm uppercase tracking-wide">Brand Identity: Earthy, Handcrafted, Warm</p>
                       <p className="text-gray-300 mt-4 leading-relaxed">"The tool correctly identified our need for natural textures. The generated 'Nordic Winter' concept used our existing shelving but added warm lighting and raw pine elements to create intimacy."</p>
                    </div>
                 </div>

                 {/* Case Study 2 */}
                 <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 h-[350px]">
                      <div className="relative rounded-xl overflow-hidden">
                         <img src="https://images.unsplash.com/photo-1528698791143-29402e3b23c4?auto=format&fit=crop&q=80&w=800" className="h-full w-full object-cover filter grayscale opacity-70" alt="Before" />
                         <span className="absolute top-4 left-4 bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded backdrop-blur-sm">Before</span>
                      </div>
                      <div className="relative rounded-xl overflow-hidden shadow-2xl">
                         <img src="https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&q=80&w=800" className="h-full w-full object-cover" alt="After" />
                         <span className="absolute top-4 right-4 bg-brand-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded shadow-md">After</span>
                      </div>
                    </div>
                    <div>
                       <h3 className="text-2xl font-bold font-serif">Neon Future Hub</h3>
                       <p className="text-gray-400 mt-2 text-sm uppercase tracking-wide">Brand Identity: Bold, Tech-forward, Gen Z</p>
                       <p className="text-gray-300 mt-4 leading-relaxed">"We needed a Lunar New Year concept that didn't feel traditional. The AI proposed a 'Cyber-Lantern' theme that used neon acrylics to interpret the holiday, perfectly matching our brand code."</p>
                    </div>
                 </div>
              </div>
            </div>
          </section>

          {/* Why This Tool / Benefits */}
          <section className="py-24 bg-brand-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                 <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">Why choose Collective-Brand Gen?</h2>
                 <p className="mt-4 text-gray-600">Bridging the gap between brand strategy and spatial execution.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                 <div className="p-6">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                       <Zap className="w-8 h-8 text-accent-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Faster Cycles</h3>
                    <p className="text-gray-600">Reduce traditional briefing and proposal times by 70%. Launch campaigns faster.</p>
                 </div>
                 <div className="p-6">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                       <MessageSquare className="w-8 h-8 text-accent-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Reduce Friction</h3>
                    <p className="text-gray-600">Eliminate miscommunication. Visual briefs keep everyone aligned on the narrative.</p>
                 </div>
                 <div className="p-6">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                       <Layers className="w-8 h-8 text-accent-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Low Risk Testing</h3>
                    <p className="text-gray-600">Visualize multiple concepts and test ideas before investing in physical construction.</p>
                 </div>
              </div>
            </div>
          </section>

          {/* For Brands & For Designers Split */}
          <section className="py-24 bg-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                 {/* For Brands */}
                 <div className="space-y-6 pr-8 border-b lg:border-b-0 lg:border-r border-gray-100 pb-12 lg:pb-0">
                    <div className="inline-block px-3 py-1 bg-brand-100 text-brand-800 rounded-full text-xs font-bold uppercase tracking-wide">For Brand Owners</div>
                    <h3 className="font-serif text-3xl font-bold text-gray-900">Clearer Briefs & Better Control</h3>
                    <p className="text-gray-600 text-lg">Take control of your brand's physical narrative. Generate concepts that you can confidently hand off to production teams.</p>
                    <ul className="space-y-4 pt-4">
                      <li className="flex items-center text-gray-700"><CheckCircle className="h-5 w-5 text-brand-500 mr-3" /> Quick holiday campaign turnaround</li>
                      <li className="flex items-center text-gray-700"><CheckCircle className="h-5 w-5 text-brand-500 mr-3" /> Maintain consistent brand voice</li>
                      <li className="flex items-center text-gray-700"><CheckCircle className="h-5 w-5 text-brand-500 mr-3" /> Visual alignment before spending budget</li>
                    </ul>
                 </div>

                 {/* For Designers */}
                 <div className="space-y-6 pl-0 lg:pl-8">
                    <div className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wide">For Interior Designers</div>
                    <h3 className="font-serif text-3xl font-bold text-gray-900">Structured Analysis & Inspiration</h3>
                    <p className="text-gray-600 text-lg">Use AI as your junior concept artist. Get a solid foundation of brand analysis and moodboards to refine and customize.</p>
                    <ul className="space-y-4 pt-4">
                      <li className="flex items-center text-gray-700"><CheckCircle className="h-5 w-5 text-gray-400 mr-3" /> Ready-made concept directions</li>
                      <li className="flex items-center text-gray-700"><CheckCircle className="h-5 w-5 text-gray-400 mr-3" /> Deep brand identity decoding</li>
                      <li className="flex items-center text-gray-700"><CheckCircle className="h-5 w-5 text-gray-400 mr-3" /> Focus on detailing and execution</li>
                    </ul>
                 </div>
               </div>
             </div>
          </section>

          {/* FAQ */}
          <section className="py-24 bg-gray-50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-serif text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {[
                  { q: "How accurate is the brand analysis?", a: "Our AI is trained on thousands of retail case studies and design archetypes. It extracts tone, audience, and visual keywords with high relevance to professional brand strategies." },
                  { q: "Which holidays and themes are supported?", a: "We support major global holidays including Christmas, Lunar New Year, Valentine's Day, Summer Solstice, and Halloween, with more added seasonally." },
                  { q: "Can I export concepts for my own designer?", a: "Absolutely. The main goal is to facilitate communication. You get a downloadable package with visual references, material lists, and zoning plans." },
                  { q: "Is this a design tool or a full construction service?", a: "This is a conceptual design tool. We provide the strategy and visualization. You will need an interior designer or contractor for technical drawings and physical build." }
                ].map((faq, i) => (
                  <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact / CTA Section */}
          <section className="py-24 bg-white border-t border-gray-100">
             <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">Start your next holiday pop-up</h2>
                <p className="text-xl text-gray-600 mb-10">Join forward-thinking brands creating immersive retail experiences.</p>
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 max-w-lg mx-auto text-left">
                   <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Brand Name</label>
                        <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm px-4 py-2 border" placeholder="e.g. Acme Collective" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Work Email</label>
                        <input type="email" placeholder="name@company.com" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm px-4 py-2 border" />
                      </div>
                      <Button className="w-full justify-center">Request Demo</Button>
                      <p className="text-xs text-center text-gray-500 mt-4">No credit card required for demo request.</p>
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
              <div className="flex space-x-6 text-sm text-gray-500">
                <a href="#" className="hover:text-brand-600">Privacy</a>
                <a href="#" className="hover:text-brand-600">Terms</a>
                <a href="#" className="hover:text-brand-600">Contact</a>
              </div>
              <p className="text-gray-400 text-sm mt-4 md:mt-0">© 2024 Collective-Brand Gen.</p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

function UploadIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  );
}

export default App;