import { authHandler, initAuthConfig } from '@hono/auth-js';
import Credentials from '@auth/core/providers/credentials';
import { skipCSRFCheck } from '@auth/core';

const authConfig = initAuthConfig((c) => ({
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: '/account/signin',
    signOut: '/account/logout',
  },
  skipCSRFCheck,
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    session({ session, token }) {
      if (token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
  providers: [
    Credentials({
      id: 'credentials-signin',
      name: 'Credentials Sign in',
      credentials: {
        email: {
          label: 'Email',
          type: 'email',
        },
        password: {
          label: 'Password',
          type: 'password',
        },
      },
      authorize: async (credentials) => {
        const { email, password } = credentials;
        if (!email || !password) {
          return null;
        }
        if (typeof email !== 'string' || typeof password !== 'string') {
          return null;
        }

        // For now, return a mock user for testing
        // In production, this would check against the database
        if (email === 'test@example.com' && password === 'password') {
          return {
            id: '1',
            email: 'test@example.com',
            name: 'Test User',
          };
        }
        return null;
      },
    }),
  ],
}));

export const { GET, POST } = authHandler(authConfig);
