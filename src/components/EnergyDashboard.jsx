import React, { useState, useEffect } from 'react';
import { Sun, BatteryCharging, Zap, Home } from 'lucide-react';

const EnergyDashboard = () => {
    const [metrics, setMetrics] = useState({
        solarInput: 1.4,
        batteryLevel: 87,
        gridStatus: 'OFF'
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setMetrics(prev => ({
                solarInput: parseFloat((1.2 + Math.random() * 0.5).toFixed(1)),
                batteryLevel: Math.min(100, Math.max(0, prev.batteryLevel + (Math.random() > 0.5 ? 1 : -0.5))),
                gridStatus: 'OFF' // Staying realistic for Nigeria :P
            }));
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // Custom CSS for animations (can be moved to index.css but keeping here for modularity in this snippet context)
    const styles = `
        @keyframes flow {
            0% { stroke-dashoffset: 24; }
            100% { stroke-dashoffset: 0; }
        }
        .animate-flow {
            animation: flow 1s linear infinite;
        }
    `;

    return (
        <section className="py-12 px-6 bg-slate-900 border-b border-slate-800">
            <style>{styles}</style>
            <div className="max-w-7xl mx-auto">
                <div className="bg-black/40 border border-slate-800 rounded-2xl p-6 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 flex gap-2">
                         <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                         <span className="text-xs font-mono text-red-500 uppercase">LIVE FEED</span>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8 items-center text-center">
                        {/* Metric 1: Solar */}
                        <div className="flex flex-col items-center">
                            <Sun className="text-yellow-500 mb-4 animate-spin-slow" size={48} />
                            <h3 className="text-slate-500 uppercase text-xs font-bold tracking-widest mb-1">Solar Input</h3>
                            <p className="text-3xl font-black text-white font-mono">{metrics.solarInput} kW</p>
                        </div>

                        {/* Visual Flow Wrapper (Desktop) */}
                        <div className="hidden md:flex justify-center items-center w-full relative h-12">
                             <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2"></div>
                             {/* Animated dots */}
                             <div className="flex gap-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full justify-around">
                                 <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-75"></div>
                                 <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-150"></div>
                                 <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-300"></div>
                             </div>
                        </div>

                         {/* Metric 2: Battery */}
                        <div className="flex flex-col items-center relative">
                            <BatteryCharging className={`mb-4 transition-colors duration-500 ${metrics.batteryLevel > 80 ? 'text-green-500' : 'text-yellow-500'}`} size={48} />
                             <h3 className="text-slate-500 uppercase text-xs font-bold tracking-widest mb-1">Battery Bank</h3>
                            <p className="text-3xl font-black text-white font-mono">{Math.floor(metrics.batteryLevel)}%</p>
                        </div>
                        
                         {/* Metric 3: Grid */}
                        <div className="flex flex-col items-center opacity-50">
                            <Zap className="text-slate-600 mb-4" size={48} />
                             <h3 className="text-slate-500 uppercase text-xs font-bold tracking-widest mb-1">Grid Status</h3>
                            <p className="text-3xl font-black text-slate-500 font-mono">{metrics.gridStatus}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EnergyDashboard;
