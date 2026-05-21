import React from 'react';
import Button from '../common/Button';
import { ArrowUpCircle } from 'lucide-react';

function OrderSummaryCard() {
  return (
    <div className="bg-white rounded-figma-lg p-6 shadow-sm border border-slate-100 mb-6">
      {/* Title of the card */}
      <h2 className="text-[18px] font-bold text-slate-900 mb-5">Order Summary</h2>
      
      {/* Price and plan name */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-slate-900">₹4,999</span>
          <span className="text-sm font-medium text-slate-500">/month</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[11px] font-bold text-brand-500 tracking-wide">SELECTED PLAN</span>
          <span className="text-[18px] font-bold text-slate-900">Startup</span>
        </div>
      </div>
      
      {/* Small text for credits */}
      <p className="text-[13px] text-slate-500 mb-5">Includes 5,000 credits/mo.</p>
      
      {/* Upgrade Button */}
      <Button variant="outlineBrand">
        <ArrowUpCircle size={18} /> Upgrade to Growth Plan
      </Button>
    </div>
  );
}

export default OrderSummaryCard;
