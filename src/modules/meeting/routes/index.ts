import { Router } from "express";
import { createMeeting, listMeetings, getMeeting, updateMeeting, deleteMeeting } from "../Index/meeting.controller.js";
import { createUser, getUser } from "../Index/user.controller.js";

const router = Router();

router.post("/users", createUser);
router.get("/users/:id", getUser);

router.post("/meetings", createMeeting);
router.get("/meetings", listMeetings);
router.get("/meetings/:id", getMeeting);
router.put("/meetings/:id", updateMeeting);
router.delete("/meetings/:id", deleteMeeting);

export default router;
