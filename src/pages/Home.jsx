import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import InterviewSetup from "../components/InterviewSetup/InterviewSetup";
import Features from "../components/Features/Features";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Statistics from "../components/Statistics/Statistics";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <InterviewSetup />
        <Features />
        <HowItWorks />
        <Statistics />
      </main>

      <Footer />
    </>
  );
}

export default Home;