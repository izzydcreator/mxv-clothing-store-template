import type { Metadata } from 'next';
import './globals.css';
import './styles/store.css';
import './styles/commerce.css';
import './styles/admin.css';
import './styles/brand-system.css';
import { CurrencyProvider } from '@/lib/currency';
import { brandConfig } from '@/lib/brand-config';
import type { CSSProperties } from 'react';

export const metadata: Metadata = {
  title: brandConfig.seoTitle,
  description: brandConfig.seoDescription,
};

const brandThemeStyle = {
  '--brand-green': brandConfig.colors.primary,
  '--brand-black': brandConfig.colors.background,
  '--brand-butter': brandConfig.colors.accent,
  '--brand-copy': brandConfig.colors.text,
  '--brand-muted': brandConfig.colors.muted,
  '--display': brandConfig.fonts.display,
  '--sans': brandConfig.fonts.sans,
  '--mono': brandConfig.fonts.sans,
} as CSSProperties & Record<string, string>;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={brandThemeStyle}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={brandConfig.googleFontsUrl} rel="stylesheet" />
      </head>
      <body>
        <CurrencyProvider>{children}</CurrencyProvider>
      </body>
    </html>
  );
}
