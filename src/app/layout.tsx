import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Watermark from '@/components/Watermark';

export const metadata: Metadata = {
  title: {
    default: "Malaram's Caterers — Premium Vegetarian Catering in Chennai",
    template: "%s | Malaram's Caterers",
  },
  description:
    'Since 1988, Malaram\'s Caterers has been crafting unforgettable vegetarian culinary experiences for weddings, corporate events, and celebrations across Chennai. Authentic South & North Indian cuisine.',
  keywords: [
    'vegetarian catering Chennai',
    'wedding caterers Chennai',
    'corporate catering services',
    'South Indian catering',
    'best caterers in Chennai',
    'Malaram caterers',
    'vegetarian food catering',
    'event catering Chennai',
  ],
  openGraph: {
    title: "Malaram's Caterers — Premium Vegetarian Catering in Chennai",
    description:
      'Crafting unforgettable vegetarian culinary experiences for weddings, corporate events, and celebrations since 1988.',
    url: 'https://malaram.in',
    siteName: "Malaram's Caterers",
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Malaram's Caterers — Premium Vegetarian Catering in Chennai",
    description:
      'Crafting unforgettable vegetarian culinary experiences since 1988.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'CateringService',
              name: "Malaram's Caterers",
              description:
                'Premium vegetarian catering services in Chennai since 1988.',
              url: 'https://malaram.in',
              telephone: '+919791102525',
              email: 'naresh@malaram.in',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '10/14, General Collins Rd, Periyamedu',
                addressLocality: 'Chennai',
                addressRegion: 'Tamil Nadu',
                postalCode: '600112',
                addressCountry: 'IN',
              },
              foundingDate: '1988',
              servesCuisine: ['South Indian', 'North Indian', 'Vegetarian'],
              priceRange: '₹₹₹',
              openingHours: 'Mo-Su 08:00-22:00',
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <Watermark />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
