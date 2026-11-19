import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <section className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-8">
        <h1 className="text-2xl font-semibold">Вход</h1>
        <p className="mt-2 mb-6 text-sm text-slate-600">
          Введите email и пароль для доступа к приложению.
        </p>

        <LoginForm />
      </section>
    </main>
  );
}
