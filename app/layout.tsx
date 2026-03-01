import type {Metadata} from 'next';
import { Chakra_Petch, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const chakra = Chakra_Petch({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-chakra',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'GOSP | Go OpenSearchProtocol',
  description: 'A secure, distributed, and unblockable search protocol designed for the next generation of web scraping.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${chakra.variable} ${jetbrains.variable} scroll-smooth`}>
      <body className="font-mono bg-black text-white antialiased selection:bg-[#FF3300] selection:text-black" suppressHydrationWarning>{children}</body>
    </html>
  );
}
