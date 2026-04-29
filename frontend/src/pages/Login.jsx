import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormInput from "../components/FormInput";
import AuthLayout from "../components/AuthLayout";
import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const { email, password } = formData;

    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    try {
      setIsLoading(true);
      const data = await loginUser(formData);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setSuccessMessage("Login successful. Redirecting to dashboard...");
      setFormData({
        email: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 800);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      mode="login"
      title="Log In to Your Account"
      subtitle="Sign in using your registered email and password."
      badge="Returning Member"
      errorMessage={errorMessage}
      successMessage={successMessage}
      isLoading={isLoading}
    >
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          <FormInput
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />

          <button type="submit" className="auth-button" disabled={isLoading}>
            {isLoading ? "Logging In..." : "Log In"}
          </button>
          <button type="button" className="auth-button secondary" disabled={isLoading} onClick={() => setFormData({ email: "", password: "" })}>
            Cancel  
          </button>
        </form>
    </AuthLayout>
  );
}

export default Login;
