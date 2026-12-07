import type { Metadata, Viewport } from 'next';
import { Poppins, Source_Serif_4 } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rimba — Focus Timer & 3D Sanctuary Forest',
  description: 'Cultivate deep focus and grow a living 3D diorama island through Pomodoro sessions, Liquid Glass iOS widgets, and calming nature soundscapes.',
  metadataBase: new URL('https://rimba-website.jagarimba-tetaplestari.workers.dev/'),
  icons: {
    icon: '/logo-web.png',
    apple: '/logo-web.png',
  },
  openGraph: {
    title: 'Rimba — Focus Timer & 3D Sanctuary Forest',
    description: 'Grow a living 3D island every time you focus. Track Pomodoro sessions with iOS widgets and calming nature soundscapes.',
    url: 'https://rimba-website.jagarimba-tetaplestari.workers.dev/',
    siteName: 'Rimba',
    images: [{ url: '/logo-web.png' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rimba — Focus Timer & 3D Sanctuary Forest',
    description: 'Grow a living 3D island every time you focus.',
    images: ['/logo-web.png'],
  },
  other: {
    'apple-itunes-app': 'app-id=6825621183',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${sourceSerif.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen w-full font-display text-[#0D3528] bg-[#FAFBF9] selection:bg-[#187557]/15 selection:text-[#0D3528]">
        {children}
      </body>
    </html>
  );
}
