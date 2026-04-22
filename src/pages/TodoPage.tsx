import { useState } from "react";
import { AddTodoForm } from "../components/AddTodoForm";
import { EditTodoModal } from "../components/EditTodoModal";
import { TodoList } from "../components/TodoList";
import { BACKEND_APP_URL } from "../config/api";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/Todo";

export function TodoPage() {
  const { todos, loading, error, fetchTodos } = useTodos();
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  const completed = todos.filter((todo) => todo.completed).length;
  const active = todos.length - completed;
  const completionRate =
    todos.length === 0 ? "0%" : `${Math.round((completed / todos.length) * 100)}%`;

  return (
    <>
      <section className="page-panel hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Finals Q2</span>
          <h2 className="hero-title">Keep the todo list tidy and in sync.</h2>
          <p className="hero-text">
            Add a task, update the title, mark it done, or remove it entirely.
            Every change is sent to the API first so the list stays consistent.
          </p>
          <div className="button-row">
            <button
              type="button"
              className="button button-primary"
              onClick={() => void fetchTodos()}
            >
              Reload List
            </button>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => {
                window.location.href = BACKEND_APP_URL;
              }}
            >
              Open API
            </button>
          </div>
        </div>

        <aside className="hero-aside">
          <span className="hero-badge">Quick View</span>
          <div className="hero-metrics">
            <div className="metric-card">
              <div className="metric-label">API Status</div>
              <div className="metric-value">Connected</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Pages</div>
              <div className="metric-value">2+</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Theme Modes</div>
              <div className="metric-value">3</div>
            </div>
          </div>
        </aside>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <div className="metric-label">Total Tasks</div>
          <div className="metric-value">{todos.length}</div>
        </article>
        <article className="stat-card">
          <div className="metric-label">Active</div>
          <div className="metric-value">{active}</div>
        </article>
        <article className="stat-card">
          <div className="metric-label">Completed</div>
          <div className="metric-value">{completed}</div>
        </article>
        <article className="stat-card">
          <div className="metric-label">Completion Rate</div>
          <div className="metric-value">{completionRate}</div>
        </article>
      </section>

      {error ? (
        <section className="status-banner">
          <strong>Backend note</strong>
          <p>
            {error} Start the TodoApi backend first, then reload the list.
          </p>
        </section>
      ) : null}

      <section className="page-columns">
        <div className="page-panel">
          <span className="eyebrow">New Task</span>
          <h2 className="section-title">Add something you still need to do</h2>
          <p className="section-text">
            The form is handled with <code>react-hook-form</code>. A task only
            appears in the UI after the backend accepts it.
          </p>
          <div className="form-grid">
            <AddTodoForm disabled={loading && todos.length === 0} />
          </div>
        </div>

        <div className="page-panel">
          <span className="eyebrow">Under The Hood</span>
          <h2 className="section-title">How this page is put together</h2>
          <div className="info-grid">
            <article className="info-card">
              <strong>TodoContext</strong>
              <p className="muted-text">
                CRUD calls live in one place, with immutable updates after each
                successful response.
              </p>
            </article>
            <article className="info-card">
              <strong>useTodos Hook</strong>
              <p className="muted-text">
                Components read the same shared list, loading state, and actions.
              </p>
            </article>
            <article className="info-card">
              <strong>ThemeContext</strong>
              <p className="muted-text">
                The selected theme carries across the page, the form, and the
                edit modal.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="page-panel">
        <span className="eyebrow">Task List</span>
        <h2 className="section-title">Current items</h2>
        <p className="section-text">
          Edit, toggle, and delete all go through the backend before the list is
          refreshed in state.
        </p>
        {loading && todos.length === 0 ? (
          <div className="empty-state">
            <h2 className="section-title">Loading tasks...</h2>
            <p className="section-text">Waiting for the API to send the list.</p>
          </div>
        ) : (
          <TodoList todos={todos} onEdit={setSelectedTodo} />
        )}
      </section>

      <EditTodoModal todo={selectedTodo} onClose={() => setSelectedTodo(null)} />
    </>
  );
}
