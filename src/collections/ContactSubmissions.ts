import type { CollectionConfig } from 'payload'

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'subject', 'createdAt'],
    description: 'Skilaboð send í gegnum sambandseyðublað',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => false,
    delete: () => true,
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'Netfang',
    },
    {
      name: 'subject',
      type: 'text',
      label: 'Viðfangsefni',
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
      label: 'Skilaboð',
    },
  ],
  timestamps: true,
}
