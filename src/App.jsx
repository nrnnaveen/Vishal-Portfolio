import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import EducationTimeline from "./components/EducationTimeline";
import FocusAreas from "./components/FocusAreas";
import FeaturedProject from "./components/FeaturedProject";
import FieldExposure from "./components/FieldExposure";
import CertificationsRoles from "./components/CertificationsRoles";
import CareerJourney from "./components/CareerJourney";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-deep font-body">
      <Nav />
      <main>
        <Hero />
        <About />
        <EducationTimeline />
        <FocusAreas />
        <FeaturedProject />
        <FieldExposure />
        <CertificationsRoles />
        <CareerJourney />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
