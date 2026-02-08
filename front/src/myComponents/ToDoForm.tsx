import { useState, type FormEvent } from "react";
import type { ToDo } from "../types/ToDo";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Spinner } from "../components/ui/spinner";

interface Props {
  onAdd: (todo: Omit<ToDo, "_id" | "createdAt">) => void;
  toggleSheet: () => void;
}

const ToDoForm = ({ onAdd, toggleSheet }: Props) => {
  const [description, setDescription] = useState<string>("");
  const [done, setDone] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!description) return;

      onAdd({
        description,
        done,
      });

      setDescription("");
      setDone(false);
      setTimeout(() => {
        toggleSheet();
      }, 400);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full w-100">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Add an item to your list</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6">
                <div className="flex flex-row gap-2 align-center justify-center items-center">
                  <Input
                    id="item-entry"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />{" "}
                  <Button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600"
                  >
                    {loading ? <Spinner /> : "+"}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ToDoForm;
