import React from 'react';
import Header from './components/layout/Header';
import BillingForm from './components/dashboard/BillingForm';
import OrderSummaryCard from './components/dashboard/OrderSummaryCard';
import PaymentCard from './components/dashboard/PaymentCard';
import { ArrowLeft } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen">
      
      {/* Top Navigation Bar */}
      <Header />

      {/* Main Content Area */}
      <main className="max-w-[1200px] mx-auto px-6 py-8">
        
        {/* Back link */}
        <a href="#" className="inline-flex items-center gap-2 text-[14px] font-medium text-slate-500 hover:text-slate-800 transition-colors mb-6">
          <ArrowLeft size={16} />
          Back to plans
        </a>

        {/* Layout Grid for Desktop and Mobile */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* Left Column for the Billing Form */}
          <div className="w-full lg:flex-1">
            <BillingForm />
          </div>

          {/* Right Column for the Order Summary and Payment */}
          <div className="w-full lg:w-[380px] shrink-0">
            <OrderSummaryCard />
            <PaymentCard />
          </div>
          
        </div>
      </main>
    </div>
  );
}

export default App;
