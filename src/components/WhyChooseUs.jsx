import React from 'react';
import { ClipboardCheck, ShieldCheck, Headset, CreditCard, HardHat, Truck } from 'lucide-react';

const WhyChooseUs = () => {
    const reasons = [
        {
            icon: <ClipboardCheck size={32} />,
            title: "Free Assessment",
            text: "Zero cost site analysis and expert consultation before you pay a dime."
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "5-Year Warranty",
            text: "Comprehensive coverage on all installations. We stand by our engineering."
        },
        {
            icon: <Truck size={32} />,
            title: "Nationwide Coverage",
            text: "Whether you are in Abuja, Port Harcourt, or a remote village, our mobile engineering units reach you."
        },
        {
            icon: <CreditCard size={32} />,
            title: "Flexible Options",
            text: "Payment plans designed for your budget. Power now, pay with ease.",
            highlight: true
        },
        {
            icon: <HardHat size={32} />,
            title: "Pro Installation",
            text: "Certified expert engineers. No roadside mechanics."
        }
    ];

    return (
        <section className="py-24 px-6 bg-slate-950 border-b border-slate-900">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-yellow-500 font-bold mb-2 uppercase tracking-widest">The Blessed Olas Standard</p>
                    <h2 className="text-4xl font-black text-white uppercase">Why Choose Blessed Olas?</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6 justify-center">
                    {reasons.map((item, index) => (
                        <div 
                            key={index} 
                            className={`
                                bg-slate-900 border border-slate-800 p-8 rounded-xl transition duration-300 group hover:border-yellow-500
                                ${item.highlight ? 'border-yellow-500/30 bg-yellow-500/5' : ''}
                            `}
                        >
                            <div className="mb-6 text-slate-400 group-hover:text-yellow-500 group-hover:scale-110 transition duration-300 inline-block">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 uppercase">{item.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
