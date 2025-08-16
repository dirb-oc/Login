import { useEffect, useState } from "react";
import { getUserProfile } from "../services/Api";

function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      const data = await getUserProfile();
      setUser(data);
    }
    fetchUser();
  }, []);

  if (!user) return <p>Cargando...</p>;

  return (
    <div>
      <h1>Bienvenido {user.first_name} {user.last_name}</h1>
      <p>Email: {user.email}</p>
      <p>Rol: {user.role}</p>
    </div>
  );
}

export default Home;