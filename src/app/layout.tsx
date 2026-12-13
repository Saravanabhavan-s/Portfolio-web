import type { Metadata, Viewport } from 'next';
import { inter, jetbrainsMono } from './fonts';
import { ClientShell } from './client-shell';
import './globals.css';

export const metadata: Metadata = {
  title: 'Saravanabhavan S — Backend & AI Developer',
  description:
    'Portfolio of Saravanabhavan S — Backend Developer, AI Developer, and System Architect building scalable systems and GenAI applications.',
  authors: [{ name: 'Saravanabhavan S' }],
  openGraph: {
    type: 'website',
    title: 'Saravanabhavan S — Backend & AI Developer',
    description: 'I build scalable backend systems and AI-powered applications.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0B',
};

// Applies the saved theme before first paint (avoids a dark→light flash).
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.dataset.theme='light';var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#FAFAF9');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
