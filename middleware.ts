import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = process.env.JWT_SECRET || 'a-very-secure-secret-key-that-is-long-enough-for-hs256';
const key = new TextEncoder().encode(secretKey);

// Rotas exclusivas para usuários não autenticados (Ex: Login)
const authRoutes = ['/login', '/signup'];

// Rotas protegidas (Requerem autenticação)
const protectedRoutes = ['/dashboard', '/playground', '/comparisons', '/library'];

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const sessionCookie = request.cookies.get('promptfy_session')?.value;
    let isAuthenticated = false;

    // Verificar se o token JWT é válido
    if (sessionCookie) {
        try {
            await jwtVerify(sessionCookie, key, {
                algorithms: ['HS256'],
            });
            isAuthenticated = true;
        } catch (error) {
            // Token inválido ou expirado
            isAuthenticated = false;
        }
    }

    const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
    const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));

    // 1. Redirecionar usuários não autenticados que tentam acessar rotas protegidas
    if (isProtectedRoute && !isAuthenticated) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // 2. Redirecionar usuários autenticados que tentam acessar login/signup
    if (isAuthRoute && isAuthenticated) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

// Configurar em quais rotas o middleware deve rodar
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};
