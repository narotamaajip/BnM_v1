import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { db, auth } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, addDoc, getDocs } from 'firebase/firestore';
import { Booking, Therapist } from '../types';
import { format } from 'date-fns';
import { cn } from '../lib/utils';
import { 
  Users, 
  Calendar, 
  MapPin, 
  Clock, 
  CheckCircle, 
  XCircle, 
  UserPlus,
  LogOut,
  Filter
} from 'lucide-react';

interface AdminProps {
  isDummy?: boolean;
}

export const AdminDashboard: React.FC<AdminProps> = ({ isDummy }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Assigned' | 'Completed'>('All');

  useEffect(() => {
    if (isDummy) {
      setBookings([{
        id: 'dummy-1', customerName: 'Budi Santoso', phoneNumber: '08123456789', gender: 'Male', address: 'Jl. Sudirman No 1', city: 'Jakarta', serviceType: 'Sport Massage', duration: '60 Menit', totalPrice: 195000, status: 'Pending', bookingTime: new Date().toISOString(), therapistGenderPreference: 'Any', notes: 'Focus on lower back', createdAt: new Date()
      }, {
        id: 'dummy-2', customerName: 'Siti Aminah', phoneNumber: '08987654321', gender: 'Female', address: 'Jl. Thamrin 45', city: 'Jakarta', serviceType: 'Traditional Massage', duration: '90 Menit', totalPrice: 180000, status: 'Assigned', assignedTherapistId: 't-1', bookingTime: new Date().toISOString(), therapistGenderPreference: 'Female', notes: '', createdAt: new Date()
      }]);
      setTherapists([{ id: 't-1', name: 'Dr. Ahmad', gender: 'Male', areas: ['Jakarta'], isAvailable: true }]);
      setLoading(false);
      return;
    }

    const bQuery = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubscribeBookings = onSnapshot(bQuery, (snapshot) => {
      const bData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
      setBookings(bData);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Bookings Error:", error);
      setLoading(false);
    });

    const unsubscribeTherapists = onSnapshot(collection(db, 'therapists'), (snapshot) => {
      const tData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Therapist));
      setTherapists(tData);
    });

    return () => {
      unsubscribeBookings();
      unsubscribeTherapists();
    };
  }, []);

  const handleStatusChange = async (bookingId: string, status: Booking['status']) => {
    await updateDoc(doc(db, 'bookings', bookingId), { status });
  };

  const handleAssignTherapist = async (bookingId: string, therapistId: string) => {
    await updateDoc(doc(db, 'bookings', bookingId), { 
      assignedTherapistId: therapistId,
      status: 'Assigned'
    });
  };

  const filteredBookings = bookings.filter(b => filter === 'All' || b.status === filter);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-800">Admin Dashboard</h1>
          <p className="text-stone-500 text-sm mt-1">Manage therapists and customer bookings centrally.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => auth.signOut()}
            className="flex items-center gap-2 px-4 py-2 text-stone-600 hover:text-red-600 transition-colors"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="flex items-center gap-4 text-primary mb-2">
            <Calendar size={24} />
            <span className="font-bold uppercase tracking-wider text-xs">Total Bookings</span>
          </div>
          <p className="text-4xl font-bold text-stone-800">{bookings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="flex items-center gap-4 text-blue-600 mb-2">
            <Clock size={24} />
            <span className="font-bold uppercase tracking-wider text-xs">Pending</span>
          </div>
          <p className="text-4xl font-bold text-stone-800">{bookings.filter(b => b.status === 'Pending').length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="flex items-center gap-4 text-green-600 mb-2">
            <Users size={24} />
            <span className="font-bold uppercase tracking-wider text-xs">Therapists</span>
          </div>
          <p className="text-4xl font-bold text-stone-800">{therapists.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-stone-100 overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50/50">
          <h2 className="text-xl font-bold text-stone-800">Recent Bookings</h2>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-stone-400" />
            <select 
              className="bg-transparent border-none text-sm font-semibold text-stone-600 outline-none cursor-pointer"
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Assigned">Assigned</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 text-stone-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Assignment</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-stone-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-stone-800">{booking.customerName}</div>
                    <div className="text-xs text-stone-500">{booking.phoneNumber}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-stone-700">{booking.serviceType}</div>
                    <div className="text-xs text-stone-500">{booking.duration}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-stone-600">
                      <MapPin size={14} />
                      <span>{booking.city}</span>
                    </div>
                    <div className="text-xs text-stone-400 truncate max-w-[150px]">{booking.address}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-stone-700">
                      {booking.bookingTime ? format(new Date(booking.bookingTime), 'MMM d, HH:mm') : '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter",
                      booking.status === 'Pending' && "bg-blue-100 text-blue-700",
                      booking.status === 'Assigned' && "bg-secondary-fixed text-on-secondary-fixed",
                      booking.status === 'Completed' && "bg-green-100 text-green-700",
                      booking.status === 'Cancelled' && "bg-red-100 text-red-700"
                    )}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      className="text-xs bg-stone-100 border-none rounded-lg p-2 outline-none"
                      value={booking.assignedTherapistId || ''}
                      onChange={(e) => handleAssignTherapist(booking.id!, e.target.value)}
                    >
                      <option value="">Assign Therapist</option>
                      {therapists.map(t => (
                        <option key={t.id} value={t.id}>{t.name} ({t.gender})</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleStatusChange(booking.id!, 'Completed')}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Mark Completed"
                      >
                        <CheckCircle size={18} />
                      </button>
                      <button 
                        onClick={() => handleStatusChange(booking.id!, 'Cancelled')}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Cancel"
                      >
                        <XCircle size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredBookings.length === 0 && (
            <div className="p-12 text-center text-stone-400">
              No bookings found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
