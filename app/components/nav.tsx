export default function Nav({
  title,
}: {
  title: string;
}) {
  return (
    <nav className="navbar bg-base-300 border-b border-base-200 min-h-[52px] px-4 md:px-8">
      <div className="navbar-start">
        <a
          href="/"
          className="btn btn-ghost font-bold text-base-content no-underline gap-2 px-2"
        >
          <span className="text-accent text-xl font-bold">~</span>
          {title}
        </a>
      </div>
    </nav>
  );
}
