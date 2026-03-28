import React from 'react';
import { motion } from 'motion/react';

interface ServiceMenuProps {
  onBook: (serviceName?: string) => void;
}

export const ServiceMenu: React.FC<ServiceMenuProps> = ({ onBook }) => {
  return (
    <main className="max-w-screen-xl mx-auto px-6 pt-8 space-y-12 animate-in fade-in duration-500">
      {/* Intro Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden rounded-[2xl] md:rounded-[3rem] mb-12 shadow-xl -mx-6 md:mx-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/athlete-recovery/1920/1080?blur=2" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary/95"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl text-surface">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-8">
              <img 
                src="/logo-hero.png" 
                alt="Bone & Muscle Logo" 
                className="w-auto h-40 md:h-56 lg:h-64 object-contain drop-shadow-2xl transition-transform hover:scale-[1.02]" 
              />
            </div>
            <p className="font-body text-lg md:text-xl text-surface-variant mb-10 max-w-2xl mx-auto font-medium">
              Professional Sport Massage Home Service. <br className="hidden md:block" />Recovery and performance enhancement delivered to your doorstep.
            </p>
            <button 
              onClick={() => {
                document.getElementById('services-menu')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-secondary text-on-secondary font-bold rounded-2xl hover:opacity-90 transition-all shadow-xl inline-flex items-center justify-center gap-2 group"
            >
              <span>Explore Menu</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-y-1 transition-transform">arrow_downward</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Services Menu Title */}
      <section id="services-menu" className="space-y-2 scroll-mt-24">
        <h2 className="font-headline text-4xl font-extrabold text-primary tracking-tight">Wellness Menu</h2>
        <p className="text-on-surface-variant font-medium">Layanan Pemulihan & Terapi di Rumah Anda</p>
      </section>

      {/* Bento Grid Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Traditional Massage (Asymmetric Card) */}
        <div className="group relative bg-surface-container-low rounded-xl overflow-hidden flex flex-col md:col-span-2 lg:col-span-2 h-[420px] md:h-[320px]">
          <div className="flex flex-col md:flex-row h-full">
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between h-1/2 md:h-full">
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-primary-container text-surface text-[10px] font-bold uppercase tracking-widest mb-2 md:mb-4">Paling Populer</div>
                <h2 className="font-headline text-xl font-bold text-primary mb-2">Traditional Massage</h2>
                <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                  Relaksasi mendalam menggunakan teknik pijat tradisional Nusantara untuk melancarkan peredaran darah.
                </p>
              </div>
            </div>
            <div className="md:w-1/2 h-1/2 md:h-full relative overflow-hidden">
              <img 
                className="absolute inset-0 w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" 
                alt="Massage Therapy" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDamo6L_q8Ad7714Xu2mUa4ESJAtxYUhO1Rx4GKD4nlgijGyZkiy5eVGz-h0ix0MzqxXQGlXcj8qrNy2gD4brNjUg0Mr3SROmMtw9WMv_KlIkWr7YAwVKKFD0_qbvqyau80K4pWUG8HoluPfPA_Jh05pcT-XigQxaqPmcMT1OwCRExuDrv_NGRufNSGqB-mZ_HHgvjR7FUi0V1ZeLyNEtm7XpEwzgRL2opflu_-XVD7-BiywUquur2AVWVaUbTFKJPsiHtY5ODmTqo"
              />
            </div>
          </div>
        </div>

        {/* Sport Massage */}
        <div className="bg-surface-container-low rounded-xl overflow-hidden flex flex-col border border-transparent hover:border-outline-variant/30 transition-all h-[420px] md:h-[320px]">
          <div className="h-1/2 relative">
            <img 
              className="w-full h-full object-cover" 
              alt="Sport Massage Therapy" 
              src="/sport-massage-image.jpg"
            />
          </div>
          <div className="p-6 md:p-8 h-1/2 flex flex-col justify-between">
            <div>
              <h2 className="font-headline text-xl font-bold text-primary mb-2">Sport Massage</h2>
              <p className="text-sm text-on-surface-variant line-clamp-3">
                Didesain khusus untuk pemulihan otot pasca olahraga dan meningkatkan fleksibilitas.
              </p>
            </div>
          </div>
        </div>

        {/* Bekam + Massage */}
        <div className="bg-surface-container-low rounded-xl overflow-hidden flex flex-col border border-transparent hover:border-outline-variant/30 transition-all h-[420px] md:h-[320px]">
          <div className="h-1/2 relative">
            <img 
              className="w-full h-full object-cover" 
              alt="Cupping Therapy" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC77ePuAlFj5xsQbRjS9SYbXNy-caEf6B8nda1e9DcpHuKrQWoVmqyfchTJqDj9yqlZYAH6yk6vD_bUtI3gb1qvAacXaHr07K9kAQHIOBkdxlrLfXlAR9UFpsz36xAET4jFsyJ5-lBrGI9MXcCN3Ws2k2iK6DMy2ehtuOimzEfUGrVZ6J93Mv0EYLCA_5MU62YBNkiwL8uD3CdINpVmqJUL6rRjj0Cf27PPiQQ5Pre_c9JLC4SMQZaFJS6OnrjZaoYfjjxg1eFB1LM"
            />
          </div>
          <div className="p-6 md:p-8 h-1/2 flex flex-col justify-between">
            <div>
              <h2 className="font-headline text-xl font-bold text-primary mb-2">Bekam + Massage</h2>
              <p className="text-sm text-on-surface-variant line-clamp-3">
                Kombinasi terapi bekam (cupping) dan pijat untuk detoksifikasi dan kebugaran total.
              </p>
            </div>
          </div>
        </div>
      </div>



      {/* Professionalism Banner */}
      <section className="bg-surface-container-high rounded-3xl p-10 text-center space-y-6">
        <div className="flex justify-center -space-x-4">
          <img className="w-12 h-12 rounded-full border-4 border-surface-container-high object-cover" alt="Therapist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAazPl0-fUFy7Aur3AWKznREC9iOSlTDzUJaZ3621po-rT4XW470wyX2zI_XzM1FXsFKb6_A_jhbtYp-UWkza6DjGocmW5UpED3vqBXQ61ijEMvnvdxHMzjNVTtJAgw2yFEo8W1At9qwrnHgs4H_jBX9zEhNFeDH0lgPCh_D9K11Hg2RgYW0VeSIkMxMxwVa5OQdXJlGYr2kARwaY-mDVpwCsJq1NdSO4rVTqBUnr90PdwlC7_uWlewy3KrlueNqh7L1C8r5PO42Mo"/>
          <img className="w-12 h-12 rounded-full border-4 border-surface-container-high object-cover" alt="Therapist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCw6eTwb0NdNNmd4ft5fegefW1xeN4wbigXBuhJwdI2Zwu2zq-kdvDCx24FccXyCQnSEI4IaSN4U219LhRwLAr-b4AjPz55PCCP9ueWUl8R6mGQI8Xb9NqRdg8JXsl-6OAHIpj7IRDklV27HxeL8sfTlIsJZbwFIu0LG9j65xuhXjFKtjPiOEH-ESyC1d-yqQcSR25ycFgNq1P2YtXTLfrvDOh_-EbzMNTJrJbjXCO4g0TSAV74mYj2DRDOuNz6_zC_1S-0c5PoRU"/>
          <div className="w-12 h-12 rounded-full border-4 border-surface-container-high bg-primary flex items-center justify-center text-[10px] font-bold text-surface">15+</div>
        </div>
        <div className="max-w-md mx-auto">
          <h3 className="font-headline text-xl font-bold text-primary">Terapis Berlisensi & Berpengalaman</h3>
          <p className="text-on-surface-variant text-sm mt-2">Setiap terapis kami telah melalui seleksi ketat untuk memastikan Anda menerima standar perawatan tertinggi.</p>
        </div>
      </section>

      {/* Floating Book Now Button */}
      <div className="fixed bottom-28 left-6 right-6 md:left-auto md:right-8 lg:right-[calc(50vw-40rem)] md:w-auto z-40 flex justify-center pointer-events-none">
        <button 
          onClick={() => onBook()}
          className="pointer-events-auto w-full md:w-auto px-8 py-4 bg-secondary text-on-secondary font-bold text-lg rounded-2xl hover:opacity-90 hover:scale-[1.02] shadow-[0_10px_40px_rgba(0,109,47,0.3)] transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">calendar_today</span>
          <span>Book a Session</span>
        </button>
      </div>
    </main>
  );
};
