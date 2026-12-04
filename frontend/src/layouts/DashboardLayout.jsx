import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navbar />

      <div className="container-fluid flex-grow-1 d-flex flex-column">
        <div className="row flex-grow-1">
          <div className="col-12 col-md-3 col-lg-2 p-0">
            <Sidebar />
          </div>

          <main className="col-12 col-md-9 col-lg-10 p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
