import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "My App" },
    { name: "description", content: "Welcome to My App" },
  ];
}

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center flex-grow px-4 py-16">
      <h1 className="text-4xl font-extrabold tracking-tight text-base-content mb-4">
        Hello World
      </h1>
      <p className="text-neutral-content text-sm">
        React Router + Hono + Cloudflare Workers
      </p>
    </main>
  );
}
