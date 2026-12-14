import Header from "@/components/Header";
import BrainViewer from "@/components/BrainViewer";

export default function AtlasPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Header />
      <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-5 py-10 lg:grid-cols-[300px_1fr] lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-400">Interactive atlas</p>
          <h1 className="mt-3 text-5xl font-bold">Human brain</h1>
          <p className="mt-5 leading-7 text-slate-300">Explore major brain regions in an interactive, three-dimensional view.</p>
          <div className="mt-8 space-y-2">
            {["Frontal lobe", "Parietal lobe", "Temporal lobe", "Occipital lobe", "Cerebellum"].map((region, i) => (
              <button key={region} className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm ${i === 0 ? "border-blue-500/60 bg-blue-500/10" : "border-slate-800 hover:border-slate-700"}`}>
                <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />{region}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[520px] rounded-3xl border border-slate-800 bg-[radial-gradient(circle_at_center,#172554,#020617)]"><BrainViewer /></div>
      </div>
    </main>
  );
}
