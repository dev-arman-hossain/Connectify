import express from "express";
import dotenv from "dotenv";
import { authRoutes } from "./modules/auth/auth.route";
import { messageRoutes } from "./modules/message/message.route";
import { connectDB } from "./config/db";
dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.listen(port, () => {
  console.log(`app is listening on port ${port}`);
  connectDB();
});
