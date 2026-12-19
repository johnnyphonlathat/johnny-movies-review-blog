import  HeroSection  from "./components/HeroSection";
import  NavBar  from "./components/Navbar";
import { Footer } from "./components/Footer";
import ArticleSection from "./components/ArticleSection";

function App() {
  return (
    <div className="relative isolate min-h-screen">
      <div aria-hidden="true" className="cinematic-backdrop">
        <div className="cinematic-backdrop__city" />
        <div className="cinematic-backdrop__energy cinematic-backdrop__energy--gold" />
        <div className="cinematic-backdrop__energy cinematic-backdrop__energy--blue" />
      </div>
      <div className="relative z-10">
        <NavBar />
        <HeroSection />
        <ArticleSection />
        <Footer />
      </div>
    </div>
  );
}
export default App;
