import React from "react";
import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";
import Hero from "./components/home/Hero";
import ImpactMetrics from "./components/home/ImpactMetrics";
import Services from "./components/home/Services";
import MissionVision from "./components/home/MissionVision";
import Transformation from "./components/home/transformation";
import Team from "./components/home/Team";
import Testimonials from "./components/home/Testimonials";
import ContactForm from "./components/home/ContactsForm";
import "./index.css";

const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <ImpactMetrics />
      <Services />
      <MissionVision />
      <Transformation />
      <Team />
      <Testimonials />
      <ContactForm />
    </main>
    <Footer />
  </>
);

export default App;
