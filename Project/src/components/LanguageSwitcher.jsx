import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher({ compact = false, dark = false }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center border p-0.5 transition-colors ${
        dark
          ? 'border-[#D9A21B]/60 bg-[#30241D]/80 text-[#FBF3DF]'
          : 'border-[#E2BE73] bg-[#FFFDF7] text-[#30241D]'
      }`}
      role="group"
      aria-label={lang === 'ta' ? 'மொழி மாற்றி' : 'Language switcher'}
    >
      {!compact && (
        <Globe
          className="mx-1.5 h-3.5 w-3.5 text-[#8A5A00]"
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
          lang === 'en'
            ? 'bg-[#8E1B1B] text-[#FFFDF7]'
            : dark
            ? 'text-[#E9DDC8]/85 hover:text-[#FFFDF7]'
            : 'text-[#51473D] hover:text-[#8E1B1B]'
        }`}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ta')}
        className={`px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
          lang === 'ta'
            ? 'bg-[#8E1B1B] text-[#FFFDF7]'
            : dark
            ? 'text-[#E9DDC8]/85 hover:text-[#FFFDF7]'
            : 'text-[#51473D] hover:text-[#8E1B1B]'
        }`}
        aria-pressed={lang === 'ta'}
      >
        தமிழ்
      </button>
    </div>
  );
}
