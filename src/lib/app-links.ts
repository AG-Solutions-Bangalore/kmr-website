export const APP_STORE_URL =
  'https://apps.apple.com/in/app/kmr-live/id6747277181';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.kmr.agsolutions&pcampaignid=web_share';

export type MobilePlatform = 'android' | 'ios';

interface NavigatorWithUAData extends Navigator {
  userAgentData?: {
    platform?: string;
  };
}

/**
 * Detect whether the current browser is running on Android or iOS
 * (including iPadOS desktop-mode Safari where UA reports Macintosh with touch points).
 * Returns `null` on desktop, bots, or during SSR/SSG.
 */
export function detectMobilePlatform(): MobilePlatform | null {
  if (typeof navigator === 'undefined') return null;

  const nav = navigator as NavigatorWithUAData;
  const chPlatform = nav.userAgentData?.platform?.toLowerCase() ?? '';
  const ua = nav.userAgent ?? '';
  const platform = nav.platform ?? '';

  if (chPlatform === 'android' || (/android/i.test(ua) && !/windows phone/i.test(ua))) {
    return 'android';
  }

  const isIPadOS =
    (/macintosh|macintel/i.test(ua) || /macintel/i.test(platform)) &&
    (nav.maxTouchPoints ?? 0) > 1;

  if (chPlatform === 'ios' || /ipad|iphone|ipod/i.test(ua) || isIPadOS) {
    return 'ios';
  }

  return null;
}

/** Return the matching app store URL for Android or iOS, or `null` on desktop. */
export function getStoreRedirectUrl(): string | null {
  const platform = detectMobilePlatform();
  if (platform === 'android') return PLAY_STORE_URL;
  if (platform === 'ios') return APP_STORE_URL;
  return null;
}
