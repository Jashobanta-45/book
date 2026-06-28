import React, { useState } from "react";
import { FaGoogle, FaBookOpen, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../Auth/firebase";
import { toast } from "react-toastify";
const Signup = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSignup = async (e) => {
  e.preventDefault();

  const { name, email, password, confirmPassword } = formData;

  if (!name || !email || !password || !confirmPassword) {
    return toast.error("Please fill all fields.");
  }

  if (password !== confirmPassword) {
    return toast.error("Passwords do not match.");
  }
console.log(formData);
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(userCredential.user, {
      displayName: name,
    });

    // await setDoc(doc(db, "users", userCredential.user.uid), {
    //   uid: userCredential.user.uid,
    //   name,
    //   email,
    //   createdAt: new Date(),
    // });

    toast.success("🎉 Account Created Successfully!");

    setTimeout(() => {
      navigate("/");
    }, 2000);
  } catch (error) {
  switch (error.code) {
    case "auth/email-already-in-use":
      toast.error("This email is already registered. Please log in.");
      break;

    case "auth/weak-password":
      toast.error("Password must be at least 6 characters.");
      break;

    case "auth/invalid-email":
      toast.error("Please enter a valid email address.");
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

          <h1 className="text-5xl font-bold">Join BookLoop</h1>

          <p className="mt-6 text-lg text-green-100">
            Create your free account and start buying, selling and discovering
            books.
          </p>

          <div className="mt-10 space-y-3">
            <p>📚 Buy & Sell Books</p>
            <p>🤝 Connect with Readers</p>
            <p>🌍 Save Money & Help Environment</p>
          </div>
        </div>

        {/* Right */}
        <div className="p-8 sm:p-12">

          <h2 className="text-4xl font-bold">Create Account</h2>

          <p className="text-gray-500 mt-2">
            Sign up to get started.
          </p>

          <form onSubmit={handleSignup} className="mt-8 space-y-5">

            {/* Name */}
            <div>
              <label className="block mb-2">Full Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2">Email</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2">Password</label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  className="w-full border rounded-xl px-4 py-3 pr-12"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block mb-2">Confirm Password</label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="w-full border rounded-xl px-4 py-3 pr-12"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-center gap-2">
              <input type="checkbox" required />
              I agree to Terms & Conditions
            </label>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
            >
              Create Account
            </button>
          </form>

          <div className="flex items-center my-6">
            <hr className="flex-1" />
            <span className="mx-3">OR</span>
            <hr className="flex-1" />
          </div>

          {/* <button className="w-full border rounded-xl py-3 flex items-center justify-center gap-3">
            <FaGoogle className="text-red-500" />
            Continue with Google
          </button> */}

          <p className="text-center mt-8">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-600 font-semibold"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Signup;