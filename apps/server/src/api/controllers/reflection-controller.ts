import { Response } from "express";

import { AuthRequest } from "../../middleware/auth";

import { ReflectionService } from "../../services/reflection-service";

const reflectionService = new ReflectionService();

export async function analyzeReflection(
  req: AuthRequest,
  res: Response,
) {
  try {
    const { reflection } = req.body;

    const result = await reflectionService.analyze(
      req.user!.id,
      reflection,
    );

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Reflection analysis failed.",
    });
  }
}