import { useState } from "react";

const Register = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validaciones
    if (!email || !pass || !confirm) {
      alert("Todos los campos son obligatorios.");
      return;
    }

    if (pass.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (pass !== confirm) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    alert("Registro exitoso 🎉");
  };

  return (
    <div className="container mt-4">
      <h2>Register</h2>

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

        <label>Confirm Password</label>
        <input
          type="password"
          className="form-control mb-2"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        <button className="btn btn-primary mt-2" type="submit">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
