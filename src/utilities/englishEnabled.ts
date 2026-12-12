import { getCachedGlobal } from './getGlobals'

/** Er enska útgáfan virk? (Stillt í „Upplýsingar um fyrirtækið“.) */
export const englishEnabled = async (): Promise<boolean> => {
  const settings = await getCachedGlobal('settings', 0, 'is')().catch(() => null)
  return Boolean(settings?.englishEnabled)
}
