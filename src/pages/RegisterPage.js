import React from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useAuth } from "../context/AuthContext";

const USERS_KEY = "tourist-eye-demo-users";

const RegisterPage = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !name) return;
    try {
      const raw = window.localStorage.getItem(USERS_KEY);
      const users = raw ? JSON.parse(raw) : [];
      if (!users.find((u) => u.email === email)) {
        users.push({ name, email });
        window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
      }
    } catch {
      // ignore
    }
    signIn({ name, email });
    navigate("/");
  };

  return (
    <div className="page">
      <Helmet>
        <title>Register – Tourist Eye</title>
      </Helmet>
      <section className="section">
        <header className="section-header">
          <h1>Create demo account</h1>
          <p>
            This registration is for demo purposes only – no passwords or real
            authentication are implemented.
          </p>
        </header>
        <form className="planner-form" onSubmit={handleSubmit}>
          <div className="planner-grid">
            <label>
              <span>Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              <span>Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          <div className="planner-footer">
            <button type="submit" className="btn-primary">
              Register
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default RegisterPage;


