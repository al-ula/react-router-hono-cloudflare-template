export default function Footer() {
  return (
    <footer className="footer bg-base-300 border-t border-base-200 px-4 md:px-8 py-4 items-center text-xs text-neutral-content">
      <aside className="items-center grid-flow-col">
        <span>Copyright &copy; {new Date().getFullYear()} — All rights reserved</span>
      </aside>
    </footer>
  );
}
