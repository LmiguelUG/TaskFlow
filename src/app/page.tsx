export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <section className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Gestión personal de tareas
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          TaskFlow
        </h1>
        <p className="mt-5 text-lg text-slate-600">
          Organiza tus tareas de forma simple.
        </p>
      </section>
    </main>
  );
}
