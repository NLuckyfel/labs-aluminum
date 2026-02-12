import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import FeaturedProjects from './components/FeaturedProjects';
import About from './components/About';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import WorkOverview from './components/WorkOverview';
import StatusWidget from './components/StatusWidget';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'overview'>('home');

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-white font-display antialiased selection:bg-primary selection:text-background-dark">
      <Navbar onNavigateToOverview={() => setCurrentView('overview')} />
      <main>
        {currentView === 'home' ? (
          <>
            <Hero />
            <StatusWidget />
            <Services />
            <FeaturedProjects />
            <About />
            <CallToAction />
          </>
        ) : (
          <WorkOverview onBack={() => setCurrentView('home')} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
