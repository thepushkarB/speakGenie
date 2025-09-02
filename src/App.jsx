import { useState } from 'react';
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import Programs from "./components/Programs.jsx";
import Pricing from "./components/Pricing.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
import TrialForm from "./components/TrialForm.jsx";

function App() {

  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="font-sans bg-neutral-50 text-gray-800"> 
      <Navbar onStartTrial={() => setIsFormOpen(true)} />
      <Hero onStartTrial={() => setIsFormOpen(true)} />
      <Features />
      <Programs />
      <Pricing onStartTrial={() => setIsFormOpen(true)} />
      <Testimonials />
      <FAQ />
      <Footer />
      {isFormOpen && <TrialForm onClose={() => setIsFormOpen(false)} />}
    </div>
  )
}

export default App;
