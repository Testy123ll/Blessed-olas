import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick, 
  icon: Icon,
  type = 'button',
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-lg uppercase tracking-wide rounded-sm transition-all duration-300 transform active:scale-95 group font-oswald";
  
  const variants = {
    primary: "bg-yellow-500 text-black hover:bg-yellow-400 hover:scale-105 hover:shadow-[0_0_20px_rgba(234,179,8,0.6)]",
    outline: "border border-slate-600 text-white hover:border-white hover:bg-white hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]",
    ghost: "text-slate-400 hover:text-yellow-500 hover:bg-slate-800/50"
  };

  return (
    <button 
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
      {Icon && <Icon size={20} className="transition-transform group-hover:translate-x-1" />}
    </button>
  );
};

export default Button;
