import React, { useState } from 'react';
import { ClipboardCheck, FileText, Check, X } from 'lucide-react';
import Button from './ui/Button';

const PowerAuditSection = () => {
    const [auditItems, setAuditItems] = useState({
        "Electric Iron": { watts: 1000, checked: false },
        "Boiling Ring / Kettle": { watts: 1500, checked: false },
        "Freezer": { watts: 300, checked: false },
        "1HP Inverter AC": { watts: 1200, checked: false },
        "Pumping Machine": { watts: 750, checked: false },
        "Microwave": { watts: 1200, checked: false }
    });
    
    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleItem = (name) => {
        setAuditItems(prev => ({
            ...prev,
            [name]: { ...prev[name], checked: !prev[name].checked }
        }));
    };

    const getSelectedItems = () => Object.entries(auditItems).filter(([_, val]) => val.checked);
    
    const calculateTotal = () => {
        return getSelectedItems().reduce((sum, [_, val]) => sum + val.watts, 0);
    };

    const getRecommendation = (total) => {
        if (total === 0) return "N/A";
        if (total < 1000) return "1kVA Basic Solar Kit";
        if (total < 3500) return "3.5kVA Hybrid Inverter System";
        if (total < 5000) return "5kVA Advanced Hybrid System";
        return "10kVA Industrial Setup";
    };

    return (
        <section className="py-24 px-6 bg-slate-900 border-b border-slate-800">
            <div className="max-w-4xl mx-auto text-center">
                 <p className="text-yellow-500 font-bold mb-2 uppercase tracking-widest">Professional Assessment</p>
                 <h2 className="text-4xl font-black text-white uppercase mb-8">Detailed Home Audit</h2>
                 
                 <div className="bg-slate-950 border border-slate-800 p-8 rounded-2xl text-left">
                     <p className="text-slate-400 mb-6 text-sm">Select high-wattage appliances you plan to use on solar to generate an official capacity report.</p>
                     
                     <div className="grid md:grid-cols-2 gap-4 mb-8">
                         {Object.entries(auditItems).map(([name, data]) => (
                             <div 
                                key={name}
                                onClick={() => toggleItem(name)}
                                className={`p-4 border rounded-lg cursor-pointer transition flex justify-between items-center ${data.checked ? 'bg-yellow-500/10 border-yellow-500' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}`}
                             >
                                 <span className={data.checked ? 'text-white font-bold' : 'text-slate-300'}>{name}</span>
                                 <div className={`w-5 h-5 rounded border flex items-center justify-center ${data.checked ? 'bg-yellow-500 border-yellow-500' : 'border-slate-600'}`}>
                                     {data.checked && <Check size={14} className="text-black" />}
                                 </div>
                             </div>
                         ))}
                     </div>
                     
                     <Button variant="primary" className="w-full" onClick={() => setIsModalOpen(true)}>
                         Generate Official Report <FileText size={20} />
                     </Button>
                 </div>
            </div>

            {/* Modal Overlay */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    
                    {/* The "Paper" Modal */}
                    <div className="relative bg-white text-black w-full max-w-lg rounded-sm shadow-2xl p-8 md:p-12 animate-in zoom-in-95 duration-300">
                        <button 
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition"
                        >
                            <X size={24} />
                        </button>

                        <div className="border-b-2 border-black pb-6 mb-6 text-center">
                             <h3 className="text-2xl font-black tracking-tighter">BLESSED<span className="text-yellow-600">OLAS</span>.</h3>
                             <p className="text-xs uppercase font-bold tracking-widest text-slate-500">Official Energy Audit Report</p>
                        </div>

                        <div className="space-y-6 mb-8">
                            <div>
                                <h4 className="font-bold uppercase text-sm border-b border-gray-200 pb-2 mb-2">Selected Heavy Loads</h4>
                                {getSelectedItems().length === 0 ? (
                                    <p className="text-sm text-gray-500 italic">No heavy appliances selected.</p>
                                ) : (
                                    <ul className="text-sm space-y-1">
                                        {getSelectedItems().map(([name, val]) => (
                                            <li key={name} className="flex justify-between">
                                                <span>{name}</span>
                                                <span className="font-mono text-gray-500">{val.watts}W</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            
                            <div className="flex justify-between items-end border-t-2 border-dashed border-gray-300 pt-4">
                                <span className="font-bold uppercase text-sm">Total Peak Load</span>
                                <span className="text-3xl font-black">{calculateTotal()}W</span>
                            </div>
                        </div>

                        <div className="bg-slate-100 border border-slate-200 p-6 rounded text-center relative overflow-hidden">
                             {/* Stamp Effect */}
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-red-600 rounded opacity-10 -rotate-12 px-4 py-2 text-2xl font-black text-red-600 pointer-events-none whitespace-nowrap">
                                 CERTIFIED
                             </div>
                             
                             <p className="text-xs text-slate-500 uppercase mb-2">Recommended Setup</p>
                             <h3 className="text-xl font-bold">{getRecommendation(calculateTotal())}</h3>
                        </div>

                        <div className="mt-8 text-center">
                            <p className="text-[10px] text-slate-400 font-mono uppercase">Generated by Blessed Olas Systems • Nigeria.</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default PowerAuditSection;
