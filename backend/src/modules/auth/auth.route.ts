import express, { Request, Response } from "express";


const router = express.Router();

router.post("/signup", (req: Request, res: Response) => {
  res.send("signup endpoint");
});
router.post("/login", (req: Request, res: Response) => {
  res.send("login endpoint");
});


export const authRoutes = router;