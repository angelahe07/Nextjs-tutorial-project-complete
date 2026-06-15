import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

// initializing NextAuth.js with authConfig object and exporting auth property
export default NextAuth(authConfig).auth;

// matcher option from Proxy used to specify that it should run on specific paths
export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};