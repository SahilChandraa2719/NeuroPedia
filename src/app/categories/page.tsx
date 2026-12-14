import Header from "@/components/Header";
import Link from "next/link";
import { ArrowRight, Activity, Brain, FlaskConical, HeartPulse, Microscope, Network } from "lucide-react";
import { categories } from "@/data/neuroscience";

const iconMap = { Brain, FlaskConical, Network, Microscope, Activity, HeartPulse };

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">Library</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">All categories</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">Browse neuroscience knowledge by discipline and research area.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap];
            return (
              <Link key={category.slug} href={`/categories/${category.slug}`} className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl dark:border-slate-800">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950"><Icon className="h-6 w-6" /></div>
                <h2 className="mt-5 text-xl font-bold">{category.name}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{category.description}</p>
                <div className="mt-6 flex items-center justify-between text-sm font-bold text-slate-400"><span>{category.count} articles</span><ArrowRight className="h-4 w-4 text-blue-600" /></div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
