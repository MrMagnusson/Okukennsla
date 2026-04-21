import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Stillingar síðunnar',
  admin: {
    description: 'Almennar stillingar og samskiptaupplýsingar',
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      label: 'Nafn síðunnar',
      defaultValue: 'Kristín Stefanía',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Símanúmer',
      defaultValue: '+354 888 1234',
    },
    {
      name: 'phoneHours',
      type: 'text',
      label: 'Símatími',
      defaultValue: 'Viðtalsatími mán-fös, 09:00 - 18:00',
    },
    {
      name: 'email',
      type: 'email',
      label: 'Netfang',
      defaultValue: 'kristin@okukennsla.is',
    },
    {
      name: 'instagramUrl',
      type: 'text',
      label: 'Instagram tengill',
      defaultValue: 'https://instagram.com',
    },
    {
      name: 'facebookUrl',
      type: 'text',
      label: 'Facebook tengill',
      defaultValue: 'https://facebook.com',
    },
    {
      name: 'footerTagline',
      type: 'text',
      label: 'Kynningarsetning í fæti',
      defaultValue:
        'Fagleg B-réttinda kennsla á höfuðborgarsvæðinu og Suðurnesjum. Áhersla á öryggi, þolinmæði og árangur nemenda.',
    },
    {
      name: 'footerCopyright',
      type: 'text',
      label: 'Höfundarréttur í fæti',
      defaultValue:
        '© 2025 Ökukennsla Kristínar Stefaníu Þórarinsdóttur. Öryggi í gegnum fagmennsku.',
    },
    {
      name: 'bookingUrl',
      type: 'text',
      label: 'Tengill á bókunarkerfi',
      defaultValue: '/hafa-samband',
    },
  ],
}
