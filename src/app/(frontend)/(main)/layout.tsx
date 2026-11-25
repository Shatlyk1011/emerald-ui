import { Metadata } from 'next'
import { siteConfig } from '@/lib/site-config'
import Footer from '@/components/layout/footer'
import Header from '@/components/layout/header'

export const metadata: Metadata = {
  title: {
    template: '%s | Emerald UI',
    default: siteConfig.name,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex min-h-svh flex-col'>
      <Header />
      {children}
      <Footer />
    </div>
  )
}
