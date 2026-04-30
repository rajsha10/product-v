import type { Metadata } from 'next'
import './globals.css'
import "@fontsource/inter";

export const metadata: Metadata = {
  title: 'Unknown - Build on Web3',
  description: 'AI-native Web3 development platform',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head />
      <body className="relative overflow-x-hidden">
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  )
}

