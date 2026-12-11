import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Getanew Tilahun | Full-Stack Software Developer',
  description: 'Getanew Tilahun is a Computer Science undergraduate and Full-Stack Developer building practical digital solutions.',
  keywords: ['web developer', 'portfolio', 'full stack', 'react', 'nextjs'],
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
