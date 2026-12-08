import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SelectedProjects from "./components/SelectedProjects/SelectedProjects";
import Services from "./components/Services/Services";
import Process from "./components/Process/Process";
import About from "./components/About/About";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <SelectedProjects />
        <Services />
        <Process />
        <About />
      </main>
    </>
  );
}

export default App;
