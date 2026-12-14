import Header from "@/components/Header";
import { ExternalLink, Search } from "lucide-react";

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-5xl px-5 py-14">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">Literature</p>
        <h1 className="mt-3 text-5xl font-bold">Research explorer</h1>
        <form action="https://pubmed.ncbi.nlm.nih.gov/" method="get" target="_blank" className="mt-8 flex rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <Search className="ml-3 h-5 w-5 self-center text-slate-400" /><input name="term" className="h-12 flex-1 bg-transparent px-3 outline-none" placeholder="Search PubMed neuroscience literature" /><button className="rounded-xl bg-blue-600 px-6 text-sm font-bold text-white">Search</button>
        </form>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {["Neural circuits and behaviour", "Neurodegenerative disease", "Synaptic plasticity"].map((topic) => (
            <a key={topic} href={`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(topic)}`} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-blue-600">PubMed</p><h2 className="mt-2 text-lg font-bold">{topic}</h2><span className="mt-5 flex items-center gap-2 text-sm font-semibold text-slate-500">Open search <ExternalLink className="h-4 w-4" /></span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
