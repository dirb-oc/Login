import { useEffect, useState } from "react";
import { getProfile, clearToken } from "../services/Api";
import { useNavigate } from "react-router-dom";

function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const data = await getProfile();
      if (!data) {
        clearToken();
        navigate("/");
      } else {
        setUser(data);
      }
    }
    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    clearToken();
    navigate("/");
  };

  return (
    <div>
      <h1>Bienvenido</h1>
      {user ? (
        <div>
          <p><b>Usuario:</b> {user.username}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Rol:</b> {user.role}</p>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </div>
      ) : (
        <p>Cargando...</p>
      )}
    </div>
  );
}

export default Home;