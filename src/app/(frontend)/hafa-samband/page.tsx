import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import { getPayload } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HafaSambandPage() {
  const payload = await getPayload()
  const [contact, settings] = await Promise.all([
    payload.findGlobal({ slug: 'contact-page' }),
    payload.findGlobal({ slug: 'site-settings' }),
  ])

  const hero = contact.hero as {
    badge?: string
    headlinePre?: string
    headlineItalic?: string
    headlinePost?: string
    subheadline?: string
  }
  const serviceAreas = (contact.serviceAreas ?? []) as Array<{
    icon?: string
    name?: string
    cities?: string
  }>
  const featureCards = (contact.featureCards ?? []) as Array<{
    headline?: string
    description?: string
  }>

  return (
    <>
      <Nav activePage="contact" />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <header className="mb-16">
            <span className="text-primary font-semibold tracking-widest uppercase text-xs mb-4 block font-body">
              {hero.badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-headline font-extrabold tracking-tighter text-on-surface mb-6 max-w-2xl leading-tight">
              {hero.headlinePre}{' '}
              <span className="text-primary italic">{hero.headlineItalic}</span>{' '}
              {hero.headlinePost}
            </h1>
            <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed font-body">
              {hero.subheadline}
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm formHeadline={contact.formHeadline ?? 'Senda skilaboð'} />
            </div>

            {/* Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Phone */}
              <div className="bg-surface-container-low rounded-3xl p-8 hover:bg-surface-container transition-colors group">
                <div className="flex items-start gap-6">
                  <div className="bg-white p-4 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary text-3xl">call</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-2 font-body">
                      Hringdu beint
                    </h3>
                    <p className="text-2xl font-headline font-bold text-on-surface">
                      {settings.phone}
                    </p>
                    <p className="text-on-surface-variant mt-1 font-body">
                      {settings.phoneHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Service Areas */}
              {serviceAreas.length > 0 && (
                <div className="bg-white rounded-3xl p-8 shadow-sm relative overflow-hidden group">
                  <div className="relative z-10">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6 font-body">
                      Þjónustusvæði
                    </h3>
                    <div className="space-y-6">
                      {serviceAreas.map((area, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-primary">
                              {area.icon}
                            </span>
                          </div>
                          <div>
                            <p className="font-bold text-on-surface font-headline">{area.name}</p>
                            <p className="text-sm text-on-surface-variant font-body">
                              {area.cities}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -right-12 -bottom-12 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                    <span
                      className="material-symbols-outlined text-[200px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      map
                    </span>
                  </div>
                </div>
              )}

              {/* Map placeholder */}
              <div className="rounded-3xl overflow-hidden h-64 relative shadow-inner bg-surface-container-high flex items-center justify-center">
                <span className="material-symbols-outlined text-[80px] text-outline opacity-20">
                  map
                </span>
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center justify-between">
                  <span className="text-sm font-bold text-on-surface font-body">
                    Starfar um allt Suðvesturland
                  </span>
                  <span className="material-symbols-outlined text-primary">verified_user</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          {featureCards.length > 0 && (
            <section className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
              {featureCards.map((card, i) => (
                <div
                  key={i}
                  className="bg-surface-container-low p-8 rounded-3xl border-l-4 border-primary"
                >
                  <h4 className="font-headline font-bold mb-3">{card.headline}</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed font-body">
                    {card.description}
                  </p>
                </div>
              ))}
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
