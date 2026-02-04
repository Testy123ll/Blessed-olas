import React from 'react';
import { Smartphone, Laptop, Fan, Tv, Speaker, ShoppingCart } from 'lucide-react';
import Button from './ui/Button';

const StudentPacks = () => {
    return (
        <section className="py-24 px-6 bg-[#0f172a] border-b border-slate-800">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 text-center">
                    <p className="text-yellow-500 font-bold mb-2 uppercase tracking-widest">Power for Schools</p>
                    <h2 className="text-4xl font-bold text-white uppercase">Campus Solutions</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Pack 1: The Fresher */}
                    <div className="bg-slate-900 border border-slate-700 p-8 rounded-lg hover:border-yellow-500 transition duration-300 group flex flex-col">
                        <div className="flex justify-center -mt-12 mb-6">
                            <div className="w-20 h-20 bg-slate-800 border-4 border-slate-900 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                                <Smartphone className="text-yellow-500" size={32} />
                            </div>
                        </div>
                        <h3 className="text-2xl font-black text-center text-white mb-2 uppercase italic">The Fresher</h3>
                        <p className="text-center text-slate-400 text-sm mb-6">Essential charging & lighting.</p>
                        
                        <div className="space-y-3 mb-8 flex-grow">
                             <div className="flex items-center gap-3 text-sm text-slate-300">
                                 <Smartphone size={16} className="text-green-500"/> Phone Charging
                             </div>
                             <div className="flex items-center gap-3 text-sm text-slate-300">
                                 <Laptop size={16} className="text-slate-500"/> No Laptop Support
                             </div>
                        </div>
                        
                        <div className="text-center mb-6">
                            <span className="text-3xl font-black text-white">₦55,000</span>
                        </div>
                        
                        <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                             Add to Cart <ShoppingCart size={18} />
                        </Button>
                    </div>

                    {/* Pack 2: The Scholar (Featured) */}
                     <div className="bg-slate-800 border-2 border-yellow-500 p-8 rounded-lg relative transform md:-translate-y-4 hover:scale-[1.02] transition duration-300 shadow-2xl flex flex-col">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-yellow-500 text-black font-bold px-4 py-1 rounded-b-lg text-xs uppercase tracking-wider">
                            Most Popular
                        </div>
                        <div className="flex justify-center -mt-12 mb-6">
                            <div className="w-20 h-20 bg-slate-900 border-4 border-yellow-500 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                                <Fan className="text-yellow-500" size={32} />
                            </div>
                        </div>
                        <h3 className="text-3xl font-black text-center text-white mb-2 uppercase italic">The Scholar</h3>
                        <p className="text-center text-slate-400 text-sm mb-6">Fan cooling & laptop work.</p>
                        
                        <div className="space-y-3 mb-8 flex-grow">
                             <div className="flex items-center gap-3 text-sm text-white font-bold">
                                 <Smartphone size={16} className="text-yellow-500"/> Phone Charging
                             </div>
                              <div className="flex items-center gap-3 text-sm text-white font-bold">
                                 <Fan size={16} className="text-yellow-500"/> Standing Fan
                             </div>
                             <div className="flex items-center gap-3 text-sm text-white font-bold">
                                 <Laptop size={16} className="text-yellow-500"/> Laptop Study
                             </div>
                        </div>
                        
                        <div className="text-center mb-6">
                            <span className="text-4xl font-black text-yellow-500">₦120,000</span>
                        </div>
                        
                        <Button variant="primary" className="w-full flex items-center justify-center gap-2">
                            Secure Now <ShoppingCart size={18} />
                        </Button>
                    </div>

                    {/* Pack 3: The Big Boy */}
                    <div className="bg-slate-900 border border-slate-700 p-8 rounded-lg hover:border-yellow-500 transition duration-300 group flex flex-col">
                        <div className="flex justify-center -mt-12 mb-6">
                            <div className="w-20 h-20 bg-slate-800 border-4 border-slate-900 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                                <Tv className="text-yellow-500" size={32} />
                            </div>
                        </div>
                        <h3 className="text-2xl font-black text-center text-white mb-2 uppercase italic">The Big Boy</h3>
                        <p className="text-center text-slate-400 text-sm mb-6">Entertainment center ready.</p>
                        
                        <div className="space-y-3 mb-8 flex-grow">
                             <div className="flex items-center gap-3 text-sm text-slate-300">
                                 <Fan size={16} className="text-green-500"/> Ceiling Fan
                             </div>
                              <div className="flex items-center gap-3 text-sm text-slate-300">
                                 <Tv size={16} className="text-green-500"/> 42" TV
                             </div>
                             <div className="flex items-center gap-3 text-sm text-slate-300">
                                 <Speaker size={16} className="text-green-500"/> Sound System
                             </div>
                        </div>
                        
                        <div className="text-center mb-6">
                             <span className="text-3xl font-black text-white">₦250,000</span>
                        </div>
                        
                        <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                             Add to Cart <ShoppingCart size={18} />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StudentPacks;
