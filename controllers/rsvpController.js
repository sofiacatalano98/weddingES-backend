import { addGuest, getAllGuests, verifyGuestExists, rewriteGuest} from "../models/rsvp.js";

const createGuest = async (req, res) => {
  if(!checkValid(req.headers.origin))
    return res.status(403).json({ error: "Access denied" });
  try {
    const guest = await addGuest(req.body);
    res.status(201).json(guest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const overrideGuest = async (req, res) => {
  if(!checkValid(req.headers.origin))
    return res.status(403).json({ error: "Access denied" });
  try {
    const guest = await rewriteGuest(req.body);
    res.status(201).json(guest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getGuests = async (req, res) => {
    if(!checkValid(req.headers.origin))
      return res.status(403).json({ error: "Access denied" });
    try {
      const guests = await getAllGuests();
      res.status(201).json(guests);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

  const checkGuestExists = async (req, res) => {
    if(!checkValid(req.headers.origin))
      return res.status(403).json({ error: "Access denied" });
    const { nome, cognome } = req.query; 
    if (!nome || !cognome) return res.status(400).json({ error: "Nome e cognome richiesti" });

    try {
      const exists = await verifyGuestExists(nome, cognome);
      res.status(201).json({exists: exists});
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

  const checkValid =  (origin) => {
    if (origin !== "https://eleonora-saverio-wedding.vercel.app" && origin !== "http://localhost:3000") {
      return false;
    }
    return true;
  }

export { createGuest, getGuests, checkGuestExists, overrideGuest};
  