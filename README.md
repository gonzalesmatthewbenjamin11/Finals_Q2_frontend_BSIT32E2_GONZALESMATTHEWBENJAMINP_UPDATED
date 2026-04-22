# FINALS_Q2_UPDATED

This is the React + Vite frontend for the Q2 Todo Management System. It uses
React Router for page navigation, a shared `TodoContext` for CRUD requests, and
the same theme across the form, list, and edit modal.

## What is included

- `/` for the todo page
- `/about` for the project summary
- `TodoContext` and `useTodos`
- `AddTodoForm`, `TodoList`, `TodoItem`, and `EditTodoModal`
- immutable state updates
- stable keys using `todo.id`
- shared theming across the whole UI

## Run the project

Open a terminal in this folder and install the packages:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local address shown in the terminal. Vite usually starts on:

```text
http://localhost:5173
```

## Backend

This frontend expects the Q1 API to be running on:

```text
http://localhost:5000
```

If you are running the backend separately, start it first and then open the
frontend.

## Quick test checklist

1. Open the home page.
2. Add a task.
3. Edit the same task.
4. Mark it done, then mark it active again.
5. Remove the task.
6. Open `/about`.
7. Switch themes and make sure the page, form, cards, and modal all change.

## Build check

To create a production build:

```bash
npm run build
```

## Notes

- API requests are proxied through Vite during development.
- If the backend is not running, the app shows a clear message on the page.
