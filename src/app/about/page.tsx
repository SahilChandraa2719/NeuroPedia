import Header from "@/components/Header";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">About</p>
        <h1 className="mt-3 text-5xl font-bold">A clearer map of the nervous system</h1>
        <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">NeuroPedia is a modern neuroscience knowledge platform designed to connect concepts, anatomy and research. The library combines accessible explanations with pathways into primary scientific literature.</p>
      </div>
    </main>
  );
}
