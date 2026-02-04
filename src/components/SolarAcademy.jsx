import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const SolarAcademy = () => {
    return (
        <section className="py-24 px-6 bg-slate-950 border-b border-slate-800">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                         <p className="text-yellow-500 font-bold mb-2 uppercase tracking-widest">Solar Academy</p>
                         <h2 className="text-4xl font-bold text-white uppercase mb-6">Tubular vs Lithium</h2>
                         <p className="text-slate-400 mb-8 max-w-md">Understanding your energy storage options is crucial. While Tubular batteries have a lower entry cost, Lithium offers superior longevity and zero maintenance.</p>
                         
                         <div className="space-y-6">
                             {/* Metric 1: Lifespan */}
                             <div>
                                 <div className="flex justify-between text-sm font-bold text-slate-300 mb-2">
                                     <span>Lifespan (Cycles)</span>
                                 </div>
                                 <div className="h-6 w-full bg-slate-900 rounded-full overflow-hidden relative border border-slate-800">
                                     {/* Tubular */}
                                     <div className="absolute top-0 left-0 h-full bg-slate-500 w-[30%] flex items-center justify-end px-2">
                                         <span className="text-[10px] text-white font-bold">TUBULAR</span>
                                     </div>
                                      {/* Lithium */}
                                     <div className="absolute top-0 left-0 h-full bg-yellow-500 w-[90%] opacity-50 z-0"></div>
                                      <div className="absolute top-0 right-0 h-full w-[10%] flex items-center justify-center px-2">
                                            <span className="text-[10px] text-yellow-500 font-bold ml-2">LITHIUM (3x)</span>
                                      </div>
                                 </div>
                             </div>

                             {/* Metric 2: Maintenance */}
                              <div className="grid grid-cols-2 gap-4">
                                  <div className="bg-slate-900 p-4 rounded border border-slate-800">
                                      <h4 className="text-slate-500 text-xs uppercase mb-2">TUBULAR</h4>
                                      <div className="flex items-center gap-2 text-red-400 font-bold">
                                          <XCircle size={18} /> High Maint.
                                      </div>
                                      <p className="text-slate-600 text-xs mt-1">Requires water topping</p>
                                  </div>
                                   <div className="bg-slate-900 p-4 rounded border border-slate-800 border-b-2 border-b-yellow-500">
                                      <h4 className="text-yellow-500 text-xs uppercase mb-2">LITHIUM</h4>
                                      <div className="flex items-center gap-2 text-white font-bold">
                                          <CheckCircle2 size={18} className="text-green-500"/> Zero Maint.
                                      </div>
                                      <p className="text-slate-400 text-xs mt-1">Install and forget</p>
                                  </div>
                              </div>
                         </div>
                    </div>

                    <div className="relative">
                         {/* Visual Chart/Graphic representation */}
                         <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl relative z-10">
                              <h3 className="text-2xl font-black text-white mb-6 text-center">LONG TERM VALUE</h3>
                              <div className="space-y-4">
                                  <div className="flex justify-between items-center bg-slate-950 p-4 rounded border border-slate-800">
                                      <span className="text-slate-400 font-mono">TUBULAR COST (5 YRS)</span>
                                      <span className="text-red-400 font-bold">$$$$</span>
                                  </div>
                                  <div className="flex justify-center">
                                      <span className="text-slate-600 text-xs">Vs</span>
                                  </div>
                                   <div className="flex justify-between items-center bg-slate-950 p-4 rounded border border-yellow-500/50">
                                      <span className="text-white font-mono">LITHIUM COST (5 YRS)</span>
                                      <span className="text-green-400 font-bold">$$</span>
                                  </div>
                              </div>
                              <p className="text-center text-xs text-slate-500 mt-6">Lithium batteries last up to 10 years, avoiding the replacement costs of tubular banks.</p>
                         </div>
                         
                         <div className="absolute top-10 -right-10 w-full h-full bg-yellow-500/10 rounded-2xl -z-0 blur-2xl"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SolarAcademy;
