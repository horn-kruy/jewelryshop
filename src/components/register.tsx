"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/app/register/registerAcion";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await registerUser(form);

    if (result.success) {
      setMessage("✅ Registered successfully! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } else {
      setMessage("❌ " + result.error);
    }
  };

  const handleLoginClick = () => {
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-purple-200 via-pink-200 to-red-200">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl">
        <h2 className="mb-4 text-center text-3xl font-bold text-gray-700 animate-pulse">
          Create an Account
        </h2>
        <p className="mb-6 text-center text-gray-500">
          Sign up to start your jewelry shopping experience
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-gray-300 px-5 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-gray-300 px-5 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-xl border border-gray-300 px-5 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-2xl"
          >
            Register
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-500 mb-2">Already have an account?</p>
          <button
            type="button"
            onClick={handleLoginClick}
            className="w-full rounded-xl border border-gray-300 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 hover:scale-105"
          >
            Log in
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

export default Register;
