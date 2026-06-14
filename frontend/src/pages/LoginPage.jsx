import {
  useState,
  useContext,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import api from "../api/api";

import {
  AuthContext,
} from "../context/AuthContext";

function LoginPage() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const { login } =
    useContext(AuthContext);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await api.post(
      "/auth/login",
      {
        email,
        password,
      }
    );

    login(res.data.token);

    navigate("/chat");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <button>
        Login
      </button>
    </form>
  );
}

export default LoginPage;