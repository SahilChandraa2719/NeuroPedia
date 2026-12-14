import Header from "@/components/Header";
import Link from "next/link";
import { Search } from "lucide-react";
import { articles } from "@/data/neuroscience";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = query ? articles.filter((a) => `${a.title} ${a.category} ${a.description} ${a.excerpt}`.toLowerCase().includes(query.toLowerCase())) : articles;
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-5xl px-5 py-12">
        <form className="flex items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <Search className="ml-3 h-5 w-5 text-slate-400" />
          <input name="q" defaultValue={query} className="h-12 flex-1 bg-transparent px-3 outline-none" placeholder="Search NeuroPedia" />
          <button className="h-11 rounded-xl bg-blue-600 px-6 text-sm font-bold text-white">Search</button>
        </form>
        <p className="mt-8 text-sm text-slate-500">{query ? `${results.length} result${results.length === 1 ? "" : "s"} for “${query}”` : "Suggested articles"}</p>
        <div className="mt-4 space-y-4">
          {results.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="block rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold uppercase tracking-[.12em] text-blue-600">{article.category}</p><h2 className="mt-2 text-xl font-bold">{article.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{article.excerpt}</p>
            </Link>
          ))}
          {results.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No matching topics found. Try a structure, neurotransmitter or disorder.</div>}
        </div>
      </div>
    </main>
  );
}
