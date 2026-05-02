import express, { Request, Response, Router } from "express";
import path from "path";
// (Your existing imports...)

const router = express.Router();

// --- Jouw bestaande routes ---
// ...

// --- Nieuwe Socket.IO Demo Route ---
router.get("/demo", (req: Request, res: Response): void => {
  // Zorg ervoor dat je de 'title' meegeeft als je layout.ejs die vereist
  res.render("demo", { title: "Socket.IO Demo" }); 
});

export default router;