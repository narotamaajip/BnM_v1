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
  const [selectedAddon, setSelectedAddon] = useState<Service | null>(null);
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
      const total = selectedService.price + (selectedAddon?.price || 0);
      const bookingData: Omit<Booking, 'id'> = {
        ...formData,
        serviceType: selectedService.name + (selectedAddon ? ` + ${selectedAddon.name.replace(' (Add-on)', '')}` : ''),
        duration: selectedService.duration,
        totalPrice: total,
        status: 'Pending',
        createdAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, 'bookings'), bookingData);
      
      // Track guest booking ID locally
      const existingIds = JSON.parse(localStorage.getItem('my_booking_ids') || '[]');
      if (!existingIds.includes(docRef.id)) {
        localStorage.setItem('my_booking_ids', JSON.stringify([...existingIds, docRef.id]));
      }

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
        <p className="text-stone-600 mb-6 font-medium">
          Thank you, {formData.customerName}. Our team will contact you shortly to confirm your therapist assignment.
        </p>

        <div className="bg-surface-container-low rounded-2xl p-6 mb-8 border border-outline-variant/30 text-left relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-secondary"></div>
          <h3 className="font-headline font-extrabold text-primary mb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">payments</span>
            Complete Your Payment
          </h3>
          <p className="text-sm text-on-surface-variant mb-4 font-medium leading-relaxed">
            Please complete your payment via Bank Transfer to secure your booking:
          </p>
          <div className="bg-white rounded-xl p-4 border border-outline-variant/30 flex items-center justify-between mb-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary/50 mb-1">Bank Mandiri</div>
              <div className="font-headline text-3xl font-black text-primary tracking-tight mt-1 mb-1">1670003718615</div>
              <div className="text-sm font-bold text-primary/70 uppercase tracking-widest">a.n Kevin Deniano</div>
            </div>
          </div>
          <p className="text-sm text-on-surface-variant mb-4 font-medium leading-relaxed">
            After transferring, please confirm your payment with our admin via WhatsApp.
          </p>
          <a
            href={`https://wa.me/6287877680884?text=${encodeURIComponent('Halo Admin, saya sudah melakukan transfer pembayaran untuk booking atas nama ' + formData.customerName)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#20bd5a] transition-colors flex justify-center items-center gap-3 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
            <span>Confirm Payment</span>
          </a>
        </div>

        <button
          onClick={onBack}
          className="w-full py-4 bg-secondary text-on-secondary font-bold rounded-xl hover:opacity-90 transition-colors"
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
            step === 1 ? "bg-secondary text-on-secondary" : "bg-surface-container-highest text-primary/50"
          )}>1</div>
          <div className="h-px flex-1 bg-stone-200"></div>
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
            step === 2 ? "bg-secondary text-on-secondary" : "bg-surface-container-highest text-primary/50"
          )}>2</div>
        </div>
        <h1 className="text-3xl font-bold text-stone-800">
          {step === 1 ? "Choose Your Service" : "Your Details"}
        </h1>
      </div>

      {step === 1 ? (
        <div className="space-y-8">
          {/* Main Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-primary px-2">1. Pilih Layanan Utama</h3>
            {Array.from(new Set(SERVICES.filter(s => s.category !== 'Add-on').map(s => s.name))).map(name => {
              const options = SERVICES.filter(s => s.name === name);
              return (
                <div key={name} className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 shadow-sm animate-in fade-in duration-300">
                  <h2 className="font-headline text-2xl font-bold text-primary mb-4">{name}</h2>
                  <div className="space-y-3">
                    {options.map(option => (
                      <div 
                        key={option.id}
                        onClick={() => setSelectedService(option)}
                        className={`cursor-pointer flex items-center justify-between p-4 rounded-xl border transition-all ${selectedService?.id === option.id ? 'bg-secondary text-surface border-secondary scale-[1.02] shadow-md' : 'bg-surface-container-highest border-transparent hover:border-outline-variant/50 text-primary'}`}
                      >
                        <span className="text-sm font-semibold">{option.duration !== '-' ? option.duration : 'Per Sesi'}</span>
                        <span className="text-sm font-bold">Rp {option.price.toLocaleString('id-ID')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add-ons */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-primary px-2">2. Terapi Tambahan (Opsional)</h3>
            <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 shadow-sm animate-in fade-in duration-300">
              <p className="text-sm text-on-surface-variant mb-4">Pilih maksimal 1 add-on untuk melengkapi sesi Anda.</p>
              <div className="space-y-3">
                {SERVICES.filter(s => s.category === 'Add-on').map(option => (
                  <div 
                    key={option.id}
                    onClick={() => setSelectedAddon(selectedAddon?.id === option.id ? null : option)}
                    className={`cursor-pointer flex items-center justify-between p-4 rounded-xl border transition-all ${selectedAddon?.id === option.id ? 'bg-secondary text-surface border-secondary scale-[1.02] shadow-md' : 'bg-surface-container-highest border-transparent hover:border-outline-variant/50 text-primary'}`}
                  >
                    <span className="text-sm font-semibold">{option.name.replace(' (Add-on)', '')}</span>
                    <span className="text-sm font-bold">+ Rp {option.price.toLocaleString('id-ID')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button
            disabled={!selectedService}
            onClick={() => setStep(2)}
            className="w-full mt-8 py-4 bg-secondary text-on-secondary font-bold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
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
                className="w-full p-4 bg-surface-container-low border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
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
                className="w-full p-4 bg-surface-container-low border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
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
                step="1800"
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
              <p className="text-2xl font-bold text-primary">Rp {((selectedService?.price || 0) + (selectedAddon?.price || 0)).toLocaleString('id-ID')}</p>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-8 py-4 bg-secondary text-on-secondary font-bold rounded-xl hover:opacity-90 disabled:opacity-50 transition-all"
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
