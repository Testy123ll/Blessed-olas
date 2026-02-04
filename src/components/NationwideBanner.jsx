import React from 'react';
import { Truck } from 'lucide-react';

const NationwideBanner = () => {
    return (
        <section className="py-24 px-6 bg-slate-950 border-t border-slate-900 flex flex-col items-center justify-center text-center">
            <div className="bg-yellow-500/10 p-4 rounded-full mb-6 animate-pulse">
                <Truck size={48} className="text-yellow-500" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase mb-6 max-w-4xl">
                Deploying Across All <span className="text-yellow-500">36 States.</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-400 font-medium max-w-2xl">
                From Lagos to Maiduguri, our engineering teams are mobile and ready to power your home.
            </p>
        </section>
    );
};

export default NationwideBanner;
