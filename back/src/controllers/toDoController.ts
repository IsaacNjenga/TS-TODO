import { Request, Response } from "express";
import ToDo from "../models/ToDo";

const createTodo = async (req: Request, res: Response) => {
  try {
    const todo = await ToDo.create(req.body);
    res.status(201).json({ success: true, todo: todo });
  } catch (error) {
    console.error("Error creating To-do item", error);
  }
};
const getTodos = async (req: Request, res: Response) => {
  try {
    const todos = await ToDo.find({ createdBy: req.params.id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, todos: todos });
  } catch (error) {
    console.error("Error fetching To-do items", error);
  }
};
const updateTodo = async (req: Request, res: Response) => {
  try {
    const todo = await ToDo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!todo) return res.status(404).json({ message: "Todo not found" });

    res.status(200).json({ success: true, todo });
  } catch (error) {
    console.error("Error updating To-do item", error);
  }
};
const deleteTodo = async (req: Request, res: Response) => {
  try {
    const todo = await ToDo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.status(200).json({ success: true, message: "To-do item deleted" });
  } catch (error) {
    console.error("Error deleting To-do item", error);
  }
};

export { createTodo, getTodos, updateTodo, deleteTodo };
