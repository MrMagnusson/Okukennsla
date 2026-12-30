import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

/** Opnar lokaðan vef fyrir þann sem er skráður inn í vefstjórnina. Aðrir fara á innskráningu. */
export async function GET(req: Request): Promise<Response> {
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers: req.headers })

  if (!user) redirect('/admin/login?redirect=%2Fnext%2Fskoda')

  const draft = await draftMode()
  draft.enable()
  redirect('/')
}
