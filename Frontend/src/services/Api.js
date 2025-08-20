const API_URL = "http://127.0.0.1:8000";

// Guardar y obtener token desde sessionStorage
export function setToken(token) {
  localStorage.setItem("access", token.access);
  localStorage.setItem("refresh", token.refresh);
}

export function getToken() {
  return localStorage.getItem("access");
}

export function clearToken() {
  localStorage.clear();
}

export function getRefreshToken() {
  return localStorage.getItem("refresh");
}

// Renovar token de acceso
export async function refreshToken() {
  try {
    const refresh = getRefreshToken();
    if (!refresh) return null;

    const res = await fetch(`${API_URL}/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });

    if (!res.ok) {
      clearToken();
      return null;
    }

    const data = await res.json();
    localStorage.setItem("access", data.access);
    return data.access;
  } catch (err) {
    console.error("Error en refresh:", err);
    return null;
  }
}


// Login
export async function loginUser(email, password) {
  try {
    const res = await fetch(`${API_URL}/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    
    return await res.json();
  } catch (err) {
    console.error("Error en login:", err);
    return null;
  }
}

// Register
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

// Perfil
export async function getProfile() {
  try {
    let token = getToken();
    if (!token) return null;

    let res = await fetch(`${API_URL}/me/`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // Si expiró el token, pedimos uno nuevo
    if (res.status === 401) {
      token = await refreshToken();
      if (!token) return null;

      res = await fetch(`${API_URL}/me/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Error en getProfile:", err);
    return null;
  }
}
