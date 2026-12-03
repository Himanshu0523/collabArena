import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Code, LoaderCircle, ShieldCheck } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export default function LogoutPage() {
  const { logout } = useAuth();

  useEffect(() => {
    void logout("/login");
  }, [logout]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-950 px-4 py-12">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-purple-600/15 blur-3xl" />

      <section className="relative w-full max-w-md rounded-3xl border border-gray-800 bg-gray-900/80 p-8 text-center shadow-2xl shadow-black/30 backdrop-blur-xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
          <Code className="text-white" size={30} />
        </div>

        <div className="mb-4 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-indigo-400/20 bg-indigo-400/10 text-indigo-300">
            <LoaderCircle className="animate-spin" size={24} />
          </div>
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
          CodeCollab Arena
        </p>
        <h1 className="text-2xl font-bold text-white">Signing you out</h1>
        <p className="mt-3 text-sm leading-6 text-gray-400">
          We're securely ending your session and clearing your local sign-in data.
        </p>

        <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-500">
          <ShieldCheck size={15} />
          Your session is being closed
        </div>

        <noscript>
          <p className="mt-6 text-sm text-gray-400">
            JavaScript is required to complete sign out. Return to the sign-in page.
          </p>
        </noscript>

        <Link
          to="/login"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl border border-gray-700 px-4 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:border-indigo-400/50 hover:bg-gray-800 hover:text-white"
        >
          <CheckCircle2 size={16} />
          Go to sign in
        </Link>
      </section>
    </main>
  );
}
