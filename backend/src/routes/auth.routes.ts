import { Router } from 'express';
import { z } from 'zod';
import { supabaseAdmin } from '../config/supabase.js';
import { authRateLimiter } from '../middlewares/rateLimiter.js';
import { validate } from '../middlewares/validate.js';
import { authenticate, type AuthenticatedRequest } from '../middlewares/auth.js';
import { sendSuccess } from '../utils/response.js';
import { ApiError } from '../utils/ApiError.js';

export const authRouter = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(2).max(100),
});

authRouter.post('/login', authRateLimiter, validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.session) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    sendSuccess(res, {
      user: data.user,
      session: {
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        expiresAt: data.session.expires_at,
      },
    });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/register', authRateLimiter, validate(registerSchema), async (req, res, next) => {
  try {
    const { email, password, fullName } = req.body;

    const { data, error } = await supabaseAdmin.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    if (error) {
      throw ApiError.badRequest(error.message);
    }

    sendSuccess(
      res,
      {
        user: data.user,
        session: data.session
          ? {
              accessToken: data.session.access_token,
              refreshToken: data.session.refresh_token,
              expiresAt: data.session.expires_at,
            }
          : null,
      },
      { statusCode: 201, message: 'Registration successful' },
    );
  } catch (error) {
    next(error);
  }
});

authRouter.get('/me', authenticate, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { data, error } = await supabaseAdmin.auth.admin.getUserById(req.user!.id);

    if (error || !data.user) {
      throw ApiError.notFound('User not found');
    }

    sendSuccess(res, { user: data.user });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/logout', authenticate, async (req: AuthenticatedRequest, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.slice(7);

    if (token) {
      await supabaseAdmin.auth.admin.signOut(token);
    }

    sendSuccess(res, null, { message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
});
