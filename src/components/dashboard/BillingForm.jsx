import React from 'react';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import Button from '../common/Button';

// Component for the Billing Form section on the left side
function BillingForm() {
  return (
    <div className="bg-white rounded-figma-lg p-8 shadow-sm border border-slate-100">
      {/* Main headings */}
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Review your details</h1>
      <h2 className="text-[18px] font-semibold text-slate-800 mb-6">Billing Information</h2>

      {/* The Form starts here */}
      <form className="flex flex-col gap-5">
        
        {/* Row 1: Company and Email */}
        <div className="flex gap-5">
          <InputField label="Company Name" id="company" defaultValue="abhigyan" />
          <InputField label="Email" type="email" id="email" defaultValue="abhigyan.pandey@getreelax.com" />
        </div>

        {/* Row 2: GST and PAN */}
        <div className="flex gap-5">
          <InputField label="GST Number" optional={true} id="gst" placeholder="GST Number" />
          <InputField label="PAN Number" optional={true} id="pan" placeholder="PAN Number" />
        </div>

        {/* Row 3: Address details */}
        <div className="flex gap-5">
          <InputField label="Premise/House no." id="premise" placeholder="Premise/House no." />
          <InputField label="Street" id="street" placeholder="Street" />
        </div>

        {/* Row 4: Dropdowns for State and City */}
        <div className="flex gap-5">
          <SelectField 
            label="State" 
            id="state" 
            placeholder="Select state"
            options={[
              { value: 'mh', label: 'Maharashtra' },
              { value: 'ka', label: 'Karnataka' }
            ]} 
            defaultValue=""
          />
          <SelectField 
            label="City" 
            id="city" 
            placeholder="Select city"
            options={[
              { value: 'mum', label: 'Mumbai' },
              { value: 'blr', label: 'Bangalore' }
            ]}
            defaultValue="" 
          />
        </div>

        {/* Row 5: Country and Pincode */}
        <div className="flex gap-5">
          <InputField label="Country" id="country" defaultValue="India" />
          <InputField label="Pin Code" id="pincode" placeholder="Pincode" />
        </div>

        {/* Buttons at the bottom of the form */}
        <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-slate-100">
          <Button variant="outline" type="button">Cancel</Button>
          <Button variant="primary" type="button">Save Details</Button>
        </div>
        
      </form>
    </div>
  );
}

export default BillingForm;
