import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Forsíða',
  admin: {
    description: 'Efni forsíðunnar',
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
          defaultValue: 'Fagleg kennsla',
        },
        {
          name: 'headline',
          type: 'text',
          label: 'Fyrirsögn',
          defaultValue: 'Öryggi og öryggi á veginum.',
        },
        {
          name: 'subheadline',
          type: 'textarea',
          label: 'Undirfyrirsögn',
          defaultValue:
            'Vönduð B-réttinda kennsla á beinskipta og sjálfskipta bíla. Þjónusta á höfuðborgarsvæðinu og Suðurnesjum.',
        },
        {
          name: 'primaryCTA',
          type: 'text',
          label: 'Aðal takki',
          defaultValue: 'Hefja námið',
        },
        {
          name: 'secondaryCTA',
          type: 'text',
          label: 'Aukatakki',
          defaultValue: 'Nánari upplýsingar',
        },
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Hero mynd',
        },
      ],
    },
    {
      name: 'servicesHeadline',
      type: 'text',
      label: 'Fyrirsögn þjónustukafla',
      defaultValue: 'Sveigjanlegt nám',
    },
    {
      name: 'servicesSubheadline',
      type: 'text',
      label: 'Undirfyrirsögn þjónustukafla',
      defaultValue:
        'Hvort sem þú vilt læra á beinskiptan eða sjálfskiptan bíl, leggjum við áherslu á öruggan akstur og góða færni.',
    },
    {
      name: 'services',
      type: 'array',
      label: 'Þjónustur',
      minRows: 1,
      maxRows: 4,
      fields: [
        {
          name: 'icon',
          type: 'select',
          label: 'Tákn',
          defaultValue: 'settings',
          options: [
            { label: 'Gírar (beinskipting)', value: 'settings' },
            { label: 'Eldingur (sjálfskipting)', value: 'bolt' },
            { label: 'Stjarna', value: 'stars' },
          ],
        },
        {
          name: 'iconColor',
          type: 'select',
          label: 'Litur tákns',
          defaultValue: 'primary',
          options: [
            { label: 'Blár', value: 'primary' },
            { label: 'Gulur', value: 'tertiary' },
          ],
        },
        {
          name: 'title',
          type: 'text',
          label: 'Titill',
          required: true,
          defaultValue: 'Þjónusta',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Lýsing',
          required: true,
        },
        {
          name: 'features',
          type: 'array',
          label: 'Eiginleikar',
          fields: [
            {
              name: 'text',
              type: 'text',
              label: 'Texti',
              required: true,
            },
          ],
        },
        {
          name: 'ctaLabel',
          type: 'text',
          label: 'Takkatexti',
          defaultValue: 'Bóka tíma',
        },
      ],
      defaultValue: [
        {
          icon: 'settings',
          iconColor: 'primary',
          title: 'Beinskipting',
          description:
            'Fullt vald og fjölhæfni. Lærðu að skipta um gíra og nota kúplingu á nýlegum og þægilegum bílum.',
          features: [
            { text: 'Góð tök á kúplingu' },
            { text: 'Tækni við að taka af stað í brekku' },
          ],
          ctaLabel: 'Bóka á beinskiptan',
        },
        {
          icon: 'bolt',
          iconColor: 'tertiary',
          title: 'Sjálfskipting',
          description:
            'Einbeittu þér að veginum. Tilvalið fyrir þá sem vilja einfaldara nám á nútímalegum raf- og tvíblendisbílum.',
          features: [
            { text: 'Einfaldari akstur í borgarumferð' },
            { text: 'Minni streita fyrir byrjendur' },
          ],
          ctaLabel: 'Bóka á sjálfskiptan',
        },
      ],
    },
    {
      name: 'whyChooseUs',
      type: 'group',
      label: 'Hvers vegna við kafli',
      fields: [
        {
          name: 'headline',
          type: 'text',
          label: 'Fyrirsögn',
          defaultValue: 'Hvers vegna nemendur okkar ná árangri.',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Lýsing',
          defaultValue:
            '98% hlutfall nemenda sem ná í fyrstu tilraun með markvissri kennslu og persónulegri leiðsögn.',
        },
        {
          name: 'stats',
          type: 'array',
          label: 'Tölfræði',
          fields: [
            {
              name: 'value',
              type: 'text',
              label: 'Gildi',
              required: true,
            },
            {
              name: 'label',
              type: 'text',
              label: 'Merki',
              required: true,
            },
          ],
          defaultValue: [
            { value: '15+', label: 'Ára reynsla' },
            { value: '1.2k', label: 'Útskrifaðir ökumenn' },
          ],
        },
        {
          name: 'safetyHeadline',
          type: 'text',
          label: 'Öryggi - fyrirsögn',
          defaultValue: 'Öryggi í fyrirrúmi',
        },
        {
          name: 'safetyDescription',
          type: 'text',
          label: 'Öryggi - lýsing',
          defaultValue:
            'Í hverjum tíma er lögð áhersla á varnarakstur sem nýtist þér alla ævi.',
        },
        {
          name: 'regionalHeadline',
          type: 'text',
          label: 'Svæðisþjónusta - fyrirsögn',
          defaultValue: 'Svæðisbundin þjónusta',
        },
        {
          name: 'regionalDescription',
          type: 'text',
          label: 'Svæðisþjónusta - lýsing',
          defaultValue:
            'Við sækjum þig heim, í skólann eða vinnuna hvar sem er á höfuðborgarsvæðinu og Suðurnesjum.',
        },
        {
          name: 'ctaHeadline',
          type: 'text',
          label: 'CTA - fyrirsögn',
          defaultValue: 'Viltu byrja strax?',
        },
        {
          name: 'ctaDescription',
          type: 'text',
          label: 'CTA - lýsing',
          defaultValue: 'Skráðu þig á námskeið eða bókaðu einkatíma á þínum hraða.',
        },
        {
          name: 'ctaLabel',
          type: 'text',
          label: 'CTA - takkatexti',
          defaultValue: 'Hafja nám í dag',
        },
      ],
    },
    {
      name: 'bio',
      type: 'group',
      label: 'Um kennara',
      fields: [
        {
          name: 'subtitle',
          type: 'text',
          label: 'Undirfyrirsögn',
          defaultValue: 'Ökukennarinn þinn',
        },
        {
          name: 'name',
          type: 'text',
          label: 'Nafn',
          defaultValue: 'Kristín Stefanía Þórarinsdóttir',
        },
        {
          name: 'bio1',
          type: 'textarea',
          label: 'Ævisaga hluti 1',
          defaultValue:
            'Með yfir áratug af reynslu sem löggiltur ökukennari hef ég helgað starf mitt því að auka öryggi á vegum með því að efla nýja ökumenn með faglegri þekkingu og sjálfstrausti.',
        },
        {
          name: 'bio2',
          type: 'textarea',
          label: 'Ævisaga hluti 2',
          defaultValue:
            'Nálgun mín einkennist af þolinmæði og skipulagi, sniðin að þörfum hvers og eins. Hvort sem þú ert að stíga þín fyrstu skref eða þarft upprifjun, þá býð ég upp á stuðningsríkt umhverfi þar sem færni og umferðaröryggi eru í fyrirrúmi.',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Mynd',
        },
        {
          name: 'testimonialQuote',
          type: 'textarea',
          label: 'Umsögn - tilvitnun',
          defaultValue:
            'Róleg framkoma Kristínar skipti öllu máli. Ég fór frá því að vera kvíðinn yfir í að verða öruggur ökumaður á örfáum vikum. Frábær ökukennari!',
        },
        {
          name: 'testimonialAuthor',
          type: 'text',
          label: 'Umsögn - höfundur',
          defaultValue: 'Jónas B., fyrrverandi nemandi',
        },
      ],
    },
  ],
}
