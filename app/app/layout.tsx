
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Navigation } from '@/components/navigation'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Digital Time Capsule - Preserve Your Memories',
  description: 'Create digital time capsules to preserve your memories and unlock them in the future. Share moments with loved ones and celebrate life\'s special occasions.',
  keywords: ['time capsule', 'memories', 'digital preservation', 'future messages', 'celebration'],
  authors: [{ name: 'EchoVault Team' }],
  creator: 'EchoVault',
  publisher: 'EchoVault',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-background">
            <Navigation />
            <main className="flex-1">
              {children}
            </main>
            <Toaster />
          </div>
        </Providers>
      </body>
    </html>
  )
}
