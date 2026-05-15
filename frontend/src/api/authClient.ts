import { createAuthClient } from 'better-auth/react';
import { buildUrl } from './helper';

export const authClient = createAuthClient({
  baseURL: buildUrl('/auth'),
});
export const { signIn, signUp, useSession, signOut } = authClient;
