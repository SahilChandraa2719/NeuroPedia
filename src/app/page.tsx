import Header from "@/components/Header";
import Link from "next/link";
import { ArrowRight, Activity, Brain, FlaskConical, HeartPulse, Microscope, Network, Search, Sparkles } from "lucide-react";
import { articles, categories } from "@/data/neuroscience";

const iconMap = { Brain, FlaskConical, Network, Microscope, Activity, HeartPulse };

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <section className="grain relative overflow-hidden border-b border-slate-100 px-5 py-20 text-center dark:border-slate-800 lg:py-24">
        <div className="absolute left-[10%] top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl dark:bg-blue-950/30" />
        <div className="absolute right-[8%] top-10 h-64 w-64 rounded-full bg-cyan-100/50 blur-3xl dark:bg-cyan-950/20" />
        <div className="relative mx-auto max-w-4xl">
          <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[.16em] text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5" /> Neuroscience, clarified
          </div>
          <h1 className="text-balance text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-[72px] dark:text-white">
            Explore the science of <span className="text-blue-600">mind and brain</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Authoritative, visual and connected knowledge about the nervous system.</p>
          <form action="/search" className="mx-auto mt-8 flex max-w-2xl items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_18px_50px_-18px_rgba(37,99,235,.28)] dark:border-slate-700 dark:bg-slate-900">
            <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
            <input name="q" className="h-12 min-w-0 flex-1 bg-transparent px-3 text-base text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" placeholder="Search topics, structures, conditions..." />
            <button className="h-11 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition hover:bg-blue-700">Search</button>
          </form>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span>Popular:</span>
            {["Hippocampus", "Neuroplasticity", "Dopamine"].map((term) => (
              <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="font-medium text-blue-600 hover:underline">{term}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="mb-8 flex items-end justify-between">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-blue-600">Knowledge library</p><h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Explore by category</h2></div>
          <Link href="/categories" className="hidden items-center gap-2 text-sm font-bold text-blue-600 sm:flex">View all <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap];
            return (
              <Link key={category.slug} href={`/categories/${category.slug}`} className="group rounded-2xl border border-slate-200 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50 dark:border-slate-800 dark:hover:border-blue-900">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950"><Icon className="h-5 w-5" /></div>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">{category.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500 dark:text-slate-400">{category.description}</p>
                <div className="mt-5 flex items-center justify-between text-xs font-semibold text-slate-400"><span>{category.count} articles</span><ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:text-blue-600" /></div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-slate-100 bg-slate-50/70 px-5 py-16 dark:border-slate-800 dark:bg-slate-900/40 lg:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-8 flex items-end justify-between">
            <div><p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-blue-600">Editor&apos;s selection</p><h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Explore featured topics</h2></div>
            <Link href="/categories" className="hidden text-sm font-bold text-blue-600 sm:block">Browse library</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950">
                <div className={`h-44 ${index % 3 === 0 ? "bg-[linear-gradient(135deg,#dbeafe,#eff6ff)]" : index % 3 === 1 ? "bg-[linear-gradient(135deg,#cffafe,#ecfeff)]" : "bg-[linear-gradient(135deg,#ede9fe,#f5f3ff)]"} relative overflow-hidden`}>
                  <div className="absolute -bottom-16 left-1/2 h-44 w-44 -translate-x-1/2 rounded-[46%_54%_58%_42%] border border-blue-300/60 bg-blue-400/10 shadow-[inset_-20px_-10px_30px_rgba(37,99,235,.12)] transition duration-500 group-hover:scale-105" />
                  <Brain className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 text-blue-500/70" strokeWidth={1.2} />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[.12em] text-blue-600">{article.category}</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">{article.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{article.excerpt}</p>
                  <div className="mt-5 text-xs font-semibold text-slate-400">{article.readTime}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-10 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8 dark:text-slate-400">
        <div className="font-bold text-slate-800 dark:text-slate-200">NeuroPedia</div>
        <div className="flex gap-6"><Link href="/about">About</Link><Link href="/research">Research</Link><Link href="/contact">Contact</Link></div>
      </footer>
    </main>
  );
}
