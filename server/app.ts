import dotenv from 'dotenv';
dotenv.config();

import express, { Application } from "express";
import path from "path";
import expressLayouts from "express-ejs-layouts";
import { createServer } from "http"; // <-- Imported for Socket.io
import { Server } from "socket.io";  // <-- Imported for Socket.io
import routes from "./routes";

const app: Application = express();
const PORT: number = 3000;

// Maak een expliciete HTTP server aan (vereist voor Socket.io)
const httpServer = createServer(app);

// Initialiseer Socket.io met de HTTP server
const io = new Server(httpServer);

// EJS als template-engine instellen
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware voor layouts
app.use(expressLayouts);
app.set("layout", "layouts/main");

// Middleware om statische bestanden te serveren
app.use(express.static(path.join(__dirname, "/public")));

// Middleware om formulierdata te verwerken
app.use(express.urlencoded({ extended: true }));

// Route om een HTML-pagina te tonen
app.use("/", routes);

// --- Socket.IO Logica ---
io.on("connection", (socket) => {
  console.log(`Nieuwe client verbonden met ID: ${socket.id}`);

  // Luister naar inkomende berichten van een specifieke client
  socket.on("chat_message", (msg: string) => {
    console.log(`Bericht ontvangen: ${msg}`);
    
    // Stuur het bericht naar ALLE verbonden clients (inclusief de afzender)
    io.emit("chat_message", msg);
  });

  socket.on("disconnect", () => {
    console.log(`Client losgekoppeld: ${socket.id}`);
  });
});

// Let op: We gebruiken nu httpServer.listen in plaats van app.listen!
httpServer.listen(PORT, () => {
  console.log(`Server draait op http://localhost:${PORT}`);
});