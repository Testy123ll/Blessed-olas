import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppWidget = () => {
    // Replace with actual number
    const phoneNumber = "2348000000000"; 
    const message = "Hello Blessed Olas, I want to inquire about solar systems.";
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noreferrer"
            className="fixed bottom-6 right-6 z-50 group"
            aria-label="Chat on WhatsApp"
        >
            <div className="relative">
                 {/* Pulse Effect */}
                <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75 duration-[3000ms]"></div>
                
                <div className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300 border-2 border-white/20">
                    <MessageCircle size={28} className="text-white fill-current" />
                </div>
                
                {/* Tooltip */}
                <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black text-xs font-bold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap shadow-lg pointer-events-none">
                    Chat with an Engineer
                    <div className="absolute top-1/2 -right-1 -translate-y-1/2 border-4 border-transparent border-l-white"></div>
                </div>
            </div>
        </a>
    );
};

export default WhatsAppWidget;
