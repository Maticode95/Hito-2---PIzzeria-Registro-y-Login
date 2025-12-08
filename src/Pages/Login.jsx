import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !pass) {
      alert("Todos los campos son obligatorios.");
      return;
    }

    if (pass.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    alert("Authentication successful!");
  };

  return (
    <div className="container mt-4">
      <h2>Login</h2>

      <form className="mt-3" onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          className="form-control mb-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          className="form-control mb-2"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        <button className="btn btn-primary mt-2" type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
