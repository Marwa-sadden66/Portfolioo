import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Footer = ({description1 , description2}) => {
  return (
    <div className="font-family">
    <div className="line border-t-1 lg:mx-[70px] mx-5 border-solid border-colordate"></div>
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-center gap-4 lg:px-[70px] px-5 pt-[36px] pb-[45px]">
        <p className="text-darkMode dark:text-lightMode">{description1}</p>
        <p className="text-darkMode dark:text-lightMode">{description2}</p>
        <div className="moves flex gap-[8px]" >
                      <NavLink 
                      to="https://www.facebook.com/marwa.sad.alden"
                      target="_blank"
                      rel="noopener noreferrer"
                       className="circlaleft rounded-full w-[35px] h-[35px] border-[1px] border-solid border-hover bg-hover hover:bg-sky-700 cursor-pointer flex justify-center items-center ">
                        <FaFacebookF className="text-lightMode "/>
                      </NavLink>
                      <NavLink
                       to="https://www.instagram.com/marwasadden"
                      target="_blank"
                      rel="noopener noreferrer"
                       className="circlaleft rounded-full w-[35px] h-[35px] border-[1px] border-solid border-hover bg-hover hover:bg-sky-700 cursor-pointer flex justify-center items-center ">
                        <FaInstagram className="text-lightMode "/>
                      </NavLink>
        </div>  
      </div>
    </div>
  )
}

export default Footer
