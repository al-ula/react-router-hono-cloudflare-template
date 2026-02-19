import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import Nav from "./components/nav";
import Footer from "./components/footer";
import appCss from "./app.css?url";

export const links: Route.LinksFunction = () => [
  { rel: "preload", as: "style", href: appCss },
  { rel: "stylesheet", href: appCss },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="flex flex-col h-screen">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <Nav title="My App"/>
      <div className="flex flex-col h-full overflow-y-auto">
        <div className="flex-grow">
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <>
      <Nav title="My App"/>
      <main className="flex-grow mx-auto p-4 pt-16 container">
        <h1>{message}</h1>
        <p>{details}</p>
        {stack && (
          <pre className="p-4 w-full overflow-x-auto">
            <code>{stack}</code>
          </pre>
        )}
      </main>
      <Footer />
    </>
  );
}
