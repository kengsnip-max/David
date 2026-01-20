
import React from 'react';
import { 
  Globe, 
  Facebook, 
  Send, 
  Music2, 
  Phone, 
  MapPin, 
  GraduationCap, 
  BookOpen, 
  Heart,
  ChevronRight
} from 'lucide-react';
import { SCHOOL_LINKS, CONTACT_INFO, IMAGES } from './constants';
import { LinkButton } from './components/LinkButton';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-banner-blue flex flex-col items-center">
      {/* Container for mobile-optimized layout */}
      <main className="w-full max-w-md mx-auto px-6 py-8 flex flex-col gap-8 pb-24">
        
        {/* Header Section */}
        <header className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-sm mb-2">
            <GraduationCap className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            ЗАПОРІЗЬКА ГІМНАЗІЯ № 27
          </h1>
          <p className="text-blue-700 font-medium leading-snug">
            Сучасний заклад освіти з комфортним освітнім середовищем
          </p>
        </header>

        {/* Hero Banner Section (from the physical banner) */}
        <section className="bg-banner-yellow p-6 rounded-3xl shadow-sm border border-yellow-200/50 space-y-4 text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-800">Запрошуємо на навчання</h2>
            <p className="text-lg font-bold text-amber-700">учні 1-2, 5-10 класів</p>
          </div>
          
          <div className="pt-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">10-11 класи — профілі навчання:</p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-white rounded-full text-sm font-medium border border-yellow-300">правовий</span>
              <span className="px-3 py-1 bg-white rounded-full text-sm font-medium border border-yellow-300">економічний</span>
              <span className="px-3 py-1 bg-white rounded-full text-sm font-medium border border-yellow-300">філологічний</span>
            </div>
            <p className="text-xs italic text-slate-500 mt-1">(укр. та англ. мови)</p>
          </div>
        </section>

        {/* Philosophy Callout */}
        <div className="bg-white/80 backdrop-blur p-5 rounded-2xl shadow-sm border border-blue-100 flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-xl">
            <Heart className="w-6 h-6 text-blue-600" />
          </div>
          <p className="font-semibold text-slate-700 italic">
            "Навчаємо, враховуючи унікальність кожного!"
          </p>
        </div>

        {/* Social Links Section */}
        <section className="flex flex-col gap-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 ml-1 mb-1">Соціальні мережі та контакти</h3>
          
          <LinkButton 
            href={SCHOOL_LINKS.WEBSITE} 
            icon={<Globe className="w-6 h-6" />} 
            label="Офіційний сайт" 
            colorClass="bg-gradient-to-r from-blue-600 to-indigo-600" 
          />
          
          <LinkButton 
            href={SCHOOL_LINKS.FACEBOOK} 
            icon={<Facebook className="w-6 h-6" />} 
            label="Facebook сторінка" 
            colorClass="bg-[#1877F2]" 
          />
          
          <LinkButton 
            href={SCHOOL_LINKS.TELEGRAM} 
            icon={<Send className="w-6 h-6" />} 
            label="Наш Telegram" 
            colorClass="bg-[#229ED9]" 
          />
          
          <LinkButton 
            href={SCHOOL_LINKS.TIKTOK} 
            icon={<Music2 className="w-6 h-6" />} 
            label="Ми у TikTok" 
            colorClass="bg-slate-900" 
          />
        </section>

        {/* Photo Gallery Grid */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 ml-1">Наша гімназія</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm ring-4 ring-white">
              <img src={IMAGES.BUILDING_1} alt="Building view" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm ring-4 ring-white">
              <img src={IMAGES.BUILDING_2} alt="School entrance" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 aspect-[2/1] rounded-2xl overflow-hidden shadow-sm ring-4 ring-white">
              <img src={IMAGES.GYM} alt="Sports hall" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* Footer Contact Info */}
        <footer className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 flex flex-col gap-4 mt-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wide">Телефон</span>
              <a href={`tel:${CONTACT_INFO.PHONE_RAW}`} className="text-lg font-bold text-slate-800">
                {CONTACT_INFO.PHONE}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wide">Адреса</span>
              <span className="text-slate-800 font-medium">
                {CONTACT_INFO.ADDRESS}, {CONTACT_INFO.CITY}
              </span>
            </div>
          </div>
        </footer>

        {/* Minimal Copyright */}
        <p className="text-center text-slate-400 text-xs py-4">
          © {new Date().getFullYear()} Запорізька гімназія №27
        </p>
      </main>

      {/* Persistent CTA Button (Floating) */}
      <div className="fixed bottom-6 w-full max-w-md px-6 z-50">
        <a
          href={`tel:${CONTACT_INFO.PHONE_RAW}`}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-full shadow-2xl transition-all transform active:scale-95 ring-4 ring-white/50"
        >
          <Phone className="w-5 h-5 fill-current" />
          <span>Зателефонувати</span>
          <ChevronRight className="w-5 h-5 ml-auto" />
        </a>
      </div>
    </div>
  );
};

export default App;
