import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { BookingForm } from './components/BookingForm';
import { AdminDashboard } from './components/AdminDashboard';
import { 
  Dumbbell, 
  ChevronRight, 
  Instagram, 
  Phone, 
  ShieldCheck, 
  MapPin,
  LogIn
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'landing' | 'booking' | 'admin'>('landing');
  const [user, setUser] = useState<any>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const handleAdminLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setView('admin');
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const LandingPage = () => (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden rounded-b-[4rem]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/athlete-recovery/1920/1080?blur=2" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 to-stone-900/90"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center text-white shadow-2xl">
                <Dumbbell size={40} />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
              BONE & <span className="text-amber-500">MUSCLE</span>
            </h1>
            <p className="text-xl text-stone-300 mb-10 max-w-2xl mx-auto font-medium">
              Professional Sport Massage Home Service. Recovery and performance enhancement delivered to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setView('booking')}
                className="px-10 py-5 bg-amber-600 text-white font-bold rounded-2xl hover:bg-amber-700 transition-all shadow-xl flex items-center justify-center gap-2 group"
              >
                <span>Book a Session</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="https://instagram.com/boneandmuscle.29" 
                target="_blank"
                className="px-10 py-5 bg-white/10 backdrop-blur-md text-white font-bold rounded-2xl hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center gap-2"
              >
                <Instagram size={20} />
                <span>Follow Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <ShieldCheck size={32} />, title: "Certified Therapists", desc: "All our therapists are certified and experienced in sports recovery." },
          { icon: <MapPin size={32} />, title: "Home Service", desc: "We come to you. Enjoy professional treatment in the comfort of your home." },
          { icon: <Phone size={32} />, title: "Easy Booking", desc: "Simple online booking and quick confirmation via WhatsApp." }
        ].map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
          >
            <div className="text-amber-600 mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">{f.title}</h3>
            <p className="text-stone-500 leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Services Preview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-stone-800 mb-4">Our Services</h2>
          <div className="w-20 h-1.5 bg-amber-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Tradisional Massage", price: "180k", img: "https://picsum.photos/seed/spa-stones/400/500" },
            { name: "Sport Massage", price: "195k", img: "https://picsum.photos/seed/physiotherapy/400/500" },
            { name: "Bekam + Massage", price: "180k", img: "https://picsum.photos/seed/cupping/400/500" },
            { name: "Kop (Add-on)", price: "40k", img: "https://picsum.photos/seed/massage-oil/400/500" }
          ].map((s, i) => (
            <div key={i} className="group relative overflow-hidden rounded-3xl aspect-[4/5] shadow-lg">
              <img 
                src={s.img} 
                alt={s.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h4 className="text-white font-bold text-xl mb-1">{s.name}</h4>
                <p className="text-amber-400 font-bold">Starts from Rp {s.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6">
        <div className="bg-stone-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/20 blur-[100px] rounded-full"></div>
          <h2 className="text-4xl font-bold mb-6">Ready for Recovery?</h2>
          <p className="text-stone-400 mb-10 max-w-xl mx-auto">
            Book your session now and experience the best sport massage service in town.
          </p>
          <button 
            onClick={() => setView('booking')}
            className="px-12 py-5 bg-amber-600 text-white font-bold rounded-2xl hover:bg-amber-700 transition-all shadow-xl"
          >
            Book Now
          </button>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setView('landing')}
          >
            <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Dumbbell size={24} />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase">Bone & Muscle</span>
          </div>
          
          <div className="flex items-center gap-4">
            {view === 'landing' && (
              <button 
                onClick={() => user ? setView('admin') : handleAdminLogin()}
                className="flex items-center gap-2 px-4 py-2 text-stone-500 hover:text-amber-700 font-semibold transition-colors"
              >
                <LogIn size={18} />
                <span>Admin</span>
              </button>
            )}
            {view !== 'landing' && (
              <button 
                onClick={() => setView('landing')}
                className="px-6 py-2 border border-stone-200 rounded-xl font-bold hover:bg-stone-50 transition-colors"
              >
                Home
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-10 px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {view === 'landing' && <LandingPage />}
            {view === 'booking' && <BookingForm onBack={() => setView('landing')} />}
            {view === 'admin' && (
              user ? <AdminDashboard /> : (
                <div className="max-w-md mx-auto text-center py-20">
                  <h2 className="text-2xl font-bold mb-4">Admin Access Only</h2>
                  <button 
                    onClick={handleAdminLogin}
                    className="px-8 py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 transition-all"
                  >
                    Login with Google
                  </button>
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-stone-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-stone-200 rounded-lg flex items-center justify-center text-stone-600">
              <Dumbbell size={18} />
            </div>
            <span className="font-bold text-stone-800">Bone & Muscle</span>
          </div>
          <div className="flex gap-8 text-stone-500 font-medium">
            <a href="#" className="hover:text-amber-600 transition-colors">Services</a>
            <a href="#" className="hover:text-amber-600 transition-colors">About</a>
            <a href="#" className="hover:text-amber-600 transition-colors">Contact</a>
          </div>
          <div className="flex gap-4">
            <a href="https://instagram.com/boneandmuscle.29" className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-amber-50 hover:text-amber-600 transition-all">
              <Instagram size={20} />
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-stone-50 text-center text-stone-400 text-sm">
          © 2026 Bone & Muscle Sport Massage. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
