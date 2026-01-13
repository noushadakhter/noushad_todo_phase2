// frontend/src/lib/auth.ts
"use client";

import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  sub: string; // Typically user ID
  exp: number;
  // Add other properties from your JWT payload if needed
}

export const getToken = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem("token");
};

export const setToken = (token: string): void => {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem("token", token);
  // Optionally, you might want to store user info separately
  try {
    const decoded: DecodedToken = jwtDecode(token);
    localStorage.setItem("userId", decoded.sub);
  } catch (error) {
    console.error("Failed to decode token:", error);
    // Clear potentially corrupt data
    logout();
  }
};

export const logout = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
};

export const getUserId = (): string | null => {
    if (typeof window === "undefined") {
        return null;
    }
    return localStorage.getItem("userId");
}

export const isAuthenticated = (): boolean => {
  if (typeof window === "undefined") {
    return false;
  }
  const token = getToken();
  if (!token) {
    return false;
  }

  try {
    const decoded: DecodedToken = jwtDecode(token);
    // Check if token is expired
    return decoded.exp * 1000 > Date.now();
  } catch (error) {
    console.error("Invalid token:", error);
    // Clear invalid token
    logout();
    return false;
  }
};
