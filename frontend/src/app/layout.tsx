import type { Metadata } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import '../styles/globals.css';

const display = Fraunces({ subsets: ['latin'], weight: ['400','600','900'], variable: '--font-display' });
const body = Outfit({ subsets: ['latin'], weight: ['300','400','500','600'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'OLYMPIAD X — The City School Capital Campus Islamabad',
  description: 'The premier inter-school Olympiad. Compete. Conquer. Become legend.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased grain">
        <div className="mesh-bg" />
        {children}
      </body>
    </html>
  );
}
