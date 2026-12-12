import { NextResponse, type NextRequest } from 'next/server'

/**
 * Íslenska er á rótinni (/verdskra) og enska undir /en (/en/verdskra).
 * Hér er íslenskum slóðum vísað innbyrðis á /is/… svo sama síðusniðmát þjóni báðum tungumálum.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  if (pathname === '/en' || pathname.startsWith('/en/')) return NextResponse.next()

  // /is/verdskra -> /verdskra (íslenska á ekki forskeyti)
  if (pathname === '/is' || pathname.startsWith('/is/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(3) || '/'
    return NextResponse.redirect(url, 308)
  }

  const url = request.nextUrl.clone()
  url.pathname = `/is${pathname === '/' ? '' : pathname}`
  url.search = search
  return NextResponse.rewrite(url)
}

export const config = {
  // Ekki vefstjórn, forritaskil, skrár (með punkti) eða sérleiðir.
  matcher: ['/((?!api|admin|_next|next|deilimynd|llms\\.txt|.*\\..*).*)'],
}
