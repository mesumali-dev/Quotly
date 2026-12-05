"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/app/actions/auth";

// <======< Login Form Logic & State >======>
export function useLoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // <======< Form Submit Handler >======>
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    setLoading(true);
    setError("");

    try {
      const res = await loginAction(formData);
      if (res.success) {
        router.push("/Dashboard");
      } else {
        setError(res.error || "Invalid username or password.");
        setTimeout(() => {
          setError("");
        }, 4000);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleRememberMe = () => {
    setRememberMe((prev) => !prev);
  };

  return {
    showPassword,
    rememberMe,
    error,
    loading,
    handleSubmit,
    togglePasswordVisibility,
    toggleRememberMe,
  };
}
