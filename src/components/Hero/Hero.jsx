import { NavLink } from 'react-router-dom';
import Header from '../Header/Header';

const Hero = ({profile ,line1,line2, title ,subtitle, description , btn,homref}) => {
    const fileUrl ="/Portfolioo/assets/files/CV11.pdf" ;
    const fileName = "CV11.pdf"
  return (
      <>
      <div id="home"  className='w-full flex lg:flex-row flex-col-reverse  space-y-reverse  justify-between h-screen  lg:px-[70px] px-5 pt-[130px]  relative ' ref={homref} >
        <img src={line2?.src} alt={line2?.alt} className=' absolute bottom-[30px] left-0 top-[200px] '/>
      <img src={line1?.src} alt={line1?.alt} className=' absolute bottom-[30px]  left-0  top-[250px]'/>
          <div className='relative z-5  inset-0 lg:max-w-[645px] w-full  flex flex-col justify-center content-center '>
            <div className="absolute z-0 inset-0 rounded-full bg-radial from-sky-100 to-#d0e1f5 blur-3xl "> </div>
            <h1 className= 'relative z-5 text-darkMode dark:text-lightMode font-normal font-display lg:text-[55px] text-[28px]'>{title}<span className='lg:font-bold font-semibold lg:text-[55px] text-[24px]'>{subtitle}</span></h1>
            <p className='relative z-5 text-descriptiongray dark:text-lightMode font-normal font-display lg:text-lg max-w-[370px] lg:leading-[1.5]'>{description}</p>
            <a href={fileUrl} download={fileName}><button className='relative w-[155px] h-[50px] font-semibold text-[15px] px-[24px] py-[12px] text-darkMode dark:text-lightMode bg-butt dark:bg-bg font-display rounded-md mt-[30px] cursor-pointer hover:bg-sky-700'>{btn}</button></a>
        </div>
        <div className="relative z-[6] object-cover">
        <img src={profile?.src} alt={profile?.alt} className='lg:w-[437px] w-[280px] mx-auto  h-auto '/>
      </div>
      </div>
      <div className=" flex items-center justify-center w-full pt-7">
        <div className=" linedash flex items-center justify-center border-t  border-dashed border-darkMode dark:border-lightMode  grow-[1]"></div>
        <div className=" Outer  absolute  flex items-center justify-center border-1 border-darkMode dark:border-bgcircal bg-lightMode rounded-full w-[22px] h-[22px]">
        <div className="inner flex items-center justify-center absolute border-1 border-darkMode dark:border-bgcircal bg-lightMode rounded-full w-[15px] h-[15px] ">
          <div className="inerrinerr absolute border-2 border-darkMode bg-darkMode  rounded-full w-[4px] h-[4px]"></div>
        </div>
        </div>
      </div>
      </>
      
  )
}

export default Hero
