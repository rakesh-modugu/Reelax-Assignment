import React, { useState } from 'react';
import Button from '../common/Button';
import { Wallet, Ticket, ChevronUp } from 'lucide-react';

function PaymentCard() {
  // State to store which coupon is selected by the user
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');

  // Function to handle radio button change
  const handleCouponChange = (e) => {
    setSelectedCoupon(e.target.value);
  };

  return (
    <div className="bg-white rounded-figma-lg p-6 shadow-sm border border-slate-100">
      
      {/* Wallet Balance Section */}
      <div className="flex justify-between items-center p-4 border border-slate-200 rounded-figma-md mb-4">
        <div className="flex items-center gap-3">
          <Wallet size={20} className="text-brand-500" />
          <div>
            <div className="text-sm font-semibold text-slate-900">Wallet Balance</div>
            <div className="text-xs text-slate-500 mt-0.5">₹500.00 available</div>
          </div>
        </div>
        <Button variant="text">Apply</Button>
      </div>

      {/* Apply Coupon Box */}
      <div className="border border-slate-200 rounded-figma-md mb-6 overflow-hidden">
        <div className="flex justify-between items-center p-4 bg-[#fafafa] cursor-pointer">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Ticket size={20} className="text-slate-500" />
            Apply Coupon
          </div>
          <ChevronUp size={20} className="text-slate-500" />
        </div>
        
        <div className="p-4 bg-white border-t border-slate-200">
          {/* Coupon Input Field */}
          <div className="flex gap-2 mb-4">
            <input 
              type="text" 
              placeholder="Enter coupon code" 
              className="flex-1 px-3 py-2 border border-slate-200 rounded-figma-sm text-sm outline-none focus:border-brand-500"
            />
            <button className="px-4 py-2 border border-brand-500 text-brand-500 bg-brand-50 rounded-figma-sm text-sm font-semibold hover:bg-brand-100 transition-colors">
              Apply
            </button>
          </div>
          
          {/* Radio Buttons for Coupons */}
          <div className="flex flex-col gap-3">
            
            {/* WELCOME20 Option */}
            <label className={`flex justify-between items-center p-3 border rounded-figma-sm cursor-pointer transition-colors relative ${selectedCoupon === 'WELCOME20' ? 'border-brand-500 bg-brand-50' : 'border-slate-200'}`}>
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-bold text-slate-900">WELCOME20</span>
                <span className="text-[12px] text-slate-500">20% off on your first month</span>
              </div>
              <input 
                type="radio" 
                name="coupon" 
                value="WELCOME20"
                className="opacity-0 absolute"
                checked={selectedCoupon === 'WELCOME20'}
                onChange={handleCouponChange}
              />
              <div className={`w-[18px] h-[18px] border-2 rounded-full flex items-center justify-center ${selectedCoupon === 'WELCOME20' ? 'border-brand-500' : 'border-slate-300'}`}>
                {selectedCoupon === 'WELCOME20' ? <div className="w-[10px] h-[10px] bg-brand-500 rounded-full" /> : null}
              </div>
            </label>
            
            {/* ANNUAL50 Option */}
            <label className={`flex justify-between items-center p-3 border rounded-figma-sm cursor-pointer transition-colors relative ${selectedCoupon === 'ANNUAL50' ? 'border-brand-500 bg-brand-50' : 'border-slate-200'}`}>
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-bold text-slate-900">ANNUAL50</span>
                <span className="text-[12px] text-slate-500">50% off on annual plans</span>
              </div>
              <input 
                type="radio" 
                name="coupon" 
                value="ANNUAL50"
                className="opacity-0 absolute"
                checked={selectedCoupon === 'ANNUAL50'}
                onChange={handleCouponChange}
              />
              <div className={`w-[18px] h-[18px] border-2 rounded-full flex items-center justify-center ${selectedCoupon === 'ANNUAL50' ? 'border-brand-500' : 'border-slate-300'}`}>
                {selectedCoupon === 'ANNUAL50' ? <div className="w-[10px] h-[10px] bg-brand-500 rounded-full" /> : null}
              </div>
            </label>

          </div>
        </div>
      </div>

      {/* Bill Details */}
      <div className="border-b border-slate-200 pb-4 mb-4 flex flex-col gap-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Subtotal</span>
          <span className="text-slate-900 font-semibold">₹14,999.00</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Tax (18% GST)</span>
          <span className="text-slate-900 font-semibold">₹1,079.64</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <span className="text-base font-bold text-slate-900">Total due today</span>
        <span className="text-2xl font-bold text-brand-500">16,078.64</span>
      </div>

      <Button variant="primaryLarge">Proceed to Payment</Button>
    </div>
  );
}

export default PaymentCard;
