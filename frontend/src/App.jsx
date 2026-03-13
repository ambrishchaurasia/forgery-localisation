import Navbar from "./components/Navbar";
 import HeroSection from "./components/HeroSection";
 import UploadDetection from "./components/UploadDetection";
 import HowItWorks from "./components/HowItWorks";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import ResultViewer from "./components/ResultViewer";


const App = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <UploadDetection />
      <ResultViewer />
      <HowItWorks />
      <FAQ />
      <Footer />
    </>
  );
};

export default App;