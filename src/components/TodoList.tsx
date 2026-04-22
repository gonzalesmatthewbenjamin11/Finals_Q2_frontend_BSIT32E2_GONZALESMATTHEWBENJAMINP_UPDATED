import type { Todo } from "../types/Todo";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
};

export function TodoList({ todos, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <h2 className="section-title">Nothing here yet</h2>
        <p className="section-text">
          Add a task above and it will show up here after the API accepts it.
        </p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        // Technical debt fix: use a stable unique key.
        <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
      ))}
    </div>
  );
}
