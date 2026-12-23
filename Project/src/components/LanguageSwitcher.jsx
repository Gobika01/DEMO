import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher({ compact = false, dark = false }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center border p-0.5 transition-colors ${
        dark
          ? 'border-[#E5B63A]/60 bg-[#04282B]/80 text-[#F8F3E4]'
          : 'border-[#E9C766] bg-[#FFFDF7] text-[#04282B]'
      }`}
      role="group"
      aria-label={lang === 'ta' ? 'மொழி மாற்றி' : 'Language switcher'}
    >
      {!compact && (
        <Globe
          className="mx-1.5 h-3.5 w-3.5 text-[#8A6A10]"
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
          lang === 'en'
            ? 'bg-[#0F6B73] text-[#FFFDF7]'
            : dark
            ? 'text-[#E9DDC8]/85 hover:text-[#FFFDF7]'
            : 'text-[#2F5256] hover:text-[#0F6B73]'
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
            ? 'bg-[#0F6B73] text-[#FFFDF7]'
            : dark
            ? 'text-[#E9DDC8]/85 hover:text-[#FFFDF7]'
            : 'text-[#2F5256] hover:text-[#0F6B73]'
        }`}
        aria-pressed={lang === 'ta'}
      >
        தமிழ்
      </button>
    </div>
  );
}
