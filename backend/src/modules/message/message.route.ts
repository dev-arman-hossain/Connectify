import express, { Request, Response } from "express";

const router = express.Router();

router.post("/send", (req: Request, res: Response) => {
  res.send("send message endpoint");
});

export const messageRoutes = router;
