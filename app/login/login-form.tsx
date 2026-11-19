"use client";

import { useState, type SubmitEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const formData = new FormData(event.currentTarget);

    setError("");
    setIsSubmitting(true);

    try {
      const result = await signIn("credentials", {
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        redirect: false,
        callbackUrl: "/",
      });

      if (!result) {
        setError("Не удалось выполнить вход. Попробуйте ещё раз.");
        return;
      }

      if (result.error) {
        setError(
          result.error === "CredentialsSignin"
            ? "Неверный email или пароль."
            : "Не удалось выполнить вход. Попробуйте позже.",
        );
        return;
      }

      if (!result.ok) {
        setError("Не удалось выполнить вход. Попробуйте позже.");
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setError("Не удалось выполнить вход. Проверьте соединение и повторите.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-busy={isSubmitting}
    >
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          disabled={isSubmitting}
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600 disabled:bg-slate-100"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium"
        >
          Пароль
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={isSubmitting}
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600 disabled:bg-slate-100"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-800 disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting ? "Входим…" : "Войти"}
      </button>
    </form>
  );
}
