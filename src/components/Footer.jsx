import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-sm">
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid md:grid-cols-4 gap-12">
                    
                    {/* Col 1: Brand */}
                    <div className="space-y-6">
                        <div className="text-2xl font-black tracking-tighter text-white">
                            BLESSED<span className="text-yellow-500">OLAS</span>.
                        </div>
                        <p className="leading-relaxed">
                            Powering Nigeria with premium solar energy solutions. We engineer reliability into every connection.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded hover:bg-yellow-500 hover:text-black transition"><Facebook size={18}/></a>
                            <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded hover:bg-yellow-500 hover:text-black transition"><Instagram size={18}/></a>
                            <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded hover:bg-yellow-500 hover:text-black transition"><Twitter size={18}/></a>
                        </div>
                    </div>

                    {/* Col 2: Quick Links */}
                    <div>
                        <h4 className="text-white font-bold uppercase mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><a href="#inventory" className="hover:text-yellow-500 transition">Premium Inventory</a></li>
                            <li><a href="#" className="hover:text-yellow-500 transition">Student Power Packs</a></li>
                            <li><a href="#calculator" className="hover:text-yellow-500 transition">System Calculator</a></li>
                            <li><a href="#projects" className="hover:text-yellow-500 transition">Project Gallery</a></li>
                        </ul>
                    </div>

                    {/* Col 3: Contact */}
                    <div>
                        <h4 className="text-white font-bold uppercase mb-6">Contact Ops</h4>
                        <ul className="space-y-4">
                            <li>
                                <span className="block text-slate-500 text-xs uppercase mb-1">Headquarters</span>
                                <span className="text-white">Lagos & Ekiti Operational Hubs</span>
                            </li>
                            <li>
                                <span className="block text-slate-500 text-xs uppercase mb-1">Hotline</span>
                                <a href="tel:08000000000" className="text-white hover:text-yellow-500 transition">080 0000 0000</a>
                            </li>
                            <li>
                                <span className="block text-slate-500 text-xs uppercase mb-1">Support</span>
                                <a href="mailto:help@blessedolas.com" className="text-white hover:text-yellow-500 transition">help@blessedolas.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Col 4: Newsletter */}
                    <div>
                        <h4 className="text-white font-bold uppercase mb-6">Stay Charged</h4>
                        <p className="mb-4 text-xs">Get the latest energy tips and flash sale alerts.</p>
                        <form className="flex">
                            <input 
                                type="email" 
                                placeholder="Email Address" 
                                className="bg-slate-900 border border-slate-800 text-white px-4 py-2 w-full rounded-l focus:outline-none focus:border-yellow-500"
                            />
                            <button className="bg-yellow-500 text-black px-4 py-2 rounded-r font-bold hover:bg-yellow-400 transition">
                                <Send size={18} />
                            </button>
                        </form>
                    </div>

                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-900 py-6 text-center text-xs uppercase tracking-wider">
                <p>&copy; 2026 Blessed Olas Solar Systems. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
