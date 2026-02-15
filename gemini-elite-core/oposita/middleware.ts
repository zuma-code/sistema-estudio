import { NextRequest, NextResponse } from 'next/server';

export async function middleware(req: NextRequest) {
  // Nota: En una implementación real con @supabase/ssr, usaríamos un middleware 
  // que refresque la sesión. Para el MVP según el spec, chequeamos el token.
  const token = req.cookies.get('sb-access-token')?.value;
  
  const protectedPaths = ['/temas', '/tema', '/perfil'];
  const isProtected = protectedPaths.some(p => req.nextUrl.pathname.startsWith(p));

  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/temas/:path*', '/tema/:path*', '/perfil/:path*']
};
