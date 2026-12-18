import { NavLink } from "react-router-dom";
import { HomePage } from "../home-page/HomePage";
import { useAuth } from "../../auth/AuthContext";

export const NavigationBar = () => {
  const { isAuthenticated, login, logout, user } = useAuth();
  return (
    <nav className="navbar navbar-expand navbar-dark dark-overlay-color py-3 ">
      <div className="container-fluid">
        <span className="navbar-brand">Kareem Library</span>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle Navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/search">
                Search Books
              </NavLink>
            </li>
            {isAuthenticated && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/shelf">
                  My Shelf
                </NavLink>
              </li>
            )}
            {isAuthenticated && user?.roles?.includes("admin") && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin/messages">
                  Admin Messages
                </NavLink>
              </li>
            )}
          </ul>
          <ul className="navbar-nav ms-auto">
            {isAuthenticated ? (
              <>
                <li className="nav-item m-1 d-none d-lg-flex align-items-center">
                  <span className="navbar-text" text-light me-3>
                    Hello, {user?.name || user?.username || "User"}
                  </span>
                </li>
                <li className="nav-item m-1">
                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={logout}
                  >
                    Sign Out
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item m-1">
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={login}
                >
                  Sign In
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
