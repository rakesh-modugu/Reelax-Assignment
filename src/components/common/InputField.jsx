import React from 'react';

export default function InputField({ label, optional, id, className = '', ...props }) {
  return (
    <div className={`flex flex-col flex-1 ${className}`}>
      {(label || optional) && (
        <label htmlFor={id} className="text-[13px] font-medium text-slate-800 mb-2">
          {label} {optional && <span className="text-slate-500 font-normal">(Optional)</span>}
        </label>
      )}
      <input
        id={id}
        className="px-3 py-3 border border-slate-200 rounded-figma-md text-sm text-slate-900 bg-[#fafafa] focus:bg-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-400"
        {...props}
      />
    </div>
  );
}
