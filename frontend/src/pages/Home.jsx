import Navbar from "../home/components/Navbar";
import HeroSection from "../home/components/HeroSection";
import StatsStrip from "../home/components/StatsStrip";
import ModulesSection from "../home/components/ModulesSection";
import LearningPath from "../home/components/LearningPath";
import WhyOSQuest from "../home/components/WhyOSQuest";
import Testimonials from "../home/components/Testimonials";
import Footer from "../home/components/Footer";
import CursorGlow from "../home/components/CursorGlow";
function Home() {

  return (

    <div className="bg-[#020617] min-h-screen text-white overflow-x-hidden">

      <Navbar />
      <CursorGlow />

      <HeroSection />

      <StatsStrip />

      <ModulesSection />

      <LearningPath />

      <WhyOSQuest />

      <Testimonials />
       <Footer />



       {/* BACKGROUND GRID */}

<div className="
absolute
inset-0
opacity-[0.04]
pointer-events-none
"
style={{
  backgroundImage: `
    linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
  `,
  backgroundSize: "80px 80px",
}}
></div>

{/* TOP GLOW */}

<div className="
absolute
top-[-200px]
left-[-200px]
w-[500px]
h-[500px]
bg-cyan-500/20
rounded-full
blur-3xl
"></div>

{/* BOTTOM GLOW */}

<div className="
absolute
bottom-[-200px]
right-[-200px]
w-[500px]
h-[500px]
bg-purple-500/20
rounded-full
blur-3xl
"></div>

    </div>

    
  );
}

export default Home;