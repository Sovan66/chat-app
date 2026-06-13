import express from "express";
import { protectRoute } from "../middleware/auth.js";
import { getMessages, getUsersForSidebar, markMessageAsSeen, sendMessage } from "../controllers/messageController.js";

const messageRouter = express.Router();

messageRouter.get("/users", protectRoute, getUsersForSidebar);       // Get all users for sidebar
messageRouter.get("/:id", protectRoute, getMessages);                // Get messages with a specific user
messageRouter.put("/mark/:id", protectRoute, markMessageAsSeen);    // Mark message as seen
messageRouter.post("/send/:id", protectRoute, sendMessage);          // Send a message

export default messageRouter;