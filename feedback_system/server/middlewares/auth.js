import jwt from "jsonwebtoken";
import UserModel from "../models/User.model.js";

export default async function auth(req, res, next) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Not authenticated. Please login." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await UserModel.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();

  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
