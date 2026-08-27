import { useState } from "react";
import { supabase } from "../supabase";

function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Registration successful!");
      console.log(data);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>Create Account</h1>
        <p>Register your account</p>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>
          Register
        </button>

      </div>
    </div>
  );
}

export default Register;