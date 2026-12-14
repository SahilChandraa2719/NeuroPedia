import Header from "@/components/Header";
import { LockKeyhole } from "lucide-react";

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-md px-5 py-16">
        <form className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><LockKeyhole className="h-5 w-5" /></div>
          <h1 className="mt-5 text-3xl font-bold">Welcome back</h1>
          <label className="mt-7 block text-sm font-bold">Email<input type="email" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-blue-500" placeholder="you@example.com" /></label>
          <label className="mt-4 block text-sm font-bold">Password<input type="password" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-blue-500" /></label>
          <button type="button" className="mt-6 h-12 w-full rounded-xl bg-blue-600 text-sm font-bold text-white hover:bg-blue-700">Sign in</button>
          <p className="mt-5 text-center text-sm text-slate-500">Account features require a configured Supabase project.</p>
        </form>
      </div>
    </main>
  );
}
