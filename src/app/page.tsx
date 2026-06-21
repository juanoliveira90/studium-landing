import Arguments from "./components/arguments";
import Hero from "./components/hero"
import TopBar from "./components/topBar";
import InShort from "./components/inShort";

export default function Home() {
  return (
    <div>
      <TopBar />
      <Hero />
      <hr className="my-16 border-[#e7d2b0] shadow-sm"/>
      
      <section id="features">
        <Arguments />
      </section>
      <hr className="my-8 border-[#e7d2b0] shadow-sm"/>

      <InShort />
    </div>
  );
}
