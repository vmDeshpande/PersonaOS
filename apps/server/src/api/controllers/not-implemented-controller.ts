import type { RequestHandler } from "express";

export const notImplementedController: RequestHandler = (_req, res) => {
  res.status(501).json({
    success: false,
    message: "Not implemented"
  });
};
