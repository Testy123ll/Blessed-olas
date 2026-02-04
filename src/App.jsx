import React, { useState, useMemo } from 'react';
import { Battery, Zap, Sun, ShoppingCart, ArrowRight, MapPin, Phone, Plus, Minus, Trash2, X, Tv, Snowflake, Lightbulb, Monitor } from 'lucide-react';
import productsData from './data/products.json';
import projectsData from './data/projects.json';
import { calculateSystemSize, generateWhatsAppLink } from './utils/helpers';
import Button from './components/ui/Button';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import StudentPacks from './components/StudentPacks';
import EnergyDashboard from './components/EnergyDashboard';
import SolarAcademy from './components/SolarAcademy';
import MaintenanceBanner from './components/MaintenanceBanner';
import PowerAuditSection from './components/PowerAuditSection';
import WhyChooseUs from './components/WhyChooseUs';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import NationwideBanner from './components/NationwideBanner';
import WhatsAppWidget from './components/WhatsAppWidget';

const BlessedOlas = () => {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('Solar Panels');
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Load Calculator State (Presets)
  const [applianceCounts, setApplianceCounts] = useState({
    'Refrigerator': 0,
    'Air Conditioner': 0,
    'Television': 0,
    'LED Lights': 0,
    'Washing Machine': 0
  });

  const applianceSpecs = {
    'Refrigerator': { watts: 150, icon: <Snowflake /> },
    'Air Conditioner': { watts: 1500, icon: <Sun /> },
    'Television': { watts: 100, icon: <Tv /> },
    'LED Lights': { watts: 10, icon: <Lightbulb /> },
    'Washing Machine': { watts: 500, icon: <Zap /> }
  };

  const updatecount = (appliance, delta) => {
    setApplianceCounts(prev => ({
      ...prev,
      [appliance]: Math.max(0, prev[appliance] + delta)
    }));
  };

  const totalWatts = Object.entries(applianceCounts).reduce((sum, [name, count]) => {
    return sum + (count * applianceSpecs[name].watts);
  }, 0);
  
  const recommendation = calculateSystemSize(totalWatts);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  // Inventory Filtering
  const filteredProducts = useMemo(() => {
    return productsData.filter(product => product.category === activeTab);
  }, [activeTab]);

  const tabs = ['Solar Panels', 'Inverters', 'Batteries'];

  return (
    <div className="bg-[#0f172a] text-slate-200 min-h-screen font-sans selection:bg-yellow-500 selection:text-black">
      
      {/* Grid Status Ticker */}
      <div className="bg-yellow-500 text-black text-xs font-bold py-1 px-4 flex justify-between items-center sticky top-0 z-[60]">
        <span>⚡ NIGERIAN GRID STATUS: UNSTABLE</span>
        <span>SWITCH TO SOLAR TODAY</span>
      </div>

      {/* Navigation */}
      <nav className="border-b border-slate-800 backdrop-blur-md sticky top-6 z-50 bg-[#0f172a]/90">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-white">
            BLESSED<span className="text-yellow-500">OLAS</span>.
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#calculator" className="hover:text-yellow-500 transition">System Builder</a>
            <a href="#inventory" className="hover:text-yellow-500 transition">Inventory</a>
            <a href="#projects" className="hover:text-yellow-500 transition">Case Studies</a>
            <a href="#contact" className="hover:text-yellow-500 transition">Contact</a>
          </div>
          <div className="flex items-center gap-4">
             <button 
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative p-2 hover:text-yellow-500 transition"
            >
              <ShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </button>
            <Button variant="primary" className="!px-5 !py-2 !text-sm" icon={Phone}>Book Consult</Button>
          </div>
        </div>
      </nav>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
            <div className="relative bg-slate-900 w-full max-w-md h-full border-l border-slate-800 p-6 shadow-2xl overflow-y-auto">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-white">Your Rig</h2>
                    <button onClick={() => setIsCartOpen(false)}><X className="text-slate-400 hover:text-white"/></button>
                </div>
                {cart.length === 0 ? (
                    <p className="text-slate-500">Your cart is empty.</p>
                ) : (
                    <div className="space-y-4">
                        {cart.map((item, index) => (
                            <div key={index} className="flex justify-between items-center bg-slate-800 p-4 rounded border border-slate-700">
                                <div>
                                    <h4 className="font-bold text-white">{item.name}</h4>
                                    <p className="text-yellow-500 text-sm">₦{item.price.toLocaleString()}</p>
                                </div>
                                <button onClick={() => removeFromCart(index)} className="text-slate-400 hover:text-red-500"><Trash2 size={18}/></button>
                            </div>
                        ))}
                    </div>
                )}
                <div className="mt-8 border-t border-slate-800 pt-6">
                    <a 
                        href={generateWhatsAppLink(cart)} 
                        target="_blank" 
                        rel="noreferrer"
                        className="w-full block"
                    >
                        <Button variant="primary" className="w-full">Checkout on WhatsApp</Button>
                    </a>
                </div>
            </div>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative py-32 px-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8">
              OWN <br />
              YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">POWER.</span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-md border-l-2 border-yellow-500 pl-6">
              Stop relying on NEPA. We build industrial-grade solar systems for homes that demand 24/7 uptime.
            </p>
            
            <div className="grid grid-cols-3 gap-6 mb-8 border-t border-slate-800 pt-8">
                <div>
                    <p className="text-3xl font-black text-white">500+</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Installations</p>
                </div>
                <div>
                    <p className="text-3xl font-black text-white">98%</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Satisfaction</p>
                </div>
                <div>
                    <p className="text-3xl font-black text-white">10yr</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Warranty</p>
                </div>
            </div>

            <div className="flex gap-4">
              <a href="#calculator">
                <Button variant="primary" className="text-lg px-8 py-4">Start Configurator</Button>
              </a>
              <a href="#inventory">
                <Button variant="outline" className="text-lg px-8 py-4">View Inventory</Button>
              </a>
            </div>
          </div>
          {/* Abstract Visual Placeholder */}
          <div className="h-96 w-full bg-slate-800 rounded-2xl border border-slate-700 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="absolute bottom-6 left-6">
              <p className="text-xs font-mono text-yellow-500">SYSTEM STATUS</p>
              <p className="text-2xl font-bold text-white">100% ONLINE</p>
            </div>
          </div>
        </div>
      </header>

      {/* Energy Dashboard */}
      <EnergyDashboard />

      {/* About Section */}
      <AboutSection />

      {/* Load Calculator Section */}
      <section id="calculator" className="py-24 px-6 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16">
                <div>
                    <p className="text-yellow-500 font-bold mb-2 uppercase">INTERACTIVE TOOL</p>
                    <h2 className="text-4xl font-bold text-white mb-6">CALCULATE YOUR LOAD</h2>
                    <p className="text-slate-400 mb-8">Select your appliances to get an instant recommendation for the perfect solar system.</p>
                    
                    <div className="space-y-4">
                        {Object.entries(applianceSpecs).map(([name, spec]) => (
                            <div key={name} className="flex justify-between items-center bg-slate-900 border border-slate-800 p-4 rounded-lg hover:border-yellow-500/30 transition">
                                <div className="flex items-center gap-4">
                                    <div className="text-yellow-500">{spec.icon}</div>
                                    <div>
                                        <h3 className="font-bold text-white">{name}</h3>
                                        <p className="text-xs text-slate-500">{spec.watts}W each</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 bg-slate-950 rounded-lg p-1 border border-slate-800">
                                    <button 
                                        onClick={() => updatecount(name, -1)}
                                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 rounded transition"
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="font-mono text-white w-4 text-center">{applianceCounts[name]}</span>
                                    <button 
                                        onClick={() => updatecount(name, 1)}
                                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 rounded transition"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col justify-center sticky top-24 h-fit">
                    <div className="bg-slate-900 border border-slate-800 p-8 text-center rounded-2xl relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-1 bg-yellow-500"></div>
                        <h3 className="text-slate-400 text-sm font-bold uppercase mb-2">Your Power Requirement</h3>
                        <p className="text-6xl font-black text-white mb-2">{totalWatts}<span className="text-2xl text-slate-500 font-normal">W</span></p>
                        <p className="text-slate-500 text-sm mb-6">{(totalWatts / 1000).toFixed(1)} kVA</p>
                        
                        <div className="bg-slate-950 p-6 rounded-xl border border-dashed border-slate-800 mb-6">
                            <h3 className="text-slate-400 text-xs font-bold uppercase mb-2">Recommended System</h3>
                             <p className="text-2xl font-bold text-yellow-500">{recommendation}</p>
                        </div>
                        
                         <p className="text-xs text-slate-600">
                            {totalWatts === 0 ? "Add appliances to see recommendation" : "Based on typical usage patterns."}
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Power Audit (NEW) */}
      <PowerAuditSection />

      {/* Solar Academy */}
      <SolarAcademy />

      {/* Inventory Section */}
      <section id="inventory" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <p className="text-yellow-500 font-bold mb-2 uppercase">Our Inventory</p>
              <h2 className="text-4xl font-bold text-white mb-2">PREMIUM PRODUCTS</h2>
              <p className="text-slate-400">Only the highest quality components from globally trusted brands.</p>
            </div>
            <div className="flex gap-2 bg-slate-900 p-1 rounded-lg border border-slate-700">
              {tabs.map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-sm font-bold capitalize rounded-md transition ${activeTab === tab ? 'bg-yellow-500 text-black' : 'text-slate-400 hover:text-white'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {filteredProducts.map((item) => (
              <div key={item.id} className="bg-slate-900 border border-slate-800 hover:border-yellow-500/50 transition p-6 group flex flex-col">
                <div className="h-40 bg-slate-950 mb-6 flex items-center justify-center rounded border border-slate-800/50 relative overflow-hidden">
                   {/* Placeholder icons */}
                  {item.category === 'Batteries' ? <Battery className="text-slate-600 group-hover:text-yellow-500 transition" size={48} /> : 
                   item.category === 'Inverters' ? <Zap className="text-slate-600 group-hover:text-yellow-500 transition" size={48} /> : 
                   <Sun className="text-slate-600 group-hover:text-yellow-500 transition" size={48} />}
                   {item.stock_level < 10 && (
                       <span className="absolute top-2 right-2 text-[10px] font-bold bg-red-500/20 text-red-500 px-2 py-0.5 rounded">
                           LOW STOCK
                       </span>
                   )}
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white line-clamp-1">{item.name}</h3>
                </div>
                <div className="flex justify-between items-baseline mb-4">
                     <span className="text-yellow-500 font-mono text-lg">₦{item.price.toLocaleString()}</span>
                     <span className="text-xs text-slate-500">{item.specs}</span>
                </div>
                <div className="mt-auto">
                    <p className="text-xs text-slate-600 mb-4">{item.type} • {item.stock_level} in stock</p>
                    <Button 
                        variant="outline" 
                        className="w-full !py-3 !text-base"
                        icon={ShoppingCart}
                        onClick={() => addToCart(item)}
                    >
                        Add to Rig
                    </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Packs */}
      <StudentPacks />

      {/* Savings Calculator Section */}
      <section className="py-24 px-6 bg-slate-900 border-y border-slate-800">
         <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                     <p className="text-yellow-500 font-bold mb-2 uppercase">The Numbers Don't Lie</p>
                     <h2 className="text-4xl font-bold text-white mb-6">YOUR SAVINGS OVER TIME</h2>
                     <p className="text-slate-400 mb-8">Compare the cumulative cost of running a generator vs. a one-time solar investment.</p>
                     
                     <div className="space-y-8">
                        <div>
                            <div className="flex justify-between text-sm font-bold mb-2">
                                <span className="text-red-400">Generator (5 Years)</span>
                                <span className="text-white">₦7,000,000+</span>
                            </div>
                            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-red-500 h-full w-full"></div>
                            </div>
                            <ul className="mt-2 text-xs text-slate-500 space-y-1">
                                <li>• Fuel: ₦100,000+/month</li>
                                <li>• Maintenance: ₦50,000/month</li>
                                <li>• Repairs: ₦200,000+/year</li>
                            </ul>
                        </div>
                        
                         <div>
                            <div className="flex justify-between text-sm font-bold mb-2">
                                <span className="text-green-400">Solar (5 Years)</span>
                                <span className="text-white">₦2,900,000</span>
                            </div>
                            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-green-500 h-full w-[41%]"></div>
                            </div>
                             <ul className="mt-2 text-xs text-slate-500 space-y-1">
                                <li>• One-time investment</li>
                                <li>• Zero fuel costs</li>
                                <li>• Minimal maintenance</li>
                            </ul>
                        </div>
                     </div>
                     
                     <div className="mt-8 bg-slate-800/50 p-6 rounded-xl border border-slate-700 border-l-4 border-l-yellow-500">
                         <p className="text-slate-400 text-sm">Total Projected Savings</p>
                         <p className="text-4xl font-black text-white">₦4.1M+</p>
                         <p className="text-xs text-slate-500">Saved over 5 years</p>
                     </div>
                </div>
                
                {/* Visual Chart Placeholder */}
                <div className="h-96 bg-slate-950 rounded-2xl border border-slate-800 p-8 flex items-end justify-center gap-4 relative overflow-hidden">
                     <div className="absolute inset-0 flex flex-col justify-between p-8 opacity-10 pointer-events-none">
                         <div className="w-full h-px bg-white"></div>
                         <div className="w-full h-px bg-white"></div>
                         <div className="w-full h-px bg-white"></div>
                         <div className="w-full h-px bg-white"></div>
                         <div className="w-full h-px bg-white"></div>
                     </div>
                     
                    {[1, 2, 3, 4, 5].map((year) => (
                        <div key={year} className="flex-1 h-full flex items-end gap-1 group">
                            <div className="w-1/2 bg-red-900/50 hover:bg-red-500 transition-all duration-500 rounded-t-sm relative" style={{ height: `${year * 20}%` }}>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-10">GEN: ₦{year * 1.4}M</div>
                            </div>
                            <div className="w-1/2 bg-green-900/50 hover:bg-green-500 transition-all duration-500 rounded-t-sm relative" style={{ height: `${(0.6 + (year * 0.05)) * 20}%` }}>
                                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-10">SOL: ₦{(2.9 + (year * 0.05)).toFixed(1)}M</div>
                            </div>
                        </div>
                    ))}
                    <div className="absolute bottom-2 left-0 w-full flex justify-around text-xs text-slate-500 font-mono">
                        <span>YR 1</span><span>YR 2</span><span>YR 3</span><span>YR 4</span><span>YR 5</span>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-slate-950 px-6 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12">Deployment Log</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
             {projectsData.length > 0 && (
                 <>
                    <div className="md:col-span-2 md:row-span-2 bg-slate-900 border border-slate-800 p-8 relative overflow-hidden group min-h-[300px]">
                        <div className="absolute inset-0 bg-slate-800/50 group-hover:bg-slate-800/30 transition"></div>
                        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
                            <p className="text-yellow-500 font-mono text-sm uppercase">{projectsData[0].location}</p>
                            <h3 className="text-3xl font-bold text-white">{projectsData[0].title} - {projectsData[0].system_size}</h3>
                        </div>
                    </div>
                    
                    {projectsData[1] && (
                        <div className="bg-slate-900 border border-slate-800 p-6 relative group hover:bg-slate-800 transition min-h-[200px] flex flex-col justify-end">
                            <div>
                                <p className="text-yellow-500 font-mono text-xs uppercase">{projectsData[1].location}</p>
                                <h3 className="text-xl font-bold text-white mt-2">{projectsData[1].title}</h3>
                                <p className="text-slate-500 text-sm">{projectsData[1].system_size}</p>
                            </div>
                        </div>
                    )}
                    
                    {projectsData[2] && (
                        <div className="bg-slate-900 border border-slate-800 p-6 relative group hover:bg-slate-800 transition min-h-[200px] flex flex-col justify-end">
                            <div>
                                <p className="text-yellow-500 font-mono text-xs uppercase">{projectsData[2].location}</p>
                                <h3 className="text-xl font-bold text-white mt-2">{projectsData[2].title}</h3>
                                <p className="text-slate-500 text-sm">{projectsData[2].system_size}</p>
                            </div>
                        </div>
                    )}
                 </>
             )}

            <div className="md:col-span-2 bg-yellow-500 text-black p-8 flex flex-col justify-center items-start">
              <h3 className="text-3xl font-black mb-4">READY TO GO OFF-GRID?</h3>
              <Button variant="primary" className="!bg-black !text-white hover:!bg-slate-800 hover:!border-transparent">
                Get Your Assessment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Banner */}
      <MaintenanceBanner />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Contact Section */}
      <ContactSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Call To Action */}
      <CTASection />

      {/* Nationwide Banner */}
      <NationwideBanner />
      
      {/* Footer */}
      <Footer />
      
      {/* Global Overlays */}
      <WhatsAppWidget />
    </div>
  );
};

export default BlessedOlas;
