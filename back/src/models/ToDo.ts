import { Schema, model } from "mongoose";

export interface ITodo {
  description: string;
  done: boolean;
  createdBy: Schema.Types.ObjectId;
}

const todoSchema = new Schema<ITodo>(
  {
    description: { type: String, required: true },
    done: { type: Boolean, default: false },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { collection: "Todo", timestamps: true },
);

export default model<ITodo>("Todo", todoSchema);
