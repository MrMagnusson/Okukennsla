import { draftMode } from 'next/headers'

import { getCachedGlobal } from './getGlobals'

/** Er vefurinn lokaður gestum? (Stillt í „Upplýsingar um fyrirtækið“.) */
export const siteClosed = async (): Promise<boolean> => {
  const settings = await getCachedGlobal('settings', 0, 'is')().catch(() => null)
  return Boolean(settings?.siteClosed)
}

/** Lokað fyrir þennan gest? Innskráðir í forskoðun (sjá /next/skoda) sjá vefinn áfram. */
export const closedForVisitor = async (): Promise<boolean> =>
  !(await draftMode()).isEnabled && (await siteClosed())
