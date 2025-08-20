import { Outlet, useLocation, useNavigate } from "react-router-dom"
import NavBar from "../components/NavBar/NavBar"
import Header from "../components/Header/Header"
import { useEffect, useRef, useState } from "react"
import Footer from "../components/Footer/Footer"


const Root = () => {
   const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", theme ? "dark" : "light");
      if (theme) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [theme]);
  const arrowtop = useRef(null)

  const location = useLocation();

useEffect(() => {
  if (location.pathname === "/" && location.state?.scrollTo) {
    const sectionMap = {
      home: homref,
      about: aboutref,
      education: educationref,
      project: projectref,
      contact: contactref,
    };
    const targetRef = sectionMap[location.state.scrollTo];
    if (targetRef?.current) {
      setTimeout(() => {
        scrollToSection(targetRef);
      }, 100); // تأخير بسيط لضمان تحميل الصفحة
    }
  }
}, [location]);

  const showTop =()=>{
      window.scrollTo({
      top : arrowtop.current.offsetTop +76 ,
      behavior : "smooth"
    })
  }
  const [showButton , setshowButton] = useState(false);

  const homref = useRef(null)
  const aboutref = useRef(null)
  const educationref= useRef(null)
  const projectref= useRef(null)
  const contactref= useRef(null)

  const scrollToSection = (ref)=>{
    window.scrollTo({
      top: ref.current.offsetTop -76 ,
      behavior :"smooth"
    })
  };
  const [activeSection, setActiveSection] = useState(  location.pathname.startsWith("/project/") ? "project" : "home");
  
  useEffect(() => {
  const handleScroll = () => {
    const scrollY = window.scrollY +76;

    if (aboutref.current && homref.current && educationref.current && projectref.current && contactref.current) {
      const homeTop = homref.current.offsetTop;
      const aboutTop = aboutref.current.offsetTop;
      const educationTop = educationref.current.offsetTop;
      const projectTop = projectref.current.offsetTop;
      const contactTop = contactref.current.offsetTop;

      if (scrollY >= 0 && scrollY < aboutTop) {
        setshowButton(false)
        setActiveSection("home");
      } else if (scrollY >= aboutTop && scrollY < educationTop) {
        setActiveSection("about");
        
      } else if(scrollY >= educationTop && scrollY < projectTop){
        setshowButton(true)
        setActiveSection("education");
      }
      else if(scrollY >= projectTop && scrollY < contactTop){
        setActiveSection("project");
      }
      else{
        setActiveSection("contact");
      }
    }
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();
  return () => window.removeEventListener("scroll", handleScroll);
}, []);
  return (
   
    <div className= {`font-display bg-lightMode  ${theme && "dark"} dark:bg-darkMode duration-300 `}>
        <Header>
           <NavBar 
              arrowtop={arrowtop}
              logoo="Marwa"
              items={[
            { content : "Home", id:"home"  , Click: ()=> scrollToSection(homref) } ,
            { content : "About me" ,id:"about" , Click: ()=> scrollToSection(aboutref) } ,
            { content : "Education" ,id:"education" , Click: ()=> scrollToSection(educationref)} ,
            { content : "Projects",id:"project" ,Click: ()=> scrollToSection(projectref)} ,
            { content : "Contact" ,id:"contact" ,Click: ()=> scrollToSection(contactref)} 
            ]}
              theme = {theme}
              setTheme = {setTheme}
              activeSection={activeSection}
        />
        </Header>     

        <Outlet 
         context={{
          theme,
          showButton,
          showTop,
          homref,
          aboutref,
          educationref,
          projectref ,
          contactref
        }}
        />
        <Footer 
        description1 ="@ 2025. All Rights Reserved"
        description2="Develpoment by Marwa"
        
        />
    </div>
  )
}

export default Root
