import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getPayload } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload()
  const [home, settings] = await Promise.all([
    payload.findGlobal({ slug: 'home-page' }),
    payload.findGlobal({ slug: 'site-settings' }),
  ])

  const hero = home.hero as {
    badge?: string
    headline?: string
    subheadline?: string
    primaryCTA?: string
    secondaryCTA?: string
    heroImage?: { url?: string; alt?: string } | null
  }
  const services = (home.services ?? []) as Array<{
    icon?: string
    iconColor?: string
    title?: string
    description?: string
    features?: Array<{ text?: string }>
    ctaLabel?: string
  }>
  const why = home.whyChooseUs as {
    headline?: string
    description?: string
    stats?: Array<{ value?: string; label?: string }>
    safetyHeadline?: string
    safetyDescription?: string
    regionalHeadline?: string
    regionalDescription?: string
    ctaHeadline?: string
    ctaDescription?: string
    ctaLabel?: string
  }
  const bio = home.bio as {
    subtitle?: string
    name?: string
    bio1?: string
    bio2?: string
    image?: { url?: string; alt?: string } | null
    testimonialQuote?: string
    testimonialAuthor?: string
  }

  const iconColorClass = (color?: string) =>
    color === 'tertiary'
      ? 'bg-tertiary-container/10 text-tertiary'
      : 'bg-primary-container/10 text-primary-container'

  const checkColorClass = (color?: string) =>
    color === 'tertiary' ? 'text-tertiary' : 'text-primary-container'

  return (
    <>
      <Nav activePage="home" />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative min-h-[870px] flex items-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="z-10 py-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-sm font-semibold tracking-wide mb-6 uppercase font-body">
                {hero.badge}
              </span>
              <h1 className="text-5xl lg:text-7xl font-extrabold font-headline leading-[1.1] text-on-surface tracking-tight mb-6">
                {hero.headline}
              </h1>
              <p className="text-xl text-on-surface-variant mb-10 max-w-lg leading-relaxed font-body">
                {hero.subheadline}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={settings.bookingUrl || '/hafa-samband'}
                  className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-10 py-4 rounded-full font-bold text-lg hover:scale-[1.02] transition-transform font-headline"
                >
                  {hero.primaryCTA}
                </Link>
                <Link
                  href="/verdskra"
                  className="flex items-center gap-2 px-10 py-4 text-primary font-bold hover:bg-surface-container-low rounded-full transition-colors font-headline"
                >
                  <span className="material-symbols-outlined">play_circle</span>
                  {hero.secondaryCTA}
                </Link>
              </div>
            </div>

            <div className="relative lg:h-[700px] flex items-center justify-center">
              <div className="absolute inset-0 bg-primary-container/10 rounded-[3rem] rotate-3 -z-10 translate-x-4" />
              {hero.heroImage && typeof hero.heroImage === 'object' && hero.heroImage.url ? (
                <Image
                  src={hero.heroImage.url}
                  alt={hero.heroImage.alt ?? 'Kennslubíll'}
                  width={600}
                  height={600}
                  className="w-full h-[500px] lg:h-[600px] object-cover rounded-[3rem] shadow-2xl shadow-primary/20 -rotate-2"
                />
              ) : (
                <div className="w-full h-[500px] lg:h-[600px] bg-gradient-to-br from-primary-container/20 to-secondary-container rounded-[3rem] shadow-2xl shadow-primary/20 -rotate-2 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-[120px] opacity-30">
                    directions_car
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl lg:text-5xl font-extrabold font-headline mb-6">
                {home.servicesHeadline}
              </h2>
              <p className="text-lg text-on-surface-variant font-body">
                {home.servicesSubheadline}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, i) => (
                <div
                  key={i}
                  className="bg-surface-container-lowest p-10 rounded-[2rem] transition-all hover:translate-y-[-8px]"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${iconColorClass(service.iconColor)}`}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '48px' }}
                    >
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold font-headline mb-4">{service.title}</h3>
                  <p className="text-on-surface-variant mb-8 leading-relaxed font-body">
                    {service.description}
                  </p>
                  {service.features && service.features.length > 0 && (
                    <ul className="space-y-3 mb-8">
                      {service.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-3 text-sm font-medium font-body">
                          <span
                            className={`material-symbols-outlined text-lg ${checkColorClass(service.iconColor)}`}
                          >
                            check_circle
                          </span>
                          {f.text}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={settings.bookingUrl || '/hafa-samband'}
                    className="text-primary font-bold flex items-center gap-2 group font-headline"
                  >
                    {service.ctaLabel}
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main blue card */}
              <div className="lg:col-span-2 bg-gradient-to-br from-primary to-primary-container p-12 rounded-[2.5rem] text-on-primary flex flex-col justify-between">
                <div>
                  <h2 className="text-4xl font-extrabold font-headline mb-6">
                    {why.headline}
                  </h2>
                  <p className="text-on-primary-container text-lg max-w-md mb-12 font-body">
                    {why.description}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  {(why.stats ?? []).map((stat, i) => (
                    <div key={i}>
                      <div className="text-4xl font-bold mb-2 font-headline">{stat.value}</div>
                      <div className="text-sm font-medium opacity-80 uppercase tracking-widest font-body">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety card */}
              <div className="bg-surface-container p-8 rounded-[2.5rem] flex flex-col justify-center">
                <span className="material-symbols-outlined text-5xl text-primary-container mb-6">
                  verified_user
                </span>
                <h3 className="text-xl font-bold font-headline mb-4">{why.safetyHeadline}</h3>
                <p className="text-on-surface-variant font-body">{why.safetyDescription}</p>
              </div>

              {/* Regional card */}
              <div className="bg-surface-container-high p-8 rounded-[2.5rem] flex flex-col justify-center">
                <span className="material-symbols-outlined text-5xl text-primary-container mb-6">
                  near_me
                </span>
                <h3 className="text-xl font-bold font-headline mb-4">
                  {why.regionalHeadline}
                </h3>
                <p className="text-on-surface-variant font-body">{why.regionalDescription}</p>
              </div>

              {/* CTA card */}
              <div className="lg:col-span-2 bg-secondary-container p-12 rounded-[2.5rem] flex items-center gap-12 overflow-hidden relative">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold font-headline mb-4">{why.ctaHeadline}</h3>
                  <p className="text-on-secondary-container mb-6 font-body">{why.ctaDescription}</p>
                  <Link
                    href={settings.bookingUrl || '/hafa-samband'}
                    className="bg-white text-primary px-8 py-3 rounded-full font-bold shadow-lg shadow-blue-900/10 hover:scale-105 transition-transform inline-block font-headline"
                  >
                    {why.ctaLabel}
                  </Link>
                </div>
                <div className="hidden md:block w-48 h-48 bg-white/20 rounded-full absolute -right-12 -bottom-12 blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Bio */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="w-full lg:w-1/2 relative">
                <div className="absolute -inset-4 bg-outline-variant/10 rounded-[3rem] -rotate-1" />
                {bio.image && typeof bio.image === 'object' && bio.image.url ? (
                  <Image
                    src={bio.image.url}
                    alt={bio.image.alt ?? bio.name ?? 'Ökukennari'}
                    width={600}
                    height={600}
                    className="w-full aspect-square object-cover rounded-[3rem] relative z-10"
                  />
                ) : (
                  <div className="w-full aspect-square bg-surface-container-high rounded-[3rem] relative z-10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[120px] text-outline opacity-30">
                      person
                    </span>
                  </div>
                )}
              </div>

              <div className="w-full lg:w-1/2">
                <h4 className="text-primary font-bold uppercase tracking-widest text-sm mb-4 font-body">
                  {bio.subtitle}
                </h4>
                <h2 className="text-4xl font-extrabold font-headline mb-8">{bio.name}</h2>
                <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed font-body">
                  <p>{bio.bio1}</p>
                  <p>{bio.bio2}</p>
                </div>

                <div className="mt-12 p-8 bg-surface-container-low rounded-3xl">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                    ))}
                  </div>
                  <p className="italic text-on-surface font-medium font-body">
                    &ldquo;{bio.testimonialQuote}&rdquo;
                  </p>
                  <p className="text-sm text-on-surface-variant mt-4 font-body">
                    — {bio.testimonialAuthor}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
