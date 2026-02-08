import type { ToDo } from "./types/ToDo";
import ToDoList from "./myComponents/ToDoList";
import axios from "axios";
import useFetchTodos from "./hooks/useFetchTodos";
import { Menu } from "./myComponents/MenuBar";
import Auth from "./myComponents/Auth";
import { Toaster } from "sonner";
import { useNotification } from "./contexts/NotificationContext/useNotification";
import { useAuth } from "./contexts/AuthContext/useAuth";
import { AppSidebar } from "./components/ui/app-sidebar";
import { SidebarTrigger } from "./components/ui/sidebar";
import { Button } from "./components/ui/button";
import { useUser } from "./contexts/UserContext/useUser";
import { DrawerForm } from "./myComponents/DrawerForm";
import { CalendarView } from "./myComponents/CalendarView";

axios.defaults.baseURL = "http://localhost:5000/api/todos";
axios.defaults.withCredentials = true;

const App = () => {
  const { todos, setTodos, fetchTodos } = useFetchTodos();
  const { notify } = useNotification();
  const { isAuthenticated, user } = useAuth();
  const { toggleSheet, openSheet } = useUser();
  const { date } = useUser();

  const addTodo = async (todo: Omit<ToDo, "_id" | "createdAt">) => {
    try {
      // setTodos((prev) => [...prev, todo]);

      const res = await axios.post("create-todo", {
        description: todo.description,
        done: todo.done,
        createdBy: user?._id,
      });
      if (res.data.success) {
        fetchTodos();
        notify("Item created", {
          description: "Your item was added!",
          type: "success",
        });
      }
    } catch (error) {
      console.error(error);
      notify("Something went wrong", {
        description: "There was an error. Try again.",
        type: "error",
      });
    }
  };

  const removeTodo = async (id: number) => {
    try {
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
      const res = await axios.delete(`delete-todo/${id}`);
      if (res.data.success) {
        notify("Item deleted", {
          description: "Your item was removed!",
          type: "success",
        });
      }
    } catch (error) {
      console.error(error);
      notify("Something went wrong", {
        description: "There was an error. Try again.",
        type: "error",
      });
    }
  };

  const checkTodo = async (id: number) => {
    try {
      const res = await axios.put(`update-todo/${id}`, {
        done: !todos.find((todo) => todo._id === id)?.done,
      });
      if (res.data.success) {
        fetchTodos();
        const doneState = res.data.todo.done;
        notify(doneState ? "Item checked" : "Item unchecked", {
          description: "",
          type: "success",
        });
      }
    } catch (error) {
      console.error(error);
      notify("Something went wrong", {
        description: "There was an error. Try again.",
        type: "error",
      });
    }
  };

  if (!isAuthenticated) {
    return <Auth />;
  }

  return (
    <>
      <div>
        <AppSidebar />
      </div>

      <header className="bg-black/95 backdrop-blur-md flex h-16 shrink-0 items-center justify-between border-b border-border/40 bg-background/95 px-4  transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2">
          <SidebarTrigger />
        </div>
        <div className="flex items-center gap-2">
          <Menu />
        </div>
      </header>

      <div className="min-h-screen bg-gradient-to-r from-slate-950 via-slate-900 to-neutral-900 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl space-y-4">
          <div className="flex justify-end">
            <Button
              onClick={toggleSheet}
              className="bg-green-600 hover:bg-green-700 text-white shadow-lg"
            >
              + Add Item
            </Button>
          </div>

          <div className="rounded-xl border border-border/40 bg-black-700 backdrop-blur-sm shadow-2xl p-6">
            <ToDoList
              todos={todos}
              onRemove={removeTodo}
              onCheckTodo={checkTodo}
            />
          </div>
        </div>
      </div>
      <div>
        <h1>{date}</h1>
        <CalendarView />
      </div>

      <Toaster />
      {openSheet && (
        <DrawerForm
          onAdd={addTodo}
          isOpen={openSheet}
          toggleSheet={toggleSheet}
        />
      )}
    </>
  );
};

export default App;
