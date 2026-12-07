import { useEffect } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Smartphone } from 'lucide-react';
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  getStoreRedirectUrl,
} from '@/lib/app-links';
import { webImage } from '@/lib/web-images';
import { SITE_NAME } from '@/seo/schemas';
import { PATHS } from './paths';

const appStoreIcon = webImage('icons/App_Store_(iOS).svg');
const playStoreIcon = webImage('icons/playStore-logo.svg');

/**
 * `/apps` — Automatically redirects Android users to Google Play Store and
 * iOS users to Apple App Store, while providing direct store links as a
 * fallback for desktop browsers or blocked in-app redirects.
 */
export function AppsPage() {
  useEffect(() => {
    const targetUrl = getStoreRedirectUrl();
    if (targetUrl) {
      window.location.replace(targetUrl);
    }
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mist-100 to-white py-16 sm:py-24">
      <div className="container mx-auto max-w-2xl px-4 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600/10 text-primary-600">
          <Smartphone className="h-7 w-7" strokeWidth={2} />
        </div>

        <p className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-[#145eb5]/30 bg-[#145eb5]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#145eb5]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#145eb5]" />
          Mobile App
        </p>

        <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          Download the {SITE_NAME} App
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-[15px] font-medium leading-relaxed text-muted-600">
          Mobile devices are redirected automatically to the right store. You
          can also choose your platform below to open the app listing directly.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={`Download ${SITE_NAME} on the Apple App Store`}
            aria-label={`Download ${SITE_NAME} on the Apple App Store`}
            className="flex items-center justify-center gap-3 rounded-xl bg-black px-6 py-3 text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900"
          >
            <img
              src={appStoreIcon}
              alt={`Download ${SITE_NAME} on the Apple App Store`}
              title="Download on the Apple App Store"
              className="h-6 w-6 object-contain"
            />
            <span className="flex flex-col items-start text-left leading-none">
              <span className="text-[10px] text-white/80">Download on the</span>
              <span className="mt-0.5 text-[15px] font-semibold">App Store</span>
            </span>
          </a>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={`Download ${SITE_NAME} on Google Play`}
            aria-label={`Download ${SITE_NAME} on Google Play`}
            className="flex items-center justify-center gap-3 rounded-xl bg-black px-6 py-3 text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900"
          >
            <img
              src={playStoreIcon}
              alt={`Get ${SITE_NAME} on Google Play`}
              title="Download on Google Play"
              className="h-6 w-6 object-contain"
            />
            <span className="flex flex-col items-start text-left leading-none">
              <span className="text-[10px] text-white/80">GET IT ON</span>
              <span className="mt-0.5 text-[15px] font-semibold">Google Play</span>
            </span>
          </a>
        </div>

        <div className="mt-8">
          <Link
            to={PATHS.home}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#145eb5] transition-colors hover:text-navy-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
