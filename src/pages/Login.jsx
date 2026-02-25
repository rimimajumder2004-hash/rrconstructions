import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // 🔐 Login Function
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const token = await userCredential.user.getIdToken();

      console.log("ID TOKEN:", token);

      localStorage.setItem("token", token);

      setMessage("Login Successful ✅");

    } catch (error) {
      console.error(error);
      setMessage("Login Failed ❌");
    }
  };

  // 🔥 Backend Test Function
  const callAdminRoute = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/admin-only", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      console.log("Backend Response:", data);
      alert(JSON.stringify(data));

    } catch (error) {
      console.error("Error calling backend:", error);
    }
  };

  return (
    <div style={styles.container}>
      <h2>R.R. Construction Login</h2>

      <form onSubmit={handleLogin} style={styles.form}>
        
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Login Button */}
        <button type="submit">Login</button>

        {/* Test Backend Button */}
        <button type="button" onClick={callAdminRoute}>
          Test Admin Route
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "250px"
  }
};

export default Login;