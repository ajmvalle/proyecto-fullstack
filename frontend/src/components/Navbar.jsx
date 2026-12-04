import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      alert("No fue posible cerrar la sesión.");
    }
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/dashboard">
        <i className="bi bi-grid-fill me-2"></i>
        Mi aplicación
      </Link>

      <div className="d-flex align-items-center gap-3">
        <span className="text-white d-none d-sm-inline">
          <i className="bi bi-person-circle me-2"></i>
          {user.name}
        </span>

        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-2"></i>
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
