import React from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { ReactLenis } from 'lenis/react';

import { CustomCursor } from '@/components/CustomCursor';
import { Preloader } from '@/components/Preloader';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Hero3DScene } from '@/components/Hero3DScene';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Services } from '@/components/Services';
import { Certifications } from '@/components/Certifications';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

// Background noise texture
const NoiseOverlay = () => (
  <div 
    className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
    }}
  />
);

// Floating gradient background blobs
const BackgroundBlobs = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] mix-blend-screen animate-[pulse_8s_ease-in-out_infinite]" />
    <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] rounded-full bg-secondary/10 blur-[120px] mix-blend-screen animate-[pulse_10s_ease-in-out_infinite_reverse]" />
    <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[30%] rounded-full bg-highlight/10 blur-[120px] mix-blend-screen animate-[pulse_12s_ease-in-out_infinite]" />
  </div>
);

function Home() {
  return (
    <div className="relative selection:bg-primary/30 selection:text-white">
      <CustomCursor />
      <Preloader />
      <ScrollProgress />
      <NoiseOverlay />
      <BackgroundBlobs />
      
      <Navbar />
      
      <main className="relative">
        <Hero3DScene />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Certifications />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={() => (
        <div className="min-h-screen flex items-center justify-center bg-background text-white">
          <div className="text-center">
            <h1 className="text-6xl font-display font-bold mb-4">404</h1>
            <p className="text-white/60 mb-8">Page not found</p>
            <a href="/" className="px-6 py-3 bg-primary rounded-full text-white font-medium hover:bg-primary/80 transition-colors">
              Return Home
            </a>
          </div>
        </div>
      )} />
    </Switch>
  );
}

function App() {
  React.useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
    </ReactLenis>
  );
}

export default App;
