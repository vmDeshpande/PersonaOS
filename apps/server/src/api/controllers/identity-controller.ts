import { Request, Response } from "express";
import { IdentityService } from "../../services/identity-service";

const service = new IdentityService();

export async function analyzeIdentity(
  req: Request,
  res: Response
) {
  const { prompt } = req.body;

  const result = await service.analyze(prompt);

  return res.json(result);
}