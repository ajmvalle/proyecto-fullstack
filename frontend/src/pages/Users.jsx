import { useEffect, useState } from "react";

import UserForm from "../components/UserForm";
import { useAuth } from "../context/AuthContext";

import {
  getUsers,
  getUser,
  searchUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../services/userService";

function Users() {
  const { user: currentUser } = useAuth();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Cargar todos los usuarios
  const loadUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getUsers();
      setUsers(data);
    } catch {
      setError("No fue posible consultar los usuarios.");
    } finally {
      setLoading(false);
    }
  };

  // Cargar usuarios al entrar a la pantalla
  useEffect(() => {
    loadUsers();
  }, []);

  // Buscar usuarios
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = search.trim()
        ? await searchUsers(search.trim())
        : await getUsers();

      setUsers(data);
    } catch {
      setError("No fue posible realizar la búsqueda.");
    } finally {
      setLoading(false);
    }
  };

  // Limpiar búsqueda
  const handleClear = () => {
    setSearch("");
    loadUsers();
  };

  // Abrir formulario de alta
  const handleCreate = () => {
    setSelectedUser(null);
    setShowForm(true);
  };

  // Abrir formulario de modificación
  const handleEdit = async (id) => {
    setError("");

    try {
      const data = await getUser(id);

      setSelectedUser(data);
      setShowForm(true);
    } catch {
      setError("No fue posible consultar el usuario.");
    }
  };

  // Guardar usuario
  const handleSave = async (data) => {
    if (selectedUser) {
      await updateUser(selectedUser.id, data);
      setMessage("Usuario actualizado correctamente.");
    } else {
      await createUser(data);
      setMessage("Usuario registrado correctamente.");
    }

    setShowForm(false);
    setSelectedUser(null);
    setSearch("");

    await loadUsers();
  };

  // Eliminar usuario
  const handleDelete = async (user) => {
    if (user.id === currentUser.id) {
      setError("No puedes eliminar tu propia cuenta.");
      return;
    }

    const confirmed = window.confirm(
      `¿Deseas eliminar al usuario ${user.name}?`,
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await deleteUser(user.id);

      setMessage("Usuario eliminado correctamente.");
      setSearch("");

      await loadUsers();
    } catch (error) {
      const detail = error.response?.data?.detail;

      setError(
        typeof detail === "string"
          ? detail
          : "No fue posible eliminar el usuario.",
      );
    }
  };

  return (
    <div>
      {/* Encabezado */}
      <div
        className="d-flex flex-wrap
                      justify-content-between
                      align-items-center gap-3 mb-4"
      >
        <div>
          <h2 className="fw-bold mb-1">Usuarios</h2>

          <p className="text-muted mb-0">
            Administración de usuarios del sistema.
          </p>
        </div>

        <button className="btn btn-primary" onClick={handleCreate}>
          <i className="bi bi-person-plus me-2"></i>
          Nuevo usuario
        </button>
      </div>

      {/* Mensaje de éxito */}
      {message && (
        <div
          className="alert alert-success
                        alert-dismissible"
        >
          {message}

          <button
            type="button"
            className="btn-close"
            onClick={() => setMessage("")}
            aria-label="Cerrar"
          />
        </div>
      )}

      {/* Mensaje de error */}
      {error && (
        <div
          className="alert alert-danger
                        alert-dismissible"
        >
          {error}

          <button
            type="button"
            className="btn-close"
            onClick={() => setError("")}
            aria-label="Cerrar"
          />
        </div>
      )}

      <div className="card shadow-sm border-0">
        <div className="card-body">
          {/* Formulario de búsqueda */}
          <form onSubmit={handleSearch} className="row g-2 mb-4">
            <div className="col-md">
              <input
                type="text"
                className="form-control"
                placeholder="Buscar por nombre o correo..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Buscar usuarios"
              />
            </div>

            <div className="col-auto">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                <i className="bi bi-search me-2"></i>
                Buscar
              </button>
            </div>

            <div className="col-auto">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleClear}
                disabled={loading}
              >
                Limpiar
              </button>
            </div>
          </form>

          {/* Tabla de usuarios */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>

              <p className="text-muted mt-3">Cargando usuarios...</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table
                className="table table-striped
                                table-hover align-middle"
              >
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Correo electrónico</th>
                    <th className="text-end">Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center text-muted py-4">
                        No se encontraron usuarios.
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>

                        <td>
                          <div
                            className="d-flex
                                          justify-content-end gap-2"
                          >
                            <button
                              className="btn btn-warning btn-sm"
                              onClick={() => handleEdit(user.id)}
                            >
                              <i className="bi bi-pencil-square me-1"></i>
                              Editar
                            </button>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(user)}
                              disabled={user.id === currentUser.id}
                            >
                              <i className="bi bi-trash me-1"></i>
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          <div className="text-muted small">
            Total de usuarios: {users.length}
          </div>
        </div>
      </div>

      {/* Formulario modal */}
      {showForm && (
        <UserForm
          user={selectedUser}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default Users;
