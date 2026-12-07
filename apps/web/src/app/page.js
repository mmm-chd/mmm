import WorkStateBridge from "./work-state-bridge";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f5f5ed] text-[#344536]">
      <WorkStateBridge />

      <section className="text-center">
        <h1 className="text-4xl font-semibold">Terrarium</h1>

        <p className="mt-3 text-[#71816e]">
          Your Productivity Companion, Right Where You Work.
        </p>

        <p className="mt-6 text-sm">
          Web application is ready.
        </p>
      </section>
    </main>
  );
}
