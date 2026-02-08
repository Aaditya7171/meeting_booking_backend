import { z } from "zod";

export const CreateMeetingSchema = z.object({
    userId: z.number(),
    startTime: z.string(),
    endTime: z.string()
});
