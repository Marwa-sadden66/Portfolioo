import { useRef } from "react";
import { FaArrowUp } from "react-icons/fa";

const Education = ({titll3 , title1 ,tit, decription ,tit1, decription1,theme,circaldark,circallight, educationref ,showTop ,showButton}) => {
  return (
    <div id="education" ref={educationref} className="flex flex-col justify-between gap-[88px]  lg:px-[70px] px-5 relative">
      <div className="relative">
      <img src="/Portfolioo/assets/images/smallcircal.png" alt="" className="absolute right-[166px] bottom-[10px]" />
      <img src="/Portfolioo/assets/images/Rectangle.png" alt="" className="absolute right-[24px] top-[78px]" />
      <img src="/Portfolioo/assets/images/capitalcircal.png" alt="" className="absolute right-0 top-[188px]" />
      </div>
      <div className="flex flex-col items-center justify-center gap-8">
        <h3 className="font-medium text-xl text-hover">{titll3}</h3>
        <h1 className="font-semibold lg:text-[40px] text-[30px] text-darkMode dark:text-lightMode">{title1}</h1>
      </div>
      <div className="lg:flex gap-9 justify-between gap-x-10">
        <div className="left flex lg:justify-between gap-10 ">
            <div className="linedash flex flex-col relative">
                  <div className="relative w-1 h-[284px] text-darkMode dark:text-lightMode border-l-2 border-dashed flex flex-col justify-center items-center ">
                    <img src={theme ? circaldark?.src : circallight?.src} alt="hey" className=" absolute top-0  max-w-[20px]" />
                    <img src={theme ? circaldark?.src : circallight?.src} alt="hey"  className=" absolute bottom-25 max-w-[20px]" />
                </div>
            </div>
            <div className="card flex flex-col gap-11 max-w-[444px] ">
                <div className="top">
                  <h2 className="font-medium text-[25px] text-titeducaton dark:text-lightMode">{tit}</h2>
                  <p className="font-normal text-descriptioneducaton">{decription}</p>
                </div>
                <div className="buttoom">
                  <h2 className="font-medium text-[25px] text-titeducaton dark:text-lightMode">{tit1}</h2>
                  <p className="font-normal text-descriptioneducaton">{decription1}</p>
                </div>
            </div>
        </div>
        <div className="right flex lg:justify-between gap-10">
            <div className="linedash flex flex-col relative">
               <div className="relative w-1 h-[284px] text-darkMode dark:text-lightMode border-l-2 border-dashed flex flex-col justify-center items-center ">
                    <img src={theme ? circaldark?.src : circallight?.src} alt="hey" className=" absolute top-0  max-w-[20px]" />
                    <img src={theme ? circaldark?.src : circallight?.src} alt="hey"  className=" absolute bottom-25 max-w-[20px]" />
                </div>
            </div>
            <div className="card flex flex-col  gap-11 max-w-[444px] ">
                <div className="top">
                  <h2 className="font-medium text-[25px] text-titeducaton dark:text-lightMode">{tit}</h2>
                  <p className="font-normal text-descriptioneducaton">{decription}</p>
                </div>
                <div className="buttoom">
                  <h2 className="font-medium text-[25px] text-titeducaton dark:text-lightMode">{tit1}</h2>
                  <p className="font-normal text-descriptioneducaton">{decription1}</p>
                </div>
            </div>
        </div>
      </div>
      {showButton && <button onClick={showTop} className="fixed lg:right-[70px] right-5 bottom-5 w-[50px] h-[50px] rounded-[12px] bg-hover flex justify-center items-center self-end cursor-pointer hover:bg-sky-700"><FaArrowUp className="text-lightMode"/></button>
}
        <div className="">
        <img src="/Portfolioo/assets/images/capitalcircal.png" alt="" className="absolute left-0 bottom-[200px]" />
        <img src="/Portfolioo/assets/images/Rectangle.png" alt="" className="absolute left-[33px] bottom-[100px]" />
        <img src="/Portfolioo/assets/images/smallcircal.png" alt="" className="absolute left-[187px] bottom-[60px]" />
        </div>
       
    </div>
  )
}

export default Education
