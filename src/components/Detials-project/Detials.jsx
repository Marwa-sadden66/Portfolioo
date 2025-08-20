import { NavLink, useNavigate, useParams } from "react-router-dom";
import { ProjectData } from "../ProjectData/ProjectData";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { BsArrowsFullscreen } from "react-icons/bs";
import { useEffect, useRef, useState } from "react";
import Projjects from "../Projjects/Projjects";


const Detials = () => {
   const { id } = useParams();
  const project = ProjectData.find((p) => p.id === id);
   const imageRef = useRef(null);
   const [activeSlide , setActiveSlide] = useState(0)

const [startIndex, setStartIndex] = useState(0);
const [itemsPerPage , setItemsPerPage] = useState(3);
useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 1024) {
        setItemsPerPage(1); 
      } else {
        setItemsPerPage(3);
      }
    };
    updateItemsPerPage(); 
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

const totalSlides = Math.ceil(ProjectData.length / itemsPerPage);
const hasNext = activeSlide < totalSlides - 1;
const hasPrev = activeSlide > 0;
const handleNext = () => {
  setActiveSlide(prev => Math.min(prev + 1, totalSlides - 1));
};

const handlePrev = () => {
  setActiveSlide(prev => Math.max(prev - 1, 0));
};

const visibleProjects = ProjectData.slice(startIndex, startIndex + itemsPerPage);

   const handleFullscreen = () => {
    if (imageRef.current.requestFullscreen) {
      imageRef.current.requestFullscreen();
    } 
  };

  if (!project) 
    return <div className="p-10 text-red-500">Project not found</div>;
  return (
    <>
    <div className="min-h-full w-full lg:flex justify-between lg:px-[70px] px-5 lg:pt-[200px] pt-[100px] lg:pb-[150px] pb-[100px] ">
      <div className="lg:w-[48%] w-full relative cursor-pointer">
        <img src={project.img} alt="project" className="w-screen h-full object-cover rounded-lg fullscreen-img" ref={imageRef}/>
        <div className="absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 flex justify-center items-center rounded-lg ">
          <button><img src="/Portfolioo/assets/images/Fullscreen.svg" onClick={handleFullscreen} className="cursor-pointer"/></button>
          <button><img src="/Portfolioo/assets/images/circalarrow.svg"  onClick={() => window.open(project.projectlink, '_blank')} className="cursor-pointer" /></button>
        </div>
      </div>
      <div className="right lg:w-[48%] lg:mt-0 mt-10 w-full flex flex-col justify-between gap-2.5 ">
        <div className="flex justify-between ">
          <h1 className="font-semibold text-[28px] text-darkMode dark:text-hover">{project.title}</h1>
          <img src={project.bghero} alt="hello" className="w-[35px] h-[35px] transition duration-150 ease-in-out cursor-pointer" onClick={() => window.open(project.projectlink, '_blank')}/>
        </div>
        <p className="font-medium text-sm text-colordate ">{project.date}</p>
        <p className="font-medium text-lg text-darkMode dark:text-lightMode">{project.description2}</p>
        <p className="font-medium text-lg text-darkMode dark:text-hover">Basic Languages : <span className="font-normal  text-darkMode dark:text-lightMode">{project.Basic_Languages}</span></p>
        <p className="font-medium text-lg text-darkMode dark:text-hover">Framework : <span className="font-normal  text-darkMode dark:text-lightMode">{project.Framework}</span></p>
        <p className="font-medium text-lg text-darkMode dark:text-hover">Libraries : <span className="font-normal  text-darkMode dark:text-lightMode">{project.Libraries}</span></p>
        <button
            className="font-medium text-sm  text-lightMode w-[163px] h-[50px] bg-hover hover:bg-sky-700 rounded-md px-6 cursor-pointer"  onClick={() => window.open(project.repolink, '_blank')}>{project.btn}
            </button>
      </div>
    </div>
    <div className=" flex items-center justify-center w-full">
        <div className=" linedash flex items-center justify-center border-t  border-dashed border-darkMode dark:border-lightMode  grow-[1]"></div>
        <div className=" Outer  absolute  flex items-center justify-center border-1 border-darkMode dark:border-bgcircal bg-lightMode rounded-full w-[22px] h-[22px]">
        <div className="inner flex items-center justify-center absolute border-1 border-darkMode dark:border-bgcircal bg-lightMode rounded-full w-[15px] h-[15px] ">
          <div className="inerrinerr absolute border-2 border-darkMode bg-darkMode  rounded-full w-[4px] h-[4px]"></div>
        </div>
        </div>
    </div>
    <div className="slides  pt-[80px]  transition-transform duration-700 ease-in-out">
       <Projjects 
       h3="Portfolio"
        h1="My Creative Works Latest"
        subh1=" Projects"
        ProjectData =  {ProjectData}
        handleNext={handleNext}
        handlePrev={handlePrev}
        activeSlide={activeSlide}
        hasNext ={hasNext}
        hasPrev={hasPrev}
        itemsPerPage={itemsPerPage}
       />
    </div>
    </>
  )
}





export default Detials
 

