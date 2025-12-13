import { Response } from "express";
import jwt from "jsonwebtoken";

export const generateToken = (userId: string, res: Response) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });
  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true, // Prevent XSS attacks: cross-site scripting
    sameSite: "strict", // Prevent CSRF attacks
    secure: process.env.NODE_ENV === "development" ? false : true,
  });

  return token;
};
