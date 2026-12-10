import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

import { CMSLink } from '@/components/Link'
import { phoneHref } from '@/utilities/contact'

export async function Footer() {
  const [footer, settings] = await Promise.all([
    getCachedGlobal('footer', 1)(),
    getCachedGlobal('settings', 0)(),
  ])

  const navItems = footer?.navItems || []
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto bg-ink text-white/75">
      <div aria-hidden className="h-1 road-dash-x opacity-90" />
      <div className="container py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-display font-bold text-2xl text-white">{settings?.name}</p>
          {settings?.tagline && <p className="text-white/60">{settings.tagline}</p>}
          {footer?.text && <p className="mt-4">{footer.text}</p>}
        </div>

        <div>
          <h2 className="text-white text-base font-sans font-semibold mb-3">Hafðu samband</h2>
          <ul className="space-y-1.5">
            {settings?.phone && (
              <li>
                <a className="hover:text-white" href={phoneHref(settings.phone)}>
                  Sími {settings.phone}
                </a>
              </li>
            )}
            {settings?.email && (
              <li>
                <a className="hover:text-white break-all" href={`mailto:${settings.email}`}>
                  {settings.email}
                </a>
              </li>
            )}
            {settings?.serviceArea && <li>{settings.serviceArea}</li>}
          </ul>
        </div>

        {(navItems.length > 0 || settings?.facebook || settings?.instagram) && (
          <div>
            <h2 className="text-white text-base font-sans font-semibold mb-3">Á vefnum</h2>
            <ul className="space-y-1.5">
              {navItems.map(({ link }, i) => (
                <li key={i}>
                  <CMSLink className="hover:text-white" {...link} />
                </li>
              ))}
              {settings?.facebook && (
                <li>
                  <a
                    className="hover:text-white"
                    href={settings.facebook}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Facebook
                  </a>
                </li>
              )}
              {settings?.instagram && (
                <li>
                  <a
                    className="hover:text-white"
                    href={settings.instagram}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-white/10">
        <p className="container py-5 text-sm text-white/45">
          © {year} {settings?.name}
        </p>
      </div>
    </footer>
  )
}
