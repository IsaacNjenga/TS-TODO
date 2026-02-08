import type { ToDo } from "../types/ToDo";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription } from "../components/ui/card";
import { Spinner } from "../components/ui/spinner";
import { PackageOpen, Trash2 } from "lucide-react";
import { Checkbox } from "../components/ui/checkbox";
import { format, formatDistanceToNowStrict } from "date-fns";
import { useState } from "react";
import useFetchTodos from "../hooks/useFetchTodos";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../components/ui/empty";
import { useUser } from "../contexts/UserContext/useUser";

interface Props {
  todos: ToDo[];
  onRemove: (id: number) => void;
  onCheckTodo: (_id: number) => void;
}

const ToDoList = ({ todos, onRemove, onCheckTodo }: Props) => {
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);
  const { date } = useUser();
  const { loading } = useFetchTodos();

  if (todos?.length === 0)
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PackageOpen />
          </EmptyMedia>
          <EmptyTitle style={{ color: "white" }}>
            <p>{format(new Date(date), "PPPP")}</p>

            <p>No items yet</p>
          </EmptyTitle>
          <EmptyDescription>
            You haven&apos;t created any lists yet. Get started by creating your
            first item.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );

  return (
    <Card className="border-border/40 bg-card/50 backdrop-blur-sm shadow-lg">
      {" "}
      <div className="flex flex-col pt-6 pb-0 px-6 border-b border-border/40">
        <CardDescription className="text-sm text-muted-foreground text-color-black">
          {format(new Date(date), "PPPP")}
        </CardDescription>
      </div>
      <CardContent className="p-6">
        {loading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : (
          <div className="space-y-3">
            {" "}
            {todos?.map((t, index) => (
              <div
                key={t._id}
                className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border/40 bg-background/50 hover:bg-accent/50 transition-colors group"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Checkbox
                    checked={t.done}
                    onCheckedChange={() => onCheckTodo(t._id)}
                    className="shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium transition-all ${
                        t.done
                          ? "line-through text-muted-foreground"
                          : "text-foreground"
                      }`}
                    >
                      {index + 1}.{" "}
                      {t.description.charAt(0).toUpperCase() +
                        t.description.slice(1)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <p
                    className={`text-xs transition-colors ${
                      t.done
                        ? "text-muted-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    {formatDistanceToNowStrict(t.createdAt)} ago
                  </p>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => {
                      setDeleteLoading(true);
                      try {
                        onRemove(t._id);
                      } catch (err) {
                        console.error(err);
                      } finally {
                        setDeleteLoading(false);
                      }
                    }}
                  >
                    {deleteLoading ? (
                      <Spinner className="h-4 w-4" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ToDoList;
