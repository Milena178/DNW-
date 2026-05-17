import { Request, Response, NextFunction } from 'express';
import { auth } from '../auth';
import { fromNodeHeaders } from 'better-auth/node';

type AuthUser = typeof auth.$Infer.Session.user;

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  if (!session?.user) {
    return res.status(401).json({ error: 'not authenticated' });
  }

  req.user = session.user;
  next();
}
