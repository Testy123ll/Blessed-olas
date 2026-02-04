import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "Can I use a boiling ring or electric iron?",
            answer: "It depends on your system capacity. Our 5kVA+ 'Industrial' setups can handle heavy inductive loads like irons and kettles. Smaller student packs are designed for lighting, laptops, and fans only."
        },
        {
            question: "How long does the installation take?",
            answer: "Standard residential installations are completed within 24-48 hours. Larger industrial projects may take 3-5 days depending on complexity and cabling requirements."
        },
        {
            question: "What happens if it rains for days?",
            answer: "Our systems use high-efficiency Monocrystalline panels that generate power even in low light. Plus, our Lithium battery banks are sized to provide 2-3 days of backup autonomy for those rainy spells."
        }
    ];

    return (
        <section className="py-24 px-6 bg-[#0f172a]">
            <div className="max-w-3xl mx-auto">
                 <div className="text-center mb-12">
                    <p className="text-yellow-500 font-bold mb-2 uppercase tracking-widest">Solar Intelligence</p>
                    <h2 className="text-4xl font-black text-white uppercase">Frequently Asked Questions</h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div 
                            key={index} 
                            className={`border rounded-lg overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-yellow-500 bg-slate-900' : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'}`}
                        >
                            <button 
                                onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                                className="w-full text-left p-6 flex justify-between items-center focus:outline-none"
                            >
                                <span className={`font-bold transition-colors ${openIndex === index ? 'text-white' : 'text-slate-300'}`}>
                                    {faq.question}
                                </span>
                                {openIndex === index ? <ChevronUp className="text-yellow-500" /> : <ChevronDown className="text-slate-500" />}
                            </button>
                            
                            <div 
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="p-6 pt-0 text-slate-400 text-sm leading-relaxed border-t border-slate-800/50">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
