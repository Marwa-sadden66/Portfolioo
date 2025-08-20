
import Hero from '../components/Hero/Hero'
import { useOutletContext } from "react-router-dom";
import About from '../components/About/About';
import Education from '../components/Education/Education';
import Contact from '../components/Contact/Contact';
import Projjects from '../components/Projjects/Projjects';
import { ProjectData } from '../components/ProjectData/ProjectData';
import Contact1 from '../components/Contact1/Contact1';
const Home = () => {
  const { theme, showButton, showTop, homref, aboutref, educationref ,projectref ,contactref} = useOutletContext();
    const scrollToContact1 = () => {
    contactref.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
       <Hero
           homref={homref}
            profile={{src :"/Portfolioo/assets/images/profile.png" ,alt :"hello logo"}}
            line1={{src :"/Portfolioo/assets/images/line1.png" ,alt :"hello line1"}}
            line2={{src :"/Portfolioo/assets/images/line2.png" ,alt :"hello line2"}}
            title="HEY! "
            subtitle="I’m Marwa, Frontend Developer"
            description="Agency-quality Webflow websites with the personal touch of a freelancer."
            btn="Download Cv"
            />
             <About
        theme={theme}
        
         imgg={{src :"/Portfolioo/assets/images/icons.png" , alt:"hello icons"}}
         imgg2={{src :"/Portfolioo/assets/images/iconsdark.png" , alt:"hello iconsdark"}}
         title="About Me "
         title2="HTML5"
         title3="CSS3"
         title4="Javascript"
         title5="React"
         description="I'm a frontend developer passionate about building responsive, user-friendly interfaces using React,Html,Css and JavaScript, always focused on clean code and smooth user experiences."
          aboutref={aboutref}
         />
          <Education 
         showButton={showButton}
         showTop={showTop}
         educationref={educationref}
         titll3="Education and Experience" 
         title1="Education & Experience"
         tit="Experince Designer"
         decription="Designed intuitive user journeys using tools like Figma, translating user needs into clean, accessible, and engaging digital experiences."
         tit1="Frontend Developer"
         decription1="Built and maintained responsive user interfaces using React and Tailwind CSS, with a strong focus on performance and user experience across devices"
         circaldark={{src:"/Portfolioo/assets/images/circaldark.png"}}
         circallight={{src:"/Portfolio/assets/images/circallight.png"}}
         theme={theme}
         />
         <Contact 
         title="Try me out, risk free!"
         description="If you’re not happy with the design after the first draft,I’ll refund your deposit,"
        subtit="no questions asked"
         btn="Contact"
         onClick={scrollToContact1}
         />
         <Projjects
         projectref={projectref}
         h3="Portfolio"
         h1="My Creative Works Latest"
         subh1=" Projects"
         btn="View Github "
         ProjectData =  {ProjectData}
         isSlider = {false}
         />
         <Contact1 
         contactref={contactref}
          h2contact="Contact"
         h1contact="Let’s Discuss Your "
         subh1contact=" Project"
         />
    </div>
  )
}

export default Home
