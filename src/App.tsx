import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import FeaturedProjects from './components/FeaturedProjects';
import About from './components/About';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-white font-display antialiased selection:bg-primary selection:text-background-dark">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <FeaturedProjects />
        <About />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

export default App;
