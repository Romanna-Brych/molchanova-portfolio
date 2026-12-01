import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SelectedProjects from "./components/SelectedProjects/SelectedProjects";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <SelectedProjects />
      </main>
    </>
  );
}

export default App;
