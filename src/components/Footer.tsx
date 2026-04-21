import Link from 'next/link'
import { getPayload } from '@/lib/payload'

export default async function Footer() {
  const payload = await getPayload()
  const settings = await payload.findGlobal({ slug: 'site-settings' })

  return (
    <footer className="bg-slate-50 w-full pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-6">
          <div className="text-lg font-extrabold text-slate-900 font-headline">
            {settings.siteName}
          </div>
          <p className="text-slate-500 text-sm leading-relaxed max-w-xs font-body">
            {settings.footerTagline}
          </p>
        </div>

        <div>
          <h5 className="font-bold mb-6 text-on-surface font-headline">Flýtileiðir</h5>
          <ul className="space-y-4">
            <li>
              <Link
                href="/verdskra"
                className="text-slate-500 hover:text-blue-700 transition-all text-sm font-body"
              >
                Verðskrá
              </Link>
            </li>
            <li>
              <Link
                href="/hafa-samband"
                className="text-slate-500 hover:text-blue-700 transition-all text-sm font-body"
              >
                Hafa samband
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-slate-500 hover:text-blue-700 transition-all text-sm font-body"
              >
                Persónuvernd
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-slate-500 hover:text-blue-700 transition-all text-sm font-body"
              >
                Skilmálar
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold mb-6 text-on-surface font-headline">Fylgdu okkur</h5>
          <ul className="space-y-4">
            {settings.instagramUrl && (
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-blue-700 transition-all text-sm font-body"
                >
                  Instagram
                </a>
              </li>
            )}
            {settings.facebookUrl && (
              <li>
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-blue-700 transition-all text-sm font-body"
                >
                  Facebook
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-200 text-center">
        <p className="text-slate-500 text-sm font-body">{settings.footerCopyright}</p>
      </div>
    </footer>
  )
}
