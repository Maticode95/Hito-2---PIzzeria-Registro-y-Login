import { Link } from 'react-router-dom'

const Navbar = () => {
  const token = false; // cambiar a true para probar
  const total = 5950;

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">Pizzería Mamma Mia!</span>

      <div className="d-flex gap-2">
        <Link to="/" className="btn btn-outline-light">🍕 Home</Link>

        {token ? (
          <>
            <button className="btn btn-outline-light">🔓 Profile</button>
            <button className="btn btn-outline-light">🔒 Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline-light">🔐 Login</Link>
            <Link to="/register" className="btn btn-outline-light">🔐 Register</Link>
          </>
        )}

        <button className="btn btn-outline-warning">
          🛒 Total: ${total.toLocaleString()}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
