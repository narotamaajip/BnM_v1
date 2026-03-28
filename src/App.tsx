import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from './firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { BookingForm } from './components/BookingForm';
import { AdminDashboard } from './components/AdminDashboard';
import { ServiceMenu } from './components/ServiceMenu';
import { MyBookings } from './components/MyBookings';

export default function App() {
  const [view, setView] = useState<'home' | 'booking' | 'bookings_history' | 'admin'>('home');
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [view]);

  const handleAdminLogin = async () => {
    // Local development bypass for testing
    // @ts-expect-error vite types might not be loaded
    if (import.meta.env && import.meta.env.DEV) {
      const isConfirmed = window.confirm("Local Dev: Log in as Dummy Admin?");
      if (isConfirmed) {
        setUser({ uid: 'dummy-admin-local', displayName: 'Dummy Admin', email: 'admin@local.test', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' } as any);
        setView('admin');
        return;
      }
    }

    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setView('admin');
    } catch (error) {
      console.error("Error signing in with Google", error);
    }
  };

  const handleBookService = (serviceName?: string) => {
    if (serviceName) setSelectedServiceForBooking(serviceName);
    setView('booking');
  };

  return (
    <div className="min-h-screen bg-background font-body text-on-background selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-[0_4px_30px_rgba(54,31,26,0.02)] border-b border-surface-container">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-xl mx-auto">
          <div className="flex items-center cursor-pointer overflow-hidden py-1" onClick={() => setView('home')}>
            <img src="/logo-black.png" alt="Bone & Muscle Logo" className="h-14 w-auto object-contain hover:opacity-80 transition-opacity" />
          </div>
          <div className="flex gap-4 items-center">
            {view === 'admin' && (
              <span className="text-sm font-bold text-secondary-fixed-dim bg-secondary px-3 py-1 rounded-full">Admin</span>
            )}
            <button 
              onClick={() => user ? setView('admin') : handleAdminLogin()}
              className="h-10 w-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/40 flex items-center justify-center hover:opacity-80 transition-opacity">
              {user?.photoURL ? (
                <img alt="User profile" src={user.photoURL} className="w-full h-full object-cover"/>
              ) : (
                <span className="material-symbols-outlined text-primary">person</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-16 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {view === 'home' && <ServiceMenu onBook={handleBookService} />}
            {view === 'booking' && (
              <div className="pt-8 px-6">
                <BookingForm 
                  onBack={() => setView('home')} 
                  // If BookingForm doesn't take initialService prop yet, it defaults to step 1.
                  // We could pass selectedServiceForBooking mapped to the full Service object if needed.
                />
              </div>
            )}
            {view === 'bookings_history' && <MyBookings onBookNow={() => setView('booking')} />}
            {view === 'admin' && (
              <div className="pt-8 px-6 max-w-screen-xl mx-auto">
                {user ? <AdminDashboard isDummy={user.uid === 'dummy-admin-local'} /> : (
                  <div className="max-w-md mx-auto text-center py-20 bg-surface-container-low rounded-3xl p-8 border border-surface-container">
                    <span className="material-symbols-outlined text-6xl text-primary mb-4 block">admin_panel_settings</span>
                    <h2 className="text-2xl font-headline font-bold mb-4 text-primary">Admin Access Only</h2>
                    <button 
                      onClick={handleAdminLogin}
                      className="px-8 py-4 bg-primary text-surface font-bold rounded-xl hover:opacity-90 transition-all w-full"
                    >
                      Login with Google
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-surface/90 backdrop-blur-xl shadow-[0_-10px_30px_rgba(54,31,26,0.04)] rounded-t-[2rem] border-t border-surface-container-low">
        <button 
          onClick={() => setView('home')}
          className={`flex flex-col items-center justify-center px-5 py-2 transition-colors duration-300 ${view === 'home' ? 'text-secondary bg-surface-container rounded-full' : 'text-primary/60 hover:text-secondary'}`}
        >
          <span className="material-symbols-outlined">home_health</span>
          <span className="font-label text-[11px] font-medium tracking-wide uppercase mt-1">Home</span>
        </button>
        <button 
          onClick={() => handleBookService()}
          className={`flex flex-col items-center justify-center px-5 py-2 transition-colors duration-300 ${view === 'booking' ? 'text-secondary bg-surface-container rounded-full' : 'text-primary/60 hover:text-secondary'}`}
        >
          <span className="material-symbols-outlined">grid_view</span>
          <span className="font-label text-[11px] font-medium tracking-wide uppercase mt-1">Services</span>
        </button>
        <button 
          onClick={() => setView('bookings_history')}
          className={`flex flex-col items-center justify-center px-5 py-2 transition-colors duration-300 ${view === 'bookings_history' ? 'text-secondary bg-surface-container rounded-full' : 'text-primary/60 hover:text-secondary'}`}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: view === 'bookings_history' ? '"FILL" 1' : '' }}>event_note</span>
          <span className="font-label text-[11px] font-medium tracking-wide uppercase mt-1">Bookings</span>
        </button>
      </nav>
    </div>
  );
}
