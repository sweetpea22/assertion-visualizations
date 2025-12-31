export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-900">
      <main className="flex flex-col items-center gap-8">
        <h1 className="text-2xl font-medium tracking-tight text-zinc-100">
          Brightness
        </h1>
        <IOSSlider />
      </main>
    </div>
  );
}
