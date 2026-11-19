"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";

export default function SignOutButton() {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    if (isSigningOut) {
      return;
    }

    setError("");
    setIsSigningOut(true);

    try {
      await signOut({ callbackUrl: "/login" });
    } catch {
      setError("Не удалось выйти. Попробуйте ещё раз.");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleSignOut}
        disabled={isSigningOut}
        className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100 disabled:cursor-wait disabled:opacity-60"
      >
        {isSigningOut ? "Выходим…" : "Выйти"}
      </button>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
