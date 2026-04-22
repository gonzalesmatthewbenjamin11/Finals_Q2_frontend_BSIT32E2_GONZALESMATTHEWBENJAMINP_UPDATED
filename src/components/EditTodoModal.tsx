import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/Todo";

type EditTodoModalProps = {
  todo: Todo | null;
  onClose: () => void;
};

type EditTodoValues = {
  title: string;
};

export function EditTodoModal({ todo, onClose }: EditTodoModalProps) {
  const navigate = useNavigate();
  const { updateTodo } = useTodos();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditTodoValues>({
    defaultValues: {
      title: todo?.title ?? "",
    },
  });

  useEffect(() => {
    reset({ title: todo?.title ?? "" });
  }, [todo, reset]);

  if (!todo) {
    return null;
  }

  const activeTodo = todo;

  async function onSubmit(values: EditTodoValues) {
    const updatedTodo = await updateTodo(activeTodo.id, {
      title: values.title,
      completed: activeTodo.completed,
    });

    if (updatedTodo) {
      onClose();
      navigate("/", { replace: true });
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-todo-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <p className="eyebrow">Edit Task</p>
        <h2 className="modal-title" id="edit-todo-title">
          Update the task title
        </h2>
        <p className="section-text">
          Make your changes here, then save to send the update to the API.
        </p>

        <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
          <div className="input-group">
            <label className="input-label" htmlFor="edit-title">
              Title
            </label>
            <input
              id="edit-title"
              className="input-control"
              {...register("title", {
                required: "Title is required.",
                validate: (value) =>
                  value.trim().length > 0 || "Title cannot be empty.",
              })}
            />
            {errors.title ? (
              <p className="error-text">{errors.title.message}</p>
            ) : null}
          </div>

          <div className="modal-actions">
            <button
              type="submit"
              className="button button-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              className="button button-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
