import React from 'react';
import { PhoneCall } from 'lucide-react';
import Button from './ui/Button';

const CTASection = () => {
    return (
        <section className="py-24 px-6 bg-yellow-500 text-black">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-5xl md:text-7xl font-black mb-6 uppercase leading-[0.9]">
                    Stop Renting Power. <br/> Own It.
                </h2>
                <p className="text-xl md:text-2xl font-medium mb-10 max-w-2xl mx-auto opacity-90">
                    Get your free site assessment today and say goodbye to blackouts forever.
                </p>
                <div className="flex justify-center">
                    <Button 
                        className="!bg-black !text-white !border-black hover:!bg-slate-900 text-xl px-12 py-6 animate-pulse"
                        icon={PhoneCall}
                    >
                        Book Free Inspection
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
