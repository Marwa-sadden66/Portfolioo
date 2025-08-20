import ProgressBar from '@ramonak/react-progress-bar';
import React from 'react'
// import { BiMessageAlt } from "react-icons/bi";

const About = ({imgg,imgg2, title , title2,title3,title4,title5, description , theme ,aboutref}) => {
  return (
    <div ref={aboutref} id="about" className='lg:flex justify-between lg:px-[70px] px-5 pt-[60px] pb-[50px]'>
      <img src={theme ? imgg2?.src : imgg?.src} alt={imgg?.alt} />

      <div className="right max-w-[580px] text-darkMode dark:text-lightMode flex flex-col ">
        <h1 className='text-[40px] font-semibold text-darkMode dark:text-lightMode'>{title}</h1>
        <p className='text-lg font-normal '>{description}</p>
        <div className="container relative max-w-[587px] ">
            <div className="skill-box w-full mt-[25px] mb-[25px]">
              <span className='text-darkMode dark:text-lightMode font-semibold text-2xl'>{title2}</span>
              <div className="skill-bar w-full h-2.5 rounded-md bg-parcentgray mt-1.5">
                <span className='relative block skill-bar-html w-[90%] h-full rounded-md bg-hover animate-wiggle delay-[0.2s]'>
                  <span className='tooltip absolute right-[-14px] top-[-28px] font-normal text-lightMode py-0.5 px-1.5 rounded-[3px] bg-hover z-[1]'>90%</span>
                </span>
              </div>
            </div>
            <div className="skill-box skill-box w-full mt-[25px] mb-[25px]">
              <span className='text-darkMode dark:text-lightMode font-semibold text-2xl'>{title3}</span>
              <div className="skill-bar w-full h-2.5 rounded-md bg-parcentgray mt-1.5">
                <span className='skill-par-css relative block w-[85%] h-full rounded-md bg-hover animate-wiggle delay-[0.3s]'>
                  <span className='tooltip absolute right-[-14px] top-[-28px] font-normal text-lightMode py-0.5 px-1.5 rounded-[3px] bg-hover z-[1]'>85%</span>
                </span>
              </div>
            </div>
            <div className="skill-box skill-box w-full mt-[25px] mb-[25px]">
              <span className='text-darkMode dark:text-lightMode font-semibold text-2xl'>{title4}</span>
              <div className="skill-bar w-full h-2.5 rounded-md bg-parcentgray mt-1.5">
                <span className='skill-par-javascript relative block w-[95%] h-full rounded-md bg-hover animate-wiggle delay-[0.1s]'>
                  <span className='tooltip absolute right-[-14px] top-[-28px] font-normal text-lightMode py-0.5 px-1.5 rounded-[3px] bg-hover z-[1]'>95%</span>
                </span>
              </div>
            </div>
            <div className="skill-box skill-box w-full mt-[25px] mb-[25px]">
              <span className='text-darkMode dark:text-lightMode font-semibold text-2xl'>{title5}</span>
              <div className="skill-bar w-full h-2.5 rounded-md bg-parcentgray mt-1.5">
                <span className='skill-par-react relative block w-[90%] h-full rounded-md bg-hover animate-wiggle delay-[0.2s]'>
                  <span className='tooltip absolute right-[-14px] top-[-28px] font-normal text-lightMode py-0.5 px-1.5 rounded-[3px] bg-hover z-[1]'>90%</span>
                </span>
              </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default About
