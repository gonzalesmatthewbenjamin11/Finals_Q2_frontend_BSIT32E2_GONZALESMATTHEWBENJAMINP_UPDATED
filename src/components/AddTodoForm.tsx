import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { BACKEND_APP_URL } from "../config/api";
import { useTodos } from "../hooks/useTodos";

type AddTodoValues = {
  title: string;
};

export function AddTodoForm({ disabled }: { disabled: boolean }) {
  const navigate = useNavigate();
  const { addTodo } = useTodos();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddTodoValues>();

  async function onSubmit(values: AddTodoValues) {
    const createdTodo = await addTodo(values.title);
    if (createdTodo) {
      reset();
      navigate("/", { replace: true });
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
      <div className="input-group">
        <label className="input-label" htmlFor="todo-title">
          Task title
        </label>
        <input
          id="todo-title"
          className="input-control"
          placeholder="Example: Finish the routing layout"
          {...register("title", {
            required: "A todo title is required.",
            validate: (value) =>
              value.trim().length > 0 || "Title cannot be empty.",
          })}
        />
        {errors.title ? (
          <p className="error-text">{errors.title.message}</p>
        ) : null}
      </div>

      <div className="button-row">
        <button
          type="submit"
          className="button button-primary"
          disabled={disabled || isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Add Task"}
        </button>
        {disabled ? (
          <p className="muted-text">
            Keep the backend running on <code>{BACKEND_APP_URL}</code>.
          </p>
        ) : null}
      </div>
    </form>
  );
}
