import Header from "@/components/Header";
import Link from "next/link";
import { Bookmark } from "lucide-react";

export default function BookmarksPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-4xl px-5 py-16 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-blue-600"><Bookmark className="h-6 w-6" /></div>
        <h1 className="mt-5 text-4xl font-bold">Your bookmarks</h1>
        <p className="mt-3 text-slate-500">Sign in to save articles and build a personal neuroscience library.</p>
        <Link href="/sign-in" className="mt-6 inline-flex h-11 items-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white">Sign in</Link>
      </div>
    </main>
  );
}
