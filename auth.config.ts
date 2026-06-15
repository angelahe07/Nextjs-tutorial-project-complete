import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    // adds logic to protect routes. User cannot access dashboard page unless they are logged in
    callbacks: {
        // authorized callback is used to verify if the request is authorized to access a page with Next.js Proxy
        authorized({ auth, request: { nextUrl }}) {
            const isLoggedIn = !!auth?.user;
            const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
            if (isOnDashboard) {
                if (isLoggedIn) return true;
                return false; // Redirect unauthenticated users to login page
            } else if (isLoggedIn) {
                return Response.redirect(new URL('/dashboard', nextUrl));
            }
            return true;
        }
    }, 
    // providers option is array where you list different login options
    providers: [],
} satisfies NextAuthConfig;