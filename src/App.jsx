import Navbar   from './components/Navbar';
import Hero     from './components/Hero';
import Services from './components/Services';
import About    from './components/About';
import Projects from './components/Projects';
import Process  from './components/Process';
import CTA      from './components/CTA';
import Footer   from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <About />
        <Projects />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
