import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SelectedProjects from "./components/SelectedProjects/SelectedProjects";
import Services from "./components/Services/Services";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <SelectedProjects />
        <Services />
      </main>
    </>
  );
}

export default App;
