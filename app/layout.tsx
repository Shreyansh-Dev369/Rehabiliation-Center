import type { Metadata } from 'next';
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

import { UtilityBar } from '@/components/UtilityBar';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { OrganizationSchema } from '@/components/SchemaOrg';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-W5WM4KG5';
const GA4_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-ME0DYXG7KG';
const CLARITY_ID = 'wx1smrwm4r';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://simranshrirehab.com'),

  title: {
    default: 'SimranShri Rehabilitation Centre | Noida & Delhi NCR',
    template: '%s | SimranShri Rehabilitation Centre',
  },

  description: '',

  keywords: [],

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://simranshrirehab.com',
    siteName: 'SimranShri Rehabilitation Centre',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SimranShri Rehabilitation Centre Noida',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
  },

  alternates: {
    canonical: 'https://simranshrirehab.com',
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* Google Tag Manager — inline so server-rendered HTML contains the snippet */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />

        {/* Google Search Console Verification */}
        <meta
          name="google-site-verification"
          content="8jlnGXx2H7BBqy-kChme-NBUb_0wbDH4wFvupM-8wI0"
        />

        {/* Google tag (gtag.js) — GA4 */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        />

        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}');`,
          }}
        />

        {/* Microsoft Clarity */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`,
          }}
        />
      </head>

      <body className="font-body bg-canvas text-body">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          {/* eslint-disable-next-line react/forbid-dom-props */}
          <iframe
            title="Google Tag Manager"
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            // eslint-disable-next-line react/forbid-component-props
            style={{
              display: 'none',
              visibility: 'hidden',
            }}
          />
        </noscript>

        {/* End Google Tag Manager (noscript) */}

        <OrganizationSchema />

        <UtilityBar />

        <Navigation />

        <main>{children}</main>

        <Footer />

        <MobileStickyCTA />
      </body>
    </html>
  );
}