import express from "express";
import {  createGuest, getGuests, checkGuestExists, overrideGuest } from "../controllers/rsvpController.js";

const router = express.Router();
router.post('/invitati/override', overrideGuest);
router.get('/invitati/exist', checkGuestExists);
router.post('/invitati', createGuest);
router.get('/invitati', getGuests);

export default router;