import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { Booking } from '../types';
import { format } from 'date-fns';

interface MyBookingsProps {
  onBookNow?: () => void;
}

export const MyBookings: React.FC<MyBookingsProps> = ({ onBookNow }) => {
  const [bookingsMap, setBookingsMap] = useState<Record<string, Booking>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const idsString = localStorage.getItem('my_booking_ids');
    const ids: string[] = idsString ? JSON.parse(idsString) : [];

    if (ids.length === 0) {
        // Automatically disable loading if nothing to fetch
      setLoading(false);
      return;
    }

    const unsubscribes = ids.map(id => {
      const docRef = doc(db, 'bookings', id);
      return onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
          const bData = { id: docSnap.id, ...docSnap.data() } as Booking;
          setBookingsMap(prev => ({ ...prev, [id]: bData }));
        }
      }, (err) => {
        console.error("Error fetching booking", id, err);
      });
    });

    setLoading(false);
    return () => unsubscribes.forEach(unsub => unsub());
  }, []);

  const bookings = (Object.values(bookingsMap) as Booking[]).sort((a, b) => {
    const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
    const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
    return tB - tA;
  });

  const upcomingBookings = bookings.filter(b => b.status === 'Pending' || b.status === 'Assigned');
  const pastBookings = bookings.filter(b => b.status === 'Completed' || b.status === 'Cancelled');

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <main className="pt-8 pb-32 px-6 max-w-2xl mx-auto min-h-screen animate-in fade-in duration-500">
      <section className="mb-10">
        <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight mb-2">My Bookings</h2>
        <p className="text-on-surface-variant font-medium opacity-80">Pesanan Saya</p>
      </section>

      {bookings.length === 0 && !loading ? (
        <div className="text-center bg-surface-container-low rounded-3xl p-10 border border-outline-variant/30 mt-8">
          <div className="w-20 h-20 bg-primary-container text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-4xl">calendar_month</span>
          </div>
          <h3 className="font-headline text-xl font-bold text-primary mb-2">Belum ada pesanan</h3>
          <p className="text-on-surface-variant text-sm mb-8">
            Anda belum membuat riwayat janji sama sekali. Yuk, jadwalkan sesi pijat pertama Anda!
          </p>
          <button 
            onClick={onBookNow}
            className="bg-primary text-surface px-8 py-4 rounded-xl font-bold tracking-wide hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
          >
            <span>Book a Session</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      ) : (
      <div className="space-y-10">
        {/* Upcoming */}
        <div className="space-y-6">
          <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-primary/50">Upcoming • Mendatang</h3>
          
          {upcomingBookings.length === 0 ? (
            <div className="text-center p-8 bg-surface-container-low rounded-xl text-on-surface-variant text-sm">
              Belum ada pesanan mendatang.
            </div>
          ) : (
            upcomingBookings.map(booking => (
              <div key={booking.id} className={`bg-surface-container-low rounded-xl p-6 transition-all border-l-4 shadow-sm ${booking.status === 'Assigned' ? 'border-secondary' : 'border-primary/20'}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${booking.status === 'Assigned' ? 'text-secondary' : 'text-primary/60'}`}>
                      {booking.status === 'Assigned' ? 'Confirmed • Terkonfirmasi' : 'Awaiting Confirmation • Menunggu'}
                    </p>
                    <h4 className="font-headline text-xl font-bold text-primary">{booking.serviceType}</h4>
                    <p className="text-on-surface-variant text-sm mt-1">{booking.duration} Session</p>
                  </div>
                  <div className={`bg-surface-container-highest p-3 rounded-lg text-center min-w-[64px] ${booking.status === 'Pending' ? 'grayscale opacity-60' : ''}`}>
                    <p className="text-[10px] font-bold uppercase text-primary/60">
                      {booking.bookingTime ? format(new Date(booking.bookingTime), 'MMM') : 'TBD'}
                    </p>
                    <p className="text-xl font-bold text-primary">
                      {booking.bookingTime ? format(new Date(booking.bookingTime), 'dd') : '--'}
                    </p>
                  </div>
                </div>

                <div className={`flex items-center gap-4 py-4 mb-4 bg-surface-container/${booking.status === 'Assigned' ? '50' : '30'} rounded-lg px-4`}>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary/60 text-sm">schedule</span>
                    <span className="text-sm font-semibold text-primary">
                      {booking.bookingTime ? format(new Date(booking.bookingTime), 'HH:mm') : 'Pending'}
                    </span>
                  </div>
                  {booking.status === 'Assigned' && (
                    <>
                      <div className="w-px h-4 bg-outline-variant/30"></div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary/60 text-sm">home_pin</span>
                        <span className="text-sm font-semibold text-primary">Home Visit</span>
                      </div>
                    </>
                  )}
                </div>

                {booking.status === 'Assigned' ? (
                  <a href="https://wa.me/#" className="flex items-center justify-center gap-3 w-full bg-secondary text-white py-4 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity active:scale-[0.98] duration-200">
                    <span className="material-symbols-outlined text-lg">chat</span>
                    <span>Chat via WhatsApp</span>
                  </a>
                ) : (
                  <button className="flex items-center justify-center gap-3 w-full border border-outline-variant/30 text-primary py-4 rounded-lg font-bold text-sm hover:bg-surface-container-highest transition-colors active:scale-[0.98] duration-200">
                    <span className="material-symbols-outlined text-lg">chat</span>
                    <span>Chat via WhatsApp</span>
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        {/* Past */}
        <div className="space-y-6">
          <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-primary/50">Past • Selesai</h3>
          
          {pastBookings.length === 0 ? (
            <div className="text-center p-8 bg-surface-container-low/50 rounded-xl text-on-surface-variant text-sm">
              Belum ada riwayat pesanan.
            </div>
          ) : (
            pastBookings.map(booking => (
              <div key={booking.id} className="bg-surface-container-low/50 rounded-xl p-6 transition-all opacity-80 grayscale-[0.5]">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${booking.status === 'Completed' ? 'text-primary/40' : 'text-error/60'}`}>
                      {booking.status === 'Completed' ? 'Completed • Selesai' : 'Cancelled • Dibatalkan'}
                    </p>
                    <h4 className="font-headline text-lg font-bold text-primary/70">{booking.serviceType}</h4>
                    <p className="text-on-surface-variant text-xs mt-1 italic">
                      {booking.bookingTime ? format(new Date(booking.bookingTime), 'MMMM d, yyyy') : '-'}
                    </p>
                  </div>
                  <span className={`material-symbols-outlined ${booking.status === 'Completed' ? 'text-secondary/60' : 'text-error/60'}`} style={{ fontVariationSettings: '"FILL" 1' }}>
                    {booking.status === 'Completed' ? 'check_circle' : 'cancel'}
                  </span>
                </div>
                <button className="text-primary/60 text-xs font-bold uppercase tracking-wider hover:text-primary transition-colors flex items-center gap-2">
                  View Details
                  <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      )}
    </main>
  );
};
