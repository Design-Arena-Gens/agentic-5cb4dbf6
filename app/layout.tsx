import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hurghada 5-Star Beach Hotels',
  description: 'Find the newest 5-star hotels in Hurghada with pristine beaches and live coral reefs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
