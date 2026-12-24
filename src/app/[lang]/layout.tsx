import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { isValidLocale, type Locale } from '@/lib/i18n';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

// The docs search in Chinese; every other text of the docs theme keeps its default.
const searchText: Partial<Record<Locale, { search: string; searchNoResult: string }>> = {
  'zh-TW': { search: '搜尋', searchNoResult: '找不到結果' },
  'zh-CN': { search: '搜索', searchNoResult: '未找到结果' },
};

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  return (
    // Tells the docs search which language to look in; the theme comes from the root layout.
    <RootProvider
      i18n={{ locale: lang, translations: searchText[lang as Locale] }}
      theme={{ enabled: false }}
    >
      <Header lang={lang as Locale} />
      <div className="flex-1">{children}</div>
      <Footer lang={lang as Locale} />
    </RootProvider>
  );
}
