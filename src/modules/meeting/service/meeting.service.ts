import { Op } from "sequelize";
import { Meeting } from "../module/meeting.model.js";

export class MeetingService {
    static async createMeeting(data: {
        userId: number;
        startTime: Date;
        endTime: Date;
    }) {
        if (data.startTime >= data.endTime) {
            throw new Error("startTime must be before endTime");
        }

        const conflict = await Meeting.findOne({
            where: {
                userId: data.userId,
                startTime: { [Op.lt]: data.endTime },
                endTime: { [Op.gt]: data.startTime }
            }
        });

        if (conflict) {
            throw new Error("Time slot already booked");
        }

        return Meeting.create(data);
    }
    static async getMeetingById(id: number) {
        const meeting = await Meeting.findByPk(id);
        if (!meeting) {
            throw new Error("Meeting not found");
        }
        return meeting;
    }
    static async listMeetings(filters: {
        userId?: number;
        startDate?: Date;
        endDate?: Date;
    }) {
        const where: any = {};

        if (filters.userId) {
            where.userId = filters.userId;
        }

        if (filters.startDate && filters.endDate) {
            where.startTime = { [Op.lt]: filters.endDate };
            where.endTime = { [Op.gt]: filters.startDate };
        }

        return Meeting.findAll({ where });
    }
    static async updateMeeting(
        id: number,
        data: { startTime: Date; endTime: Date }
    ) {
        const meeting = await Meeting.findByPk(id);
        if (!meeting) throw new Error("Meeting not found");

        const conflict = await Meeting.findOne({
            where: {
                userId: meeting.userId,
                id: { [Op.ne]: id },
                startTime: { [Op.lt]: data.endTime },
                endTime: { [Op.gt]: data.startTime }
            }
        });

        if (conflict) {
            throw new Error("Time slot already booked");
        }

        return meeting.update(data);
    }
    static async deleteMeeting(id: number) {
        const meeting = await Meeting.findByPk(id);
        if (!meeting) throw new Error("Meeting not found");
        await meeting.destroy();
    }
};
