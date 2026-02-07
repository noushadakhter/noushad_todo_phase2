// frontend/src/lib/api.ts
import { getToken, getUserId } from "./auth";
import { Task } from "./types";

const API_URL = "http://localhost:8000/api";

async function fetchApi(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  const token = getToken();
  const headers: { [key: string]: string } = {
    "Content-Type": "application/json",
    ...options.headers as { [key: string]: string },
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    // Attempt to get more detailed error from response body
    const errorBody = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(errorBody.detail || "An API error occurred");
  }

  // Handle responses with no content
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// Task API calls
export const getTasks = (): Promise<Task[]> => {
  const userId = getUserId();
  if (!userId) return Promise.reject("User not authenticated");
  return fetchApi(`/${userId}/tasks`);
};

export const getTaskById = (id: string): Promise<Task> => {
  const userId = getUserId();
  if (!userId) return Promise.reject("User not authenticated");
  return fetchApi(`/${userId}/tasks/${id}`);
};

export const createTask = (
  data: Pick<Task, "title" | "description">
): Promise<Task> => {
  const userId = getUserId();
  if (!userId) return Promise.reject("User not authenticated");
  return fetchApi(`/${userId}/tasks`, {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const updateTask = (
  id: string,
  data: Partial<Pick<Task, "title" | "description">>
): Promise<Task> => {
  const userId = getUserId();
  if (!userId) return Promise.reject("User not authenticated");
  return fetchApi(`/${userId}/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

export const deleteTask = (id: string): Promise<void> => {
  const userId = getUserId();
  if (!userId) return Promise.reject("User not authenticated");
  return fetchApi(`/${userId}/tasks/${id}`, {
    method: "DELETE",
  });
};

export const toggleTaskCompletion = (id: string): Promise<Task> => {
    const userId = getUserId();
    if (!userId) return Promise.reject("User not authenticated");
    return fetchApi(`/${userId}/tasks/${id}/complete`, {
        method: "PATCH"
    });
};

// Auth API Calls (assuming endpoints, adjust if different)
export const loginUser = async (credentials: { email: string; password: string }): Promise<any> => {
    const formBody = new URLSearchParams();
    formBody.append('username', credentials.email);
    formBody.append('password', credentials.password);

    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody.toString(),
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({ detail: response.statusText }));
        throw new Error(errorBody.detail || "Login failed");
    }
    return response.json();
}

export const signupUser = async (userData: { email: string; password: string }): Promise<any> => {
    const response = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({ detail: response.statusText }));
        throw new Error(errorBody.detail || "Signup failed");
    }
    return response.json();
}
