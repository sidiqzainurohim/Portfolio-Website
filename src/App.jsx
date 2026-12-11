import Navbar from "./components/Header/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="px-6 sm:px-15 lg:px-30">
        <Hero />
        <About />
        <Project />
        <Contact />
      </div>
      <Footer />
    </>
  );
};

export default App;
