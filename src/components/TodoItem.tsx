import { useNavigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/Todo";

type TodoItemProps = {
  todo: Todo;
  onEdit: (todo: Todo) => void;
};

export function TodoItem({ todo, onEdit }: TodoItemProps) {
  const navigate = useNavigate();
  const { toggleTodo, deleteTodo } = useTodos();

  async function handleToggle() {
    const updatedTodo = await toggleTodo(todo.id);
    if (updatedTodo) {
      navigate("/", { replace: true });
    }
  }

  async function handleDelete() {
    const deleted = await deleteTodo(todo.id);
    if (deleted) {
      navigate("/", { replace: true });
    }
  }

  return (
    <article className="todo-item">
      <div className="todo-item-row">
        <div>
          <h3 className={todo.completed ? "todo-title completed" : "todo-title"}>
            {todo.title}
          </h3>
          <p className="todo-meta">Todo ID: {todo.id}</p>
        </div>

        <span className={todo.completed ? "status-chip done" : "status-chip"}>
          {todo.completed ? "Completed" : "In Progress"}
        </span>
      </div>

      <div className="todo-actions">
        <button
          type="button"
          className={todo.completed ? "button button-secondary" : "button button-success"}
          onClick={handleToggle}
        >
          {todo.completed ? "Mark Active" : "Mark Done"}
        </button>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => onEdit(todo)}
        >
          Edit
        </button>
        <button
          type="button"
          className="button button-danger"
          onClick={handleDelete}
        >
          Remove
        </button>
      </div>
    </article>
  );
}
