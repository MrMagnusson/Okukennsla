import Link from 'next/link'
import { getPayload } from '@/lib/payload'

interface NavProps {
  activePage?: 'home' | 'pricing' | 'contact'
}

export default async function Nav({ activePage }: NavProps) {
  const payload = await getPayload()
  const settings = await payload.findGlobal({ slug: 'site-settings' })

  const linkClass = (page: string) =>
    activePage === page
      ? 'text-blue-700 font-semibold border-b-2 border-blue-600 font-headline tracking-tight'
      : 'text-slate-600 font-medium hover:text-blue-800 transition-colors font-headline tracking-tight'

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm shadow-blue-900/5">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
        <Link
          href="/"
          className="text-xl font-bold tracking-tighter text-blue-900 font-headline"
        >
          {settings.siteName}
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className={linkClass('home')}>
            Heim
          </Link>
          <Link href="/verdskra" className={linkClass('pricing')}>
            Verðskrá
          </Link>
          <Link href="/hafa-samband" className={linkClass('contact')}>
            Hafa samband
          </Link>
          <Link
            href={settings.bookingUrl || '/hafa-samband'}
            className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-200"
          >
            Bóka tíma
          </Link>
        </div>

        {/* Mobile menu button (static, no JS needed for basic navigation) */}
        <div className="md:hidden">
          <details className="relative">
            <summary className="list-none cursor-pointer text-on-surface p-2">
              <span className="material-symbols-outlined">menu</span>
            </summary>
            <div className="absolute right-0 top-12 bg-white rounded-2xl shadow-xl p-6 w-64 flex flex-col gap-4 border border-outline-variant/10">
              <Link href="/" className="text-on-surface font-medium font-headline">
                Heim
              </Link>
              <Link href="/verdskra" className="text-on-surface font-medium font-headline">
                Verðskrá
              </Link>
              <Link
                href="/hafa-samband"
                className="text-on-surface font-medium font-headline"
              >
                Hafa samband
              </Link>
              <Link
                href={settings.bookingUrl || '/hafa-samband'}
                className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-3 rounded-full font-semibold text-center"
              >
                Bóka tíma
              </Link>
            </div>
          </details>
        </div>
      </div>
    </nav>
  )
}
