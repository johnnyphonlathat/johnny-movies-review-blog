import  HeroSection  from "./components/HeroSection";
import  NavBar  from "./components/Navbar";
import { Footer } from "./components/Footer";
import ArticleSection from "./components/ArticleSection";
import BlogPostPage, { NotFoundPage } from "./components/BlogPostPage";
import { Toaster } from "sonner";

function getRoute(pathname) {
  const postMatch = pathname.match(/^\/posts\/(\d+)\/?$/);

  if (postMatch) {
    return { type: "post", id: postMatch[1] };
  }

  return pathname === "/" ? { type: "home" } : { type: "not-found" };
}

function App() {
  const route = getRoute(window.location.pathname);

  return (
    <div className="relative isolate min-h-screen">
      <div aria-hidden="true" className="cinematic-backdrop">
        <div className="cinematic-backdrop__city" />
        <div className="cinematic-backdrop__energy cinematic-backdrop__energy--gold" />
        <div className="cinematic-backdrop__energy cinematic-backdrop__energy--blue" />
      </div>
      <div className="relative z-10">
        <NavBar />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {route.type === "home" && (
            <>
              <HeroSection />
              <ArticleSection />
            </>
          )}
          {route.type === "post" && <BlogPostPage postId={route.id} />}
          {route.type === "not-found" && <NotFoundPage />}
        </main>
        <Footer />
      </div>
      <Toaster theme="dark" position="top-right" richColors />
    </div>
  );
}
export default App;
