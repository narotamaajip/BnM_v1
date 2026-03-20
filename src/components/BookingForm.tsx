import React, { useState } from 'react';
import { motion } from 'motion/react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { SERVICES, Service, Booking } from '../types';
import { ServiceCard } from './ServiceCard';
import { cn } from '../lib/utils';
import { Send, CheckCircle2, ArrowLeft } from 'lucide-react';

interface BookingFormProps {
  onBack: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    gender: 'Male' as 'Male' | 'Female',
    address: '',
    city: '',
    bookingTime: '',
    therapistGenderPreference: 'Any' as 'Male' | 'Female' | 'Any',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;

    setIsSubmitting(true);
    try {
      const bookingData: Omit<Booking, 'id'> = {
        ...formData,
        serviceType: selectedService.name,
        duration: selectedService.duration,
        totalPrice: selectedService.price,
        status: 'Pending',
        createdAt: serverTimestamp()
      };

      await addDoc(collection(db, 'bookings'), bookingData);
      setIsSuccess(true);
    } catch (error) {
      console.error("Error adding booking: ", error);
      alert("Failed to submit booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto text-center py-12 px-6 bg-white rounded-3xl shadow-xl border border-stone-100"
      >
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold text-stone-800 mb-4">Booking Received!</h2>
        <p className="text-stone-600 mb-8">
          Thank you, {formData.customerName}. Our team will contact you shortly to confirm your therapist assignment.
        </p>
        <button
          onClick={onBack}
          className="w-full py-4 bg-amber-700 text-white font-bold rounded-xl hover:bg-amber-800 transition-colors"
        >
          Back to Home
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-800 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
            step === 1 ? "bg-amber-700 text-white" : "bg-stone-200 text-stone-500"
          )}>1</div>
          <div className="h-px flex-1 bg-stone-200"></div>
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
            step === 2 ? "bg-amber-700 text-white" : "bg-stone-200 text-stone-500"
          )}>2</div>
        </div>
        <h1 className="text-3xl font-bold text-stone-800">
          {step === 1 ? "Choose Your Service" : "Your Details"}
        </h1>
      </div>

      {step === 1 ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICES.map(service => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                isSelected={selectedService?.id === service.id}
                onSelect={(s) => setSelectedService(s)}
              />
            ))}
          </div>
          <button
            disabled={!selectedService}
            onClick={() => setStep(2)}
            className="w-full mt-8 py-4 bg-amber-700 text-white font-bold rounded-xl hover:bg-amber-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Continue to Details
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-3xl shadow-lg border border-stone-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-600 uppercase tracking-wider">Full Name</label>
              <input
                required
                type="text"
                className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                placeholder="John Doe"
                value={formData.customerName}
                onChange={e => setFormData({...formData, customerName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-600 uppercase tracking-wider">Phone Number</label>
              <input
                required
                type="tel"
                className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                placeholder="0812..."
                value={formData.phoneNumber}
                onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-600 uppercase tracking-wider">Gender</label>
              <select
                className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none"
                value={formData.gender}
                onChange={e => setFormData({...formData, gender: e.target.value as any})}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-600 uppercase tracking-wider">City</label>
              <input
                required
                type="text"
                className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none"
                placeholder="Jakarta"
                value={formData.city}
                onChange={e => setFormData({...formData, city: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-stone-600 uppercase tracking-wider">Full Address</label>
            <textarea
              required
              rows={3}
              className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none"
              placeholder="Street name, building, floor..."
              value={formData.address}
              onChange={e => setFormData({...formData, address: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-600 uppercase tracking-wider">Booking Time</label>
              <input
                required
                type="datetime-local"
                className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none"
                value={formData.bookingTime}
                onChange={e => setFormData({...formData, bookingTime: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-600 uppercase tracking-wider">Therapist Preference</label>
              <select
                className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none"
                value={formData.therapistGenderPreference}
                onChange={e => setFormData({...formData, therapistGenderPreference: e.target.value as any})}
              >
                <option value="Any">Any</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-stone-600 uppercase tracking-wider">Notes (Optional)</label>
            <textarea
              rows={2}
              className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none"
              placeholder="Any specific focus areas or health conditions?"
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
            />
          </div>

          <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
            <div>
              <p className="text-stone-500 text-sm">Total Price</p>
              <p className="text-2xl font-bold text-amber-700">Rp {selectedService?.price.toLocaleString('id-ID')}</p>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-8 py-4 bg-amber-700 text-white font-bold rounded-xl hover:bg-amber-800 disabled:opacity-50 transition-all"
            >
              {isSubmitting ? "Submitting..." : (
                <>
                  <span>Confirm Booking</span>
                  <Send size={18} />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
