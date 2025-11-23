const API_BASE_URL = "http://localhost:3000/api"; // Vagy a te backend URL-ed

// Regisztráció
export const register = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      credentials: "include", // cookies kezelése
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Regisztráció sikertelen");
    }

    return await response.json();
  } catch (error) {
    console.error("Regisztráció hiba:", error);
    throw error;
  }
};

// Bejelentkezés
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Bejelentkezés sikertelen");
    }

    return await response.json();
  } catch (error) {
    console.error("Bejelentkezés hiba:", error);
    throw error;
  }
};

// Kijelentkezés
export const logout = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Kijelentkezés sikertelen");
    }

    return await response.json();
  } catch (error) {
    console.error("Kijelentkezés hiba:", error);
    throw error;
  }
};

// Jelenlegi felhasználó lekérése
export const getCurrentUser = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      credentials: "include",
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Felhasználó lekérése hiba:", error);
    return null;
  }
};