import './globals.css';
import { ReactNode } from 'react';
import { sfPro } from '@/lib/fonts';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { DarkModeToggle } from '@/components/ui/dark-mode-toggle';

export const metadata = {
  title: 'Newme Rentals',
  description: 'Production-ready vacation rental operating system.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sfPro.variable} font-sans`}>
        <ThemeProvider>
          <div className="mx-auto max-w-7xl p-6">
            <header className="mb-8 flex items-center justify-between">
              <h1 className="text-xl font-semibold">Newme</h1>
              <DarkModeToggle />
            </header>
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
