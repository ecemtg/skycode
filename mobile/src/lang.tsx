import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Lang } from '@/lib/routes';

// Uygulama dili (TR/EN). Varsayılan Türkçe; seçim uygulama açık kaldığı sürece hatırlanır.
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'tr', setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('tr');
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
