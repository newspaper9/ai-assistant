import { z } from "zod";

export const promptSchema = z.string().trim().min(1, "Prompt is required");
