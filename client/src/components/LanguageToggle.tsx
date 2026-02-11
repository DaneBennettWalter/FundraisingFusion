import React from 'react';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="relative flex items-center gap-2 text-[var(--text-dark)] dark:text-gray-300 hover:text-[var(--warm-gold)] hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 animate-pulse-subtle"
    >
      <Globe className="h-4 w-4" />
      <span className="font-medium">
        {language === 'en' ? 'Español' : 'English'}
      </span>
    </Button>
  );
}