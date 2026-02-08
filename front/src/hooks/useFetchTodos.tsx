import { useEffect, useState } from "react";
import type { ToDo } from "../types/ToDo";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext/useAuth";
import { useUser } from "../contexts/UserContext/useUser";

function useFetchTodos() {
  const { user } = useAuth();
  const { date } = useUser();
  const [todos, setTodos] = useState<ToDo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`get-todos/${user?._id}`);

      if (res.data.success) {
        const dateObj = new Date(date + " UTC");
        const filteredTodos = res.data.todos.filter(
          (todo: { createdAt: string }) =>
            todo.createdAt.slice(0, 10) === dateObj.toISOString().slice(0, 10),
        );

        setTodos(filteredTodos);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [date]);

  return { todos, loading, setTodos, fetchTodos };
}

export default useFetchTodos;
