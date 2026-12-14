import Header from "@/components/Header";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { articles, categories } from "@/data/neuroscience";
import { notFound } from "next/navigation";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const matching = articles.filter((article) => article.category === category.name);
  const results = matching.length ? matching : articles;
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-5xl px-5 py-12">
        <Link href="/categories" className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"><ArrowLeft className="h-4 w-4" /> All categories</Link>
        <h1 className="mt-6 text-5xl font-bold">{category.name}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{category.description}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {results.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-blue-600">{article.category}</p><h2 className="mt-2 text-xl font-bold">{article.title}</h2><p className="mt-3 text-sm leading-6 text-slate-500">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
