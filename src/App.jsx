import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';
import About from './pages/About';
import Journal from './pages/Journal';
import Contact from './pages/Contact';
import ConsultationModal from './components/ConsultationModal';
import MaterialModal from './components/MaterialModal';
import LightboxModal from './components/LightboxModal';
import { projectsData } from './data/projects';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedProject, setSelectedProject] = useState(projectsData[0]);
  const [currency, setCurrency] = useState('INR');

  // Modal states
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [isMaterialOpen, setIsMaterialOpen] = useState(false);

  // Lightbox state
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Initialize Lenis Smooth Scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    window.lenis = lenis;

    // Connect Lenis scroll to ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // Live Presentation Keyboard Shortcuts (Keys 1-6 for instant client pitch navigation)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger when user is typing in form inputs
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        return;
      }

      if (e.key === '1') {
        setActivePage('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === '2') {
        setActivePage('portfolio');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === '3') {
        setActivePage('services');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === '4') {
        setActivePage('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === '5') {
        setActivePage('journal');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === '6') {
        setActivePage('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openConsultation = () => setIsConsultationOpen(true);
  const closeConsultation = () => setIsConsultationOpen(false);

  const openMaterialModal = (material) => {
    setSelectedMaterial(material);
    setIsMaterialOpen(true);
  };
  const closeMaterialModal = () => {
    setIsMaterialOpen(false);
    setSelectedMaterial(null);
  };

  const openLightbox = (images, index = 0) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };
  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141413] flex flex-col justify-between selection:bg-[#C5A880] selection:text-[#141413]">
      {/* Top Floating Glass Header */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        openConsultation={openConsultation}
        currency={currency}
        setCurrency={setCurrency}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <Home
            setActivePage={setActivePage}
            setSelectedProject={setSelectedProject}
            openConsultation={openConsultation}
            openMaterialModal={openMaterialModal}
            currency={currency}
          />
        )}

        {activePage === 'portfolio' && (
          <Portfolio
            setActivePage={setActivePage}
            setSelectedProject={setSelectedProject}
          />
        )}

        {activePage === 'project-detail' && (
          <ProjectDetail
            project={selectedProject}
            setActivePage={setActivePage}
            setSelectedProject={setSelectedProject}
            openConsultation={openConsultation}
            openLightbox={openLightbox}
          />
        )}

        {activePage === 'services' && (
          <Services
            currency={currency}
            openConsultation={openConsultation}
          />
        )}

        {activePage === 'about' && (
          <About
            openConsultation={openConsultation}
          />
        )}

        {activePage === 'journal' && (
          <Journal
            openConsultation={openConsultation}
          />
        )}

        {activePage === 'contact' && (
          <Contact
            openConsultation={openConsultation}
          />
        )}
      </main>

      {/* Opulent Footer */}
      <Footer
        setActivePage={setActivePage}
        openConsultation={openConsultation}
      />

      {/* Modals & Portals */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={closeConsultation}
      />

      <MaterialModal
        material={selectedMaterial}
        isOpen={isMaterialOpen}
        onClose={closeMaterialModal}
      />

      <LightboxModal
        images={lightboxImages}
        activeIndex={lightboxIndex}
        isOpen={isLightboxOpen}
        onClose={closeLightbox}
        setActiveIndex={setLightboxIndex}
      />
    </div>
  );
}
