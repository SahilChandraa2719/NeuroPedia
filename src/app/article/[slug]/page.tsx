import Header from "@/components/Header";
import Link from "next/link";
import { ArrowLeft, Bookmark, ExternalLink, Share2 } from "lucide-react";
import { articles } from "@/data/neuroscience";
import { notFound } from "next/navigation";

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const sections = [
    ["Overview", `${article.title} is an important subject in ${article.category.toLowerCase()}, linking observable structure or function with the broader organization of the nervous system.`],
    ["Structure and organization", "Neuroscientific descriptions distinguish anatomical location, cellular composition and connectivity. These levels are complementary: local circuitry determines how signals are transformed while broader networks support distributed function."],
    ["Function", `${article.description}. Research in humans and model organisms combines behavioural assessment, neuroimaging, electrophysiology and molecular methods to identify mechanisms at different spatial scales.`],
    ["Clinical significance", "Alterations associated with disease can affect symptoms, diagnosis and treatment. Findings should be interpreted in the context of developmental stage, comorbidity and individual variability."],
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-[1280px] px-5 py-8 lg:px-8">
        <Link href="/" className="mb-7 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"><ArrowLeft className="h-4 w-4" /> Back to library</Link>
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,760px)_220px]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-slate-400">Contents</p>
              <nav className="mt-4 space-y-3 text-sm">
                {sections.map(([title]) => <a key={title} href={`#${title.toLowerCase().replaceAll(" ", "-")}`} className="block text-slate-600 hover:text-blue-600 dark:text-slate-300">{title}</a>)}
              </nav>
            </div>
          </aside>
          <article>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-600">{article.category}</p>
            <h1 className="mt-3 text-5xl font-bold tracking-tight text-slate-950 dark:text-white">{article.title}</h1>
            <p className="mt-5 text-xl leading-8 text-slate-600 dark:text-slate-300">{article.excerpt}</p>
            <div className="mt-6 flex items-center gap-3 border-y border-slate-200 py-4 text-sm text-slate-400 dark:border-slate-800">
              <span>Last reviewed · 2026</span><span>·</span><span>{article.readTime}</span>
              <button className="ml-auto rounded-full p-2 hover:bg-slate-100" aria-label="Bookmark article"><Bookmark className="h-4 w-4" /></button>
              <button className="rounded-full p-2 hover:bg-slate-100" aria-label="Share article"><Share2 className="h-4 w-4" /></button>
            </div>
            <div className="prose mt-8 max-w-none">
              {sections.map(([title, text], index) => (
                <section key={title} id={title.toLowerCase().replaceAll(" ", "-")} className="mt-10 scroll-mt-24">
                  <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{title}</h2>
                  <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">{text}</p>
                  {index === 1 && (
                    <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-6 dark:border-blue-900 dark:bg-blue-950/40">
                      <p className="text-sm font-bold text-blue-800 dark:text-blue-300">Key concept</p>
                      <p className="mt-2 leading-7 text-slate-700 dark:text-slate-300">Neural systems are organized across multiple scales, from molecules and synapses to circuits, networks and behaviour.</p>
                    </div>
                  )}
                </section>
              ))}
            </div>
            <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
              <h2 className="text-xl font-bold">References</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-400">
                <li>OpenStax. <i>Anatomy and Physiology 2e</i>. OpenStax; 2022. Open-access textbook.</li>
                <li>Purves D, et al. <i>Neuroscience</i>. 6th ed. Sinauer Associates / Oxford University Press; 2018.</li>
                <li>Kandel ER, et al. <i>Principles of Neural Science</i>. 6th ed. McGraw Hill; 2021.</li>
              </ol>
              <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600">Search primary literature <ExternalLink className="h-4 w-4" /></a>
            </div>
          </article>
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800"><p className="text-xs font-bold uppercase tracking-[.14em] text-slate-400">Related topics</p><div className="mt-4 space-y-3">{articles.filter((a) => a.slug !== slug).slice(0,4).map((a) => <Link key={a.slug} href={`/article/${a.slug}`} className="block text-sm font-semibold text-slate-700 hover:text-blue-600 dark:text-slate-300">{a.title}</Link>)}</div></div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
