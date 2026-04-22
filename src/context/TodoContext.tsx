import { createContext, useEffect, useState, type ReactNode } from "react";
import { TODOS_API_URL } from "../config/api";
import type { Todo, TodoRequest } from "../types/Todo";

type TodoContextValue = {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<Todo | null>;
  updateTodo: (id: string, updates: TodoRequest) => Promise<Todo | null>;
  toggleTodo: (id: string) => Promise<Todo | null>;
  deleteTodo: (id: string) => Promise<boolean>;
};

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchTodos() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(TODOS_API_URL);
      if (!response.ok) {
        throw new Error("Unable to load todos from the backend.");
      }

      const data = (await response.json()) as Todo[];
      setTodos(data);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "An unexpected error occurred while loading todos.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function addTodo(title: string) {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Please enter a todo title.");
      return null;
    }

    try {
      setError(null);

      const response = await fetch(TODOS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: trimmedTitle, completed: false }),
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      const createdTodo = (await response.json()) as Todo;
      setTodos((previousTodos) => [...previousTodos, createdTodo]);
      return createdTodo;
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "An unexpected error occurred while adding the todo.",
      );
      return null;
    }
  }

  async function updateTodo(id: string, updates: TodoRequest) {
    const trimmedTitle = updates.title.trim();

    if (!trimmedTitle) {
      setError("Title cannot be empty.");
      return null;
    }

    try {
      setError(null);

      const response = await fetch(`${TODOS_API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: trimmedTitle,
          completed: updates.completed,
        }),
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      const updatedTodo = (await response.json()) as Todo;

      // Technical debt fix: use map instead of filter when updating.
      setTodos((previousTodos) =>
        previousTodos.map((todo) => (todo.id === id ? updatedTodo : todo)),
      );

      return updatedTodo;
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "An unexpected error occurred while updating the todo.",
      );
      return null;
    }
  }

  async function toggleTodo(id: string) {
    const todoToToggle = todos.find((todo) => todo.id === id);
    if (!todoToToggle) {
      setError("The selected todo could not be found.");
      return null;
    }

    return updateTodo(id, {
      title: todoToToggle.title,
      completed: !todoToToggle.completed,
    });
  }

  async function deleteTodo(id: string) {
    try {
      setError(null);

      const response = await fetch(`${TODOS_API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      // Technical debt fix: compare id to id, not id to title.
      setTodos((previousTodos) =>
        previousTodos.filter((todo) => todo.id !== id),
      );

      return true;
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "An unexpected error occurred while deleting the todo.",
      );
      return false;
    }
  }

  useEffect(() => {
    void fetchTodos();
  }, []);

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        error,
        fetchTodos,
        addTodo,
        updateTodo,
        toggleTodo,
        deleteTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

async function readError(response: Response) {
  try {
    const body = (await response.json()) as { message?: string };
    return body.message ?? "The request failed.";
  } catch {
    return "The request failed.";
  }
}

export { TodoContext };
