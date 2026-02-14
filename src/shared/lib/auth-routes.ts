export type RegisterStep = 'createnew' | 'verifyemail' | 'complete';

export const DEFAULT_LOCALE = 'en-gb';

const LOCALE_PATTERN = /^[a-z]{2}-[a-z]{2}$/i;

export const normalizeLocale = (locale?: string | null): string => {
    if (locale && LOCALE_PATTERN.test(locale)) {
        return locale.toLowerCase();
    }

    return DEFAULT_LOCALE;
};

export const getLocaleFromPathname = (pathname: string): string => {
    const segments = pathname.split('/').filter(Boolean);

    if (segments[0] !== 'intl') {
        return DEFAULT_LOCALE;
    }

    return normalizeLocale(segments[1]);
};

export const buildRegisterPath = (step: RegisterStep, locale?: string | null): string =>
    `/intl/${normalizeLocale(locale)}/get-started/${step}`;
