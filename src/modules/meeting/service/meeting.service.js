const { Op } = require('sequelize');
const Meeting = require('../model/meeting.model');
const User = require('../../user/model/user.model');
const AppError = require('../../../utils/AppError');

class MeetingService {
    async #checkOverlap(startTime, endTime, excludeId = null) {
        const whereClause = {
            [Op.and]: [
                { startTime: { [Op.lt]: endTime } },
                { endTime: { [Op.gt]: startTime } }
            ]
        };

        if (excludeId) {
            whereClause.id = { [Op.ne]: excludeId };
        }

        const collision = await Meeting.findOne({ where: whereClause });
        if (collision) {
            throw new AppError('Time slot already booked', 400);
        }
    }

    async createMeeting(data) {
        const { userId, startTime, endTime } = data;

        // Validate times
        if (new Date(startTime) >= new Date(endTime)) {
            throw new AppError('startTime must be earlier than endTime', 400);
        }

        // Check user exists
        const user = await User.findByPk(userId);
        if (!user) {
            throw new AppError('User not found', 404);
        }

        // Check overlap
        await this.#checkOverlap(startTime, endTime);

        return await Meeting.create(data);
    }

    async getMeetings(filters) {
        const where = {};

        if (filters.userId) where.userId = filters.userId;

        // Date range filter
        if (filters.startDate || filters.endDate) {
            where.startTime = {};
            if (filters.startDate) where.startTime[Op.gte] = filters.startDate;
            // Depending on requirement, might want to check overlap with range, but usually filter by start time is enough for simple lists
            // or check meetings strictly within range. User asked "filters: startDate, endDate", usually implies meetings occurring then.
            // Let's assume standard "start time >= startDate" logic or implicit overlap.
            // A common pattern for "meetings in a day" is overlaps with the day.
            // But for simple APIs, let's just stick to startTime >= startDate and startTime <= endDate if both present?
            // Or simply:
            if (filters.endDate) {
                if (!where.startTime) where.startTime = {};
                where.startTime[Op.lte] = filters.endDate;
            }
        }

        return await Meeting.findAll({ where });
    }

    async getMeetingById(id) {
        const meeting = await Meeting.findByPk(id);
        if (!meeting) {
            throw new AppError('Meeting not found', 404);
        }
        return meeting;
    }

    async updateMeeting(id, data) {
        const meeting = await this.getMeetingById(id);

        const startTime = data.startTime || meeting.startTime;
        const endTime = data.endTime || meeting.endTime;

        // Validate times if changing
        if (new Date(startTime) >= new Date(endTime)) {
            throw new AppError('startTime must be earlier than endTime', 400);
        }

        // Check overlap if times are changing
        if (data.startTime || data.endTime) {
            await this.#checkOverlap(startTime, endTime, id);
        }

        return await meeting.update(data);
    }

    async deleteMeeting(id) {
        const meeting = await this.getMeetingById(id);
        await meeting.destroy();
    }
}

module.exports = new MeetingService();
