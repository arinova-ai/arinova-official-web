import { source } from '@/lib/source';
import { tokenizeChinese } from '@/lib/tokenize-chinese';
import { createFromSource } from 'fumadocs-core/search/server';

// The search library has no Chinese of its own and fails on a language it does not know.
const chinese = {
  tokenizer: {
    language: 'chinese',
    normalizationCache: new Map<string, string>(),
    tokenize: tokenizeChinese,
  },
};

export const { GET } = createFromSource(source, {
  localeMap: {
    en: 'english',
    'zh-CN': chinese,
    'zh-TW': chinese,
  },
});
