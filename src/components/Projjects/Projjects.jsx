
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { MdArrowOutward } from "react-icons/md";
import { NavLink } from "react-router-dom";



const Projjects = ({
  h3, h1, subh1, btn,
  ProjectData,
  handleNext, handlePrev,
  activeSlide,
  projectref,
  isSlider = true,
  itemsPerPage = 3,
  hasNext = false,
  hasPrev = false
  
}) => {
   const totalSlides = Math.ceil(ProjectData.length / itemsPerPage);
    const translateXValue = (activeSlide * 100) / totalSlides;
   
  return (
    <div id="project" className="lg:px-[70px] px-5 pb-[94px]">
      <div className="flex justify-between items-end" ref={projectref}>
        <div className="title max-w-[400px]">
          <h3 className="font-medium text-xl text-hover">{h3}</h3>
          <h1 className="lg:font-semibold font-medium lg:text-[40px] text-2xl text-darkMode dark:text-lightMode">
            {h1}<span className="text-hover">{subh1}</span>
          </h1>
        </div>

        {btn ? (
          <button
            onClick={() => window.open('https://github.com/Marwa-sadden66', '_blank')}
            className="font-medium text-sm text-lightMode w-[163px] h-[50px] bg-hover hover:bg-sky-700 rounded-md px-6 flex justify-between items-center cursor-pointer transition"
          >
            {btn}
            <MdArrowOutward className="text-lightMode" />
          </button>
        ) : (
          <div className="moves flex gap-[8px]">
            <div
              onClick={hasPrev ? handlePrev : null}
              className={`rounded-full w-[35px] h-[35px] border-[1px] border-hover flex justify-center items-center transition 
                ${hasPrev ? "hover:bg-hover cursor-pointer" : "opacity-30 cursor-not-allowed"} `}
            >
              <IoIosArrowBack className="text-colordate hover:text-lightMode" />
            </div>
            <div
              onClick={hasNext ? handleNext : null}
              className={`rounded-full w-[35px] h-[35px] border-[1px] border-hover flex justify-center items-center transition 
                ${hasNext ? "hover:bg-hover cursor-pointer" : "opacity-30 cursor-not-allowed"} `}
            >
              <IoIosArrowForward className="text-colordate hover:text-lightMode" />
            </div>
          </div>
        )}
      </div>
     {isSlider ? (
  <div className="overflow-hidden w-full pt-[58px]">
        <div
          className="flex transition-transform duration-700 ease-in-out"
           style={{
    width: `${(ProjectData.length / itemsPerPage) * 100}%`,
    transform: `translateX(-${activeSlide * (100 / (ProjectData.length / itemsPerPage))}%)`,
  }}
        >

          {Array.from(
          { length: totalSlides },
            (_, slideIndex) => (
              <div
                key={slideIndex}
                className="min-w-full lg:flex justify-between  gap-6"
                style={{minWidth :`${100 / totalSlides}%` , gap :'24px'}}
              >
                {ProjectData
                  .slice(
                    slideIndex * itemsPerPage,
                    slideIndex * itemsPerPage + itemsPerPage
                  )
                  .map((card, index) => (
                    <div
                      key={index}
                      className="w-full lg:w-[31%] box-border pb-9 shrink-0"
                    >
                      <img
                        src={card.img}
                        alt="img"
                        className=" w-full flex-shrink-0 h-[215px] rounded-lg cursor-pointer object-cover"
                        onClick={() => window.open(card.projectlink, "_blank")}
/>
                      <h2 className="font-semibold text-[22px] text-darkMode dark:text-lightMode pt-8 pb-3">
                        {card.title}
                      </h2>
                      <li className="text-darkMode dark:text-lightMode font-normal cursor-pointer list-none flex justify-between items-center">
                        <NavLink to={`/project/${card.id}`}>
                          {card.description}
                        </NavLink>
                        <img
                          src="/Portfolioo/assets/images/Icon.svg"
                          alt="icon"
                          className="cursor-pointer"
                          onClick={() => window.open(card.projectlink, "_blank")}
                        />
                      </li>
                    </div>
                  ))}
              </div>
            )
          )}
        </div>
      </div>
) : (
  <div className="grid lg:grid-cols-3 gap-[58px] pt-[58px]">
    {ProjectData?.map((card, index) => (
      <div key={index}>
        <img src={card?.img} alt="img" className="lg:max-w-[412px] w-full h-[215px] rounded-lg cursor-pointer" onClick={() => window.open(card.projectlink, '_blank')} />
        <h2 className="font-semibold text-[22px] text-darkMode dark:text-lightMode pt-8 pb-3">{card?.title}</h2>
        <li className="text-darkMode dark:text-lightMode font-normal cursor-pointer list-none flex justify-between items-center">
          <NavLink to={`/project/${card.id}`}>{card?.description}</NavLink>
          <img src="/Portfolioo/assets/images/Icon.svg" alt="hello" className="cursor-pointer" onClick={() => window.open(card.projectlink, '_blank')} />
        </li>
      </div>
    ))}
  </div>
)}
    </div>
  );
};


export default Projjects
