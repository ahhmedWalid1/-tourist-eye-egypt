import React from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useAuth } from "../context/AuthContext";

const SignInPage = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // Demo-only auth: no passwords, no backend.
    signIn({ email, name: name || email.split("@")[0] });
    navigate("/");
  };

  return (
    <div className="page">
      <Helmet>
        <title>Sign in – Tourist Eye</title>
      </Helmet>
      <section className="section">
        <header className="section-header">
          <h1>Sign in</h1>
          <p>
            Demo-only sign in – this does not represent a secure production
            authentication system.
          </p>
        </header>
        <form className="planner-form" onSubmit={handleSubmit}>
          <div className="planner-grid">
            <label>
              <span>Name</span>
              <input
                type="text"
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
              Sign in
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default SignInPage;


