import type { Metadata } from 'next'
import { Inter, Lora } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
})

export const metadata: Metadata = {
  title: 'Christopher G. Davey — Psychiatrist & Depression Researcher',
  description:
    'Christopher G. Davey is the Cato Chair of Psychiatry at The University of Melbourne. His research focuses on depression, mood disorders, brain imaging, active inference, and clinical trials.',
  keywords: [
    'Christopher Davey',
    'psychiatrist',
    'depression',
    'mood disorders',
    'University of Melbourne',
    'active inference',
    'brain imaging',
    'clinical trials',
  ],
  openGraph: {
    title: 'Christopher G. Davey — Psychiatrist & Depression Researcher',
    description:
      'Cato Chair of Psychiatry at The University of Melbourne. Research on depression, active inference, and brain imaging.',
    type: 'profile',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  )
}
