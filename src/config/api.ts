const FALLBACK_BACKEND_ORIGIN = "http://localhost:5000";

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, "");
}

export const BACKEND_APP_URL = trimTrailingSlash(
  import.meta.env.VITE_BACKEND_APP_URL || FALLBACK_BACKEND_ORIGIN,
);

export const API_BASE_URL = trimTrailingSlash(
  import.meta.env.VITE_API_BASE_URL || "/api",
);

export const TODOS_API_URL = `${API_BASE_URL}/todos`;
