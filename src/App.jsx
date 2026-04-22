import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import Marquee     from './components/Marquee';
import Services    from './components/Services';
import About       from './components/About';
import Testimonials from './components/Testimonials';
import Projects    from './components/Projects';
import Process     from './components/Process';
import CTA         from './components/CTA';
import Footer      from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      {/*<Marquee />*/}
      <Services />
      <About />
      <Testimonials />
      <Projects />
      <Process />
      <CTA />
      <Footer />
    </>
  );
}
