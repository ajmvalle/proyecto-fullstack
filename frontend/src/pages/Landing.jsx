import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-vh-100 d-flex flex-column">

      {/* Barra de navegación */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">

          <Link className="navbar-brand fw-bold" to="/">
            Mi Tienda
          </Link>

          <Link
            to={user ? "/dashboard" : "/login"}
            className="btn btn-outline-light"
          >
            {user ? "Mi cuenta" : "Iniciar sesión"}
          </Link>

        </div>
      </nav>

      {/* Sección principal */}
      <header className="bg-primary text-white py-5">
        <div className="container text-center py-5">

          <h1 className="display-4 fw-bold">
            Bienvenido a Mi Tienda
          </h1>

          <p className="lead mb-4">
            Descubre nuestros productos y disfruta de una
            experiencia de compra sencilla, rápida y segura.
          </p>

          <Link
            to={user ? "/dashboard" : "/login"}
            className="btn btn-light btn-lg"
          >
            Comenzar
          </Link>

        </div>
      </header>

      {/* Características */}
      <section className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          ¿Por qué elegirnos?
        </h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card h-100 shadow-sm text-center">
              <div className="card-body p-4">

                <i className="bi bi-bag-check display-4 text-primary"></i>

                <h4 className="mt-3">Productos</h4>

                <p className="text-muted">
                  Encuentra una gran variedad de productos
                  en nuestro catálogo.
                </p>

              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm text-center">
              <div className="card-body p-4">

                <i className="bi bi-shield-check display-4 text-primary"></i>

                <h4 className="mt-3">Seguridad</h4>

                <p className="text-muted">
                  Accede a tu cuenta mediante nuestro
                  sistema de autenticación.
                </p>

              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm text-center">
              <div className="card-body p-4">

                <i className="bi bi-phone display-4 text-primary"></i>

                <h4 className="mt-3">Accesibilidad</h4>

                <p className="text-muted">
                  Utiliza nuestra plataforma desde tu
                  computadora, tableta o teléfono.
                </p>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Pie de página */}
      <footer className="bg-dark text-white text-center py-4 mt-auto">

        <p className="mb-0">
          © {new Date().getFullYear()} Mi Tienda.
          Todos los derechos reservados.
        </p>

      </footer>

    </div>
  );
}

export default Landing;