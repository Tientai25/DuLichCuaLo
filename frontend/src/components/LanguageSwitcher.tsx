'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/lib/navigation';
import { FaGlobe, FaChevronDown } from 'react-icons/fa';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Đóng khi click ra ngoài
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const switchLanguage = (newLocale: string) => {
    setOpen(false);
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(prev => !prev)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
      >
        <FaGlobe className="text-base" />
        <span className="font-medium uppercase">{locale}</span>
        <FaChevronDown className={`text-xs transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
          <button
            onClick={() => switchLanguage('vi')}
            className={`flex items-center gap-2 w-full text-left px-4 py-2.5 hover:bg-gray-50 transition text-sm ${
              locale === 'vi' ? 'text-primary-600 font-semibold' : 'text-gray-700'
            }`}
          >
            🇻🇳 Tiếng Việt
          </button>
          <button
            onClick={() => switchLanguage('en')}
            className={`flex items-center gap-2 w-full text-left px-4 py-2.5 hover:bg-gray-50 transition text-sm ${
              locale === 'en' ? 'text-primary-600 font-semibold' : 'text-gray-700'
            }`}
          >
            🇬🇧 English
          </button>
        </div>
      )}
    </div>
  );
}
