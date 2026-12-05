import { Suspense } from 'react';
import MetaPixelTracker from './components/MetaPixelTracker';

export const metadata = {
  title: {
    default: 'AUREVÉ – Handcrafted Bracelets & Accessories in Bangladesh',
    template: '%s | AUREVÉ',
  },
  description:
    'AUREVÉ offers handcrafted unisex bracelets and luxury accessories across Bangladesh with delivery in Brahmanbaria, Dhaka, and nationwide.',
  keywords: [
    'AUREVÉ',
    'handcrafted bracelets Bangladesh',
    'unisex bracelets Bangladesh',
    'custom accessories Bangladesh',
    'Brahmanbaria online shop',
    'Dhaka delivery',
  ],
  openGraph: {
    title: 'AUREVÉ – Handcrafted Bracelets & Accessories in Bangladesh',
    description:
      'Handcrafted unisex bracelets and luxury accessories across Bangladesh. Elegance in Every Detail.',
    url: 'https://aureve-bd.netlify.app',
    siteName: 'AUREVÉ',
    type: 'website',
  },
  verification: {
    google: 'UrSRQmLcxQsJuCAQM4r2ckKJ3hwhvdU9LtBIKfbSD-E',
  },
  icons: {
    icon: '/images/logo.png', // public ফোল্ডারের ভেতরের লোগোর ফাইল পাথ
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Playfair+Display:wght@400;500;700&display=swap"
          rel="stylesheet"
        />

        {/* Netlify Badge Hide CSS */}
        <style>{`
          a[href*="netlify.com"][target="_blank"],
          div[id*="netlify-badge"],
          iframe[title*="Netlify"] {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
          }
        `}</style>
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          fontFamily: "'Montserrat', sans-serif",
          backgroundColor: '#FAF9F6',
          color: '#080808',
        }}
      >
        <Suspense fallback={null}>
          <MetaPixelTracker />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
