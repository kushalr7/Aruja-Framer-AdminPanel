import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { login } from "../../store/slices/authSlice";
import { RootState } from "@/store";
import { loginUser } from "./api";
import { ForwardButton } from "../../components/common/Button";

interface LoginForm {
  email: string;
  password: string;
}

const AuthPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { user, isLoggedIn } = useAppSelector((state: RootState) => state.auth);

  const [form, setForm] = useState<LoginForm>({
    email: "admin@example.com",
    password: "admin123",
  });

  const [error, setError] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // console.log("User:", user);
  // console.log("Role:", user?.role);
  // console.log("Is Logged In:", isLoggedIn);

  useEffect(() => {
    if (isLoggedIn && user?.role) {
      switch (user.role) {
        case "admin":
          navigate("/admin");
          break;
        case "superadmin":
          navigate("/superadmin");
          break;
        case "loading_manager":
          navigate("/loading");
          break;
        default:
          navigate("/unauthorized");
          break;
      }
    }
  }, [isLoggedIn, user?.role, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await loginUser(form);

      if (!response?.success) {
        toast.error(response?.message || "Login failed");
        return;
      }

      console.log("Login Response:", response);
      const { token, user } = response;

      // Save auth  data to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Dispatch to Redux
      dispatch(login(user));

      toast.success("Login successful!");
      // Don't redirect here - let useEffect handle it
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Invalid credentials";
      toast.error(msg);
      setError(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-light text-dark dark:bg-dark dark:text-light transition-colors px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-primary dark:text-primary-light mb-2">
            🔐 Login
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-300">
            Please enter your credentials below
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-light dark:bg-gray-700 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-light dark:bg-gray-700 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-danger text-sm font-medium mt-1">{error}</p>
          )}

          <div className="flex justify-center mt-4">
            <ForwardButton type="submit">Login</ForwardButton>
          </div>
        </form>

        <div className="text-center text-sm text-gray-600 dark:text-gray-400 space-y-2">
          <p>
            Forgot your password?{" "}
            <span className="text-primary cursor-pointer hover:underline">
              Reset
            </span>
          </p>
          <p>
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary hover:underline">
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
