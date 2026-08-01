import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/auth";
import { AuthService } from "../../services/auth-service";

const authService = new AuthService();

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { name, email, password } = req.body;

    const result = await authService.register(
      name,
      email,
      password,
    );

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { email, password } = req.body;

    const result = await authService.login(
      email,
      password,
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function me(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const user = await authService.getCurrentUser(req.user!.id);

    res.json(user);
  } catch (error) {
    next(error);
  }
}