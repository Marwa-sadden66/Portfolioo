import { FaArrowRight } from "react-icons/fa";

const Contact = ({subtit,title , description, btn ,onClick}) => {
  
  return (
    <div  className="lg:px-[70px] px-5 lg:pb-[90px] pb-[40px] " >
      <div
        className="bg-cover bg-center bg-no-repeat rounded-2xl lg:px-[136px] px-[30px] py-[120px] lg:flex gap-3 justify-between items-center"
        style={{ backgroundImage: "url('/Portfolioo/assets/images/bg-contact.png')" }}
      >
    <div className="max-w-[588px] ">
      <h1 className="text-5xl font-semibold mb-3.5 text-lightMode">{title}</h1>
      <p className="text-lightMode font-normal text-xl mb-3.5">
        {description}
        <span className="font-bold text-xl">{subtit}</span>.
      </p>
    </div>
    <div className=" w-[155px] h-[50px] bg-hover hover:bg-sky-400 rounded-md px-8 flex justify-between items-center cursor-pointer" onClick={onClick}>
        <button className="font-semibold text-sm  text-lightMode cursor-pointer" >{btn}</button>
        <FaArrowRight className="text-lightMode " />
    </div>
  </div>
</div>
  )
}

export default Contact
