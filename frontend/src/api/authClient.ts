import { createAuthClient } from 'better-auth/react';
import { adminClient } from 'better-auth/client/plugins';
import { buildUrl } from './helper';

export const authClient = createAuthClient({
  baseURL: buildUrl('/auth'),

  plugins: [adminClient()],
});
export const { signIn, signUp, useSession, signOut } = authClient;
