import { Router } from "express";
import {
  getTodos,
  updateTodo,
  deleteTodo,
  createTodo,
} from "../controllers/toDoController";
import { loginUser, registerUser } from "../controllers/authController";

const router = Router();

//auth routes
router.post("/sign-up", registerUser);
router.post("/sign-in", loginUser);

//crud routes
router.post("/create-todo", createTodo);
router.get("/get-todos/:id", getTodos);
router.put("/update-todo/:id", updateTodo);
router.delete("/delete-todo/:id", deleteTodo);

export default router;
