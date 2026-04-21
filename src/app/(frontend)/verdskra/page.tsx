import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getPayload } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function VerdskraPage() {
  const payload = await getPayload()
  const [pricing, settings] = await Promise.all([
    payload.findGlobal({ slug: 'pricing-page' }),
    payload.findGlobal({ slug: 'site-settings' }),
  ])

  const hero = pricing.hero as {
    badge?: string
    headline?: string
    headlineItalic?: string
    subheadline?: string
  }
  const packages = (pricing.packages ?? []) as Array<{
    icon?: string
    name?: string
    description?: string
    price?: string
    priceUnit?: string
    features?: Array<{ text?: string }>
    featured?: boolean
    ctaLabel?: string
  }>
  const regional = pricing.regional as {
    headline?: string
    description?: string
    areas?: Array<{ icon?: string; name?: string; cities?: string }>
    testimonialQuote?: string
    testimonialAuthor?: string
  }
  const faq = (pricing.faq ?? []) as Array<{ question?: string; answer?: string }>

  return (
    <>
      <Nav activePage="pricing" />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-sm font-semibold mb-6 font-body">
                {hero.badge}
              </span>
              <h1 className="text-5xl md:text-6xl font-headline font-extrabold tracking-tight text-on-surface mb-6 leading-tight">
                {hero.headline}{' '}
                <span className="text-primary italic">{hero.headlineItalic}</span>
              </h1>
              <p className="text-xl text-on-surface-variant leading-relaxed mb-8 font-body">
                {hero.subheadline}
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Grid */}
        <section className="py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {packages.map((pkg, i) => (
                <div
                  key={i}
                  className={`bg-surface-container-lowest p-10 rounded-xl flex flex-col h-full relative ${
                    pkg.featured
                      ? 'shadow-xl border-2 border-primary lg:-translate-y-4'
                      : 'shadow-sm hover:shadow-xl transition-shadow border border-outline-variant/10'
                  }`}
                >
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-1 rounded-full text-xs font-bold tracking-widest uppercase font-body">
                      Vinsælast
                    </div>
                  )}

                  <div className="mb-8">
                    <span className="material-symbols-outlined text-primary text-4xl mb-4 block">
                      {pkg.icon}
                    </span>
                    <h3 className="text-2xl font-headline font-bold text-on-surface">
                      {pkg.name}
                    </h3>
                    <p className="text-on-surface-variant mt-2 font-body">{pkg.description}</p>
                  </div>

                  <div className="mb-8">
                    <div className="text-4xl font-extrabold text-on-surface font-headline">
                      {pkg.price}{' '}
                      <span className="text-lg font-medium text-on-surface-variant font-body">
                        kr.
                      </span>
                    </div>
                    <div className="text-sm text-primary font-semibold mt-1 font-body">
                      {pkg.priceUnit}
                    </div>
                  </div>

                  <ul className="space-y-4 mb-10 flex-grow">
                    {(pkg.features ?? []).map((f, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span
                          className="material-symbols-outlined text-primary text-xl"
                          style={
                            pkg.featured
                              ? { fontVariationSettings: "'FILL' 1" }
                              : undefined
                          }
                        >
                          check_circle
                        </span>
                        <span className="text-on-surface-variant font-body">{f.text}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={settings.bookingUrl || '/hafa-samband'}
                    className={`w-full py-4 px-6 rounded-full font-bold text-center transition-all font-headline ${
                      pkg.featured
                        ? 'bg-gradient-to-r from-primary to-primary-container text-white shadow-lg shadow-primary/30 hover:scale-[1.02]'
                        : 'bg-surface-container-high text-on-surface hover:bg-primary hover:text-white'
                    }`}
                  >
                    {pkg.ctaLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-headline font-bold text-on-surface mb-6">
                  {regional.headline}
                </h2>
                <p className="text-lg text-on-surface-variant mb-10 leading-relaxed font-body">
                  {regional.description}
                </p>
                <div className="space-y-6">
                  {(regional.areas ?? []).map((area, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-primary">{area.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-on-surface font-headline">{area.name}</h4>
                        <p className="text-sm text-on-surface-variant font-body">{area.cities}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-surface-container-high flex items-center justify-center">
                  <span className="material-symbols-outlined text-[120px] text-outline opacity-20">
                    map
                  </span>
                </div>
                {regional.testimonialQuote && (
                  <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 rounded-xl shadow-xl max-w-xs border border-outline-variant/10">
                    <div className="flex gap-1 text-tertiary mb-2">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '18px' }}>
                          star
                        </span>
                      ))}
                    </div>
                    <p className="text-sm font-medium text-on-surface italic font-body">
                      &ldquo;{regional.testimonialQuote}&rdquo;
                    </p>
                    <p className="text-xs text-on-surface-variant mt-2 font-bold font-body">
                      — {regional.testimonialAuthor}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        {faq.length > 0 && (
          <section className="py-24 bg-surface-container-low">
            <div className="max-w-3xl mx-auto px-6">
              <h2 className="text-3xl font-headline font-bold text-on-surface text-center mb-12">
                Algengar spurningar
              </h2>
              <div className="space-y-4">
                {faq.map((item, i) => (
                  <div
                    key={i}
                    className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20"
                  >
                    <h4 className="font-bold text-on-surface mb-2 font-headline">
                      {item.question}
                    </h4>
                    <p className="text-on-surface-variant font-body">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
