import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Ubuntu, Space_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const ubuntu = Ubuntu({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-ubuntu',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1E0F0F',
};

export const metadata: Metadata = {
  title: 'Aadithya Aman - Full-Stack AI Engineer',
  description:
    'Interactive portfolio and scoped AI assistant for Aadithya Aman, Full-Stack AI Engineer specializing in LangGraph multi-agent systems, RAG pipelines, FastAPI, React/Next.js, and AWS/Azure cloud architecture.',
  openGraph: {
    title: 'Aadithya Aman - Full-Stack AI Engineer',
    description:
      'Interactive portfolio and scoped AI assistant for Aadithya Aman, Full-Stack AI Engineer specializing in LangGraph multi-agent systems, RAG pipelines, FastAPI, React/Next.js, and AWS/Azure cloud architecture.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aadithya Aman - Full-Stack AI Engineer',
    description:
      'Interactive portfolio and scoped AI assistant for Aadithya Aman, Full-Stack AI Engineer specializing in LangGraph multi-agent systems, RAG pipelines, FastAPI, React/Next.js, and AWS/Azure cloud architecture.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${ubuntu.variable} ${spaceMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-dark-background text-dark-on-background font-body antialiased selection:bg-dark-primary-container selection:text-dark-on-primary-container"
      >
        {children}
      </body>
    </html>
  );
}
