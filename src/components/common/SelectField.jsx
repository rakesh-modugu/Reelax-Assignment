import React from 'react';

export default function SelectField({ label, options, id, className = '', ...props }) {
  return (
    <div className={`flex flex-col flex-1 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-[13px] font-medium text-slate-800 mb-2">
          {label}
        </label>
      )}
      <select
        id={id}
        className="px-3 py-3 border border-slate-200 rounded-figma-md text-sm text-slate-900 bg-[#fafafa] focus:bg-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all appearance-none"
        {...props}
      >
        <option value="" disabled>{props.placeholder}</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
