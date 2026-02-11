const meetingService = require('../service/meeting.service');

exports.createMeeting = async (req, res, next) => {
    try {
        const { userId, title, description, startTime, endTime } = req.body;

        if (!userId || !title || !startTime || !endTime) {
            return res.status(400).json({ status: 'fail', message: 'Missing required fields' });
        }

        const meeting = await meetingService.createMeeting({ userId, title, description, startTime, endTime });

        res.status(201).json({
            status: 'success',
            data: { meeting }
        });
    } catch (err) {
        next(err);
    }
};

exports.getMeetings = async (req, res, next) => {
    try {
        const meetings = await meetingService.getMeetings(req.query);
        res.status(200).json({
            status: 'success',
            results: meetings.length,
            data: { meetings }
        });
    } catch (err) {
        next(err);
    }
};

exports.getMeeting = async (req, res, next) => {
    try {
        const meeting = await meetingService.getMeetingById(req.params.id);
        res.status(200).json({
            status: 'success',
            data: { meeting }
        });
    } catch (err) {
        next(err);
    }
};

exports.updateMeeting = async (req, res, next) => {
    try {
        const meeting = await meetingService.updateMeeting(req.params.id, req.body);
        res.status(200).json({
            status: 'success',
            data: { meeting }
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteMeeting = async (req, res, next) => {
    try {
        await meetingService.deleteMeeting(req.params.id);
        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (err) {
        next(err);
    }
};
