import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import path from 'path';
import { Server } from "socket.io";
import { adminRouter } from "./Routes/AdminRoutes.js";
import { setSocketIO } from "./utils/socket.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

const _dirname = path.resolve();

const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'https://alumni-client.vercel.app'],
    methods: ['GET', 'POST'],
    credentials: true,
  }
});

// Set globally accessible io
setSocketIO(io);

// Socket.IO events
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (userId) => {
    socket.join(userId.toString());
    console.log(`User ${userId} joined their room`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.use(cors({
  origin: ['http://localhost:5173', 'https://alumni-client.vercel.app'],
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
  credentials: true,
}));

app.use(express.json());
app.use("/auth", adminRouter);
app.use("/Public", express.static("Public"));
app.use(express.static(path.join(_dirname, "/Alumni_Project/dist")));
app.get('*', (_,res) => {
  res.sendFile(path.resolve(_dirname, "Alumni_Project", "dist", "index.html"));
}); //* this is for outside urls

const PORT = process.env.DB_PORT || 3000;
//server.listen(PORT, () => {
  server.listen(3000, () => {
  console.log(`Server running on port ${PORT}`);
});
