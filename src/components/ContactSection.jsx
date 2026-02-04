import React, { useState } from 'react';
import { MessageCircle, Send, Upload, CheckCircle2, MapPin } from 'lucide-react';
import Button from './ui/Button';

const ContactSection = () => {
  const [formState, setFormState] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0f172a] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-yellow-500/5 skew-x-12 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
            <p className="text-yellow-500 font-bold mb-2 uppercase tracking-widest">Secure Comms</p>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase">Initialize Project</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            {/* Left Side: Rapid Action */}
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl flex flex-col justify-center items-center text-center relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
                 
                 <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <MessageCircle size={40} />
                 </div>
                 
                 <h3 className="text-2xl font-bold text-white mb-4">RAPID RESPONSE</h3>
                 <p className="text-slate-400 mb-8 max-w-sm">For residential quotes and immediate consultations. Direct line to our engineering team.</p>
                 
                 <a 
                    href="https://wa.me/2348000000000" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-full"
                 >
                    <button className="w-full bg-green-600 text-white font-bold py-4 px-8 rounded hover:bg-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-wide flex items-center justify-center gap-2">
                        Chat on WhatsApp <MessageCircle size={20} />
                    </button>
                 </a>
            </div>

            {/* Right Side: Detailed Enquiry */}
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl">
                {formState === 'success' ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                        <CheckCircle2 size={64} className="text-yellow-500 mb-6" />
                        <h3 className="text-2xl font-bold text-white mb-2">TRANSMISSION RECEIVED</h3>
                        <p className="text-slate-400">An engineer will analyze your load profile shortly.</p>
                        <button 
                            onClick={() => setFormState('idle')}
                            className="mt-8 text-yellow-500 hover:text-white underline"
                        >
                            Send another enquiry
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <MapPin size={20} className="text-yellow-500"/> 
                            COMMERCIAL ENQUIRY
                        </h3>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                                <input required type="text" className="w-full bg-slate-950 border border-slate-700 p-3 text-white focus:border-yellow-500 focus:outline-none rounded-sm transition" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                                <input required type="tel" className="w-full bg-slate-950 border border-slate-700 p-3 text-white focus:border-yellow-500 focus:outline-none rounded-sm transition" placeholder="+234..." />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Project Location</label>
                            <input required type="text" className="w-full bg-slate-950 border border-slate-700 p-3 text-white focus:border-yellow-500 focus:outline-none rounded-sm transition" placeholder="Lagos, Ikeja" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Project Type</label>
                            <select className="w-full bg-slate-950 border border-slate-700 p-3 text-white focus:border-yellow-500 focus:outline-none rounded-sm transition appearance-none">
                                <option>Residential Installation</option>
                                <option>Commercial Industrial</option>
                                <option>Solar Farm / Mini-Grid</option>
                                <option>Maintenance Request</option>
                            </select>
                        </div>

                        <div className="border-2 border-dashed border-slate-700 p-6 rounded-lg text-center hover:border-yellow-500/50 transition cursor-pointer group">
                            <Upload className="mx-auto text-slate-500 group-hover:text-yellow-500 mb-2 transition" />
                            <p className="text-sm text-slate-400">Optional: <span className="text-white group-hover:text-yellow-500 transition">Upload Roof Photo</span></p>
                        </div>

                        <Button 
                            type="submit" 
                            variant="primary" 
                            className="w-full"
                            icon={Send}
                        >
                            {formState === 'submitting' ? 'Transmitting...' : 'Submit Enquiry'}
                        </Button>
                    </form>
                )}
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
