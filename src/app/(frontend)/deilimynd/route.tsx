import { ImageResponse } from 'next/og'

import { getCachedGlobal } from '@/utilities/getGlobals'

// Sjálfgefin mynd þegar vefnum er deilt á Facebook, Messenger o.s.frv.
export const revalidate = 86400

export async function GET() {
  const settings = await getCachedGlobal('settings', 0)().catch(() => null)
  const name = settings?.name || 'Kristín Stefanía'
  const tagline = settings?.tagline || 'Ökukennari'
  const area = settings?.serviceArea || ''

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#00452a',
          color: '#ffffff',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 22,
              background: '#1b5e3f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                background: '#e07a5f',
                border: '5px solid #ffffff',
                borderRadius: 8,
                transform: 'rotate(45deg)',
              }}
            />
          </div>
          <div style={{ fontSize: 34, color: '#93d5ae' }}>{tagline}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {name}
          </div>
          {area ? (
            <div style={{ marginTop: 22, fontSize: 36, color: 'rgba(255,255,255,0.78)' }}>
              {area}
            </div>
          ) : null}
        </div>

        {/* Miðlína á vegi */}
        <div style={{ display: 'flex', gap: 22 }}>
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} style={{ width: 54, height: 7, borderRadius: 4, background: '#e07a5f' }} />
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
