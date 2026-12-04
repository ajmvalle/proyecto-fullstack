import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="bg-white border-end p-3 h-100">
      <h6 className="text-muted small mb-3">MENÚ PRINCIPAL</h6>

      <nav className="nav nav-pills flex-column gap-2">
        <NavLink to="/dashboard" className="nav-link">
          <i className="bi bi-speedometer2 me-2"></i>
          Dashboard
        </NavLink>

        <NavLink to="/users" className="nav-link">
          <i className="bi bi-people-fill me-2"></i>
          Usuarios
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
