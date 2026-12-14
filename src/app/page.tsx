export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-4 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Hollin</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        This site is being rebuilt by a software factory: agents pick up GitHub
        issues, write the code, and review each other&apos;s pull requests.
      </p>
      <a
        className="font-medium underline underline-offset-4"
        href="https://github.com/Hollin-A/portfolio"
      >
        Watch it happen on GitHub
      </a>
    </main>
  );
}
