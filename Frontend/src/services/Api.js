const API_URL = "http://127.0.0.1:8000";

// 🔑 Guardar y obtener token desde sessionStorage
export function setToken(token) {
  sessionStorage.setItem("access", token.access);
  sessionStorage.setItem("refresh", token.refresh);
}

export function getToken() {
  return sessionStorage.getItem("access");
}

export function clearToken() {
  sessionStorage.clear();
}

// 📌 Login
export async function loginUser(email, password) {
  try {
    const res = await fetch(`${API_URL}/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Error en login:", err);
    return null;
  }
}

// 📌 Register
export async function registerUser(username, email, password, password2, role = "user") {
  try {
    const res = await fetch(`${API_URL}/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password, password2, role }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Error en register:", err);
    return null;
  }
}

// 📌 Perfil
export async function getProfile() {
  try {
    const token = getToken();
    if (!token) return null;

    const res = await fetch(`${API_URL}/me/`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Error en getProfile:", err);
    return null;
  }
}