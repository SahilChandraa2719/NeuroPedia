import Header from "@/components/Header";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <div className="mx-auto max-w-xl px-5 py-16">
        <h1 className="text-4xl font-bold">Contact</h1>
        <p className="mt-4 text-slate-600">Share editorial feedback or suggest a topic for review.</p>
        <form className="mt-8 space-y-4">
          <input className="h-12 w-full rounded-xl border border-slate-200 px-4" placeholder="Email" />
          <textarea className="min-h-32 w-full rounded-xl border border-slate-200 p-4" placeholder="Message" />
          <button type="button" className="h-12 rounded-xl bg-blue-600 px-6 text-sm font-bold text-white">Send message</button>
        </form>
      </div>
    </main>
  );
}
