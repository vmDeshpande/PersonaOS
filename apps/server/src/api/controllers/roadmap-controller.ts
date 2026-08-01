import { Request, Response } from "express";

import { RoadmapService } from "../../services/roadmap-service";

const roadmapService = new RoadmapService();

export async function generateRoadmap(
  req: Request,
  res: Response,
) {
  try {
    const { identity } = req.body;

    if (!identity) {
      return res.status(400).json({
        success: false,
        message: "Identity is required.",
      });
    }

    const roadmap =
      await roadmapService.generate(identity);

    return res.json({
      success: true,
      message: "Roadmap generated successfully.",
      roadmap,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate roadmap.",
    });
  }
}