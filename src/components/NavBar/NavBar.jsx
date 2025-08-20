import { useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { FaMoon } from "react-icons/fa";
import { IoCloseSharp, IoSunnyOutline } from "react-icons/io5";
import {  HiMiniBars3BottomRight } from "react-icons/hi2";

const NavBar = ({logoo , items,setTheme , theme ,activeSection , arrowtop}) => {
  const [show , setShow] = useState(false)
  const navigate = useNavigate()
  return (
   <>
  
    <nav className="bg-lightMode dark:bg-darkMode flex justify-between h-[76px] lg:px-[70px] px-5 pt-10 items-center top-0 w-full fixed z-10 " ref={arrowtop}>
      {logoo? <h1 className="text-darkMode dark:text-lightMode font-semibold text-2xl">{logoo}</h1> :""}
        <div className="navItem">
          <ul className="lg:flex hidden gap-6">
        {items?.map((item , index) => {
            return (
                <li key={index} className="text-darkMode dark:text-lightMode group font-medium cursor-pointer hover:text-hover">
                  <NavLink to="/" className={` ${activeSection === item?.id ? "text-hover" :""}`}  onClick={(e) => {
                  e.preventDefault(); 
                  navigate("/", { state: { scrollTo: item.id } });
                  setShow(false);
  }}>{item?.content}</NavLink>
                </li>
            )
        })}
      </ul>
        </div>
        <div className="flex gap-1">
          <IoSunnyOutline className={ ` w-[30px] h-[30px] text-darkMode dark:text-lightMode cursor-pointer ${theme ? "block" : "hidden"}`} onClick={() => setTheme(false)} />
          <FaMoon className={` w-[30px] h-[30px] text-darkMode dark:text-lightMode cursor-pointer ${theme ? "hidden" : "block"}`} onClick={() => setTheme(true)} />
          <IoCloseSharp className={`lg:hidden w-[30px] h-[30px] text-darkMode dark:text-hover cursor-pointer ${show ? "block" : "hidden"} `} onClick={()=>setShow(false)}/>
          <HiMiniBars3BottomRight className={`lg:hidden w-[30px] h-[30px] text-darkMode dark:text-hover cursor-pointer ${show ? "hidden" : "block"} `} onClick={()=>setShow(true)}/>
        </div>
    </nav>
    <div className={`bg-lightMode dark:bg-darkMode w-full min-h-full fixed z-10 top-[76px] duration-500  flex flex-col p-5 ${show ? "translate-x-0" : "translate-x-full"}`}>
                <ul className=" lg:gap-6 gap-[40px] font-display flex flex-col">
        {items?.map((item , index) => {
            return (
                <li key={index} className="text-darkMode dark:text-lightMode font-medium cursor-pointer py-2.5 border-y-1 border-hover hover:text-hover">
                  <NavLink   to="/" onClick={(e) => {
                  e.preventDefault(); 
                  navigate("/", { state: { scrollTo: item.id } });
                  setShow(false);
                  }}>{item?.content}
                  </NavLink>
                </li>
            )
        })}
      </ul>

</div>
   </>
  )
}

export default NavBar
