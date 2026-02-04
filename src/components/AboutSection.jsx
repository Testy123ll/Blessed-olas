import React from 'react';
import { ShieldCheck, Users, Activity } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="py-24 px-6 bg-slate-950 border-y border-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <p className="text-yellow-500 font-bold mb-2 uppercase tracking-widest">Calculated Performance</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase leading-tight">
              The Engineers <br /> Behind The Power
            </h2>
          </div>
          <div className="bg-slate-900 border-l-4 border-yellow-500 p-8 rounded-r-lg">
            <h3 className="text-xl font-bold text-white mb-4 uppercase">Mission Profile</h3>
            <p className="text-slate-400 text-lg italic font-mono">
              "We don't just sell batteries; we engineer energy independence. Our systems are built to outlast the grid."
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-slate-900 p-8 border border-slate-800 hover:border-yellow-500/50 transition duration-300 group">
            <div className="w-12 h-12 bg-slate-800 rounded flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition">
              <Activity className="text-yellow-500 group-hover:text-black" />
            </div>
            <h3 className="text-3xl font-black text-white mb-2">5+ YEARS</h3>
            <p className="text-slate-400 text-sm uppercase tracking-wide">Field Experience</p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 p-8 border border-slate-800 hover:border-yellow-500/50 transition duration-300 group">
            <div className="w-12 h-12 bg-slate-800 rounded flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition">
              <Users className="text-yellow-500 group-hover:text-black" />
            </div>
            <h3 className="text-3xl font-black text-white mb-2">500+</h3>
            <p className="text-slate-400 text-sm uppercase tracking-wide">Installations Deployed</p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900 p-8 border border-slate-800 hover:border-yellow-500/50 transition duration-300 group">
            <div className="w-12 h-12 bg-slate-800 rounded flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition">
              <ShieldCheck className="text-yellow-500 group-hover:text-black" />
            </div>
            <h3 className="text-3xl font-black text-white mb-2">99.9%</h3>
            <p className="text-slate-400 text-sm uppercase tracking-wide">Uptime Guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
