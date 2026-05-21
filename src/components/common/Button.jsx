import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium transition-colors rounded-figma-md focus:outline-none';
  
  const variants = {
    primary: 'bg-brand-500 text-white hover:bg-brand-600 px-4 py-2 text-sm',
    secondary: 'bg-[#fbd38d] text-[#c05621] hover:bg-[#f6c167] px-4 py-2 text-sm',
    outline: 'border border-slate-300 text-slate-800 hover:bg-slate-50 px-6 py-2.5 text-sm font-semibold',
    outlineBrand: 'border border-brand-500 text-brand-500 bg-brand-50 hover:bg-brand-100 w-full py-3 text-sm font-semibold',
    text: 'text-brand-500 hover:text-brand-600 text-sm font-semibold p-0',
    primaryLarge: 'bg-brand-500 text-white hover:bg-brand-600 w-full py-3.5 text-base font-semibold rounded-figma-md',
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
