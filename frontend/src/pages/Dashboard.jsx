import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h2 className="fw-bold">Dashboard</h2>

      <p className="text-muted">Bienvenido al panel administrativo.</p>

      <div className="alert alert-success">
        <h4 className="alert-heading">Bienvenido, {user.name}</h4>

        <p className="mb-0">Has iniciado sesión correctamente.</p>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4">
              <i
                className="bi bi-people-fill
                            display-5 text-primary"
              ></i>

              <h4 className="mt-3">Usuarios</h4>

              <p className="text-muted">Administra las cuentas del sistema.</p>

              <Link to="/users" className="btn btn-primary">
                Administrar usuarios
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4">
              <i
                className="bi bi-shield-check
                            display-5 text-success"
              ></i>

              <h4 className="mt-3">Mi sesión</h4>

              <p className="text-muted">{user.email}</p>

              <span className="badge bg-success">Sesión activa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
