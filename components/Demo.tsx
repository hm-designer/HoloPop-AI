import React, { useState, useRef } from 'react';
import { Sparkles, Loader2, ArrowRight, Layout, Palette, Box, Upload, Image as ImageIcon, ChevronRight, Download } from 'lucide-react';
import { generatePopUpProposal } from '../services/geminiService';
import { BrandInput, GeneratedProposal, Holiday } from '../types';
import { Button } from './Button';

export const Demo: React.FC = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedProposal | null>(null);
  const [activeConceptIndex, setActiveConceptIndex] = useState(0);
  
  const [input, setInput] = useState<BrandInput>({
    name: "",
    industry: "",
    description: "",
    targetAudience: ""
  });
  const [selectedHoliday, setSelectedHoliday] = useState<Holiday>(Holiday.Christmas);
  
  // Image Upload State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!input.name || !input.description) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // If an image is selected, strip the data URL prefix to get raw base64
      let rawBase64Image = undefined;
      if (selectedImage) {
        rawBase64Image = selectedImage.split(',')[1];
      }

      const data = await generatePopUpProposal(input, selectedHoliday, rawBase64Image);
      setResult(data);
      setStep(2);
      setActiveConceptIndex(0);
    } catch (err) {
      setError("Failed to generate concept. Please ensure your API Key is valid and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setStep(1);
    setInput({
      name: "",
      industry: "",
      description: "",
      targetAudience: ""
    });
    setSelectedImage(null);
    setActiveConceptIndex(0);
  };

  const activeConcept = result?.concepts[activeConceptIndex];

  if (step === 1) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-brand-50 p-8 border-b border-brand-100">
            <h2 className="text-3xl font-serif font-semibold text-brand-900 mb-2">Design Your Collective Space</h2>
            <p className="text-gray-600">Tell us about your collective identity, and we'll design a shared holiday pop-up strategy.</p>
          </div>
          
          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Collective / Brand Name</label>
                <input
                  name="name"
                  value={input.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  placeholder="e.g. The Makers Guild"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                <input
                  name="industry"
                  value={input.industry}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  placeholder="e.g. Artisanal Crafts & Wellness"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Collective Description & Vibe</label>
              <textarea
                name="description"
                value={input.description}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                placeholder="Describe the shared identity, tone, and what brings your brands together..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
              <input
                name="targetAudience"
                value={input.targetAudience}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                placeholder="e.g. Design-conscious locals looking for unique gifts"
              />
            </div>

            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Existing Space (Optional)</label>
              <div 
                className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center transition-colors ${selectedImage ? 'border-brand-500 bg-brand-50' : 'border-gray-300 hover:border-brand-400'}`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
                
                {selectedImage ? (
                  <div className="relative w-full h-48">
                    <img src={selectedImage} alt="Preview" className="w-full h-full object-contain rounded-md" />
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
                      className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
                    >
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                    <p className="mt-2 text-sm text-brand-700 font-medium">Image selected</p>
                  </div>
                ) : (
                  <div className="cursor-pointer">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-400">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-medium text-gray-900">Upload a photo of your space</p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB. AI will visualize the transformation.</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Holiday Season</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.values(Holiday).map((h) => (
                  <button
                    key={h}
                    onClick={() => setSelectedHoliday(h)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                      selectedHoliday === h
                        ? 'bg-brand-100 border-brand-500 text-brand-900 ring-1 ring-brand-500'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <Button 
                onClick={handleGenerate} 
                disabled={loading || !input.name}
                size="lg"
                className="w-full md:w-auto min-w-[200px]"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Concepts...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Proposals
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Result View
  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div>
           <h2 className="text-3xl font-serif font-bold text-gray-900">Collective Pop-up Proposals</h2>
           <p className="text-gray-500 mt-1">Generated for <span className="font-semibold text-brand-700">{input.name}</span> • {selectedHoliday} Edition</p>
        </div>
        <Button variant="outline" onClick={handleReset} className="mt-4 md:mt-0">
          Start Over
        </Button>
      </div>

      {result && activeConcept && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1: Brand Analysis (Shared across concepts) */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Layout className="w-5 h-5 mr-2 text-brand-500" />
                Collective Analysis
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Archetype</label>
                  <p className="text-lg font-medium text-brand-800">{result.analysis.archetype}</p>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Tone</label>
                  <p className="text-gray-700">{result.analysis.tone}</p>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Keywords</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {result.analysis.keyCharacteristics.map((k, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">{k}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-900 to-brand-700 p-6 rounded-xl shadow-lg text-white">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Palette className="w-5 h-5 mr-2 text-brand-200" />
                Suggested Materials
              </h3>
              <ul className="space-y-2">
                {activeConcept.materials.map((m, i) => (
                  <li key={i} className="flex items-start text-sm text-brand-100">
                    <span className="mr-2">•</span> {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2 & 3: Concept & Visuals */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Concept Tabs */}
            <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg w-fit">
              {result.concepts.map((concept, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveConceptIndex(idx)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeConceptIndex === idx
                      ? 'bg-white text-brand-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Option {idx + 1}: {concept.style}
                </button>
              ))}
            </div>

            {/* Hero Concept Card */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
               {/* Concept Title & Narrative */}
               <div className="p-6 border-b border-gray-100 bg-white">
                  <div className="flex items-center space-x-2 mb-2">
                     <span className="px-2 py-1 bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wide rounded">
                       {activeConcept.style}
                     </span>
                  </div>
                  <h2 className="text-3xl font-serif text-brand-900 font-bold mb-3">{activeConcept.conceptName}</h2>
                  <p className="text-gray-600 text-lg italic leading-relaxed">"{activeConcept.narrative}"</p>
               </div>

               {/* Full Width Image Container */}
               <div className="w-full bg-gray-100 relative group min-h-[300px]">
                  {activeConcept.generatedImage ? (
                    <div className="relative group">
                      <img 
                        src={activeConcept.generatedImage} 
                        alt={activeConcept.conceptName} 
                        className="w-full h-auto max-h-[650px] object-contain md:object-cover bg-gray-50"
                      />
                      <a 
                        href={activeConcept.generatedImage} 
                        download={`collective-popup-${activeConcept.conceptName.toLowerCase().replace(/\s/g, '-')}.png`}
                        className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center text-sm font-medium"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download Visual
                      </a>
                    </div>
                  ) : (
                    <div className="h-80 flex items-center justify-center bg-gray-200">
                      <div className="text-center text-gray-500">
                         <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                         <p>Visual generation unavailable</p>
                      </div>
                    </div>
                  )}
               </div>

               {/* Color Palette Footer */}
               <div className="p-6 bg-gray-50 border-t border-gray-100">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">Color Palette</h4>
                  <div className="flex gap-4">
                    {activeConcept.colorPalette.map((color, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-1">
                         <div className="w-12 h-12 rounded-full shadow-sm border border-gray-200" style={{ backgroundColor: color.includes('#') ? color : '#e5e7eb' }} title={color}></div>
                         <span className="text-xs text-gray-500 max-w-[80px] text-center truncate">{color}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>

            {/* Layout Zones */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {activeConcept.layoutZones.map((zone, idx) => (
                 <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-900">{zone.zoneName}</h4>
                      <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2 py-1 rounded">Zone 0{idx + 1}</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-3 uppercase tracking-wider">{zone.purpose}</p>
                    <p className="text-gray-700 text-sm leading-relaxed">{zone.designElement}</p>
                 </div>
               ))}
            </div>

             {/* Decor List */}
             <div className="bg-white p-6 rounded-xl border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Box className="w-5 h-5 mr-2 text-brand-500" />
                  Key Decor Elements
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeConcept.decorSuggestions.map((item, i) => (
                    <div key={i} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <ArrowRight className="w-4 h-4 text-accent-500 mr-3 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};