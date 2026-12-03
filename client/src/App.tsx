import Nav from "./components/Nav";
import Work from "./components/Work";
import { About, Hero, Logos, Process, Services, Skills } from "./components/Sections";
import Contact, { Footer } from "./components/Contact";
import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <div className="min-h-screen bg-ink pb-20 text-white">
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        <Skills />
        <Logos />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
