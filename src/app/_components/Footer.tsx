export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-zinc-500 sm:flex-row">
        <p>Building. Learning. Improving.</p>
        <p>© {new Date().getFullYear()} Suzan Chandra</p>
      </div>
    </footer>
  );
}
