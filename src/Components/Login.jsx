
import React, { useState } from "react";
import {
  FaGoogle,
  FaBookOpen,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Auth/firebase";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const { email, password } = formData;

    if (!email || !password) {
      return toast.error("Please fill all fields.");
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);

      toast.success("Login Successful!");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      switch (error.code) {
        case "auth/user-not-found":
          toast.error("User not found.");
          break;

        case "auth/wrong-password":
          toast.error("Incorrect password.");
          break;

        case "auth/invalid-credential":
          toast.error("Invalid email or password.");
          break;

        case "auth/invalid-email":
          toast.error("Invalid email.");
          break;

        default:
          toast.error(error.message);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* Left */}
        <div className="hidden lg:flex bg-green-600 text-white p-12 flex-col justify-center">
          <FaBookOpen className="text-7xl mb-6" />

          <h1 className="text-5xl font-bold">
            Welcome Back
          </h1>

          <p className="mt-6 text-lg text-green-100">
            Buy, sell and discover thousands of second-hand books with BookLoop.
          </p>
        </div>

        {/* Right */}
        <div className="p-8 sm:p-12">

          <h2 className="text-4xl font-bold">
            Login
          </h2>

          <p className="text-gray-500 mt-2">
            Welcome back! Please login to your account.
          </p>

          <form
            onSubmit={handleLogin}
            className="mt-8 space-y-5"
          >

            <div>
              <label className="block mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full border rounded-xl px-4 py-3 pr-12"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>
            </div>

            <div className="flex justify-between text-sm">
              <button
                type="button"
                className="text-green-600 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
            >
              Login
            </button>

          </form>

          <div className="flex items-center my-6">
            <hr className="flex-1" />
            <span className="mx-3">OR</span>
            <hr className="flex-1" />
          </div>

          <button className="w-full border rounded-xl py-3 flex items-center justify-center gap-3">
            <FaGoogle className="text-red-500" />
            Continue with Google
          </button>

          <p className="text-center mt-8">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-green-600 font-semibold"
            >
              Signup
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;

