import { Request, Response } from "express";
import mongoose from "mongoose";
import Thumbnail from "../models/Thumbnail.js";

export const getUserThumbnails = async (req: Request, res: Response) => {
  try {
    const userId = req.session?.userId;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const thumbnails = await Thumbnail.find({ userId }).sort({ createdAt: -1 });

    res.json({ thumbnails });
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

export const getThumbnailbyId = async (req: Request, res: Response) => {
  try {
    const userId = req.session?.userId;
    const id = req.params.id as string;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid thumbnail ID" });
    }

    const thumbnail = await Thumbnail.findOne({ userId, _id: id });

    if (!thumbnail) {
      return res.status(404).json({ message: "Thumbnail not found" });
    }

    res.json({ thumbnail });
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};