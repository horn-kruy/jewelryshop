"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/app/login/loginAction";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await loginUser(form);

    if (result.success) {
      localStorage.setItem("user", JSON.stringify(result.user));
      setMessage("✅ Logged in successfully! Redirecting...");
      setTimeout(() => {
        router.push("/");
      }, 1000);
    } else {
      setMessage("❌ " + result.error);
    }
  };

  const handleRegisterClick = () => {
    router.push("/register");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-blue-200 to-purple-200">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl">
        <h2 className="mb-6 text-center text-3xl font-bold text-gray-700 animate-pulse">
          Welcome Back!
        </h2>
        <p className="mb-6 text-center text-gray-500">
          Sign in to continue to your account
        </p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-3.5 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-gray-300 px-12 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
          </div>
          <div className="relative">
            <FaLock className="absolute left-4 top-3.5 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-xl border border-gray-300 px-12 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-2xl"
          >
            Login
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-gray-500 mb-2">Don't have an account?</p>
          <button
            type="button"
            onClick={handleRegisterClick}
            className="w-full rounded-xl border border-gray-300 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 hover:scale-105"
          >
            Register
          </button>
        </div>
        {message && (
          <p
            className={`mt-4 text-center text-sm ${
              message.startsWith("✅") ? "text-green-500" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
