import { site } from '../../site.config.mjs';
import type { Lang } from './i18n';

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'en' ? 'en-US' : 'zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: site.timezone,
  });
}

export function estimateReadingMinutes(body: string, lang: Lang): number {
  if (lang === 'en') {
    const words = (body.match(/[A-Za-z]+/g) || []).length;
    return Math.max(1, Math.round(words / 220));
  }
  const cjk = (body.match(/[\u4e00-\u9fa5]/g) || []).length;
  return Math.max(1, Math.round(cjk / 400));
}

export function fillTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ''));
}
