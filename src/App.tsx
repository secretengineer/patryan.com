import Gallery from "./site/gallery"
import Services from "./site/services"
import Home from "./site/home"

const routes = {
  "/": Home,
  "/gallery": Gallery,
  "/services": Services,
} as const

export default function App() {
  const path = (window.location.pathname.replace(/\/+$/, "") || "/") as keyof typeof routes
  const Page = Object.hasOwn(routes, path) ? routes[path] : undefined

  if (Page) return <Page />

  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col items-start justify-center gap-4 p-8 text-[#1d231c]">
      <h1 className="text-3xl">Page not found</h1>
      <a href="/" className="inline-flex min-h-11 items-center underline">Return home</a>
    </main>
  )
}
