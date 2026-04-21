import type { GlobalConfig } from 'payload'

export const ContactPage: GlobalConfig = {
  slug: 'contact-page',
  label: 'Sambandsíða',
  admin: {
    description: 'Efni sambandsíðunnar',
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'Hero kafli',
      fields: [
        {
          name: 'badge',
          type: 'text',
          label: 'Merki',
          defaultValue: 'Hafðu samband',
        },
        {
          name: 'headlinePre',
          type: 'text',
          label: 'Fyrirsögn (hluti 1)',
          defaultValue: 'Leið þín að',
        },
        {
          name: 'headlineItalic',
          type: 'text',
          label: 'Fyrirsögn (italic hluti)',
          defaultValue: 'fullkomnu valdi',
        },
        {
          name: 'headlinePost',
          type: 'text',
          label: 'Fyrirsögn (hluti 3)',
          defaultValue: 'á akstri hefst hér.',
        },
        {
          name: 'subheadline',
          type: 'textarea',
          label: 'Undirfyrirsögn',
          defaultValue:
            'Hvort sem þú ert að byrja frá grunni eða vilt fínpússa kunnáttuna, þá er ég hér til að leiðbeina þér á öruggan hátt um höfuðborgarsvæðið og Reykjanesið.',
        },
      ],
    },
    {
      name: 'formHeadline',
      type: 'text',
      label: 'Fyrirsögn eyðublaðs',
      defaultValue: 'Senda skilaboð',
    },
    {
      name: 'serviceAreas',
      type: 'array',
      label: 'Þjónustusvæði',
      fields: [
        {
          name: 'icon',
          type: 'select',
          label: 'Tákn',
          defaultValue: 'location_city',
          options: [
            { label: 'Borg', value: 'location_city' },
            { label: 'Landslag', value: 'landscape' },
          ],
        },
        {
          name: 'name',
          type: 'text',
          label: 'Nafn svæðis',
          required: true,
        },
        {
          name: 'cities',
          type: 'text',
          label: 'Bæir',
          required: true,
        },
      ],
      defaultValue: [
        {
          icon: 'location_city',
          name: 'Höfuðborgarsvæðið',
          cities: 'Reykjavík, Kópavogur, Hafnarfjörður',
        },
        {
          icon: 'landscape',
          name: 'Reykjanes',
          cities: 'Keflavík, Njarðvík, Grindavík',
        },
      ],
    },
    {
      name: 'featureCards',
      type: 'array',
      label: 'Eiginleikakort',
      fields: [
        {
          name: 'headline',
          type: 'text',
          label: 'Fyrirsögn',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Lýsing',
          required: true,
        },
      ],
      defaultValue: [
        {
          headline: 'Byrjendur velkomnir',
          description:
            'Ertu að byrja á núlli? Engin vandamál. Við fylgjum námskrá sem er hönnuð til að byggja upp sjálfstraust frá fyrstu mínútu.',
        },
        {
          headline: 'Sveigjanlegur tími',
          description:
            'Ég sæki þig heim, í skólann eða í vinnuna innan míns þjónustusvæðis. Ökunám á að passa við þitt líf, ekki öfugt.',
        },
        {
          headline: 'Nútímalegur bíll',
          description:
            'Lærðu á öruggan, tvístýrðan bíl sem er búinn nýjustu öryggistækni og aðstoðarkerfum fyrir ökumanninn.',
        },
      ],
    },
  ],
}
