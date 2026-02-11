const express = require('express');
const meetingController = require('../controller/meeting.controller');
const validate = require('../../../middlewares/validate');
const { createMeetingSchema, updateMeetingSchema } = require('../dto/meeting.dto');

const router = express.Router();

router.route('/')
    .post(validate(createMeetingSchema), meetingController.createMeeting)
    .get(meetingController.getMeetings);

router.route('/:id')
    .get(meetingController.getMeeting)
    .put(validate(updateMeetingSchema), meetingController.updateMeeting)
    .delete(meetingController.deleteMeeting);

module.exports = router;
