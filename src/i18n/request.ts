import { getRequestConfig } from 'next-intl/server';
// Build-time catalogue only (next.config.ts aliases @app-messages to
// messages/<NEXT_PUBLIC_APP_LOCALE>.json). A dynamic import of all
// locales pulled every dictionary into the Worker bundle; the locale
// is fixed at build time anyway, so import the aliased file directly.
import messages from '@app-messages';

const SUPPORTED_LOCALES = ['en', 'pt', 'es', 'ko'] as const;

export default getRequestConfig(async () => {
  const requestedLocale = process.env.NEXT_PUBLIC_APP_LOCALE;
  const locale = (SUPPORTED_LOCALES as readonly string[]).includes(
    requestedLocale ?? ''
  )
    ? (requestedLocale as (typeof SUPPORTED_LOCALES)[number])
    : 'en';

  return {
    locale,
    messages,
  };
});
