import express from "express";
import dotenv from "dotenv";
import invitatoRoutes from "./routes/rsvpRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();
const corsOptions = {
  origin: ["https://eleonora-saverio-wedding.vercel.app", "http://localhost:3000"],
  methods: "GET,POST,PUT,OPTIONS",
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(cors(corsOptions));
app.options("*", cors(corsOptions)); // Permette le richieste preflight

app.use(express.json());
app.use("/api", invitatoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
