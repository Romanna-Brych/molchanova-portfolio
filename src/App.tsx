import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SelectedProjects from "./components/SelectedProjects/SelectedProjects";
import Services from "./components/Services/Services";
import Process from "./components/Process/Process";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <SelectedProjects />
        <Services />
        <Process />
      </main>
    </>
  );
}

export default App;
