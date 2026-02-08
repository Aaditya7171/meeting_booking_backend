import type { Request, Response } from "express";
import { CreateMeetingSchema } from "../dto/createMeeting.dto.js";
import { MeetingService } from "../service/meeting.service.js";

export const createMeeting = async (req: Request, res: Response) => {
    try {
        const body = CreateMeetingSchema.parse(req.body);

        const meeting = await MeetingService.createMeeting({
            userId: body.userId,
            startTime: new Date(body.startTime),
            endTime: new Date(body.endTime),
        });

        res.status(201).json(meeting);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const listMeetings = async (req: Request, res: Response) => {
    try {
        const filters: {
            userId?: number;
            startDate?: Date;
            endDate?: Date;
        } = {};

        if (req.query.userId) {
            filters.userId = Number(req.query.userId);
        }

        if (req.query.startDate) {
            filters.startDate = new Date(req.query.startDate as string);
        }

        if (req.query.endDate) {
            filters.endDate = new Date(req.query.endDate as string);
        }

        const meetings = await MeetingService.listMeetings(filters);
        res.json(meetings);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const getMeeting = async (req: Request, res: Response) => {
    try {
        const meeting = await MeetingService.getMeetingById(
            Number(req.params.id)
        );
        res.json(meeting);
    } catch (err: any) {
        res.status(404).json({ message: err.message });
    }
};

export const updateMeeting = async (req: Request, res: Response) => {
    try {
        const { startTime, endTime } = req.body;

        const meeting = await MeetingService.updateMeeting(
            Number(req.params.id),
            {
                startTime: new Date(startTime),
                endTime: new Date(endTime),
            }
        );

        res.json(meeting);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const deleteMeeting = async (req: Request, res: Response) => {
    try {
        await MeetingService.deleteMeeting(Number(req.params.id));
        res.status(204).send();
    } catch (err: any) {
        res.status(404).json({ message: err.message });
    }
};
