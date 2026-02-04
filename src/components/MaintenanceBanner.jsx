import React from 'react';
import { Sparkles } from 'lucide-react';
import Button from './ui/Button';

const MaintenanceBanner = () => {
    return (
        <section className="bg-yellow-500 py-16 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                <div className="text-black">
                     <div className="flex items-center gap-2 mb-2">
                         <Sparkles className="text-black" />
                         <span className="font-bold uppercase tracking-widest text-sm">Blessed Care™</span>
                     </div>
                     <h2 className="text-4xl md:text-5xl font-black uppercase leading-none mb-4">Don't let dust <br/> kill your power.</h2>
                     <p className="font-medium text-black/80 max-w-md">Dirty panels lose up to 30% efficiency. Join our annual maintenance club for peak performance.</p>
                </div>
                <div>
                    <Button variant="outline" className="!border-black !text-black hover:!bg-black hover:!text-yellow-500">
                        Subscribe to Cleanup
                    </Button>
                </div>
            </div>
            
             {/* Abstract dust pattern background */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] mix-blend-multiply pointer-events-none"></div>
        </section>
    );
};

export default MaintenanceBanner;
