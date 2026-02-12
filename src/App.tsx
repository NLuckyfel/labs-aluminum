import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Process from './components/Process';
import FeaturedProjects from './components/FeaturedProjects';
import Services from './components/Services';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-white font-display antialiased selection:bg-primary selection:text-background-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Process />
        <FeaturedProjects />
        <Services />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

export default App;
