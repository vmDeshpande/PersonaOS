import { Response } from "express";

import { IdentityService } from "../../services/identity-service";
import { AuthRequest } from "../../middleware/auth";

const identityService = new IdentityService();

export async function analyzeIdentity(
  req: AuthRequest,
  res: Response,
) {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required.",
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized.",
      });
    }

    const result = await identityService.analyze(
      req.user.id,
      message,
    );

    return res.json({
      success: true,
      message: "Identity analyzed successfully.",
      ...result,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Identity analysis failed.",
    });
  }
}